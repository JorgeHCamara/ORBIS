"""Entregas do filme O oceano que os mapas apagaram. Requer Python, FFmpeg e ffprobe.

python -B entregar.py --segments 1-3,5    # preparar capítulos já renderizados
python -B entregar.py                     # completar, montar e verificar as três cópias
python -B entregar.py --verify            # auditar as cópias existentes, sem escrever
python -B entregar.py --encoder libx264   # opção sem NVENC

A pasta filme/.entregar contém apenas derivados recuperáveis, sem áudio.
Mudanças de fonte, parâmetros ou codificador invalidam os segmentos correspondentes.
O AAC só entra na última montagem, de uma vez, sem cortes nem recompressão.
"""
import argparse
import os
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path

ORIGINAL = Path(__file__).resolve().parent / 'filme'
D = ORIGINAL/'retomada' if os.environ.get('ORBIS_REVIEW_DIR') == 'retomada' else ORIGINAL

def base(i):
    # Na revisão da frase do capítulo 2, os outros nove capítulos ficam intactos.
    return D if i == 2 else ORIGINAL

def cache(i, enc):
    return base(i)/'.entregar'/enc/f'{i:02d}'
CLOCK, SOUND, REPORT = D/'tempo.json', D/'revisao.m4a', D/'controle.json'
CACHE = D/'.entregar'
FPS = 30
MAX_MOBILE = 200_000_000
SIZES = {'4k': (3840, 2160), '1080p': (1920, 1080), 'celular': (1280, 720)}
PREFIX = 'orbis_oceano_do_sul_'
TIMESCALE = ['-video_track_timescale', '30000', '-movie_timescale', '30000']
# A matriz e as primárias já são BT.709. O Chrome sinaliza transferência sRGB
# e faixa completa. Só os derivados recebem conversão de faixa e transferência.
FILTER = (
    '[0:v]scale=1920:1080:flags=lanczos+accurate_rnd:in_range=pc:out_range=tv:'
    'in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p,'
    'zscale=matrixin=bt709:primariesin=bt709:transferin=iec61966-2-1:rangein=limited:'
    'matrix=bt709:primaries=bt709:transfer=bt709:range=limited:dither=ordered,'
    'split=2[hd][proxy];[proxy]scale=1280:720:flags=lanczos:in_range=tv:out_range=tv[mobile]'
)


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def digest(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(4*1024*1024), b''):
            h.update(chunk)
    return h.hexdigest()


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def write(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False)+'\n', encoding='utf-8')


def ff(*args, capture=False):
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-y', *args]
    return subprocess.run(cmd, check=True, stdout=subprocess.PIPE if capture else None).stdout


def probe(path, *args):
    cmd = ['ffprobe', '-v', 'error', '-of', 'json', *args, path]
    return json.loads(subprocess.check_output(cmd))


def streams(path):
    return probe(path, '-show_streams', '-show_data_hash', 'sha256')['streams']


def timing():
    clock = read(CLOCK)
    parts = clock['chapters']
    require(len(parts) == 10, 'Faltam capítulos no relógio')
    count = 0
    for i, p in enumerate(parts, 1):
        require(p['index'] == i and p['frame'] == count and p['frames'] > 0
                and abs(p['start'] - count/FPS) < .00001, f'Relógio inválido no capítulo {i}')
        count += p['frames']
    require(clock['frames'] == count and abs(clock['duration'] - count/FPS) < .00001,
            'Duração total incompatível com os capítulos')
    return parts, count


def video(v, frames, key, file):
    orig = key == '4k'
    require((v['width'], v['height']) == SIZES[key] and v['codec_name'] == 'h264'
            and v['pix_fmt'] in (('yuvj420p', 'yuv420p') if orig else ('yuv420p',))
            and v['time_base'] == '1/30000' and int(v['nb_frames']) == frames
            and v['avg_frame_rate'] == v['r_frame_rate'] == '30/1'
            and v['start_pts'] == 0 and v['duration_ts'] == frames*1000,
            f'Vídeo fora do formato em {file} ({frames} quadros esperados). {v}')
    require(v.get('color_range') == ('pc' if orig else 'tv')
            and v.get('color_transfer') == ('iec61966-2-1' if orig else 'bt709')
            and v.get('color_space') == v.get('color_primaries') == 'bt709',
            f'Cor incompatível em {file}. {v}')


