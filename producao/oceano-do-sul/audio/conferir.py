"""Auditoria da fala em português. Não usa alinhamento, legendas ou texto-guia."""
from argparse import ArgumentParser
from difflib import SequenceMatcher
from hashlib import sha256
from pathlib import Path
import unicodedata

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / 'roteiro.md'
LIMIT = .85
PREPOSITIONS = {'do', 'no', 'da', 'na', 'de', 'em'}


def digest(file):
    with file.open('rb') as f:
        h = sha256()
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
        return h.hexdigest()


def narration(text, full):
    chapters = text.split('\n## ')[1:]
    if not chapters:
        raise ValueError('O roteiro precisa de capítulos em Markdown')
    blocks = chapters if full else chapters[:1]
    body = ' '.join(block.partition('\n')[2] for block in blocks)
    if not body.strip():
        raise ValueError('Não há narração no trecho selecionado')
    return body.split()


def key(word):
    # Não converter numerais, preposições ou contrações. Manter acentos.
    return unicodedata.normalize('NFC', word).casefold().strip('.,!?“”"()…:;')


def review_reasons(r):
    reasons = []
    if not 0 <= r['confidence'] <= 1:
        reasons.append('confiança inválida')
    elif r['confidence'] < LIMIT:
        reasons.append(f'abaixo de {LIMIT:.0%}')
    if r['s'] >= r['e']:
        reasons.append('duração inválida')
    if key(r['w']) in PREPOSITIONS:
        reasons.append('preposição')
    return reasons


def compare(expected, raw):
    if not raw:
        raise ValueError('Não foi possível transcrever a fala')
    heard = [r['w'] for r in raw]
    diff = SequenceMatcher(None, list(map(key, expected)), list(map(key, heard)),
                           autojunk=False)
    mismatches = []
    for op, i, j, k, end in diff.get_opcodes():
        if op == 'equal':
            continue
        start = raw[k]['s'] if k < len(raw) else raw[-1]['e']
        stop = raw[end-1]['e'] if end > k else start
        mismatches.append((start, stop, ' '.join(expected[i:j]) or '∅',
                           ' '.join(heard[k:end]) or '∅'))
    uncertain = [r for r in raw if review_reasons(r)]
    return mismatches, uncertain


def section(path, expected, raw, sha):
    differences, checks = compare(expected, raw)
    lines = [f'## {path.name}', '', f'SHA-256 do arquivo `{sha}`', '',
             f'{len(expected)} palavras no roteiro e {len(raw)} itens na transcrição. '
             f'{len(differences)} trechos divergentes e {len(checks)} itens para escuta.',
             '', '### Transcrição automática', '', ' '.join(r['w'] for r in raw), '']
    if differences:
        lines.extend(['| Tempo no arquivo (s) | Roteiro | Whisper |', '| --- | --- | --- |'])
        for a, b, written, heard in differences:
            lines.append(f'| {a:.2f}–{b:.2f} | {written} | {heard} |')
        lines.append('')
    if checks:
        lines.extend(['### Escuta por ocorrência', '',
                      '| Tempo (s) | Palavra | Confiança | Motivo | Decisão e justificativa |',
                      '| --- | --- | --- | --- | --- |'])
        for r in checks:
            reasons = ', '.join(review_reasons(r))
            value = r['confidence']
            score = f'{value:.2%}'
            if value < LIMIT and score == f'{LIMIT:.2%}':
                score = f'&lt; {LIMIT:.0%}'
            lines.append(f"| {r['s']:.2f}–{r['e']:.2f} | {r['w']} | {score} | {reasons} | Pendente |")
        lines.append('')
    return lines, bool(differences or checks)


def main():
    p = ArgumentParser(description=__doc__)
    p.add_argument('arquivos', type=Path, nargs='+', help='Locução e/ou cópia de exibição')
    p.add_argument('--completo', action='store_true', help='Conferir todos os capítulos')
    p.add_argument('--modelo', default='medium')
    p.add_argument('--device', choices=['cpu', 'cuda'], default='cpu')
    p.add_argument('--relatorio', type=Path, required=True)
    args = p.parse_args()
    if args.relatorio.suffix.lower() != '.md' or args.relatorio.exists():
        p.error('Use um arquivo .md novo para preservar os relatórios anteriores.')
    from marcar import load_model, transcribe
    engine = load_model(args.device, args.modelo)
    script_sha = digest(SCRIPT)
    expected = narration(SCRIPT.read_text('utf-8-sig'), args.completo)
    scope = 'Roteiro completo' if args.completo else 'Primeiro capítulo'
    report = [f'# Conferência da narração · {scope}', '',
              f'Faster Whisper {args.modelo}, em português, sem legendas nem texto-guia. '
              'O relógio parte do zero de cada arquivo. A comparação preserva acentos, '
              'contrações e números. Ignora maiúsculas e pontuação externa.', '',
              f'SHA-256 de roteiro.md `{script_sha}`', '',
              f'Ouvir cada divergência e cada palavra abaixo de {LIMIT:.0%} de confiança. '
              'O limite é aplicado antes de arredondar. Conferir também durações inválidas '
              'e todas as ocorrências de “do”, “no”, “da”, “na”, “de” e “em”. '
              'Registrar a regravação ou justificar a manutenção após escuta isolada. '
              'Uma coincidência de texto não anula uma correção pedida pelo Jorge.', '']
    flagged = False
    for path in args.arquivos:
        fingerprint = digest(path)
        raw = transcribe(engine, path)
        if digest(path) != fingerprint or digest(SCRIPT) != script_sha:
            raise RuntimeError('O áudio ou o roteiro mudou durante a comparação')
        lines, review = section(path, expected, raw, fingerprint)
        report.extend(lines)
        flagged |= review
    status = ('**Revisão necessária.** Há diferenças ou itens para escuta.' if flagged
              else '**Comparação automática sem alertas.** Falta a conferência de ouvido.')
    report[2:2] = [status, '']
    with args.relatorio.open('x', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(report))
    print(status, args.relatorio)
    return 2 if flagged else 0


if __name__ == '__main__':
    raise SystemExit(main())
