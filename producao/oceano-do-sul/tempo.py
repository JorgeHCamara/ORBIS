"""Relógio da prévia. Execute após a montagem e a transcrição local da voz revisada."""
import hashlib
import json
import re
import sys
import wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT))
from amapa.full.tempo import align, read

AUDIO = HERE / 'audio'
TAKE = AUDIO / 'praia_revisada.wav'
PREVIEW = HERE / 'previa'
PREFIX = 'orbis_oceano_do_sul_previa_'
SRT = HERE / (PREFIX + 'pt-BR.srt')
CLOCK = HERE / 'tempo.json'
FPS = 30
RATE = 24000
LEAD = 10080   # 0.42 s, em amostras do WAV original
TAIL = 59040   # 2,46 s para encerrar a legenda, segurar a régua e escurecer


def script():
    chapter = re.split(r'^## .+$', (HERE / 'roteiro.md').read_text('utf-8-sig'),
                       flags=re.MULTILINE)[1].strip()
    text = read(AUDIO / 'roteiro.json')['praia'].strip()
    if chapter.split() != text.split():
        raise ValueError('A narração solicitada difere do primeiro capítulo de roteiro.md')
    return ' '.join(text.split())


def join_thousands(raw):
    # Whisper separou "2" e ".900". Amapá expande 2900 para quatro palavras.
    # Conservar a janela medida e a menor confiança, sem editar a transcrição.
    pieces = []
    for item in raw:
        if (pieces and re.fullmatch(r'\d+', pieces[-1]['w']) and
                re.fullmatch(r'\.\d{3}[,.;!?]?', item['w'])):
            number = pieces[-1]
            number['w'] += item['w']
            number['e'] = item['e']
            number['confidence'] = min(number['confidence'], item['confidence'])
        else:
            pieces.append(item.copy())
    return pieces


def timing():
    text = script()
    with wave.open(str(TAKE)) as w:
        if (w.getframerate(), w.getnchannels(), w.getsampwidth()) != (RATE, 1, 2):
            raise ValueError('Esperado um WAV mono de 24 kHz e 16 bits')
        samples = w.getnframes()
    receipt = read(TAKE.with_suffix('.emendas.json'))
    if receipt['sha256'] != hashlib.sha256(TAKE.read_bytes()).hexdigest():
        raise ValueError('A voz revisada difere do registro de emendas')
    tokens = text.split()
    raw = join_thousands(read(TAKE.with_suffix('.asr.json')))
    spans = align(tokens, raw, samples / RATE, 'praia')
    per_frame = RATE // FPS
    frames = (LEAD + samples + TAIL + per_frame - 1) // per_frame
    words = [dict(start=round(s + LEAD/RATE, 6), end=round(e + LEAD/RATE, 6), text=w)
             for w, (s, e) in zip(tokens, spans, strict=True)]
    # Ajustes de exibição medidos no WAV. A transcrição da auditoria fica intacta.
    if receipt['sha256'] == '432b62aaa853d10e3c924419482115e1933070f31c119e0f446d69a4716fc6f8':
        # A fala nova começa em "mas". Pausas antes de "até" e de "são".
        words[70].update(start=23.983, end=24.45)
        words[71]['start'] = 24.60
        words[131]['end'] = 44.40
        words[132]['start'] = 44.74
        words[-1]['end'] = round((samples + LEAD) / RATE, 6)
    last = LEAD / RATE
    for w in words:
        if not last <= w['start'] < w['end'] <= (LEAD + samples) / RATE + 1e-6:
            raise ValueError(f'Tempo de palavra inválido em {w}')
        last = w['end']
    sentences = []
    first = 0
    for i, word in enumerate(words):
        if word['text'].endswith(('.', '?', '!')):
            sentences.append(dict(start=words[first]['start'], end=word['end'],
                                  text=' '.join(tokens[first:i+1])))
            first = i + 1
    if first != len(words):
        raise ValueError('A prévia precisa terminar em uma frase completa')
    t = dict(duration=frames / FPS, sentences=sentences, words=words)
    t['cues'] = cues(t)
    return t


def stamp(ms):
    return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'


def cues(t):
    # Fins de frases curtas, contados a partir da primeira palavra de cada
    # sentença. Números, nomes e expressões ficam juntos no mesmo cartão.
    splits = [(7, 12, 16), (7, 12, 19), (5, 10), (9, 16), (6,),
              (6, 12, 17), (4, 10, 14), (3, 8, 14), (5, 12), (8, 15)]
    words = t['words']
    rows = []
    pos = 0
    for sentence, stops in zip(t['sentences'], splits, strict=True):
        tokens = sentence['text'].split()
        if len(tokens) != stops[-1]:
            raise ValueError('Ajuste as quebras da legenda ao novo roteiro')
        prior = 0
        for stop in stops:
            i, j = pos + prior, pos + stop
            start = max(words[i]['start'] - .06, words[i-1]['end'] if i else 0)
            end = min(t['duration'], words[j-1]['end'] + .20)
            if rows:
                rows[-1][1] = min(rows[-1][1], round(1000*start))
            line = ' '.join(tokens[prior:stop])
            rows.append([round(1000*start), round(1000*end), line])
            prior = stop
        pos += len(tokens)
    if ' '.join(row[2] for row in rows).split() != [w['text'] for w in words]:
        raise ValueError('As legendas não reproduzem o texto gravado')
    result = []
    last = 0
    for n, (start, end, line) in enumerate(rows, 1):
        if not last <= start < end <= round(1000*t['duration']):
            raise ValueError(f'Intervalo inválido na legenda {n}')
        result.append(dict(start=start/1000, end=end/1000, text=line))
        last = end
    return result


def captions(t):
    return '\n'.join(f"{i}\n{stamp(round(c['start']*1000))} --> "
                     f"{stamp(round(c['end']*1000))}\n{c['text']}\n"
                     for i, c in enumerate(t['cues'], 1))


if __name__ == '__main__':
    timeline = timing()
    srt = captions(timeline)
    CLOCK.write_text(json.dumps(timeline, ensure_ascii=False, indent=2, allow_nan=False)
                     + '\n', encoding='utf-8')
    SRT.write_text(srt, encoding='utf-8')
    duration = timeline['duration']
    print(f"{duration:.6f} s, {round(duration*FPS)} quadros, {len(timeline['words'])} palavras")
    for sentence in timeline['sentences']:
        print(f"{sentence['start']:7.3f} - {sentence['end']:7.3f}  {sentence['text']}")
