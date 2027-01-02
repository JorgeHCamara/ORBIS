"""Mixagem integral do Oceano do Sul a partir dos WAVs locais aprovados.

Depois de atualizar filme/tempo.json com montagem.py, use
    python -B sonorizar.py --teste       # processa e confere sem gravar
    python -B sonorizar.py               # master.wav, voz.wav e mix.json em filme/
    python -B sonorizar.py --conferir    # confere a entrega existente

Os 49,70 s iniciais são copiados em PCM, inclusive a saída da música.
A faixa voz.wav preserva cada amostra da locução a 24 kHz. No master a
voz recebe apenas interpolação 2x sem atraso, ganho fixo por capítulo e
o limitador estéreo da saída. A automação só atua no acompanhamento.
"""
import argparse
import hashlib
import io
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

P = Path(__file__).resolve().parent
sys.path.insert(0, str(P.parents[1]))
from amapa.full.audio import mix as ref

A, F = P / 'audio', P / 'filme'
CLOCK, INTRO = F / 'tempo.json', A / 'master.wav'
MASTER, VOICE, REPORT = F / 'master.wav', F / 'voz.wav', F / 'mix.json'
APPROVED = '2d61270b0611c12a4a5908fa6f9947b13c01bfc14ece739b75fadf39e6c5feb7'
FPS, RATE, RAW = 30, 48000, 24000
FRAME, LEAD = RATE // FPS, 10080
FIRST = 1491 * FRAME
sha, read, sample, db, rms = ref.sha, ref.data, ref.sample, ref.db, ref.rms


def check(ok, msg):
    if not ok:
        raise ValueError(msg)


def native(path, hz, ch, width, length):
    with wave.open(str(path), 'rb') as src:
        check((src.getframerate(), src.getnchannels(), src.getsampwidth(),
               src.getnframes()) == (hz, ch, width, length), f'Formato ou duração em {path}')
        data = src.readframes(length)
    check(len(data) == ch*width*length, f'Arquivo incompleto em {path}')
    return data


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def wav(data, hz, channels, width):
    stream = io.BytesIO()
    with wave.open(stream, 'wb') as dst:
        dst.setparams((channels, width, hz, 0, 'NONE', 'not compressed'))
        for part in data:
            dst.writeframesraw(part)
    return stream.getvalue()