def silent(path, frames, key):
    v, = streams(path)
    video(v, frames, key, path)
    return v['extradata_hash']


def track_audio(a, frames):
    require(a['codec_name'] == 'aac' and a['profile'] == 'LC'
            and int(a['sample_rate']) == 48000 and a['channels'] == 2
            and a['time_base'] == '1/48000' and a['start_pts'] == 0
            and a['duration_ts'] == frames*1600, f'AAC incompatível com o relógio. {a}')


def aac_hash(path):
    result = ff('-i', path, '-map', '0:a:0', '-c:a', 'copy',
                '-f', 'hash', '-hash', 'sha256', '-', capture=True)
    return result.decode('ascii').strip().split('=')[-1]


def options(enc, mobile):
    # Teto de 2,45 Mbit/s de vídeo. Reservam-se ainda o AAC, o contêiner
    # e uma janela de controle por capítulo. O tamanho real é validado no fim.
    opts = ['-c:v', enc, '-pix_fmt', 'yuv420p', '-profile:v', 'high',
            '-fps_mode', 'passthrough', '-g', '90', '-bf', '2',
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
            '-color_range', 'tv', *TIMESCALE]
    if enc == 'h264_nvenc':
        opts += ['-preset', 'p5', '-tune', 'hq', '-rc', 'vbr', '-multipass', 'qres',
                 '-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '20',
                 '-b:v', '2250k' if mobile else '12500k', '-cq', '19' if mobile else '16']
    else:
        opts += ['-preset', 'veryfast', '-threads', '4', '-crf', '19' if mobile else '16']
    return [*opts, '-maxrate', '2450k' if mobile else '24500k',
            '-bufsize', '3600k' if mobile else '36000k']


def encode(src, pair, enc, frames):
    ff('-threads', '6', '-err_detect', 'explode', '-i', src,
       '-filter_complex_threads', '6', '-filter_complex', FILTER,
       '-map', '[hd]', '-an', *options(enc, False), pair[0],
       '-map', '[mobile]', '-an', *options(enc, True), pair[1])
    silent(pair[0], frames, '1080p')
    silent(pair[1], frames, 'celular')


def segment(src, p, enc, fingerprint):
    i, frames = p['index'], p['frames']
    # Um marcador só é publicado depois da validação dos dois arquivos.
    dest = cache(i, enc)
    dest.mkdir(parents=True, exist_ok=True)
    files = (dest/'1080p.mp4', dest/'celular.mp4')
    marker = dest/'ok.json'
    settings = [FILTER, options(enc, False), options(enc, True)]
    tag = dict(source=fingerprint, frames=frames, settings=settings)
    if marker.exists() and all(f.is_file() for f in files):
        try:
            if read(marker) == dict(tag, hashes=[digest(f) for f in files]):
                print(f'{i:02d} cache {enc}', flush=True)
                return files
        except ValueError:
            pass
    print(f'{i:02d} {enc} · {frames} quadros', flush=True)
    with tempfile.TemporaryDirectory(prefix='parte-', dir=dest) as work:
        tmp = Path(work)
        pair = [tmp/f.name for f in files]
        encode(src, pair, enc, frames)
        require(digest(src) == fingerprint, f'Fonte modificada durante a conversão de {src}')
        write(tmp/marker.name, dict(tag, hashes=[digest(f) for f in pair]))
        for f in (*files, marker):
            (tmp/f.name).replace(f)
    return files


def prepare(parts, method):
    items = []
    for p in parts:
        src = base(p['index'])/f"{p['index']:02d}"/'mudo.mp4'
        silent(src, p['frames'], '4k')
        items.append((src, p, digest(src)))
    encoders = ['h264_nvenc', 'libx264'] if method == 'auto' else [method]
    for enc in encoders:
        try:
            # Um único codificador por conjunto evita variações de SPS entre capítulos.
            pairs = [segment(src, p, enc, fp) for src, p, fp in items]
            return enc, {'4k': [src for src, _, _ in items],
                         '1080p': [hd for hd, _ in pairs],
                         'celular': [mobile for _, mobile in pairs]}
        except subprocess.CalledProcessError:
            if method != 'auto' or enc != 'h264_nvenc':
                raise
            print('Falha de NVENC. Tentando o conjunto com libx264.', flush=True)

