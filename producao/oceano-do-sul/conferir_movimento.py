"""Confere todos os quadros de cada MP4, só com decodificação em CPU.

python -B conferir_movimento.py --prontos    # durante a exportação
python -B conferir_movimento.py              # fechamento de todos os capítulos
python -B conferir_movimento.py 5 6 7        # inspeção parcial

A análise mede alterações visuais acima da faixa de legendas. Movimento
de câmera e cartelas também altera pixels. Não substitui a inspeção artística.
Cada resultado pode ser reutilizado enquanto vídeo, relógio e método forem iguais.
"""
import argparse
import hashlib
import json
import math
import subprocess
from fractions import Fraction
from pathlib import Path

import numpy as np

P = Path(__file__).resolve().parent
MOVIE, REPORT = P/'filme', P/'movimento.json'
FPS, W, H, CROP = 30, 320, 180, 150
METHOD = 1


def read(file):
    return json.loads(file.read_text('utf-8-sig'))


def sha(file):
    with file.open('rb') as src:
        return hashlib.file_digest(src, 'sha256').hexdigest()


def probe(path):
    cmd = ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
           'stream=width,height,avg_frame_rate,nb_frames,start_time,duration', '-of','json',str(path)]
    result = subprocess.check_output(cmd, stderr=subprocess.DEVNULL)
    return json.loads(result)['streams'][0]


def frames(path):
    # Enviar só a luminância ao Python. Sem duplicar, descartar ou interpolar quadros.
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-threads', '2',
           '-filter_threads', '1', '-hwaccel', 'none', '-i', str(path),
           '-map', '0:v:0', '-an', '-sn', '-dn',
           '-vf', f'extractplanes=y,scale={W}:{H}:flags=bilinear,format=gray',
           '-fps_mode', 'passthrough', '-threads', '1', '-f', 'rawvideo', 'pipe:1']
    with subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W*H*16) as job:
        while True:
            block = job.stdout.read(W*H*16)
            if not block:
                break
            if len(block) % (W*H):
                raise ValueError('Quadro truncado')
            yield from np.frombuffer(block, np.uint8).reshape(-1, H, W)
        if job.wait():
            raise ValueError('Falha de decodificação')


def ease(lo, hi, t):
    x = np.clip((t-lo)/(hi-lo), 0, 1)
    return x*x*(3-2*x)


def fade_error(seq, entering):
    # Mesmo intervalo e interpolação de motor/motor.js. Mede a distância
    # à cor de cobertura, sem assumir que a cena sob a transição é branca.
    x = np.asarray(seq, dtype='f')
    if entering:
        time = np.arange(len(x))/FPS
        expected = ease(.01, .36, time)
        cover = x[0]
    else:
        time = (np.arange(len(x))-len(x))/FPS
        expected = 1.-ease(-.53, -.04, time)
        cover = x[-1]
    contrast = np.mean(abs(x-cover), axis=(1,2))
    amp = max(contrast[0], contrast[-1])
    actual = contrast/max(.1, float(amp))
    error = np.max(abs(actual-expected))
    ok = (cover.std() < 1.5 and 10 < cover.mean() < 36 and amp > 3 and
          error <= (.22 if entering else .10))
    return bool(ok), round(float(error), 3)


