"""Folha de contato de O oceano que os mapas apagaram.

python -B quadros.py           # grava filme/quadros.jpg
python -B quadros.py --parcial # envia uma prova reduzida em base64 para stdout
Somente leitura dos MP4. Requer Pillow, FFmpeg e as fontes locais do ORBIS.
"""
import argparse
import base64
import io
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
FILM = ROOT/'filme'
FONTS = ROOT.parents[1]/'010-orbis-video'/'assets'/'fontes'
OUTPUT = FILM/'quadros.jpg'
W, H = 768, 432
MARGIN, TOP, GAP, STRIDE = 62, 230, 34, H+99
INK, LIGHT, GOLD, RED = '#061323', '#fff0d0', '#ffca78', '#ed5138'
FPS = 30

# Capítulo, frase local, legenda editorial. O centro da frase evita as fusões.
PICKS = [
    (1, 1, 'O atlas de 1937'),
    (1, 7, 'Lucky Bay, Austrália'),
    (2, 3, 'Dois alfinetes no Polo Sul'),
    (3, 3, 'A borda da água gelada'),
    (4, 3, 'O mar entre a Coreia e o Japão'),
    (5, 1, 'O Bounty no cabo Horn'),
    (5, 12, 'O vento empurra o veleiro'),
    (6, 6, 'A passagem de Drake'),
    (7, 1, 'A travessia da Marinha do Brasil'),
    (7, 3, 'A estação Comandante Ferraz'),
    (7, 7, 'As reivindicações na Antártida'),
    (8, 5, 'A estação Amundsen–Scott'),
    (9, 1, 'O navio de pesquisa Moana Wave'),
    (10, 8, 'O krill'),
    (10, 9, 'Os lobos-marinhos da Geórgia do Sul'),
]


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def data(partial):
    clock = read(FILM/'tempo.json')
    available = []
    for chapter, sentence, caption in PICKS:
        folder = FILM/f'{chapter:02d}'
        video = folder/'mudo.mp4'
        if partial and not video.is_file():
            continue
        if not video.is_file():
            raise FileNotFoundError(video)
        c = clock['chapters'][chapter-1]
        line = read(folder/'tempo.json')['sentences'][sentence-1]
        n = round(FPS*.5*(line['start']+line['end']))
        if not 0 < n < c['frames']:
            raise ValueError(f'Quadro fora do capítulo {chapter}')
        available.append((video, n, n+c['frame'], caption))
    if not available:
        raise ValueError('Nenhum capítulo disponível')
    return available, clock['frames']


def extract(src, n):
    # A busca cai entre o quadro anterior e o escolhido. O FFmpeg decodifica
    # desde o quadro-chave e devolve só o primeiro quadro após esse ponto.
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-threads', '3',
           '-ss', f'{(n-.25)/FPS:.9f}', '-i', src, '-frames:v', '1', '-an',
           '-filter_threads', '3', '-vf', f'scale={W}:{H}:flags=lanczos+accurate_rnd:'
           'in_range=pc:out_range=pc:in_color_matrix=bt709,format=rgb24',
           '-threads', '1', '-f', 'rawvideo', 'pipe:1']
    raw = subprocess.check_output(cmd)
    if len(raw) != W*H*3:
        raise ValueError(f'Falha ao extrair {src}, quadro {n}')
    return Image.frombytes('RGB', (W, H), raw)


def font(name, size, variant=None):
    face = ImageFont.truetype(str(FONTS/(name+'.ttf')), size)
    if variant:
        face.set_variation_by_name(variant)
    return face


def stamp(frame):
    seconds = frame//FPS
    return f'{seconds//60:02d}:{seconds%60:02d}'


def sheet(items, frames):
    cols, rows = 3, (len(items)+2)//3
    width = cols*W+(cols-1)*GAP+2*MARGIN
    height = TOP+rows*STRIDE-4
    out = Image.new('RGB', (width, height), INK)
    draw = ImageDraw.Draw(out)
    title = font('CormorantGaramond', 92, 'Bold')
    name = font('Inter-Variable', 33, 'SemiBold')
    mono = font('IBMPlexMono-Medium', 32)
    small = font('IBMPlexMono-Medium', 29)
    # Marca de abertura, com a mesma paleta da série.
    xx, yy = MARGIN+34, 61
    draw.ellipse((xx-33, yy-14, xx+33, yy+14), outline=GOLD, width=3)
    draw.ellipse((xx-23, yy-23, xx+23, yy+23), outline=LIGHT, width=4)
    draw.ellipse((xx+17, yy-17, xx+29, yy-5), fill=RED)
    draw.text((xx+57, yy), 'O R B I S', font=name, fill=LIGHT, anchor='lm')
    draw.line((MARGIN+283, yy, width-MARGIN-319, yy), fill='#33475b', width=2)
    draw.text((width-MARGIN, yy), f'{stamp(frames)}   /   4K', font=mono, fill=GOLD, anchor='rm')
    draw.text((MARGIN-3, 174), 'O oceano que os mapas apagaram', font=title, fill=LIGHT, anchor='ls')
    for i, (source, n, absolute, text) in enumerate(items):
        x, y = MARGIN+(i%cols)*(W+GAP), TOP+(i//cols)*STRIDE
        print(f'{source.parent.name}  {n:4d}  {stamp(absolute)}  {text}', file=sys.stderr, flush=True)
        pic = extract(source, n)
        draw.rectangle((x-1, y-1, x+W, y+H), fill='#324a60')
        out.paste(pic, (x, y))
        baseline = y+H+49
        draw.text((x, baseline), stamp(absolute), font=small, fill=GOLD, anchor='ls')
        draw.rectangle((x+112, baseline-23, x+116, baseline), fill=RED)
        label_x = x+140
        if draw.textlength(text, font=name) > W-140:
            raise ValueError(f'Título extenso no quadro {i+1}')
        draw.text((label_x, baseline), text, font=name, fill=LIGHT, anchor='ls')
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--parcial', action='store_true')
    args = parser.parse_args()
    out = sheet(*data(args.parcial))
    if args.parcial:
        out.thumbnail((1260, 1580), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        out.save(buf, 'JPEG', quality=88)
        print(base64.b64encode(buf.getvalue()).decode('ascii'))
        return
    with tempfile.TemporaryDirectory(prefix='quadros-', dir=FILM) as work:
        target = Path(work)/OUTPUT.name
        out.save(target, quality=94, subsampling=0, optimize=True)
        with Image.open(target) as proof:
            proof.verify()
        target.replace(OUTPUT)
    print(OUTPUT, out.size, OUTPUT.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()