def concat(parts, paths, key, target, sound):
    headers = {silent(f, p['frames'], key) for p, f in zip(parts, paths)}
    require(len(paths) == len(parts) and len(headers) == 1,
            f'Parâmetros H.264 incompatíveis entre os capítulos de {key}')
    # Duração pelo relógio de quadros, não pela duração arredondada do contêiner.
    listing = target.with_suffix('.ffconcat')
    lines = ['ffconcat version 1.0']
    for p, f in zip(parts, paths):
        name = f.resolve().as_posix().replace("'", "'\\''")
        lines += [f"file '{name}'", f"duration {p['frames']/FPS:.9f}"]
    listing.write_text('\n'.join(lines)+'\n', encoding='utf-8')
    ff('-f', 'concat', '-safe', '0', '-auto_convert', '0', '-i', listing,
       '-i', sound, '-map', '0:v:0', '-map', '1:a:0', '-map_metadata', '-1',
       '-c:v', 'copy', '-c:a', 'copy', '-copytb', '1', *TIMESCALE, '-moov_size', '2097152',
       '-metadata', 'title=ORBIS | O oceano que os mapas apagaram',
       '-metadata', 'artist=ORBIS', '-metadata:s:a:0', 'language=por', target)


def packets(path, frames, starts, hashes=False):
    # O PTS pode chegar fora de ordem com quadros B. O DTS deve ser crescente.
    params = ['-select_streams', 'v:0', '-show_packets', '-show_entries',
              'packet=pts,dts,duration,flags,data_hash']
    if hashes:
        params += ['-show_data_hash', 'sha256']
    data = probe(path, *params)['packets']
    require(len(data) == frames and sorted(q['pts'] for q in data) == list(range(0, frames*1000, 1000)),
            f'Falha na sequência de apresentação em {path}')
    require(all(q['duration'] == 1000 and q['dts'] == i*1000 + data[0]['dts']
                for i, q in enumerate(data)), f'Falha no relógio de decodificação em {path}')
    keys = {q['pts']//1000 for q in data if 'K' in q['flags']}
    require(set(starts) <= keys, f'Capítulo sem quadro-chave em {path}')
    return len(keys), [q['data_hash'] for q in data] if hashes else []


def decode(file, frames, hardware=False):
    tail = ['-err_detect', 'explode', '-i', file, '-map', '0:v:0', '-map', '0:a:0',
            '-fps_mode', 'passthrough', '-progress', 'pipe:1', '-nostats', '-f', 'null', '-']
    if hardware:
        try:
            status = ff('-threads', '2', '-hwaccel', 'cuda', '-hwaccel_output_format', 'cuda',
                        *tail, capture=True)
        except subprocess.CalledProcessError:
            # A conferência também deve funcionar sem o decodificador de hardware.
            print('Repetindo a leitura integral na CPU.', flush=True)
            return decode(file, frames)
    else:
        status = ff('-threads', '6', *tail, capture=True)
    counters = dict(line.split('=', 1) for line in status.decode().splitlines() if '=' in line)
    require(counters.get('progress') == 'end' and int(counters['frame']) == frames,
            f'Decodificação incompleta em {file}')


def verify(folder, parts, frames, sound, encoder):
    audio, = streams(sound)
    track_audio(audio, frames)
    expected = aac_hash(sound)
    report = dict(quadros=frames, fps=FPS, duracao_s=frames/FPS, encoder_derivados=encoder,
                  tempo_sha256=digest(CLOCK), revisao_m4a_sha256=digest(sound),
                  aac_sha256=expected, capitulos=[], entregas=[])
    original = []
    for p in parts:
        src = base(p['index'])/f"{p['index']:02d}"/'mudo.mp4'
        silent(src, p['frames'], '4k')
        keys, hashes = packets(src, p['frames'], [0], True)
        original.extend(hashes)
        report['capitulos'].append(dict(index=p['index'], title=p['title'], frame=p['frame'],
                                         frames=p['frames'], keyframes=keys, sha256=digest(src)))
    for key in SIZES:
        path = folder/(PREFIX+key+'.mp4')
        print(f'Conferência integral de {path.name}', flush=True)
        v, a = streams(path)
        video(v, frames, key, path)
        track_audio(a, frames)
        require(a['nb_frames'] == audio['nb_frames'] and a['extradata_hash'] == audio['extradata_hash']
                and aac_hash(path) == expected, f'O AAC diverge da revisão em {path}')
        keys, hashes = packets(path, frames, [p['frame'] for p in parts], key == '4k')
        if key == '4k':
            require(hashes == original, 'Os pacotes do 4K não coincidem com os originais')
            report['pacotes_4k_identicos'] = len(hashes)
        size = path.stat().st_size
        require(key != 'celular' or size < MAX_MOBILE, 'A cópia de celular atingiu 200 MB')
        decode(path, frames, encoder == 'h264_nvenc')
        report['entregas'].append(dict(file=path.name, bytes=size, sha256=digest(path),
            width=v['width'], height=v['height'], frames=frames, fps=v['avg_frame_rate'],
            video_codec=v['codec_name'], video_s=float(v['duration']), time_base=v['time_base'],
            start_pts=v['start_pts'], pixel_format=v['pix_fmt'], color_range=v['color_range'],
            color_space=v['color_space'], color_transfer=v['color_transfer'],
            primaries=v['color_primaries'], keyframes=keys, audio_codec=a['codec_name'],
            audio_s=float(a['duration']), audio_start_pts=a['start_pts'], sample_rate=int(a['sample_rate']),
            channels=a['channels'], audio_bps=int(a['bit_rate']), aac_sha256=expected,
            decodificacao_integral=True))
        print(f'OK · {size/1e6:.2f} MB', flush=True)
    return report


def select(parts, spec):
    chosen = set()
    for item in spec.split(','):
        a, _, b = item.partition('-')
        start, end = int(a), int(b or a)
        require(1 <= start <= end <= len(parts), 'Intervalo inválido')
        chosen.update(range(start, end+1))
    return [p for p in parts if p['index'] in chosen]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--segments', metavar='1-3,5', help='Preparar apenas os capítulos escolhidos')
    group.add_argument('--verify', action='store_true', help='Verificar os arquivos já entregues')
    parser.add_argument('--encoder', choices=['auto', 'h264_nvenc', 'libx264'], default='auto')
    args = parser.parse_args()
    stamp = digest(CLOCK)
    parts, frames = timing()
    if args.verify:
        saved = read(REPORT)
        require(verify(D, parts, frames, SOUND, saved['encoder_derivados']) == saved,
                'A auditoria atual não coincide com controle.json')
        return
    if args.segments is not None:
        prepare(select(parts, args.segments), args.encoder)
        return
    audio, = streams(SOUND)
    track_audio(audio, frames)
    sound_id = digest(SOUND)
    encoder, sets = prepare(parts, args.encoder)
    # Os três MP4 são montados e testados antes de substituir a entrega anterior.
    with tempfile.TemporaryDirectory(prefix='montagem-', dir=D) as work:
        tmp = Path(work)
        for key, paths in sets.items():
            concat(parts, paths, key, tmp/(PREFIX+key+'.mp4'), SOUND)
        report = verify(tmp, parts, frames, SOUND, encoder)
        require(digest(CLOCK) == stamp and digest(SOUND) == sound_id, 'Relógio ou revisão alterados')
        for chapter, clip in zip(report['capitulos'], sets['1080p']):
            marker = read(clip.parent/'ok.json')
            require(marker['source'] == chapter['sha256'],
                    f"Fonte do capítulo {chapter['index']} mudou durante a montagem")
        write(tmp/REPORT.name, report)
        for row in report['entregas']:
            (tmp/row['file']).replace(D/row['file'])
        (tmp/REPORT.name).replace(REPORT)
    print(REPORT, flush=True)


if __name__ == '__main__':
    main()

