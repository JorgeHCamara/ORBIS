"""Gravação autorizada dos capítulos inéditos. Uma solicitação por capítulo."""
from pathlib import Path
import json,hashlib,subprocess,sys,wave
A=Path(__file__).resolve().parent
script=json.loads((A/'roteiro.json').read_text('utf-8'))
parts=(A.parent/'roteiro.md').read_text('utf-8-sig').split('\n## ')[1:]
assert [p.partition('\n')[2].strip() for p in parts]==list(script.values())
stems=list(script)[1:]
assert list(script)[0]=='praia' and len(stems)==9 and sum(len(script[k].split()) for k in stems)==1315
assert 'se inscreve no ORBIS.' in script['atlantico']
if sys.argv[1:]==['--check']:
    for k in stems:print(k,len(script[k].split()),'em disco' if (A/(k+'.wav')).exists() else 'a gravar')
    sys.exit(0)
if sys.argv[1:]!=['--restante']:sys.exit('Para gravar os capítulos restantes, use --restante.')
for k in stems:
    wav=A/(k+'.wav')
    receipt=A/(k+'.usage.json')
    if not wav.exists():
        if receipt.exists():sys.exit('Confira a solicitação anterior de '+k)
        subprocess.run([sys.executable,'-B',str(A/'gemini.py'),k],check=True)
    r=json.loads(receipt.read_text('utf8'))
    assert r['text']==script[k] and r['sha256']==hashlib.sha256(wav.read_bytes()).hexdigest()
    assert r['voice']=='voice_3h1dmgpmtylt' and r['model']=='gemini-3.8-flash-tts'
    with wave.open(str(wav)) as w:
        assert w.getframerate()==24000 and w.getnchannels()==1
        duration=w.getnframes()/24000
    print('Conferido',k,round(duration,3),round(len(script[k].split())*60/duration,1),'ppm',flush=True)
