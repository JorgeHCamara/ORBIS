"""Prepara texturas locais, sem baixar dados, e compila a cena autocontida."""
from pathlib import Path
import cv2, numpy as np, json, base64, sys
P=Path(__file__).resolve().parent
R=P.parents[1]
out=P/'previa'
out.mkdir(exist_ok=True)
mapa=out/'atlas.png'
if not mapa.exists() or '--atlas' in sys.argv:
    # Atlas do ORBIS. Alguns mapas retangulares recortam a última faixa polar.
    im=np.load(R/'pecem-ia/previa_v2/qc/base.npy')
    assert im.shape==(2700,5400,3)
    # A base da série é cortada perto de 84° S. Prolongar a calota
    # até o polo sem produzir um anel de água na emenda da textura.
    for y in range(2606,2700):
        v=np.clip((y-2606)/24,0,1)
        im[y]=(1-v)*im[min(y,2606)]+v*np.array([230,218,186])
    assert cv2.imwrite(str(mapa),im[:,:,::-1])
if '--atlas' in sys.argv:
    sys.exit(0)
def b64(path):
    return base64.b64encode(path.read_bytes()).decode()
fonts=R/'010-orbis-video/assets/fontes'
fontlist=[('Serif','Serif.woff2','400 800'),('Plex','IBMPlexMono-Medium.ttf','500'),('Inter','Inter-Variable.ttf','100 900')]
style=''.join(f'@font-face{{font-family:{n};src:url(data:application/octet-stream;base64,{b64(fonts/f)});font-weight:{w}}}' for n,f,w in fontlist)
data=(P/'tempo.json').read_text(encoding='utf8')
parts=[P/'motor'/f for f in ['mp4.js','motor.js','globo.js','livro.js','praia.js']]+[P/'abertura.js']
src='\n;\n'.join(f.read_text(encoding='utf8') for f in parts)
assert '</script' not in src
html='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>ORBIS • A praia dos cangurus</title>
<style>body{margin:0;background:#081423;display:grid;place-items:center;height:100vh} canvas{max-width:100vw;max-height:100vh}'''+style+'''</style>
<canvas width=1920 height=1080></canvas><script>
window.onerror=(m,f,n)=>{window.orbisError=m+' linha '+n}
window.onunhandledrejection=e=>{window.orbisError=String(e.reason.stack||e.reason)}
const TEMPOS='''+data+''',TEXTURA="data:image/png;base64,'''+b64(mapa)+'";\n'+src+'\n</script></html>'
(out/'index.html').write_text(html,encoding='utf8')
print('Cena compilada',len(html))
