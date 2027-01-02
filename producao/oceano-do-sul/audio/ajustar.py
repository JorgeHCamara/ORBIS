"""Seis substituições aprovadas. O original nunca é sobrescrito."""
from pathlib import Path
import wave,json,hashlib
import numpy as np
A=Path(__file__).resolve().parent
R=24000
N=432
def read(name):return json.loads((A/name).read_text(encoding='utf8'))
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def source(name):
    p=A/(name+'.wav')
    receipt=read(name+'.usage.json')
    assert receipt['sha256']==digest(p) and receipt['voice']=='voice_3h1dmgpmtylt'
    with wave.open(str(p)) as w:
        assert (w.getframerate(),w.getsampwidth(),w.getnchannels())==(R,2,1)
        return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)
def level(a):
    e=np.mean(a[:len(a)//1200*1200].reshape(-1,1200)**2,axis=1)
    return np.sqrt(np.mean(e[e>.1*e.mean()]))
def sec(t):return int(round(t*R))
# Índice da frase, intervalo a substituir e intervalo na sessão de ajustes.
edits={'bounty':[(7,28.50,32.82,0,3.69),(10,43.01,47.42,4.04,8.64)],
       'drake':[(2,6.69,10.34,8.91,12.32)],
       'ferraz':[(6,23.98,29.60,12.59,18.45)],
       'termometro':[(3,9.16,13.16,18.70,22.71),(5,19.16,22.32,23.02,25.75)]}
def main():
    script=read('roteiro.json')
    part=read('ajustes.usage.json')
    assert part['text']=='\n\n'.join(script[k].split('\n\n')[i-1] for k,v in edits.items() for i,*_ in v)
    raw=source('ajustes')
    ramp=np.sin(np.linspace(0,np.pi/2,N))**2
    for k,ranges in edits.items():
        x=source(k);last=0;out=[];splices=[]
        baseline=len(script[k].split())*60*R/len(x)
        for sent,a,b,c,d in ranges:
            i,j,m,n=map(sec,(a,b,c,d))
            y=raw[m:n].copy()
            gain=min(level(x)/level(y),32000/np.abs(y).max())
            y*=gain
            if m==0:
                y[:48]*=np.linspace(0,1,48)
                y=np.pad(y,(sec(.15),0))
            if n==len(raw):y=np.pad(y,(0,sec(.28)))
            y[:N]=y[:N]*ramp+x[i:i+N]*(1-ramp)
            y[-N:]=y[-N:]*(1-ramp)+x[j-N:j]*ramp
            out.extend([x[last:i],y])
            last=j
            text=script[k].split('\n\n')[sent-1]
            ppm=len(text.split())*R*60/len(y)
            print(k,sent,round(20*np.log10(gain),2),'dB',round(ppm,1),'ppm',round((ppm/baseline-1)*100,1),'%')
            splices.append(dict(sentence=sent,text=text,old=[i,j],source=[m,n],gain_db=round(20*np.log10(gain),2),samples=len(y),wpm=round(ppm,2),original_speed=True))
        out.append(x[last:])
        z=np.rint(np.concatenate(out))
        assert z.min()>=-32768 and z.max()<=32767
        p=A/(k+'_rev.wav')
        with wave.open(str(p),'wb') as w:
            w.setparams((1,2,R,0,'NONE','NONE'))
            w.writeframes(z.astype('<i2').tobytes())
        rec=dict(original=digest(A/(k+'.wav')),replacement=part['sha256'],voice=part['voice'],model=part['model'],text=script[k],splices=splices,transition=N,sha256=digest(p))
        p.with_suffix('.emendas.json').write_text(json.dumps(rec,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
if __name__=='__main__':main()
