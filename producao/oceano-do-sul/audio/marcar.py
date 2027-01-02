"""Transcribe locally. Use .venv_whisperx, one local process."""
from pathlib import Path
import os, sys, json, subprocess as sp
import numpy as np
os.environ['HF_HUB_OFFLINE']='1'
os.environ['HF_HOME']='D:/Ferramentas/cache/huggingface'
dll=Path(sys.executable).parents[1]/'Lib'/'site-packages'/'torch'/'lib'
os.environ['PATH']=str(dll)+os.pathsep+os.environ['PATH']
os.add_dll_directory(str(dll))
from faster_whisper import WhisperModel
A=Path(__file__).resolve().parent

def load_model(device, name='medium'):
    return WhisperModel(name,device=device,compute_type='int8_float16' if device=='cuda' else 'int8',cpu_threads=4,local_files_only=True)


def transcribe(model,src):
    audio=np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(src),'-ac','1','-ar','16000','-f','f32le','pipe:1']),np.float32)
    
    print('Whisper ready, seconds',len(audio)/16000,flush=True)
    # ASR without transcript injection. Pick a quiet gap near the middle of each window.
    bounds=[0]
    while len(audio)-bounds[-1]>27*16000:
        base=bounds[-1]+19*16000
        z=audio[base:base+7*16000].reshape(-1,160)
        energy=np.mean(z**2,axis=1)
        loss=np.convolve(energy,np.ones(28)/28,'valid')
        n=14+int(np.argmin(loss+np.linspace(2e-9,0,len(loss))))
        bounds.append(base+n*160)
    bounds.append(len(audio))
    out=[]
    for start,end in zip(bounds,bounds[1:]):
        piece=np.pad(audio[start:end],(4800,4800))
        def tm(t):return round(max(start/16000,min(end/16000,start/16000+t-.30)),4)
        segs,_=model.transcribe(piece,language='pt',word_timestamps=True,beam_size=2,condition_on_previous_text=False,vad_filter=False)
        for s in segs:
            for w in s.words:
                if w.word.strip():out.append(dict(w=w.word.strip(),s=tm(w.start),e=tm(w.end),confidence=round(w.probability,3)))
    return out


if __name__ == '__main__':
    import time
    model=load_model(sys.argv[1] if len(sys.argv)>1 else 'cuda')
    script=json.loads((A/'roteiro.json').read_text(encoding='utf8'))
    for stem in list(sys.argv[2:]) or script:
        if (A/(stem+'.asr.json')).exists():continue
        for _ in range(180):
            if (A/(stem+'.wav')).exists():break
            time.sleep(2)
        else:break
        print(stem,flush=True)
        out=transcribe(model,A/(stem+'.wav'))
        (A/(stem+'.asr.json')).write_text(json.dumps(out,ensure_ascii=False,indent=1),encoding='utf-8')
