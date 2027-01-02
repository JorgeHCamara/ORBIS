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
python -B tempo.py
python -B preparar.py
node render.cjs provas 1 10 14 17.5 22 24 28.8 31.75 31.9 32.15 32.4 32.56 36.8 46.6 48.05
node render.cjs export
python -B finalizar.py
python -B finalizar.py --verify
```

O arquivo local `previa/index.html` permite inspecionar a animação sem som. A exportação inteira usa 1.461 quadros a 30 fps. A finalização junta a voz à trilha e aos efeitos, cria as duas cópias em MP4 e verifica duração, sincronismo, volume e decodificação. A verificação também confere a pausa de leitura do mapa prevista nos [critérios de produção](../PRODUCAO.md).

Preserve os arquivos locais `audio/praia.wav`, `audio/praia.usage.json` e `audio/praia.asr.json`. Eles permitem refazer a montagem e conferir o áudio sem novas cobranças. Executar a geração de voz sem o arquivo original pode consumir créditos. Os arquivos de trabalho, o acervo e os segredos locais não acompanham o código do PR.
