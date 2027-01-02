# Motor de cenas do ORBIS

A [abertura](../abertura.js) monta seis planos com três objetos 3D reutilizáveis. O [motor](motor.js) carrega os recursos, valida a ordem das cenas e combina os planos, as transições, os letreiros e as legendas. O relógio vem de [tempo.json](../tempo.json). Os horários são absolutos. É possível pedir qualquer quadro sem rodar a animação desde o início.

## Objetos

| Fábrica | Parâmetros ao desenhar | Uso |
| --- | --- | --- |
| [criarLivro](livro.js) | tempo, progresso, posição da folha, aproximação | Duas páginas com mapas polares e datas, folha curva, sombra e perspectiva. |
| [criarGlobo](globo.js) | tempo, câmera e paralelo | Globo com iluminação, grade, relevo do atlas e atmosfera. Os métodos `point` e `path` projetam marcadores e traçados com a mesma rotação da superfície. |
| [criarPraia](praia.js) | tempo, progresso | Câmera fixa em Lucky Bay. O filhote salta na direção do corpo. O movimento das patas e a sombra na areia usam a mesma fase do salto. |

Cada fábrica recebe uma tela WebGL 2 de 1920 × 1080 e o atlas. Ela devolve uma função de desenho. O motor reutiliza o contexto de cada objeto. Um plano define `asset`, `start`, `params`, a duração opcional da transição em `blend` e a função opcional `overlay`. O motor entrega o tempo total em `t`, o tempo local em `u` e o progresso de zero a um em `p`. A troca de plano ocorre na fala ou na pausa indicada pelos tempos das palavras. O campo opcional `holdAt` fixa o tempo do plano e de seus letreiros. As legendas e o escurecimento seguem o relógio da montagem.

## Repetir a montagem local

Na pasta deste episódio, com o acervo do ORBIS já instalado, use PowerShell. A montagem precisa de Node, Chrome com WebGL 2 e WebCodecs, FFmpeg, ffprobe, Python, NumPy e OpenCV. Usa o atlas local de `pecem-ia/previa_v2/qc/base.npy`, as fontes de `010-orbis-video/assets/fontes` e as funções de áudio e controle do Amapá. A trilha e os efeitos vêm do acervo local usado em Amapá.

```powershell
python -B audio/emendar.py
python -B tempo.py
python -B preparar.py
node render.cjs provas 1 10 14 17.5 22 24 28.9 32.23 32.5 32.77 37 46.6 48.8
node render.cjs export
python -B finalizar.py
python -B finalizar.py --verify
```

O arquivo local `previa/index.html` permite inspecionar a animação sem som. A exportação inteira usa 1.491 quadros a 30 fps. A finalização junta a voz à trilha e aos efeitos, cria as duas cópias em MP4 e verifica duração, sincronismo, volume e decodificação. A verificação também confere a pausa de leitura do mapa prevista nos [critérios de produção](../PRODUCAO.md).

O [editor da voz](../audio/emendar.py) lê as tomadas locais `audio/praia.wav` e `audio/retomadas.wav` e os dois recibos `.usage.json`. Confere o texto, a voz, as amostras e a integridade dos arquivos. O comando usa apenas áudio já gravado. A transcrição `audio/praia_revisada.asr.json` corresponde à montagem atual. Se a voz mudar, gere a transcrição da nova versão no ambiente local do Whisper antes de executar `tempo.py`. A auditoria do WAV e do MP4 é uma operação separada, descrita em [PRODUCAO.md](../PRODUCAO.md).

As transições de 18 ms ficam nas pausas. A primeira fala nova recebeu −1,5 dB e a segunda manteve o volume de origem. A cadência é calculada por intervalo de montagem, com as pausas incluídas e sem contar duas vezes as transições. As 110 palavras mantidas dão 179,50 palavras por minuto. Os trechos de 14 e 15 palavras dão 178,57 e 169,11. Nenhuma amostra de fala foi acelerada ou esticada.
