"""Conferência integral em duas fontes, com escuta individual e em contexto.

No ambiente local do Whisper, execute uma vez por versão:
    python -B audio/auditar_filme.py lote --device cuda
Para apenas uma das duas fontes, use transcrever voz ou transcrever aac.
Depois, com o Python comum:
    python -B audio/auditar_filme.py listar voz 1
    python -B audio/auditar_filme.py ouvir voz 1 --trechos 1-12
    python -B audio/auditar_filme.py ouvir voz 1 --contexto
    python -B audio/auditar_filme.py relatorio

A escuta envia WAV mono em base64 para stdout, sem arquivos de áudio extras.
As notas em JSON associam o identificador e o motivo da decisão a cada recorte.
Defina ORBIS_REVIEW_DIR=retomada para testar o conjunto em filme/retomada.
"""
from argparse import ArgumentParser
from base64 import b64encode
from bisect import bisect_right
from collections import Counter
from difflib import SequenceMatcher
from functools import lru_cache
from io import BytesIO
import json
import os
from pathlib import Path
import subprocess
import sys
import wave

import conferir as qa

HERE = Path(__file__).resolve().parent
FILM = HERE.parent / 'filme'
if os.environ.get('ORBIS_REVIEW_DIR'):
    candidate = (FILM / os.environ['ORBIS_REVIEW_DIR']).resolve()
    if not candidate.is_relative_to(FILM.resolve()):
        raise ValueError('A pasta de revisão deve ficar em filme')
    FILM = candidate
CLOCK = FILM / 'tempo.json'
SOURCES = {'voz': FILM/'voz.wav', 'aac': FILM/'revisao.m4a'}
PREFIX = {'voz': 'V', 'aac': 'A'}
RATE = 24000


def read(path):
    return json.loads(path.read_text('utf-8-sig'))


def edition(stream):
    path = SOURCES[stream]
    script = qa.narration(qa.SCRIPT.read_text('utf-8-sig'), True)
    clock = read(CLOCK)
    if len(script) != 1454 or clock['script_sha256'] != qa.digest(qa.SCRIPT):
        raise ValueError('Roteiro ou relógio de outra edição')
    if script != [q['text'] for q in clock['words']]:
        raise ValueError('O relógio não corresponde ao texto aprovado')
    fingerprint = qa.digest(path)
    cache = HERE / f'filme-{stream}-{fingerprint[:12]}'
    return path, script, clock, fingerprint, cache


def transcribe(stream, device):
    import marcar
    path, _, _, fingerprint, cache = edition(stream)
    report = cache.with_suffix('.md')
    result = cache.with_suffix('.asr.json')
    if result.exists() or report.exists():
        raise FileExistsError(f'Preserve a revisão anterior em {cache}')
    original, args = marcar.transcribe, sys.argv
    words = []

    def capture(engine, file):
        # Guardar a saída integral do mesmo processamento, sem nova inferência.
        raw = original(engine, file)
        words.extend(raw)
        return raw

    try:
        marcar.transcribe = capture
        sys.argv = ['conferir.py', str(path), '--completo', '--device', device,
                    '--modelo', 'medium', '--relatorio', str(report)]
        status = qa.main()
    finally:
        marcar.transcribe, sys.argv = original, args
    if status not in (0, 2) or not words or fingerprint != qa.digest(path):
        raise ValueError('Transcrição incompleta ou fonte alterada')
    with result.open('x', encoding='utf8') as output:
        json.dump(dict(sha256=fingerprint, script_sha256=qa.digest(qa.SCRIPT),
                       device=device, words=words), output, ensure_ascii=False, allow_nan=False)
    print(f'{len(words)} itens. Conferência automática retornou {status}. {report}', flush=True)
    return status


def batch(device):
    """Mesmo modelo em memória, duas transcrições independentes com relógios próprios."""
    import marcar
    original = marcar.load_model
    try:
        marcar.load_model = lru_cache(maxsize=1)(original)
        results = [transcribe(stream, device) for stream in SOURCES]
    finally:
        marcar.load_model = original
    return max(results)


