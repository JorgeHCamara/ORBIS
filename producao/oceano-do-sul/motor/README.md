# Motor de cenas do ORBIS

A [abertura](../abertura.js) monta seis planos com três objetos 3D reutilizáveis. O [motor](motor.js) carrega os recursos, valida a ordem das cenas e combina os planos, as transições, os letreiros e as legendas. O relógio vem de [tempo.json](../tempo.json). Os horários são absolutos. É possível pedir qualquer quadro sem rodar a animação desde o início.

## Biblioteca de objetos

O motor oferece as fábricas em `ORBIS.objetos`. A biblioteca é compartilhada entre planos. Cada episódio escolhe em que ordem usar os objetos, os tempos e os textos. As chaves do livro, do globo e da praia são `livro`, `terra` e `praia`. Para acrescentar um objeto a uma montagem, passe uma cópia com a nova fábrica para `ORBIS.engine`. A biblioteca original permanece disponível para outros episódios.

| Fábrica | Parâmetros ao desenhar | Uso |
| --- | --- | --- |
| [criarLivro](livro.js) | tempo, progresso, posição da folha, aproximação | Duas páginas com mapas polares e datas, folha curva, sombra e perspectiva. |
| [criarGlobo](globo.js) | tempo, câmera e paralelo | Iluminação lateral, brilho atmosférico, relevo do atlas e gelo com textura ilustrativa. Os métodos `point` e `path` projetam os marcadores e os traçados com a mesma rotação da superfície. |
| [criarPraia](praia.js) | tempo, progresso | Lucky Bay ao entardecer. Os animais recebem luz de recorte, textura de pelo e oclusão. A câmera fixa permite conferir as patas e a sombra de contato. O salto usa a mesma trajetória para o corpo e os reflexos. |

Cada fábrica recebe uma tela WebGL 2 de 1920 × 1080 e o atlas. Ela devolve uma função de desenho. O motor reutiliza o contexto de cada objeto. Um plano define `asset`, `start`, `params`, a duração opcional da transição em `blend` e a função opcional `overlay`. O motor entrega o tempo total em `t`, o tempo local em `u` e o progresso de zero a um em `p`. A troca de plano ocorre na fala ou na pausa indicada pelos tempos das palavras. O campo opcional `holdAt` fixa o tempo do plano e de seus letreiros. As legendas e o escurecimento seguem o relógio da montagem.

Na praia, uma passagem de profundidade gera as sombras. Uma segunda câmera espelha a geometria no plano da água. A espuma e a ondulação modulam o reflexo, que chega à faixa de areia molhada. O vento anima as folhas e as espigas. O movimento dos animais depende do tempo local e do progresso do plano. O salto começa aos 3,68 s e dura 0,50 s.

O globo usa a mesma orientação para os pontos do atlas e os nomes. O grão do oceano e as marcas do gelo seguem a superfície na aproximação. O relevo ilustrativo não fornece cotas de altitude nem medições de profundidade. Para verificar o acabamento de uma nova cena, confira a [referência do navio](../previa/comparacao.jpg) e os [critérios de produção](../PRODUCAO.md).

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

## Filme completo

[Montagem por capítulo](../cenas) · [Biblioteca cartográfica](cartografia.js) · [Leitor das sequências](../filme.js) · [Relógio final](../filme/tempo.json)

A projeção da [carta](carta.js) transforma a borda inferior do retângulo em um único ponto no polo. Os pinos, as setas e as réguas usam a mesma projeção do terreno. No capítulo final, [frente.js](frente.js) contém a média das latitudes semanais da Frente Polar em cada longitude. A faixa em movimento no capítulo 3 ilustra a mudança de posição. O desenho do capítulo 10 usa a média observada nas diferentes longitudes.

| Objeto | Planos |
| --- | --- |
| [Navio](navio.js) | Bounty com vento de proa e de popa, Ary Rongel e Moana Wave. O estado do mar controla o balanço e as cristas de espuma. |
| [Estação](estacao.js) | Comandante Ferraz, Amundsen–Scott e a troca do marco no Polo Sul. Uma referência fixa permite medir o deslocamento do gelo. |
| [Fauna](fauna.js) | Krill, lobos-marinhos e rede de pesquisa. As articulações, o arrasto da rede e as partículas na água usam o tempo do plano. |

### Montagem a partir das gravações locais

Use a mesma instalação da prévia, com Pillow para gerar as folhas de comparação. A preparação parte das tomadas autorizadas, dos registros de integridade e dos arquivos de tempos locais. Os comandos abaixo não fazem chamadas de gravação. O primeiro capítulo usa a montagem aprovada. Os demais usam o atlas da prévia, as fontes do acervo e as gravações em `audio`.

```powershell
python -B audio/ajustar.py
python -B audio/ajustar_continente.py
python -B montagem.py
python -B sonorizar.py
ffmpeg -v error -y -i filme/master.wav -map 0:a -c:a aac -b:a 256k -movflags +faststart filme/revisao.m4a
python -B compilar.py 1 2 3 4 5 6 7 8 9 10
foreach ($capitulo in 1..10) { node render.cjs cap $capitulo export }
python -B conferir_movimento.py
python -B entregar.py
python -B quadros.py
python -B comparar.py
```

Para testar um capítulo, use `python -B compilar.py 9 --prova` e `node render.cjs cap 9 ensaio`. Compile outra vez sem `--prova` antes de exportar em 4K. O vídeo completo usa dez arquivos locais `filme/NN/mudo.mp4`. O arquivo de entrega em 4K conserva os pacotes originais. A montagem das duas cópias menores converte a faixa de níveis e a curva de transferência para BT.709. A faixa AAC do arquivo de revisão entra nas três cópias sem nova compressão.

### Verificação

Em [ajustar.py](../audio/ajustar.py), as seis frases de substituição entram nas pausas em velocidade original. Em [ajustar_continente.py](../audio/ajustar_continente.py), a nova leitura completa de “Um navio pode seguir esse círculo sempre pra leste e dar a volta no mundo sem esbarrar num continente” ocupa 6,27 s. O corte preserva as 150.480 amostras da tomada. As 19 palavras ganharam tempos próprios. Todas as outras palavras continuam nas posições anteriores.

O alinhamento das palavras usa os arquivos de `audio/marcar.py` para cada tomada. A conferência por escuta usa um segundo reconhecimento da voz na duração do filme e da faixa AAC já mixada. Execute [auditar_filme.py](../audio/auditar_filme.py) no ambiente local do Whisper com `transcrever voz` e `transcrever aac` após qualquer emenda. Reveja os alertas em contexto e isolados, como em [PRODUCAO.md](../PRODUCAO.md), antes de registrar as decisões e gerar o [relatório](../audio/escuta-filme.md).

O teste `node conferir_rotas.cjs` acompanha os pinos, o sentido das viagens e a posição do navio em relação ao limite nas amostras do relógio do filme. A [comparação com o Amapá](../filme/comparacao.jpg) inclui as cenas de animais, a estação, a régua de dez metros e os navios.

Para gerar uma versão de até 30 MiB, execute `python -B compactar.py` após o empacotamento com NVENC. O arquivo usa os segmentos de 720p e mantém intacto o AAC. Por causa do número ímpar de quadros na versão a 30 fps, o último quadro da versão a 15 fps dura até 0,033 s além do fim da locução e da trilha.

Para repetir os testes das cópias já prontas, execute `python -B sonorizar.py --conferir` e `python -B entregar.py --verify`. A segunda verificação confere o áudio, a sequência dos quadros, os capítulos, as dimensões e a decodificação completa de cada arquivo.
