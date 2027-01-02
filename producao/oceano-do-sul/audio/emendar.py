"""Remonta as duas correções da abertura em 24 kHz. Não chama o serviço de voz."""
from pathlib import Path
import hashlib
import json
import wave

import numpy as np

A = Path(__file__).resolve().parent
RATE = 24000
OVERLAP = 432  # 18 ms, sempre fora da fala
BEFORE, AFTER, LAST = 562818, 667706, 987319
DEST = A / 'praia_revisada.wav'
REPORT = A / 'praia_revisada.emendas.json'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def recording(stem, words, length):
    path = A / (stem + '.wav')
    data = json.loads((A / (stem + '.usage.json')).read_text('utf-8'))
    if (data['voice'] != 'voice_3h1dmgpmtylt' or data['model'] != 'gemini-3.8-flash-tts'
            or data['text'].split() != words or data['sha256'] != sha(path)):
        raise ValueError(f'Confira o recibo de {path.name}')
    with wave.open(str(path), 'rb') as wav:
        if wav.getparams()[:4] != (1, 2, RATE, length):
            raise ValueError(f'Os cortes não correspondem a {path.name}')
        return np.frombuffer(wav.readframes(length), '<i2').astype(float)


def splice(left, right):
    # Janela cosseno complementar. As duas bordas precisam estar em silêncio.
    a, b = left[-OVERLAP:], right[:OVERLAP]
    if max(np.mean(a*a), np.mean(b*b)) > (32768 * 10**(-55/20))**2:
        raise ValueError('Transição fora da pausa')
    w = .5 - .5 * np.cos(np.linspace(0, np.pi, OVERLAP))
    return np.concatenate((left[:-OVERLAP], a*(1-w) + b*w, right[OVERLAP:]))


def main():
    full = json.loads((A / 'roteiro.json').read_text('utf-8'))['praia'].split()
    old = recording('praia', full, 1099680)
    new = recording('retomadas', full[70:84] + full[124:], 241920)
    # As duas falas vieram em uma tomada. Dos 920 ms de intervalo,
    # reservar 130 ms de silêncio antes de "mas", que inicia o arquivo.
    first_end, second_start = round(4.61*RATE), round(4.74*RATE)
    first = np.concatenate((new[first_end:second_start], new[:first_end]))
    second = new[second_start:].copy()
    gains = (-1.5, 0.)  # dB após comparar cada trecho com a voz vizinha em LUFS
    first *= 10**(gains[0]/20)
    second *= 10**(gains[1]/20)
    head, middle = old[:BEFORE], old[AFTER:LAST]
    audio = splice(splice(splice(head, first), middle), second)
    # Medir a cadência pelo tempo de montagem, incluindo pausas, sem retimar.
    fixed = len(head) + len(middle)
    span1, span2 = len(first)-2*OVERLAP, len(second)-OVERLAP
    baseline = 110 * 60 * RATE / fixed
    ppm = [14*60*RATE/span1, 15*60*RATE/span2]
    if any(abs(value/baseline-1) > .1 for value in ppm):
        raise ValueError('Cadência fora da faixa de 10%')
    if len(audio) != fixed+span1+span2 or np.max(np.abs(audio)) >= 32767:
        raise ValueError('Rever montagem e nível')
    offset = BEFORE+span1
    if (not np.array_equal(audio[:BEFORE-OVERLAP], old[:BEFORE-OVERLAP])
            or not np.array_equal(audio[offset+OVERLAP:offset+len(middle)-OVERLAP],
                                  middle[OVERLAP:-OVERLAP])):
        raise ValueError('Alteração fora das emendas')
    with wave.open(str(DEST), 'wb') as out:
        out.setparams((1,2,RATE,0,'NONE','NONE'))
        out.writeframes(np.rint(audio).astype('<i2').tobytes())
    record = dict(sha256=sha(DEST), original_sha256=sha(A/'praia.wav'),
                  retakes_sha256=sha(A/'retomadas.wav'), rate=RATE, samples=len(audio),
                  original_ranges=[[BEFORE, AFTER], [LAST, len(old)]],
                  new_ranges=[[BEFORE,offset],[offset+len(middle),len(audio)]],
                  overlap_samples=OVERLAP, gain_db=gains, original_speed=True,
                  original_remainder_wpm=round(baseline,2),
                  replacement_wpm=[round(x,2) for x in ppm],
                  difference_percent=[round((x/baseline-1)*100,2) for x in ppm])
    REPORT.write_text(json.dumps(record, indent=2)+'\n', encoding='utf-8')
    print(record)


if __name__ == '__main__':
    main()