def packet_hash(path):
    return subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(path),
                                    '-map', '0:a:0', '-c:a', 'copy', '-f', 'hash',
                                    '-hash', 'sha256', '-'], text=True).strip().split('=')[-1]


def alerts(expected, raw, chapters, stream):
    mismatches, checks = qa.compare(expected, raw)
    starts = [c['start'] for c in chapters]
    events = []
    def add(s, e, reason, actual, target, prob, context):
        chapter = bisect_right(starts, s)
        if not 1 <= chapter <= len(chapters):
            raise ValueError(s)
        events.append(dict(s=s, e=e, chapter=chapter, reason=reason, actual=actual,
                           target=target, prob=prob, context=context))

    matcher = SequenceMatcher(None, list(map(qa.key, expected)),
                              [qa.key(q['w']) for q in raw], autojunk=False)
    diff = []
    for op, i, j, k, l in matcher.get_opcodes():
        if op != 'equal':
            s = raw[k]['s'] if k < len(raw) else raw[-1]['e']
            e = raw[l-1]['e'] if l > k else s
            target = ' '.join(expected[i:j]) or '∅'
            heard = ' '.join(q['w'] for q in raw[k:l]) or '∅'
            diff.append((s, e, target, heard))
            reason = {'delete': 'omissão no ASR', 'insert': 'acréscimo no ASR',
                      'replace': 'divergência'}[op]
            missing = [w for w in expected[i:j] if qa.key(w) in qa.PREPOSITIONS]
            if missing:
                reason += ', preposição no roteiro (' + ', '.join(missing) + ')'
            add(s, e, reason, heard, target, [q['confidence'] for q in raw[k:l]],
                ' '.join(expected[max(0, i-3):j+3]))
        for n in range(k, l):
            q = raw[n]
            reasons = qa.review_reasons(q)
            if not reasons:
                continue
            left, right = (i+n-k, i+n-k+1) if op == 'equal' else (i, j)
            add(q['s'], q['e'], ', '.join(reasons), q['w'],
                ' '.join(expected[left:right]) or '∅', [q['confidence']],
                ' '.join(expected[max(0, left-2):right+2]))
    if diff != mismatches or len(events) != len(checks)+len(mismatches):
        raise ValueError('A lista de escuta diverge de conferir.py')
    counts = Counter()
    for q in sorted(events, key=lambda r: (r['s'], r['e'])):
        ch = q['chapter']
        counts[ch] += 1
        q['id'] = f'{PREFIX[stream]}{ch:02d}.{counts[ch]:02d}'
    return sorted(events, key=lambda r: (r['s'], r['e'])), len(mismatches), len(checks)


def data(stream):
    path, expected, clock, fingerprint, cache = edition(stream)
    result = read(cache.with_suffix('.asr.json'))
    if result['sha256'] != fingerprint or result['script_sha256'] != qa.digest(qa.SCRIPT):
        raise ValueError('Fonte alterada após a transcrição')
    raw = result['words']
    events, mismatches, checks = alerts(expected, raw, clock['chapters'], stream)
    return path, clock, cache, result, events, mismatches, checks


def stamp(t):
    m, s = divmod(round(t * 100), 6000)
    return f'{m:02d}:{s//100:02d},{s%100:02d}'


def score(values):
    return ' / '.join(('&lt;85%' if x < .85 and f'{x:.2%}' == '85.00%'
                       else f'{x:.2%}'.replace('.', ',')) for x in values) or '—'


def listen(path, chapter, events, selected, margin, context):
    if context:
        windows = [(chapter['start'], chapter['start'] + chapter['frames']/30)]
    else:
        windows = [(q['s']-margin, q['e']+margin) for j,q in enumerate(events, 1)
                   if not selected or j in selected]
    if not windows:
        raise ValueError('Sem recortes na seleção')
    start, stop = max(0, min(s for s, _ in windows)), max(e for _, e in windows)
    pcm = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-ss', str(start),
        '-i', str(path), '-t', str(stop-start), '-map', '0:a:0', '-ac', '1', '-ar',
        str(RATE), '-f', 's16le', 'pipe:1'])
    buf = BytesIO()
    with wave.open(buf, 'wb') as out:
        out.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        for s, e in windows:
            chunk = pcm[2*round(max(0,s-start)*RATE):2*round((e-start)*RATE)]
            if not chunk:
                raise ValueError(f'Recorte vazio em {s}')
            out.writeframes(chunk)
            if not context:
                out.writeframes(bytes(2*round(.21*RATE)))
    print(b64encode(buf.getvalue()).decode('ascii'))

