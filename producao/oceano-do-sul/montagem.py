"""Um relógio por capítulo e legendas contínuas, preservando todos os WAVs."""
import hashlib,math,sys,wave,json
from pathlib import Path
import tempo as intro
from amapa.full.tempo import align,captions,read
from audio.conferir import narration
P=Path(__file__).resolve().parent
A=P/'audio'
F=P/'filme'
FPS=30
SRT='orbis_oceano_do_sul_pt-BR.srt'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def write(path,x):
    path.write_text(json.dumps(x,ensure_ascii=False,indent=1,allow_nan=False)+'\n',encoding='utf8')
def calculate(k,stem,copy):
    wav=A/(stem+'.wav')
    with wave.open(str(wav)) as w:
        assert (w.getsampwidth(),w.getnchannels(),w.getframerate())==(2,1,24000)
        n=w.getnframes()
    if k==1:
        assert sha(wav)==read(A/'praia_revisada.emendas.json')['sha256']
        return read(P/'tempo.json'),n
    log=read(A/(stem+('.emendas.json' if stem.endswith('_rev') else '.usage.json')))
    assert log['text']==copy and sha(wav)==log['sha256']
    assert log['voice']=='voice_3h1dmgpmtylt' and log['model']=='gemini-3.8-flash-tts'
    lead=.42
    tokens=copy.split()
    raw=read(A/(stem+'.asr.json'))
    spans=align(tokens,intro.join_thousands(raw),n/24000,stem)
    words=[]
    for i,(token,(a,b)) in enumerate(zip(tokens,spans,strict=True)):
        if i==len(tokens)-1:b=n/24000
        words.append(dict(start=round(a+lead,5),end=round(b+lead,5),text=token))
    last=0
    for q in words:
        if not last<=q['start']<q['end']<=n/24000+lead+.0001:raise ValueError((stem,q,last))
        last=q['end']
    sentences=[]
    i=0
    for txt in copy.strip().split('\n\n'):
        j=i+len(txt.split())
        sentences.append(dict(start=words[i]['start'],end=words[j-1]['end'],text=txt))
        i=j
    duration=math.ceil((n/24000+lead+2.46)*FPS)/FPS
    sub=captions([dict(w=q['text'],s=q['start'],e=q['end']) for q in words],0,duration)
    cues=[dict(start=q['s'],end=q['e'],text=q['text']) for q in sub]
    return dict(duration=duration,words=words,sentences=sentences,cues=cues),n
def generate():
    F.mkdir(exist_ok=True)
    doc=(P/'roteiro.md').read_text('utf8')
    parts=doc.split('\n## ')[1:]
    seq=read(A/'roteiro.json')
    assert [x.partition('\n')[2].strip() for x in parts]==list(seq.values())
    result={k:[] for k in ('words','sentences','cues','chapters')}
    frames=0
    for k,(name,copy) in enumerate(seq.items(),1):
        out=F/f'{k:02d}'
        out.mkdir(exist_ok=True)
        stem='praia_revisada' if k==1 else 'alfinetes_final_rev' if k==2 else name+('_rev' if k in (5,6,7,9) else '')
        t,n=calculate(k,stem,copy)
        hold=t['duration']-.53-t['cues'][-1]['end']
        assert 1.5<=hold<=2
        assert ' '.join(q['text'] for q in t['cues']).split()==copy.split()
        pos=frames/FPS
        for key in ('words','sentences','cues'):
            result[key].extend(dict(q,start=round(pos+q['start'],5),end=round(pos+q['end'],5)) for q in t[key])
        count=round(t['duration']*FPS)
        result['chapters'].append(dict(index=k,title=parts[k-1].split('\n')[0],start=pos,frame=frames,
            frames=count,stem=stem,samples=n,lead=10080,words=len(t['words']),hold=round(hold,4),sha256=sha(A/(stem+'.wav'))))
        print('CAP',k,stem,count,len(t['words']),len(t['sentences']),len(t['cues']),round(pos,3),round(hold,3))
        frames+=count
        write(out/'tempo.json',t)
    result.update(duration=frames/FPS,frames=frames,script_sha256=sha(P/'roteiro.md'))
    assert [q['text'] for q in result['words']]==narration(doc,True)
    assert len(result['words'])==1454
    for k in ('words','sentences','cues'):
        assert all(0<=a['start']<a['end']<=b['start']<b['end'] for a,b in zip(result[k],result[k][1:]))
    write(F/'tempo.json',result)
    (F/SRT).write_text(intro.captions(result),encoding='utf8')
    print('Total',frames,frames/FPS,len(result['cues']))
if __name__=='__main__':generate()
