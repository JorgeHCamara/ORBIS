"""Use only on authorized sections. No automatic retries."""
import sys,base64,os,hashlib,wave,json,io,re
from pathlib import Path
A=Path(__file__).resolve().parent
ROOT=A.parents[2]
sys.path.insert(0,str(ROOT/'010-orbis-video'/'.gemini_sdk'))
from dotenv import dotenv_values
from google import genai
from importlib.metadata import version
model='gemini-3.8-flash-tts'
voice='voice_3h1dmgpmtylt'
style='narrador brasileiro de documentário moderno, tom acolhedor, curioso e conversacional, ritmo envolvente, sem pressa. Mantenha o ritmo natural do canal, cerca de 155 palavras por minuto. Respire meio segundo entre frases e mantenha a entonação natural. Leia só o texto, em português do Brasil.'
stem=sys.argv[1]
if stem=='continente':
    script=json.loads((A/'roteiro.json').read_text(encoding='utf8'))['alfinetes'].split('\n\n')[8]
    assert len(script.split())==19 and script=='Um navio pode seguir esse círculo sempre pra leste e dar a volta no mundo sem esbarrar num continente.'
    style+=(' É uma frase no meio do documentário. Fale com fluidez em cerca de cinco segundos e meio. '
            'Mantenha exatamente “pra leste” e “num continente”. Pronuncie o N inicial e a vogal nasal de NUM com nitidez, '
            'como na contração de em e um, sem separar as sílabas. Termine continente com uma queda natural da voz.')
elif stem=='ajustes':
    # Seis frases e uma única solicitação autorizada. Não repetir automaticamente.
    source=json.loads((A/'roteiro.json').read_text(encoding='utf8'))
    selected=[('bounty',7),('bounty',10),('drake',2),('ferraz',6),('termometro',3),('termometro',5)]
    script='\n\n'.join(source[k].strip().split('\n\n')[i-1] for k,i in selected)
    assert len(script.split())==70
    style+=(' Leia cada uma das seis frases separadamente, com uma pausa de um segundo entre elas. '
            'Pronuncie com nitidez marinheiros (ma-ri-NHEI-ros), Bounty (BÁUN-ti) e Drake (DRÊI-que). '
            'As frases três, quatro e seis começam claramente por A África, Essas áreas e O navio. '
            'Articule as preposições e não acrescente sons antes da primeira vogal. '
            'Mantenha a mesma voz e o andamento natural de documentário durante toda a leitura.')
elif stem=='retomadas':
    # Uma única sessão, somente os dois trechos da abertura confirmados pelo Jorge.
    paragraphs=(ROOT/'producao/oceano-do-sul/roteiro.md').read_text(encoding='utf-8-sig').split('\n## ')[1]
    words=paragraphs.partition('\n')[2].split()
    script=' '.join(words[70:84])+'\n\n'+' '.join(words[124:139])
    if len(words)!=139 or script!="mas até hoje tem praia que muda de oceano quando você troca de mapa.\n\nDa mesma praia até o Oceano do Sul são quase dois mil e novecentos quilômetros.":
        sys.exit('O roteiro mudou. Verifique os dois trechos antes de gravar.')
    style+=(' São duas falas do mesmo narrador. A primeira continua uma frase após uma vírgula. '
            'Diga cada palavra com clareza, sem correr no fim, em cerca de quatro segundos. '
            'Separe as falas com um segundo de silêncio. Na segunda, articule com nitidez '
            'o D de “do” em “Oceano do Sul”, com a mesma naturalidade e sem soletrar. '
            'Deixe a frase terminar por inteiro, em cerca de quatro segundos e meio.')
else:
    script=json.loads((A/'roteiro.json').read_text(encoding='utf8'))[stem]
dest=A/(stem+'.wav')
log=A/(stem+'.usage.json')
def sha(b):return hashlib.sha256(b).hexdigest()
record=dict(model=model,voice=voice,style=style,version='v1beta',sdk=version('google-genai'),text=script,input_sha=sha(script.encode()))
if dest.exists():
    old=json.loads(log.read_text(encoding='utf-8'))
    assert all(old[k]==v for k,v in record.items()) and old['sha256']==sha(dest.read_bytes())
    print('Verified cached WAV',old['seconds']);sys.exit()
if log.exists():sys.exit('Check existing request first.')
key=os.getenv('GEMINI_API_KEY','').strip() or (dotenv_values(ROOT/'.env',encoding='utf-8-sig',interpolate=False).get('GEMINI_API_KEY') or '').strip()
assert key
for name in ['GOOGLE_API_KEY','GOOGLE_GENAI_USE_VERTEXAI','GOOGLE_GEMINI_BASE_URL','GOOGLE_GENAI_API_VERSION']:os.environ.pop(name,None)
client=genai.Client(api_key=key,http_options={'api_version':'v1beta','timeout':600000,'retry_options':{'attempts':1}})
print(stem,len(script.split()),record['sdk'],flush=True)
try:
    r=client.interactions.create(model=model,input=[{'type':'user_input','content':[{'type':'text','text':script,'annotations':[{'type':'speech_metadata','style':style}]}]}],response_format={'type':'audio'},generation_config={'speech_config':[{'voice':voice}]})
    u=r.usage
    record['usage']=u.model_dump(mode='json',exclude_none=True) if hasattr(u,'model_dump') else str(u)
    log.write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf-8')
    data=base64.b64decode(r.output_audio.data)
    with wave.open(io.BytesIO(data),'rb') as w:
        assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(24000,1,2)
        record.update(seconds=w.getnframes()/24000,sha256=sha(data))
    with dest.open('xb') as f:f.write(data)
    log.write_text(json.dumps(record,ensure_ascii=False,indent=2),encoding='utf-8')
    print(record['seconds'],record['usage'])
except Exception as e:
    print(type(e).__name__,str(e).replace(key,'[redacted]')[:320]);raise SystemExit(2)
finally:client.close()