def retakes(clock):
    """Localiza as novas leituras no roteiro e usa os tempos da montagem."""
    rows = []
    for chapter in clock['chapters']:
        n = chapter['index']
        final_sentence = n == 2 and chapter['stem'] == 'alfinetes_final_rev'
        if n not in (1, 5, 6, 7, 9) and not final_sentence:
            continue
        edits = read(HERE / (chapter['stem'] + '.emendas.json'))
        if edits['sha256'] != chapter['sha256']:
            raise ValueError(f'As emendas do capítulo {n} não correspondem à montagem')
        start = chapter['start']
        words = [q for q in clock['words'] if start <= q['start'] < start+chapter['frames']/30]
        if final_sentence:
            sentence, = [q for q in clock['sentences'] if q['text'].startswith('Um navio pode seguir ')]
            phrases = [[q for q in words if sentence['start'] <= q['start'] < sentence['end']]]
            if ' '.join(q['text'] for q in phrases[0]) != sentence['text']:
                raise ValueError('Texto da retomada diferente do roteiro')
        elif 'splices' in edits:
            keys = [qa.key(q['text']) for q in words]
            phrases = []
            for item in edits['splices']:
                target = [qa.key(w) for w in item['text'].split()]
                idx, = [i for i in range(len(keys)) if keys[i:i+len(target)] == target]
                phrases.append(words[idx:idx+len(target)])
        else:
            phrases = [[q for q in words if a <= (q['start']-start)*RATE-chapter['lead'] < b]
                       for a,b in edits['new_ranges']]
        for phrase in phrases:
            text = ' '.join(q['text'] for q in phrase)
            rows.append(f"| {n} | {stamp(phrase[0]['start'])}–{stamp(phrase[-1]['end'])} | {text} |")
    return rows


def pickup_note(clock):
    chapter = clock['chapters'][1]
    if chapter['stem'] == 'alfinetes_final_rev':
        take = read(HERE / 'continente.usage.json')
        raw = read(HERE / 'continente.asr.json')
        if qa.digest(HERE / 'continente.wav') != take['sha256']:
            raise ValueError('O áudio da frase regravada não corresponde à origem')
        sentence, = [q for q in clock['sentences'] if q['text'].startswith('Um navio pode seguir ')]
        if sentence['text'].split() != take['text'].split():
            raise ValueError('Texto da nova tomada diferente do roteiro')
        diff, checks = qa.compare(take['text'].split(), raw)
        if diff != [(2.52, 2.8, 'pra', 'para o')]:
            raise ValueError('Revisar novamente a tomada de continente')
        notes = [
            ('Um', 'O artigo inicial se ouve inteiro.'),
            ('sempre', 'A voz retoma “sempre” após “círculo”.'),
            ('para', 'A sílaba é a forma curta “pra”.'),
            ('o', 'Sem artigo separado antes de “leste”. O modelo indicou duração nula.'),
            ('dar', 'O verbo liga “e” a “a volta”.'),
            ('no', 'A locução diz “volta no mundo”.'),
            ('num', 'O N inicial e a vogal nasal se ouvem em “num continente”.'),
        ]
        if [q['w'] for q in checks] != [w for w,_ in notes]:
            raise ValueError('Alertas diferentes na frase regravada')
        rows = [f"| {stamp(q['s'])}–{stamp(q['e'])} | {word} | {score([q['confidence']])} | Manter. {why} |"
                for q,(word,why) in zip(checks, notes, strict=True)]
        return ['## Nova leitura de “Um navio pode seguir esse círculo…”', '',
                'A frase inteira foi regravada e conferida no arquivo de origem. '
                'Os tempos desta tabela partem do início de `continente.wav`. '
                'A única divergência de texto foi “pra” reconhecido como “para o” em 00:02,52–00:02,80. '
                'A escuta em contexto e nos recortes confirma “pra leste”.', '',
                f"SHA-256 da tomada `{take['sha256']}`.", '',
                '| Início–fim | Whisper | Confiança | Decisão e justificativa |',
                '|---|---|---|---|', *rows, '']
    return []


