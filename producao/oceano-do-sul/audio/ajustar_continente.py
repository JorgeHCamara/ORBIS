"""Emenda local da frase 9. Mantém todas as amostras da nova tomada e a duração do capítulo."""
from ajustar import A,R,N,source,digest,read,level,sec
import json,wave
import numpy as np

def main():
    original=source('alfinetes')
    nova=source('continente')
    texto=read('roteiro.json')['alfinetes']
    receipt=read('continente.usage.json')
    assert receipt['text']==texto.split('\n\n')[8] and len(receipt['text'].split())==19
    assert len(nova)==sec(6.27) and len(original)==sec(47.86)
    # Silêncio entre 33,81 e 34,69 e entre 39,62 e 40,56 na tomada longa.
    inicio=sec(34.05)
    fim=inicio+len(nova)
    assert fim==sec(40.32)
    base=len(texto.split())*60*R/len(original)
    ppm=19*60*R/len(nova)
    assert abs(ppm/base-1)<.1
    ganho=min(level(original)/level(nova),32000/max(abs(nova)))
    novo=original.copy()
    novo[inicio:fim]=nova*ganho
    # A voz começa perto da primeira amostra. As fusões ficam fora da articulação.
    rampa=np.sin(np.linspace(0,np.pi/2,N))**2
    novo[inicio-N:inicio]*=1-rampa
    novo[fim:fim+N]*=rampa
    novo[inicio:inicio+48]*=np.linspace(0,1,48)
    novo[fim-48:fim]*=np.linspace(1,0,48)
    assert max(abs(novo))<=32768
    p=A/'alfinetes_final_rev.wav'
    with wave.open(str(p),'wb') as w:
        w.setparams((1,2,R,0,'NONE','NONE'))
        w.writeframes(np.rint(novo).astype('<i2').tobytes())
    rec=dict(original=digest(A/'alfinetes.wav'),replacement=receipt['sha256'],
             voice=receipt['voice'],model=receipt['model'],text=texto,sha256=digest(p),
             samples=len(novo),transition=N,rate=R,original_speed=True,
             splices=[dict(sentence=9,text=receipt['text'],old=[inicio,fim],source=[0,len(nova)],
                           gain_db=round(20*np.log10(ganho),3),wpm=round(ppm,2),
                           baseline_wpm=round(base,2),original_speed=True)])
    p.with_suffix('.emendas.json').write_text(json.dumps(rec,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print(rec['splices'],rec['sha256'],flush=True)
    if (A/'continente.asr.json').exists():
        old=read('alfinetes.asr.json')
        new=read('continente.asr.json')
        sub=[dict(q,s=round(q['s']+inicio/R,5),e=round(q['e']+inicio/R,5)) for q in new]
        clock=[q for q in old if q['e']<=inicio/R]+sub+[q for q in old if q['s']>=fim/R]
        assert clock and all(q['s']<=q['e'] for q in clock)
        p.with_suffix('.asr.json').write_text(json.dumps(clock,ensure_ascii=False,indent=1),encoding='utf8')

if __name__=='__main__':main()
