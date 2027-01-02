"""Monta um capítulo autocontido para o navegador, com um atlas comum à série."""
import sys,base64,json,os
from pathlib import Path
P=Path(__file__).resolve().parent
R=P.parents[1]
mapa=P/'previa/atlas.png'
def preparar(n,scale):
    out=P/'filme'/('retomada' if os.environ.get('ORBIS_REVIEW_DIR')=='retomada' else '')/f'{n:02d}'
    out.mkdir(exist_ok=True,parents=True)
    fontes={
        1:['livro','praia'],2:['carta'],3:[],4:[],5:['navio','carta'],
        6:[],7:['navio','estacao'],8:['estacao','carta'],9:['navio'],10:['fauna']
    }
    tempo=P/'tempo.json' if n==1 else out/'tempo.json'
    parts=[P/'motor'/(f+'.js') for f in ['mp4','motor','globo','frente',*fontes[n]]]
    parts+=[P/'abertura.js'] if n==1 else [P/'motor/cartografia.js',P/'cenas'/f'cap{n:02d}.js',P/'filme.js']
    def b64(path):
        return base64.b64encode(path.read_bytes()).decode()
    fonts=R/'010-orbis-video/assets/fontes'
    fontlist=[('Serif','Serif.woff2','400 800'),('Plex','IBMPlexMono-Medium.ttf','500'),('Inter','Inter-Variable.ttf','100 900')]
    style=''.join(f'@font-face{{font-family:{n};src:url(data:application/octet-stream;base64,{b64(fonts/f)});font-weight:{w}}}' for n,f,w in fontlist)
    data=tempo.read_text(encoding='utf8')
    src='\n;\n'.join(f.read_text(encoding='utf8') for f in parts)
    assert '</script' not in src
    html='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>ORBIS • A praia dos cangurus</title>
    <style>body{margin:0;background:#081423;display:grid;place-items:center;height:100vh} canvas{max-width:100vw;max-height:100vh}'''+style+'''</style>
    <canvas width=WW height=HH></canvas><script>
    window.onerror=(m,f,n)=>{window.orbisError=m+' linha '+n}
    window.onunhandledrejection=e=>{window.orbisError=String(e.reason.stack||e.reason)}
    const TEMPOS='''+data+''',TEXTURA="data:image/png;base64,'''+b64(mapa)+'";\n'+src+'\n</script></html>'
    (out/'index.html').write_text(html.replace('width=WW height=HH',f'width={1920*scale} height={1080*scale}'),encoding='utf8')
    print('Cena compilada',len(html))
    
if __name__=='__main__':
    for arg in sys.argv[1:]:
        if arg.isnumeric():preparar(int(arg),1 if '--prova' in sys.argv else 2)