def report(destination, notes=None):
    decisions = {}
    final = HERE/'escuta-final.json'
    paths = notes or ([final] if final.exists() else
                      [HERE/f'escuta-{suffix}.json' for suffix in ('01-04','05-07','08-10')])
    for path in paths:
        if notes and not path.is_file():
            raise FileNotFoundError(path)
        if path.exists():
            block = read(path)
            if 'decisoes' in block:
                if block['sha256'] != {k:qa.digest(src) for k,src in SOURCES.items()}:
                    raise ValueError('As notas de escuta pertencem a outra edição')
                block = block['decisoes']
            if decisions.keys() & block.keys():
                raise ValueError('Mais de uma decisão para o mesmo trecho')
            decisions.update(block)
    if destination.exists():
        raise FileExistsError(f'Preserve o relatório anterior em {destination}')
    counts = Counter()
    seen = set()
    sections = []
    summary = []
    script = qa.narration(qa.SCRIPT.read_text('utf-8-sig'), True)
    prep = sum(qa.key(w) in qa.PREPOSITIONS for w in script)
    for stream in SOURCES:
        path, clock, cache, result, events, mismatches, checks = data(stream)
        words = result['words']
        below = sum(q['confidence'] < qa.LIMIT for q in words)
        invalid = sum(q['e'] <= q['s'] for q in words)
        sensitive = sum(qa.key(q['w']) in qa.PREPOSITIONS for q in words)
        summary.append(f"| {path.name} | {len(words)} | {below} | {invalid} | "
                       f"{sensitive} | {checks} | {mismatches} | {len(events)} |")
        sections.extend([f"## {path.name}", '', f"SHA-256 do arquivo `{result['sha256']}`.", ''])
        if stream == 'aac':
            sections.extend([f"SHA-256 dos pacotes AAC `{packet_hash(path)}`.", ''])
        sections.extend(['<details><summary>Texto integral reconhecido</summary>', '',
                         ' '.join(r['w'] for r in words), '', '</details>', ''])
        for chapter in clock['chapters']:
            index = chapter['index']
            items = [q for q in events if q['chapter'] == index]
            sections.extend([f"### {index}. {chapter['title']}", '',
                             '| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |',
                             '|---|---|---|---|---|---|---|'])
            for q in items:
                item = q['id']
                seen.add(item)
                decision = decisions.get(item, 'Pendente. Falta a revisão desta ocorrência.')
                verdict = decision.partition('.')[0]
                if verdict not in ('Manter', 'Regravado', 'Regravada', 'Pendente', 'Regravar', 'Editado'):
                    raise ValueError(f'Decisão inválida em {item}: {decision}')
                if len(decision.split('. ',1)) < 2 or '|' in decision:
                    raise ValueError(f'Falta justificativa ou caractere inválido em {item}')
                counts[verdict] += 1
                sections.append(f"| {item} | {stamp(q['s'])}–{stamp(q['e'])} | {q['target']} | "
                                f"{q['actual']} | {score(q['prob'])} | {q['reason']} | {decision} |")
            sections.append('')
    if decisions.keys() - seen:
        raise ValueError(f'Decisões estranhas à edição: {sorted(decisions.keys()-seen)}')
    pending = counts['Pendente'] + counts['Regravar']
    result = (f'**{pending} pendências de escuta ou regravação.**' if pending else
              '**Escuta concluída nas duas versões.**')
    number = f'{len(script):,}'.replace(',', '.')
    intro = ['# Conferência integral da narração · O oceano que os mapas apagaram', '', result, '',
             f'Foram registradas {len(seen)} decisões nas duas faixas integrais. Cada arquivo foi comparado com as {number} palavras do [roteiro](../roteiro.md), '
             f'incluindo {prep} ocorrências de “do”, “no”, “da”, “na”, “de” e “em”.',
             '', 'O [conferir.py](conferir.py) rodou com `--completo` e Faster Whisper medium em português, '
             'sem receber o roteiro, as legendas ou os tempos das palavras. O relógio da edição delimita '
             'os capítulos para a escuta. Os intervalos da tabela são os do reconhecimento, a partir do '
             'zero de cada arquivo. A comparação conserva acentos, números e contrações.', '',
             '| Arquivo | Itens | Abaixo de 85% | Duração inválida | Preposições | Itens sinalizados | Divergências | Linhas |',
             '|---|---:|---:|---:|---:|---:|---:|---:|', *summary, '',
             'O limite de 85% é aplicado antes do arredondamento. Uma palavra pode reunir vários motivos. '
             'Cada divergência ocupa uma linha adicional, com as confianças na ordem da fala reconhecida. '
             'O símbolo ∅ indica ausência de palavra em um dos textos. Uma omissão na transcrição pode '
             'corresponder a uma palavra audível. Uma duração nula pode ocorrer na divisão entre palavras.', '',
             'Cada decisão considera o recorte com margem curta e a frase em contexto. '
             'A escuta incluiu as duas fontes em mono, com trechos longos comprimidos em memória para reprodução. '
             '“Regravado” identifica um trecho já substituído e conferido nesta montagem. '
             'A coluna Whisper mantém a grafia produzida pelo modelo.', '',
             f'SHA-256 do roteiro `{qa.digest(qa.SCRIPT)}`.', '',
             f'SHA-256 do relógio da montagem `{qa.digest(CLOCK)}`.', '',
             '## Frases regravadas', '',
             'A lista usa os tempos do roteiro na montagem. Os recortes de escuta a seguir usam os tempos '
             'estimados de forma independente pelo Whisper.', '',
             '| Capítulo | Início–fim | Nova leitura |', '|---:|---|---|', *retakes(clock), '',
             *pickup_note(clock)]
    with destination.open('x', encoding='utf8') as out:
        out.write('\n'.join(intro+sections))
    print(destination, len(seen), counts)
    return 2 if pending else 0


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['transcrever','lote','listar','ouvir','relatorio'])
    parser.add_argument('fonte', nargs='?', choices=SOURCES)
    parser.add_argument('capitulo', nargs='?', type=int, choices=range(1,11))
    parser.add_argument('--device', default='cpu', choices=['cpu','cuda'])
    parser.add_argument('--trechos')
    parser.add_argument('--margem', type=float, default=.27)
    parser.add_argument('--contexto', action='store_true')
    parser.add_argument('--decisoes', type=Path, nargs='+', help='Notas de escuta desta edição')
    parser.add_argument('--saida', type=Path, default=HERE/'escuta-filme.md')
    args = parser.parse_args()
    if args.action == 'relatorio':
        return report(args.saida, args.decisoes)
    if args.action == 'lote':
        return batch(args.device)
    if not args.fonte:
        parser.error('Informe voz ou aac')
    if args.action == 'transcrever':
        return transcribe(args.fonte, args.device)
    path, clock, cache, _, events, _, _ = data(args.fonte)
    if args.capitulo is not None:
        events = [q for q in events if q['chapter']==args.capitulo]
    if args.action == 'listar':
        print(cache.name, len(events))
        for q in events:
            print(q['id'], stamp(q['s']), q['target'],'→',q['actual'],score(q['prob']),
                  q['reason'], '·',q['context'])
        return 0
    if not args.capitulo:
        parser.error('Informe o capítulo')
    indices = set()
    if args.trechos:
        for part in args.trechos.split(','):
            a, _, b = part.partition('-')
            indices.update(range(int(a),int(b or a)+1))
    listen(path, clock['chapters'][args.capitulo-1], events, indices, args.margem, args.contexto)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
