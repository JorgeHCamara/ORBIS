"""Prévia de O oceano que os mapas apagaram.

python -B tempo.py
python -B finalizar.py             # após renderizar previa/mudo.mp4
python -B finalizar.py --verify    # somente leitura

Usa o mix local de amapa/previa_v2 e as verificações de amapa/full.
Não gera locução, música ou efeitos novos.
"""
import argparse
import json
import tempfile
import wave
from pathlib import Path

import numpy as np

from tempo import (AUDIO, CLOCK, FPS, LEAD, PREFIX, PREVIEW, RATE, SRT, TAIL, TAKE,
                   captions, read, timing)
from amapa.full import finalizar as qc
from amapa.previa_v2.audio import mix

SILENT = PREVIEW / 'mudo.mp4'
HD = PREVIEW / (PREFIX + '1080p.mp4')
MOBILE = PREVIEW / (PREFIX + 'celular.mp4')
SHEET = PREVIEW / 'quadros.jpg'
REPORT = PREVIEW / 'controle.json'
MASTER = AUDIO / 'master.wav'
METER = AUDIO / 'meter.json'
MAX_BYTES = 30 * 1024**2
SAMPLES = mix.RATE // FPS
SCORE_SHA = 'a655992567fd6190bb13b86d1fb3d9143c725212816ca5ee508f0f2aaec09a47'


def check_clock():
    t = read(CLOCK)
    if t != timing() or SRT.read_text('utf-8-sig') != captions(t):
        raise ValueError('Relógio ou SRT desatualizado. Execute tempo.py e refaça o vídeo.')
    return t, round(t['duration'] * FPS)


def check_source(frames):
    streams = qc.probe(SILENT, '-show_streams')['streams']
    v = streams[0]
    # O WebCodecs pode registrar a duração do último quadro em microssegundos.
    if (len(streams) != 1 or v['codec_name'] != 'h264'
            or v['pix_fmt'] not in ('yuv420p', 'yuvj420p')
            or (v['width'], v['height']) != (1920, 1080)
            or int(v['nb_frames']) != frames or v['start_pts'] != 0
            or abs(float(v['duration']) - frames/FPS) > .001):
        raise ValueError(f'Confira previa/mudo.mp4, esperados {frames} quadros a 30 fps. {v}')