def takes(clock):
    n = clock['frames'] * FRAME
    chapters = clock['chapters']
    check(len(chapters) == 10 and abs(n/RATE-clock['duration']) < 1e-6, 'Relógio do filme')
    check(sha(P/'roteiro.md') == clock['script_sha256'], 'Roteiro mudou, refaça montagem.py')
    check(sha(INTRO) == APPROVED, 'Master da prévia diferente do aprovado')
    intro = native(INTRO, RATE, 2, 3, FIRST)
    check(chapters[0]['frames']*FRAME == FIRST and
          chapters[0]['sha256'] == read(A/'meter.json')['take_sha256'], 'Valide a abertura')
    voice = np.zeros(n//2, dtype='<i2')
    records = []
    cursor = previous = 0
    for i, ch in enumerate(chapters, 1):
        file = A / (ch['stem'] + '.wav')
        check(ch['index'] == i and ch['frame'] == cursor and ch['lead'] == LEAD
              and abs(ch['start']-cursor/FPS) < 1e-6, f'Posição em {file.name}')
        check(sha(file) == ch['sha256'], f'Locução mudou em {file.name}, refaça montagem.py')
        pcm = native(file, RAW, 1, 2, ch['samples'])
        start = cursor*(RAW//FPS) + ch['lead']
        stop = start + ch['samples']
        cursor += ch['frames']
        check(previous <= start < stop <= cursor*(RAW//FPS), f'Voz fora do capítulo {i}')
        voice[start:stop] = np.frombuffer(pcm, '<i2')
        records.append(dict(index=i, section=ch['stem'], file=file.name,
                            sha256=ch['sha256'], pcm_sha256=digest(pcm),
                            start_sample=start*2, end_sample=stop*2,
                            start_24k=start, end_24k=stop, native_samples=stop-start,
                            start_s=start/RAW, end_s=stop/RAW, gap_before_s=(start-previous)/RAW))
        previous = stop
    check(cursor == clock['frames'], 'Soma dos capítulos')
    return intro, voice, records


# Unidade musical, peso da duração e profundidade em dB. A janela usa
# apenas os dois originais de ORBIS. O final de "out" contém a resolução.
PLAN = {
    2: ('gh',  (24, 27),         (-18.7, -19.3)),
    3: ('daf', (18, 17, 21),     (-18.5, -19.6, -19.1)),
    4: ('bg',  (18, 22),         (-19.9, -19.0)),
    5: ('fedb',(19, 23, 15, 23), (-19.9, -19.9, -20.7, -18.6)),
    6: ('ge',  (22, 22),         (-19.1, -20.0)),
    7: ('afd', (17, 18, 17),     (-18.9, -19.9, -20.1)),
    8: ('bg',  (21, 22),         (-19.7, -18.9)),
    9: ('af',  (16, 19),         (-19.4, -19.4)),
    10:('gbdo',(24, 19, 15, 28), (-18.9, -19.8, -18.4, -18.5)),
}
WINDOWS = {**ref.PHRASES, 'h': (85, .05, 46.8), 'o': (85, 0, 61.85)}
FX_EQ = {
    'zip': 'highpass=f=90,lowpass=f=2050',
    'ping': 'highpass=f=380,lowpass=f=3200',
    'tick': 'highpass=f=200,lowpass=f=3900',
    'beach': 'highpass=f=100,lowpass=f=1780',
    'deep': 'highpass=f=55,lowpass=f=275',
    'dive': 'highpass=f=66,lowpass=f=1270',
}
# Palavras-âncora da montagem. O pico do efeito curto cai na palavra,
# enquanto a ambiência longa nasce em fade a partir dela.
SPOTS = {
    2: [('alfinete', 'tick', -23), ('outro', 'tick', -23),
        ('globo', 'zip', -25), ('navio', 'beach', -26, 8.5)],
    3: [('gelada', 'deep', -25, 9.3), ('rio', 'beach', -26, 7.8)],
    4: [('páginas', 'zip', -25), ('voltou', 'ping', -27)],
    5: [('veleiro', 'beach', -25, 10.), ('rugidores', 'deep', -23, 11.6),
        ('ondas', 'beach', -21.8, 11.9), ('virou o navio', 'zip', -26)],
    6: [('passagem de drake', 'deep', -24, 10.5), ('cem', 'dive', -26)],
    7: [('rei george', 'beach', -25, 7.5), ('ferraz', 'tick', -23)],
    8: [('água do mar', 'dive', -25), ('alfinete', 'tick', -23),
        ('nova marca', 'tick', -23)],
    9: [('esfriou', 'deep', -24, 9.2), ('dois e meio', 'ping', -28)],
    10: [('geórgia', 'tick', -25), ('animais', 'dive', -23),
         ('krill', 'deep', -23.5, 11.8), ('redes', 'deep', -26, 6.5),
         ('mapas apagaram', 'zip', -26)],
}
DIPS = {2: ('zero',), 4: ('travou',), 5: ('desistiu',),
        6: ('cem',), 8: ('dez metros',), 10: ('mapa fosse seu',)}


def pieces(chapters):
    plan = []
    for ch in chapters[1:]:
        i = ch['index']
        keys, weights, levels = PLAN[i]
        t = ch['frame']
        for j, (k, level) in enumerate(zip(keys, levels, strict=True)):
            end = ch['frame'] + round(ch['frames'] * sum(weights[:j+1])/sum(weights))
            plan.append((i, k, level, t*FRAME, end*FRAME))
            t = end
    for j, (i, k, level, a, b) in enumerate(plan):
        left = 0 if not j else 33*FRAME
        right = 0 if j == len(plan)-1 else 33*FRAME
        size = b-a+left+right
        track, x, y = WINDOWS[k]
        space = sample(y)-sample(x)-size
        check(space >= 0, f'Reveja a janela musical {k} do capítulo {i}')
        offset = sample(x) + (space if k == 'o' else round(space*(.19, .51, .79)[j % 3]))
        yield i, k, track, level, a-left, b+right, offset, 2*left, 2*right


def bed(clock, target):
    n = clock['frames']*FRAME
    audio = np.zeros((n-FIRST, 2), dtype='f')
    cache, cues = {}, []
    for i, k, track, level, a, b, off, attack, release in pieces(clock['chapters']):
        file, expected = ref.TRACKS[track]
        if track not in cache:
            source = ref.REF / 'audio' / file
            check(sha(source) == expected, f'Trilha alterada em {file}')
            cache[track] = ref.stem(source, 'highpass=f=36,equalizer=f=1950:t=q:w=.84:g=-3.5')
        x = cache[track][off:off+b-a].copy()
        check(len(x) == b-a and rms(x) > 0, 'Trecho musical vazio')
        dynamics = ref.energy(x)/rms(x)
        ref.envelope(x, np.interp(dynamics, [0,.5,1,1.7,2.6], [1.16,1.10,1,.82,.67]), 43)
        x *= min(target*db(level)/rms(x), .11/np.max(np.abs(x)))
        for y, size in ((x, attack), (x[::-1], release)):
            if size:
                y[:size] *= np.sin(np.linspace(0,np.pi/2,size,dtype='f'))[:,None]
        if a == FIRST:
            ref.fade(x, .52, 0)
        if b == n:
            ref.fade(x, 0, .68)
        audio[a-FIRST:b-FIRST] += x
        cues.append(dict(chapter=i, window=k, music=file, sha256=expected,
                         start_s=a/RATE, end_s=b/RATE, source_s=off/RATE, overlap_s=attack/RATE,
                         rms_dbfs=ref.level(x)))
    return audio, cues


def effects(clock, audio, target):
    assets = read(ref.REF / 'sfx' / 'samples.json')
    cache, spots, dips = {}, [], []
    for ch in clock['chapters'][1:]:
        i = ch['index']
        lo, hi = ch['frame']/FPS, (ch['frame']+ch['frames'])/FPS
        words = [(ref.key(w['text']), w['start']) for w in clock['words'] if lo <= w['start'] < hi]
        names = [w for w, _ in words]

        def locate(phrase):
            match = [ref.key(x) for x in phrase.split()]
            for j, (_, when) in enumerate(words):
                if names[j:j+len(match)] == match:
                    return when
            raise ValueError(f'Âncora ausente no capítulo {i} — {phrase}')

        for phrase in DIPS.get(i, ()):
            t = locate(phrase)
            a, b = sample(t-1.01), sample(t+1.96)
            g = np.ones((b-a, 1), 'f')
            ref.fade(g, .89, 1.2)
            audio[a-FIRST:b-FIRST] *= 1 - .54*g
            dips.append(dict(chapter=i, phrase=phrase, time=t))
        for phrase, asset, level, *span in SPOTS[i]:
            t = locate(phrase)
            meta = assets[asset]
            if asset not in cache:
                file = ref.REF / 'sfx' / (asset+'.wav')
                check(sha(file) == meta['sha256'], f'Efeito alterado em {file.name}')
                cache[asset] = ref.stem(file, FX_EQ[asset])
            a = sample(t) - (0 if span else sample(meta['peak_ms']/1000))
            count = min(len(cache[asset]), sample(span[0]) if span else len(cache[asset]))
            x = cache[asset][:count].copy()
            if len(spots) % 2:
                x = x[:, ::-1]
            x *= min(target*db(level)/rms(x), .056/np.max(np.abs(x)))
            ref.fade(x, 1.01 if span else .0007, 1.27 if span else min(.25, count/RATE*.25))
            check(FIRST <= a < a+count <= FIRST+len(audio), 'Efeito fora do filme')
            audio[a-FIRST:a-FIRST+count] += x
            spots.append(dict(chapter=i, anchor=phrase, at_s=t, asset=asset, sha256=meta['sha256'],
                              relative_db=level, start_s=a/RATE, duration_s=count/RATE))
    return dict(effects=spots, music_dips=dips)


def prepare(clock, voice, records):
    for row in records:
        row['source'] = ref.measure(A / row['file'])
    aim = records[0]['source']['i']
    target = rms(voice[records[0]['start_24k']:records[0]['end_24k']].astype('f')/32768)
    audio, cues = bed(clock, target)
    plan = dict(score=cues, **effects(clock, audio, target))
    for row in records[1:]:
        change = aim-row['source']['i']
        check(abs(change) <= 3, f"Confira o nível da voz de {row['file']}")
        raw = voice[row['start_24k']:row['end_24k']].astype('f')/32768
        x = ref.upsample(raw)*db(change)
        a, b = row['start_sample']-FIRST, row['end_sample']-FIRST
        check(len(x) == b-a, 'Duração mudou no upsampling')
        layer = audio[a:b]
        g = np.interp(ref.energy(x)/target, [0,.38,.9,1.7], [1.18,1.04,.94,.74])
        g[:2] = g[-2:] = 1
        ref.envelope(layer, g)
        row.update(level_db=round(change, 2), premix_voice_dbfs=ref.level(x),
                   premix_bed_dbfs=ref.level(layer), voice_above_bed_db=round(ref.level(x)-ref.level(layer), 2))
        check(row['voice_above_bed_db'] > 15, 'Acompanhamento forte demais')
        layer += x[:, None]
    return audio, plan


def measure(data):
    cmd = ref.FF + ['-i','pipe:0','-af','ebur128=peak=true:framelog=verbose','-f','null','-']
    result = subprocess.run(cmd, input=data, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, check=True)
    summary = result.stderr.decode('utf8','replace').split('Summary:')[-1]
    return {k:float(re.search(token+r'\s+(-?[\d.]+)',summary)[1])
            for k, token in [('i','I:'),('tp','Peak:'),('lra','LRA:')]}


def target_ok(meter):
    return -14.5 <= meter['i'] <= -14.0 and -2.35 <= meter['tp'] <= -1.92


def render(intro, audio):
    gain, ceiling = 4.56, -2.16
    for number in range(1, 5):
        processing = (f'aresample=96000,volume={gain:.5f}dB,'
                      f'alimiter=limit={db(ceiling):.7f}:attack=5:release=78:level=0:latency=1,'
                      'aresample=48000')
        cmd = ref.FF+['-v','error','-f','f32le','-ar','48000','-ac','2','-i','pipe:0',
                     '-af',processing,'-c:a','pcm_s24le','-f','s24le','pipe:1']
        raw = subprocess.run(cmd,input=memoryview(audio).cast('B'),stdout=subprocess.PIPE,check=True).stdout
        check(len(raw) == len(audio)*6, 'Atraso ou corte no limitador')
        master = wav((intro,raw), RATE, 2, 3)
        del raw
        meter = measure(master)
        print('Passagem', number, meter, flush=True)
        if target_ok(meter):
            return master, dict(filters=processing, master_wav=meter, post_intro_gain_db=gain)
        gain += (-14.25-meter['i'])*(FIRST+len(audio))/len(audio)
        ceiling += min(0, -2.12-meter['tp'])
        del master
    raise ValueError('Nível ou pico fora da faixa')


def verify(master, clean, intro, voice, records):
    """Compare a faixa seca inteira e três regiões ativas por capítulo no master."""
    anchors = []
    with wave.open(io.BytesIO(clean)) as src:
        check((src.getnchannels(),src.getframerate(),src.getsampwidth(),src.getnframes()) ==
              (1,RAW,2,len(voice)), 'Formato da voz')
        check(src.readframes(len(voice)) == voice.tobytes(), 'A faixa de voz foi alterada')
    with wave.open(io.BytesIO(master)) as src:
        check((src.getnchannels(),src.getframerate(),src.getsampwidth(),src.getnframes()) ==
              (2,RATE,3,len(voice)*2), 'Formato do master')
        check(src.readframes(FIRST) == intro, 'Abertura com PCM alterado')
        for r in records:
            act = voice[r['start_24k']:r['end_24k']]
            check(sha(A/r['file']) == r['sha256'] and digest(act) == r['pcm_sha256'], 'Locução alterada')
            # Escolhe a janela de 1 s mais ativa no início, no meio e no fim.
            for center in (0, (len(act)-RAW)//2, len(act)-RAW):
                offsets = [center]+[j for j in range(center-RAW*2, center+RAW*2, RAW//6)
                                    if 0 <= j <= len(act)-RAW]
                offset = max(offsets, key=lambda j:rms(act[j:j+RAW].astype('f')))
                x = act[offset:offset+RAW].astype('f8')/32768
                start = r['start_sample']+2*offset
                src.setpos(start-256)
                y = ref.unpack(src.readframes(2*RAW+512))[::2].mean(axis=1)/8388608
                size = 1 << (len(x)+len(y)-1).bit_length()
                c = np.fft.irfft(np.fft.rfft(y,size)*np.fft.rfft(x[::-1],size),size)
                lag = int(c[RAW-1:RAW+256].argmax())-128
                rho = float(np.corrcoef(x,y[128:128+RAW])[0,1])
                check(lag == 0 and rho > .90, (r['file'], start/RATE, lag, rho))
                anchors.append(dict(chapter=r['index'], second=start/RATE,
                                    lag_samples_24k=lag, correlation=round(rho,6)))
    return anchors


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    group = cli.add_mutually_exclusive_group()
    group.add_argument('--teste', action='store_true')
    group.add_argument('--conferir', action='store_true')
    args = cli.parse_args()
    timeline = sha(CLOCK)
    clock = read(CLOCK)
    intro, voice, rows = takes(clock)
    if args.conferir:
        report = read(REPORT)
        master, clean = MASTER.read_bytes(), VOICE.read_bytes()
        check(timeline == report['timeline_sha256'] and digest(master) == report['master_sha256']
              and digest(clean) == report['voice_sha256'], 'Entrega ou relógio mudou')
        stats = measure(master)
        check(target_ok(stats), stats)
        check(stats == report['master_wav'], 'Medição do master mudou')
        print(stats)
    else:
        clean = wav((voice.tobytes(),), RAW, 1, 2)
        audio, plan = prepare(clock, voice, rows)
        print(len(rows), 'capítulos,', len(plan['score']), 'trechos musicais,',
              len(plan['effects']), 'efeitos.', flush=True)
        master, stats = render(intro, audio)
        del audio
        report = dict(master_sha256=digest(master), voice_sha256=digest(clean),
                      sample_rate=RATE, channels=2, bits=24, voice_rate=RAW,
                      master_samples=len(voice)*2, voice_samples=len(voice),
                      video_frames=clock['frames'], duration_s=len(voice)/RAW,
                      preview_sha256=APPROVED, preview_identical_samples=FIRST,
                      preview_identical_seconds=FIRST/RATE, preview_pcm_identical=True,
                      timeline_sha256=timeline, script_sha256=clock['script_sha256'],
                      placed=rows, **stats, **plan)
    anchors = verify(master, clean, intro, voice, rows)
    check(timeline == sha(CLOCK) and APPROVED == sha(INTRO), 'Relógio ou abertura mudou')
    report.update(sync_check=anchors, min_correlation=min(k['correlation'] for k in anchors))
    if not args.conferir and not args.teste:
        doc = json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False)+'\n'
        MASTER.write_bytes(master)
        # A revisão de ASR pode estar lendo uma cópia idêntica desta faixa.
        if not VOICE.is_file() or sha(VOICE) != report['voice_sha256']:
            VOICE.write_bytes(clean)
        check(sha(MASTER) == report['master_sha256'] and sha(VOICE) == report['voice_sha256'],
              'Falha ao gravar as faixas')
        REPORT.write_text(doc, encoding='utf8')
        print(MASTER, VOICE, REPORT)
    print(len(voice)/RAW, 's, abertura idêntica,', len(anchors),
          'janelas sem atraso. Correlação mínima', report['min_correlation'], flush=True)


if __name__ == '__main__':
    main()