def scan(path, chapter, clock):
    n = chapter['frames']
    if round(clock['duration']*FPS) != n:
        raise ValueError('Os relógios global e local divergem')
    start = math.ceil(clock['words'][0]['start']*FPS)
    stop = math.ceil(clock['words'][-1]['end']*FPS)
    hold = math.ceil(clock['cues'][-1]['end']*FPS-1e-7)
    fade = math.ceil(n-.53*FPS)
    if not 0 <= start < stop <= hold < fade < n:
        raise ValueError('Limites de fala, pausa e escurecimento inconsistentes')
    first, last, alerts = [], [], []
    anchor = frozen = None
    count = longest = max_delta = 0
    run = start
    hold_changed = 0

    def close(stop_at):
        nonlocal longest
        span = stop_at-run
        longest = max(longest, span)
        if span >= 2*FPS:
            alerts.append([round(run/FPS,3), round(stop_at/FPS,3)])

    for j, image in enumerate(frames(path)):
        count += 1
        if j <= 11:
            first.append(image)
        if j >= fade-1:
            last.append(image)
        if start <= j < stop:
            # Comparar também com o início do intervalo, para que um movimento
            # muito lento se acumule em vez de ser confundido com congelamento.
            region = image[:CROP]
            if anchor is None:
                anchor = region.astype('i2')
            elif np.count_nonzero(abs(region-anchor) >= 8) >= 12:
                close(j)
                run = j
                anchor[:] = region
        if hold <= j < fade:
            if frozen is None:
                frozen = image.astype('i2')
            diff = abs(image-frozen)
            max_delta = max(max_delta, float(diff.mean()))
            hold_changed = max(hold_changed, int(np.count_nonzero(diff >= 8)))
    if count != n:
        raise ValueError(f'{count} quadros decodificados, esperados {n}')
    close(stop)
    a, ea = fade_error(first, True)
    b, eb = fade_error(last, False)
    pause = (fade-hold)/FPS
    ok = a and b and 1.5 <= pause <= 2 and max_delta < .55 and hold_changed <= 80 and not alerts
    return dict(quadros=count, maior_parada_s=round(longest/FPS,3), paradas_locais_s=alerts,
                pausa_s=round(pause,3), pausa_delta_medio_max=round(max_delta,3),
                pausa_pixels_max=hold_changed, entrada=a, saida=b, erro_fades=[ea,eb], ok=ok)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('capitulos', nargs='*', type=int, choices=range(1,11))
    cli.add_argument('--prontos', action='store_true', help='Pular MP4s que ainda estão renderizando')
    cli.add_argument('--refazer', action='store_true', help='Decodificar novamente inclusive os verificados')
    args = cli.parse_args()
    timeline = read(MOVIE/'tempo.json')
    chapters = timeline['chapters']
    before = read(REPORT) if REPORT.is_file() else {}
    saved = {c['capitulo']:c for c in before.get('capitulos', [])} if before.get('metodo') == METHOD else {}
    results, problems, missing = [], [], []
    for ch in chapters:
        i = ch['index']
        folder = MOVIE/f'{i:02d}'
        path, timing, log = folder/'mudo.mp4', folder/'tempo.json', folder/'mudo.json'
        selected = not args.capitulos or i in args.capitulos
        if not path.is_file() or (args.prontos and
                (not log.is_file() or read(log)['bytes'] != path.stat().st_size)):
            missing.append(i)
            continue
        try:
            src = probe(path)
            mark = path.stat()
            if (int(src['nb_frames']) != ch['frames'] or Fraction(src['avg_frame_rate']) != FPS or
                    float(src['start_time']) != 0 or abs(float(src['duration'])-ch['frames']/FPS) > .001):
                raise ValueError('Relógio do vídeo incompatível')
            hashes = {'video_sha256':sha(path), 'tempo_sha256':sha(timing)}
            cached = saved.get(i, {})
            if all(cached.get(k) == v for k,v in hashes.items()) and not (args.refazer and selected):
                row = cached
            elif selected:
                print(f'{i:02d} · verificando {ch["frames"]} quadros', flush=True)
                row = dict(capitulo=i, **hashes, **scan(path, ch, read(timing)))
                if path.stat().st_mtime_ns != mark.st_mtime_ns or sha(timing) != hashes['tempo_sha256']:
                    raise ValueError('O capítulo mudou durante o teste')
            else:
                missing.append(i)
                continue
            results.append(row)
            if selected:
                print(f'{i:02d}', {k:v for k,v in row.items() if 'sha256' not in k}, flush=True)
            if not row['ok']:
                problems.append(i)
        except (ValueError, subprocess.CalledProcessError, KeyError, IndexError) as err:
            print(f'{i:02d} · falha de leitura ou validação — {err}', flush=True)
            problems.append(i)
    report = dict(metodo=METHOD, fps=FPS, escala=[W,H], altura_sem_legendas=CROP,
                  criterio='Parada visual de 60 quadros na fala. Movimento reinicia ao variar 8 níveis de luminância em 12 pixels.',
                  quadros_verificados=sum(row['quadros'] for row in results),
                  pendentes=missing, rever=problems, completo=not missing and not problems, capitulos=results)
    REPORT.write_text(json.dumps(report, indent=2, ensure_ascii=False, allow_nan=False)+'\n',encoding='utf8')
    print('Verificados', report['quadros_verificados'], 'quadros. Pendentes', missing, 'Rever', problems)
    return int(bool(problems or (not args.prontos and set(missing).intersection(args.capitulos or range(1,11)))))


if __name__ == '__main__':
    raise SystemExit(main())
