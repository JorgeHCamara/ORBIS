"""Compara os planos novos com a referência do Amapá. Use após compilar os dez capítulos."""
from quadros import ROOT,FILM,Image,ImageDraw,font,read,extract,INK,GOLD,LIGHT,stamp,FPS,W,H
from pathlib import Path
import sys

# Frase ou instante local em segundos. Referência e todos os outros quadros têm
# o mesmo tamanho e aspecto. Os nomes ficam fora da área de legenda.
rows=[
 (1,32.5,'Lucky Bay'),(2,9,'Paralelo de 60° S'),
 (3,51.63,'Convite à inscrição'),(4,3,'Coreia e Japão'),
 (5,1,'Bounty'),(5,10,'Mar de proa'),(5,14,'Vento a favor'),
 (6,6,'Passagem de Drake'),(7,1,'Ary Rongel'),(7,3,'Comandante Ferraz'),
 (7,7,'Reivindicações'),(8,5,'Amundsen–Scott'),(8,40.45,'Marco geográfico'),
 (9,1,'Moana Wave'),(9,31.1,'Duas distâncias'),
 (10,6,'Geórgia do Sul'),(10,8,'Krill'),(10,9,'Lobos-marinhos'),
 (10,11,'Rede de coleta'),(10,15,'Dois limites')]
def make():
    clock=read(FILM/'tempo.json')
    ref=ROOT.parents[1]/'prototipo/motor-3d/vila/saida/quadro3.5.png'
    frames=[(Image.open(ref).convert('RGB').resize((W,H),Image.Resampling.LANCZOS),'REFERÊNCIA','Vila do Amapá')]
    for k,q,label in rows:
        folder=FILM/f'{k:02}'
        part=clock['chapters'][k-1]
        if type(q) is int:
            line=read(folder/'tempo.json')['sentences'][q-1]
            q=(line['start']+line['end'])*.5
        n=round(q*FPS)
        frames.append((extract(folder/'mudo.mp4',n),stamp(n+part['frame']),label))
    dx,dy=W+22,H+83
    out=Image.new('RGB',(3*dx+22,7*dy+103),INK)
    draw=ImageDraw.Draw(out)
    draw.text((24,21),'ORBIS     /     O oceano que os mapas apagaram',fill=LIGHT,font=font('Inter-Variable',43,'Bold'))
    draw.text((out.width-27,33),'COMPARAÇÃO DE CENAS EM 3D',fill=GOLD,font=font('IBMPlexMono-Medium',28),anchor='rt')
    for i,(f,tm,n) in enumerate(frames):
        x,y=22+dx*(i%3),100+dy*(i//3)
        out.paste(f,(x,y))
        draw.text((x+2,y+H+16),n,fill=LIGHT,font=font('Inter-Variable',30,'SemiBold'))
        draw.text((x+W-2,y+H+19),tm,fill=GOLD,font=font('IBMPlexMono-Medium',27),anchor='rt')
    out.save(FILM/'comparacao.jpg',quality=93,subsampling=0,optimize=True)
    for i in range(3):
        block=out.crop((0,dy*(i*3)+90,out.width,min(out.height,dy*(i*3+3)+90)))
        block.thumbnail((1792,1600))
        block.save(FILM/f'prova-comparacao-{i}.jpg',quality=91)
if __name__=='__main__':make()
