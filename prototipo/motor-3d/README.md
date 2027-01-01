# ORBIS · Do Oiapoque ao Araguari

[Segundo estudo · O vapor francês chega à vila do Amapá](vila/README.md) · [Comparação em vídeo](vila/comparacao.mp4)

**Estudo técnico de uma cena de sete segundos.** O ponto de partida é o mesmo trecho do mapa do Amapá, do quadro 111 ao 320 a 30 fps. O Oiapoque aparece em carmim. A câmera desce pelo litoral, o Oiapoque passa a azul e o traço carmim acompanha a proposta francesa no antigo curso do Araguari.

[![A cena nos dois motores](comparacao.jpg)](comparacao.mp4)

[Baixar a comparação em MP4](comparacao.mp4) · [Pedido no PR de ideias](https://github.com/JorgeHCamara/ORBIS/pull/3#issuecomment-8288845583)

## Ver e exportar

Abra `index.html` da cópia local em Chrome ou Edge com aceleração gráfica. O mapa já vem em `dados/base.js`. A página funciona sem rede, instalação ou servidor. O motor usa WebGL 2 puro. O navegador precisa oferecer WebCodecs com H.264 no contexto da página para salvar MP4. Se a política do navegador bloquear WebCodecs em arquivo local, sirva a pasta em localhost.

- Clique no mapa ou use espaço para pausar e repetir. A barra permite inspecionar a câmera, e as setas percorrem o tempo em passos de 1/30 s quando o foco está fora dos controles.
- **Medir FPS** faz um aquecimento, mede 420 intervalos de animação a 1080p e desenha mais 210 quadros com sincronização a cada quadro.
- **Baixar MP4** usa o tempo de cada quadro da cena. A exportação independe da taxa de atualização da tela. Há opções de 1080p a 30 e 60 fps e 3840 × 2160 a 30 fps, conforme o codificador disponível. O arquivo tem só vídeo.

## O que muda

A grade de 500 × 375 células recebe a altitude no shader de vértices. A câmera em perspectiva inclina e gira durante a aproximação e a descida. O shader de fragmentos estima a inclinação da superfície, aplica luz, papel, linhas de latitude e longitude e um oceano em movimento. Em terra, as curvas de rios e a máscara de disputa usam os dados da cena original. As ondas e as faixas costeiras são ilustrativas. O relevo tem exagero vertical. A hachura contextualiza a disputa e não delimita com precisão o lado oeste.

Os dois rios são desenhados com triângulos e pontas arredondadas em coordenadas de tela. Os nomes usam um atlas de texto produzido na abertura, com fontes do sistema. Os símbolos mantêm a escala mesmo com a mudança de perspectiva. Nenhuma biblioteca de renderização, fonte remota ou chamada externa entra no navegador.

## Medições

Uma execução por configuração no mesmo computador, Intel Core i5-11400H e GeForce GTX 1650 de 4 GB. Chrome 159, ANGLE D3D11, sem interface. Os números descrevem este trecho de sete segundos.

| Ensaio | Canvas e libx264 | WebGL 2 e WebCodecs |
| --- | ---: | ---: |
| Preparação do mapa e do motor | 4,92 s | 1,71 s |
| Desenho de 210 quadros a 1080p, sem H.264 | 20,16 s | 0,69 s |
| Exportação de 210 quadros a 1080p30, sem preparação | 40,63 s | 11,88 s |
| Exportação de 420 quadros a 1080p60 | Sem teste | 10,85 s |
| Exportação de 210 quadros a 2160p30 | Sem teste | 6,73 s |
| Nova Cloud · RTX 5090 | Sem medição | Sem medição |

No teste a 1080p30 o tempo de exportação caiu cerca de 71%. Os testes de 60 fps e 4K são verificações de funcionamento sob carga variável. A inversão dos tempos entre resoluções impede extrapolar o ganho. Duas consultas à Nova não encontraram instância ativa nem oferta avulsa de RTX 5090 disponível. Não há projeção de velocidade para essa placa.

A 1080p, o navegador entregou em média 135,6 chamadas de `requestAnimationFrame` por segundo. Mediana de 7,0 ms e percentil 95 de 13,6 ms. Um dos 420 intervalos ultrapassou 25 ms. O ensaio mede a cadência do navegador sem interface, sem garantir a mesma taxa no monitor de cada pessoa. A saída grava o quadro de índice i no instante i dividido pela taxa de quadros. Esperar pelo codificador não muda a posição da câmera.

No Canvas o passe de desenho lê o quadro RGBA inteiro, como o pipeline precisa para alimentar o FFmpeg. No WebGL lê-se um pixel a cada quadro para aguardar a GPU. A passagem de pixels é diferente. Na exportação, o Canvas inclui a gravação local pelo FFmpeg. O WebGL termina no MP4 pronto em memória, antes da cópia para disco. O navegador escolhe a implementação de H.264. O teste não identifica o codificador como NVENC. Os dois arquivos têm o mesmo enquadramento editorial e duração, com perspectiva e compressão diferentes. Os tempos medem os caminhos de entrega da cena e variam com a carga da máquina.

## Decisão sugerida

**Adotar só em algumas cenas**, depois de aprovação editorial. A órbita e o relevo ajudam a seguir a costa entre as duas linhas. As etiquetas mantêm boa leitura durante o passeio. Para comparar áreas, encaixar muitos nomes ou mostrar limites sem distorção de perspectiva, o mapa plano continua mais simples de conferir.

| Trabalho para outra cena | Mapa atual | Estudo WebGL |
| --- | --- | --- |
| Trocar o percurso na mesma região | Ajustar câmera, traços e nomes no módulo do mapa | Reaproveitar a malha e os shaders, editar câmera e rotas em `motor.js`, nomes em `legendas.js` e conferir a projeção |
| Mudar de região | Refazer vetores, atlas e composição | Refazer vetores, recorte de altitude e atlas, atualizar limites da grade e projeção, testar legibilidade na inclinação máxima e nos dois tamanhos |
| Levar à produção | Composição do canal já integrada | Ainda faltam integrar a narração, as legendas, as transições e o fluxo de revisão |

Há mais preparação para uma região nova em 3D. Não há uma segunda cena cronometrada que justifique estimar horas de autoria. O protótipo fica isolado e não altera a produção do Amapá nem o guia de produção.

## Repetir o teste

Dentro desta pasta, em uma máquina com Node e Chrome instalado, execute os comandos individualmente. Defina `CHROME_BIN` se o executável estiver em outro caminho. O ensaio inicia o navegador sem interface, em perfil temporário, e grava em `saida/`.

```sh
node ensaio.cjs gpu
node ensaio.cjs provas 0.3 2 4.1 5.2 6.8
node ensaio.cjs bench
node ensaio.cjs export 1920 30
node ensaio.cjs export 1920 60
node ensaio.cjs export 3840 30
```

Na RTX 5090, confirme o nome da placa nos próprios JSONs da cena. Se aparecer SwiftShader, llvmpipe ou outra GPU, descarte a medição. O servidor precisa expor a GPU gráfica ao navegador e dispor de H.264. A disponibilidade de CUDA por si só não confirma aceleração WebGL.

### Cadência e compressão

`node verificar.cjs` decodifica cada arquivo de `saida/` com o FFprobe e exige uma única pista, duração de sete segundos e instantes de apresentação igualmente espaçados. Também aceita nomes específicos, por exemplo `node verificar.cjs orbis-1920-30 orbis-1920-60 orbis-3840-30`. O vídeo de 30 fps tem 210 quadros e o de 60 fps tem 420. A captura é quadro a quadro, sem gravar a tela.

[![Teste de compressão local](compressao.jpg)](compressao.jpg)

`node compressao.cjs` recompõe os sete segundos das duas exportações de 30 fps com H.264 e alvos de 5 e 18 Mb/s. Usa o mesmo Canvas e as mesmas fontes da ferramenta de comparação. O recorte do quadro de índice 119 pega a câmera em movimento, a 3,97 s. As letras e a linha clara até a foz ficam mais nítidas no recorte de 4K. O nome continua legível nas duas versões.

As taxas foram escolhidas para forçar perdas. São diferentes das [taxas que o YouTube recomenda para enviar originais](https://support.google.com/youtube/answer/1722171?hl=pt-BR). A imagem compara resoluções e orçamentos de bits diferentes. Não foi feito upload. O resultado da recodificação do serviço e a fluidez em cada conexão continuam sem teste.

### Ferramentas opcionais do estúdio

A pasta do protótipo é suficiente para rodar e exportar o 3D. A referência e a recomposição do comparativo dependem dos arquivos locais da produção ORBIS, fora deste PR.

1. `node referencia.cjs` usa o `mapa.cjs`, `tempo.json` e `tmp/atlas.rgb` de `amapa/previa_v2`, a mesma vinheta, Canvas de `lima/previa`, fontes de `010-orbis-video`, FFmpeg e FFprobe. Os dois mapas ficam sem voz e sem legendas de narração.
2. Depois da exportação WebGL em 1080p30, `node comparar.cjs` usa o Canvas e as fontes do estúdio para o letreiro e o FFmpeg para sincronizar os mesmos 210 quadros.
3. Para reconstruir `dados/base.js`, `python -B dados/gerar.py` requer NumPy, Pillow, Shapely 2 e os originais locais `amapa/previa_v2/geo.json` e `amapa/full/regiao.json`.

## Dados e créditos

Vetores da produção Amapá, derivados de [Natural Earth](https://www.naturalearthdata.com/), com o curso histórico do Araguari usado no vídeo. Elevação de [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) no formato Terrarium, nível 6. [Créditos das bases de elevação](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) incluem ETOPO1 da NOAA e GMTED2010 e SRTM do U.S. Geological Survey. O recorte acompanha o gerador. A grade reamostrada tem 912 × 684 pontos entre 62° O e 42° O, de 5° S a 10° N.