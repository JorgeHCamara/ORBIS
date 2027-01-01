# ORBIS · A chegada à vila do Amapá

[![O vapor francês se aproxima das palafitas nas versões em Canvas e WebGL](comparacao.jpg)](comparacao.mp4)

[Ver os sete segundos lado a lado](comparacao.mp4) · [Medições locais](medicoes.json) · [Voltar ao estudo dos rios](../README.md)

Aos quatro segundos, acompanhe a proa passando em frente ao trapiche. No 3D, o telhado, a canoa e o vapor se deslocam a velocidades diferentes na tela. O reflexo do casco acompanha a mudança de ângulo. A versão desenhada deixa a silhueta do navio mais clara, principalmente na região dos cabos.

**Uso sugerido.** Reservar o 3D para a aproximação. O céu dourado dá um ar tranquilo ao lugar. Na montagem do vídeo, retomaria a perda de cor da cena original quando a narração menciona o tiroteio.

## O que foi comparado

- À esquerda, os quadros 768 a 977 do desenho original, a partir de 25,6 s. O script reproduz o movimento da câmera e a entrada do vapor a partir de `chegada.cjs`.
- À direita, uma releitura ilustrada do mesmo plano. A câmera se desloca pela margem. O casco, as casas, a vegetação e o trapiche são modelos feitos em código. O rio usa uma segunda vista da cena para os reflexos. A bandeira, a fumaça e a espuma se movem ao longo da tomada.
- Os dois lados têm 210 quadros sem áudio, letreiros sobre a cena, transições ou perda de saturação. O ângulo, a escala do navio e a luz mudam no protótipo. A imagem é uma interpretação artística da vila.

## Abrir no computador

Abra `vila/index.html` em Chrome ou Edge com WebGL 2. É possível pausar, avançar quadro a quadro e exportar o filme com WebCodecs se o navegador oferecer suporte a H.264. Para comparar, abra `vila/comparar.html`. Com `vila/saida/atual.mp4` presente, arraste a divisória ou escolha uma versão para ver o quadro inteiro. As setas mudam o quadro ou, com o foco na divisória, a posição dela. Sem a referência local, a página mostra o comparativo em MP4 incluído no PR.

## Tempos medidos

| Trabalho em 1080p30 | Canvas e x264 | WebGL 2 e WebCodecs |
| --- | ---: | ---: |
| Desenhar 210 quadros | 39,53 s | 1,80 s |
| Gerar o MP4 | 58,72 s | 5,28 s |

No i5-11400H com GTX 1650, o Chrome sem interface registrou 86,4 chamadas de animação por segundo em média. Entre os 420 intervalos, 17 passaram de 25 ms. O percentil 95 foi de 21,2 ms. O exportador determina o tempo pelo índice do quadro. O FFprobe confirmou sete segundos e intervalos regulares nos arquivos de 1080p30, 1080p60 e 4K30.

O Canvas lê o quadro inteiro e envia os pixels ao FFmpeg. O teste de desenho no WebGL sincroniza a GPU com a leitura de um pixel. O tempo de exportação do WebGL termina com o MP4 em memória, antes de copiá-lo para o disco. Havia outras tarefas em execução. As duas exportações WebGL em 1080p30 se sobrepuseram em parte e levaram 5,28 s e 6,14 s. O painel usa o tempo do clipe exibido. As diferenças de carga, leitura e compressão impedem atribuir todo o ganho à GPU.

## Reproduzir os testes

A partir de `prototipo/motor-3d`, com Node.js e Chrome instalados, rode os comandos abaixo. Se necessário, defina `CHROME_BIN` com o caminho do navegador. O último comando exporta 4K30 e 1080p60.

```sh
node ensaio.cjs vila bench
node ensaio.cjs vila export 1920 30
node ensaio.cjs vila formatos
```

Os passos a seguir dependem do material local do estúdio em `amapa/previa_v2`, do Canvas em `lima/previa`, das fontes em `010-orbis-video/assets/fontes`, do FFmpeg e do FFprobe. Os arquivos gerados ficam em `vila/saida/`. Para a cópia em maior qualidade do painel, defina a variável de ambiente `ORBIS_ALTA=1` antes de executar `comparar.cjs`.

```sh
node vila/referencia.cjs
node ensaio.cjs vila comparar
node comparar.cjs vila
node verificar.cjs vila
node verificar.cjs vila orbis-1920-60 orbis-3840-30
```