def premix(t, frames):
    n = frames * SAMPLES
    offset = LEAD * (mix.RATE // RATE)
    voice = mix.read_audio(TAKE, 'aresample=48000,pan=stereo|c0=c0|c1=c0')
    with wave.open(str(TAKE)) as raw:
        count = raw.getnframes()
    stop = offset + len(voice)
    if len(voice) != count * 2 or n-stop < TAIL * mix.RATE // RATE:
        raise ValueError('A duração da locução ou da cauda mudou')
    dialogue = np.zeros((n, 2), dtype='f')
    dialogue[offset:stop] = voice
    level = mix.rms(voice)
    if not level > 0:
        raise ValueError('Locução silenciosa')
    start = [sentence['start'] for sentence in t['sentences']]
    times = dict(edicao=start[3], agua=start[4], praia=start[6],
                 troca=start[8], distancia=start[9])

    # Trilha original ORBIS 011, a mesma usada em Amapá. O crescendo acompanha
    # a troca dos mapas. Só os acompanhamentos recebem a automação de volume.
    if qc.digest(mix.MUSIC) != SCORE_SHA:
        raise ValueError('Trilha local diferente da usada em Amapá')
    bed, music_offset, joins = mix.music_bed(n, times['troca'])
    bed *= level * mix.db(-17.5) / mix.rms(bed)
    speech = np.sqrt(np.mean(dialogue[:, 0].reshape(frames, SAMPLES)**2, axis=1)) / level
    dynamics = np.sqrt(np.mean(bed.reshape(frames, -1)**2, axis=1)) / mix.rms(bed)
    gain = np.interp(speech, [0, .38, .9, 1.7], [1.22, 1.05, .94, .76])
    gain *= np.interp(dynamics, [0, .5, 1, 1.7, 2.6], [1.38, 1.22, 1, .84, .71])
    window = np.hanning(25)
    gain = np.convolve(np.pad(gain, 12, mode='edge'), window/window.sum(), 'valid')
    bed *= np.interp(np.arange(n) / SAMPLES, np.arange(frames)+.5, gain).astype('f')[:, None]
    bed *= mix.curve([(0, 0), (.55, 1), (times['edicao'], 1),
                      (times['agua'], .73), (times['praia'], .94),
                      (times['troca'], 1), (times['distancia'], .82),
                      (stop/mix.RATE, .95), (t['duration'], 0)], n)

    assets = read(mix.SFX / 'samples.json')
    effects = np.zeros_like(dialogue)
    cues = []

    def effect(asset, scene, relative_db, *, flip=False):
        file = mix.SFX / (asset + '.wav')
        if qc.digest(file) != assets[asset]['sha256']:
            raise ValueError(f'Amostra alterada em {file}')
        water = asset == 'beach'
        wav = mix.read_audio(file, 'highpass=f=100,lowpass=f=1650' if water
                             else 'highpass=f=80,lowpass=f=2050')
        lead = .4 if water else assets[asset]['peak_ms'] / 1000
        first = mix.seconds(times[scene]-lead)
        last = min(first + len(wav), mix.seconds(times['troca']) if water else n)
        wav = wav[:last-first]
        if flip:
            wav = wav[:, ::-1]
        length = len(wav) / mix.RATE
        attack, release = (1.05, 1.35) if water else (.03, .25)
        env = mix.curve([(0, 0), (attack, 1), (length-release, 1), (length, 0)], len(wav))
        amount = level * mix.db(relative_db) / mix.rms(wav)
        effects[first:last] += wav * env * amount
        cues.append(dict(asset=asset, scene=scene, seconds=times[scene],
                         start_s=first/mix.RATE, duration_s=length, relative_db=relative_db))

    effect('zip', 'edicao', -24)
    effect('beach', 'praia', -23)
    effect('zip', 'troca', -25, flip=True)
    report = dict(duration_s=t['duration'], video_frames=frames, sample_rate=mix.RATE,
                  channels=2, take_sha256=qc.digest(TAKE), take_duration_s=count/RATE,
                  take_samples_24k=count, voice_offset_samples=offset,
                  uncut_samples_48k=len(voice), extra_tail_samples=n-stop,
                  original_music=mix.MUSIC.name, music_offset_s=music_offset,
                  music_sha256=SCORE_SHA, music_crossfades_s=joins, cues=cues,
                  timeline_sha256=qc.digest(CLOCK), scene_times_s=times,
                  premix_rms_dbfs=dict(voice=mix.dbfs(voice), music=mix.dbfs(bed),
                                       effects=mix.dbfs(effects)))
    # A referência de sincronismo do mix começa no zero do vídeo.
    return dialogue + bed + effects, report, dialogue[:stop]


def master_audio(folder, t, frames):
    # Redirecionar todos os destinos do módulo antes de chamar o renderizador.
    # O módulo é usado somente por este processo e o projeto Amapá fica intacto.
    mix.TAKE, mix.MASTER, mix.METER = TAKE, folder / MASTER.name, folder / METER.name
    mix.render(*premix(t, frames))


def export(folder, duration):
    hd, mobile = folder / HD.name, folder / MOBILE.name
    common = ['-i', folder / MASTER.name, '-map', '0:v:0', '-map', '1:a:0']
    options = ['-video_track_timescale', '30000', '-movflags', '+faststart',
               '-metadata', 'title=ORBIS | O oceano que os mapas apagaram',
               '-metadata', 'artist=ORBIS', '-metadata:s:a:0', 'language=por']
    qc.run('-i', SILENT, *common, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k',
           *options, hd)
    # Reservar margem para o áudio, o contêiner e a janela de controle de taxa.
    limit = min(4000, int(.92 * MAX_BYTES * 8 / duration / 1000) - 160)
    qc.run('-threads', '3', '-err_detect', 'explode', '-i', hd, *common,
           '-vf', 'scale=1280:720:flags=lanczos:out_range=tv:out_color_matrix=bt709',
           '-colorspace', 'bt709', '-color_range', 'tv', '-color_primaries', 'bt709',
           '-fps_mode', 'passthrough',
           '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '4', '-crf', '19',
           '-maxrate', f'{limit}k', '-bufsize', f'{limit}k', '-pix_fmt', 'yuv420p',
           '-c:a', 'aac', '-b:a', '160k', *options, mobile)


def sheet_frames(t):
    # Uma amostra por bloco de legenda no centro da fala.
    return [round((s['start'] + s['end']) * FPS / 2) for s in t['cues']]


def make_sheet(folder, t):
    picks = sheet_frames(t)
    select = '+'.join(f'eq(n,{i})' for i in picks)
    filters = (f"select='{select}',scale=480:270:flags=lanczos,"
               f"tile=4x{(len(picks)+3)//4}:margin=4:padding=4:color=0x081525")
    qc.run('-threads', '3', '-err_detect', 'explode', '-i', folder / HD.name,
           '-vf', filters, '-frames:v', '1', '-q:v', '2', '-update', '1', folder / SHEET.name)


def video_info(file, frames, width, height):
    # No HD, preservar o H.264 original do WebCodecs, inclusive a sinalização
    # de faixa completa. O celular usa a faixa de vídeo convencional.
    v, a = qc.probe(file, '-show_streams')['streams']
    allowed = ('yuv420p', 'yuvj420p') if width == 1920 else ('yuv420p',)
    assert v['pix_fmt'] in allowed
    assert (v['codec_name'], v['width'], v['height']) == ('h264', width, height)
    assert v['time_base'] == '1/30000' and v['avg_frame_rate'] == v['r_frame_rate'] == '30/1'
    assert int(v['nb_frames']) == frames and v['duration_ts'] == frames*1000
    assert a['start_pts'] == v['start_pts'] == 0
    assert (a['codec_name'], int(a['sample_rate']), a['channels']) == ('aac', 48000, 2)
    assert abs(float(a['duration']) - frames/FPS) < .023
    size = file.stat().st_size
    return dict(file=file.name, bytes=size, size_MiB=round(size/1048576, 2),
                frames=frames, width=width, height=height, video=float(v['duration']),
                audio=float(a['duration']), fps=v['avg_frame_rate'], codec=v['codec_name'],
                color_space=v.get('color_space'), color_range=v.get('color_range'),
                pixel_format=v['pix_fmt'], audio_codec=a['codec_name'],
                sample_rate=int(a['sample_rate']), channels=a['channels'])


def verify(folder, audio_folder, t, frames):
    meter = read(audio_folder / METER.name)
    master = audio_folder / MASTER.name
    with wave.open(str(master)) as w:
        assert (w.getnchannels(), w.getsampwidth(), w.getframerate()) == (2, 3, 48000)
        assert w.getnframes() == frames*SAMPLES == meter['master_samples']
    with wave.open(str(TAKE)) as w:
        assert w.getnframes()*2 == meter['uncut_samples_48k']
    assert meter['voice_offset_samples'] == LEAD*2
    assert meter['extra_tail_samples'] >= TAIL * mix.RATE // RATE
    hold = t['duration'] - .53 - t['cues'][-1]['end']
    assert 1.5 <= hold <= 2, f'Pausa final fora do intervalo de leitura: {hold:.3f} s'
    assert meter['timeline_sha256'] == qc.digest(CLOCK)
    assert meter['take_sha256'] == qc.digest(TAKE)
    assert meter['master_sha256'] == qc.digest(master)
    assert all(abs(p['lag_samples']) <= 1 for p in meter['sync_check'])
    assert (folder / MOBILE.name).stat().st_size < MAX_BYTES
    images = qc.probe(folder / SHEET.name, '-show_streams')['streams']
    assert images[0]['width'] == 4*480+5*4 and images[0]['height'] == 6*270+7*4
    report = dict(quadros=frames, duracao_s=t['duration'], legendas=len(t['cues']),
                  palavras=len(t['words']), voz_integral_s=meter['take_duration_s'],
                  entrada_s=LEAD/RATE, cauda_s=meter['extra_tail_samples']/mix.RATE,
                  mapa_final_imovel_s=round(hold, 3),
                  master=meter['master_wav'], atraso=meter['sync_check'],
                  amostras=sheet_frames(t), srt_sha256=qc.digest(SRT),
                  timeline_sha256=qc.digest(CLOCK), master_sha256=meter['master_sha256'],
                  entregas=[])
    for dest, width, height in [(HD, 1920, 1080), (MOBILE, 1280, 720)]:
        file = folder / dest.name
        info = video_info(file, frames, width, height)
        info['keyframes'] = qc.check_packets(file, frames, [0])
        stats = qc.loudness(file, decode_video=True)
        assert stats['tp'] < 0 and abs(stats['i']-meter['master_wav']['i']) < 1, stats
        info.update(volume=stats, sha256=qc.digest(file))
        print(info, flush=True)
        report['entregas'].append(info)
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--verify', action='store_true', help='Conferir os arquivos existentes')
    args = parser.parse_args()
    t, frames = check_clock()
    if args.verify:
        result = verify(PREVIEW, AUDIO, t, frames)
        if result != read(REPORT):
            raise ValueError('As entregas atuais diferem de controle.json')
        return
    check_source(frames)
    # A entrega anterior continua disponível até a validação de ambos os MP4.
    with tempfile.TemporaryDirectory(prefix='export-', dir=PREVIEW) as work:
        folder = Path(work)
        master_audio(folder, t, frames)
        export(folder, t['duration'])
        make_sheet(folder, t)
        report = verify(folder, folder, t, frames)
        (folder / REPORT.name).write_text(json.dumps(report, indent=2, ensure_ascii=False)
                                         + '\n', encoding='utf-8')
        for dest in (MASTER, METER, HD, MOBILE, SHEET, REPORT):
            (folder / dest.name).replace(dest)


if __name__ == '__main__':
    main()
