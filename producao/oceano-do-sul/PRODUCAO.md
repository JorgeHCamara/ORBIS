# Produção de O oceano que os mapas apagaram

## Acabamento das cenas em 3D

Antes de mostrar qualquer cena nova em 3D ao Jorge, compare um quadro dela com a [cena do navio na vila do Amapá](previa/comparacao.jpg), em tamanho equivalente. A cena só segue para revisão quando atingir o mesmo nível de acabamento. Confira quatro aspectos.

- **Luz.** A direção da luz precisa explicar o brilho, a sombra projetada e a sombra de contato. Preserve o volume nas áreas escuras.
- **Cenário.** Escolha elementos próprios do lugar. Separe primeiro plano, assunto e fundo. Em um mapa, use esse espaço para as feições geográficas e as indicações que ajudam a ler a distância ou o limite.
- **Materiais.** Dê às superfícies textura, variação de cor e resposta à luz. Confira se a água reflete o entorno e se o relevo do gelo aparece sem prejudicar os nomes.
- **Atmosfera.** Use névoa e luz de recorte para sugerir distância. Nos globos, verifique a transição entre luz e sombra e o brilho na borda. Preserve o caráter ilustrado e as cores do ORBIS, com azul-marinho, creme e carmim.

Compare também o plano em movimento e em resolução de celular. Se faltar algum desses elementos, volte ao objeto na [biblioteca do motor](motor/README.md), ajuste o material ou o movimento e renderize o trecho de novo. Guarde o quadro comparativo junto da prévia.

## Movimento nas cenas em 3D

O próprio cenário deve se mover, mesmo com a câmera parada. Dê aos animais movimentos discretos de respiração, postura, cabeça e orelhas em ritmos diferentes. Faça as ondas quebrarem e recuarem sobre a areia. A espuma, os reflexos e as sombras devem acompanhar o movimento.

Revise o plano sem som em trechos de dois segundos. Se o único movimento vier da câmera ou da legenda, ajuste a animação. Em Lucky Bay, confira também se os pés do filhote deixam a areia, voltam a tocá-la e continuam visíveis acima da legenda.

## Direção e contato com o chão

Antes de postar cada prévia, avance quadro a quadro e confira a direção de todos os objetos animados. Compare o deslocamento com a orientação do corpo e o movimento dos membros. Use um ponto fixo do cenário como referência para distinguir o movimento da câmera de um deslizamento.

Nos animais, acompanhe cada pata na impulsão, no voo e na chegada. Enquanto sustenta o peso, a pata deve permanecer no mesmo ponto do chão. A sombra de contato se desfaz no salto e volta na aterrissagem. Se o corpo parecer andar de costas ou flutuar, corrija a trajetória ou mantenha o animal em posição de descanso. Repita a checagem na cópia que vai para o PR.

## Pedido de inscrição no capítulo 3

Siga a [regra do canal](../../REGRAS.md). Depois de “sem sair do Atlântico”, grave as duas frases do pedido no mesmo trecho, com a mesma voz e o mesmo ritmo. Inclua ambas nas legendas e na conferência integral com `--completo`. Confira especialmente “do Rio”, “do Atlântico” e “no ORBIS”.

Mantenha visíveis a rota e os nomes do mapa de 1953. Quando o narrador disser “se inscreve no ORBIS”, faça aparecer um botão discreto “Inscreva-se” em creme sobre carmim na margem azul-marinho, fora do mapa e da área das legendas. Retire o botão ao fim de “uma história”, antes da pausa de leitura. Confira o enquadramento na versão para celular.

## Fim de cada capítulo

Quando a última legenda sair, mantenha o quadro final legível por 1,5 a 2 segundos antes da transição. Desconte o tempo de escurecimento. Na abertura, mantenha o ponto de Lucky Bay, a régua, o paralelo de 60° S e a distância de quase 2.900 km no mesmo lugar durante a pausa.

## Conferência obrigatória da narração

Antes de enviar ao Jorge qualquer prévia ou vídeo final, faça uma transcrição automática em português da voz gravada e confira também a cópia que ele vai ouvir. Compare cada palavra com o trecho aprovado de [roteiro.md](roteiro.md). Na prévia, use o primeiro capítulo. Na entrega final, use o roteiro inteiro. As legendas e as marcações de tempo vêm do texto e não verificam o que o narrador disse.

1. Execute [audio/conferir.py](audio/conferir.py) no ambiente local do Whisper. Use um relatório novo por versão. O programa lê o áudio dos arquivos sem enviar o roteiro ao reconhecedor. Exemplo para a abertura com a voz original e o MP4 de revisão, a partir da pasta do episódio.

   ```powershell
   python -B audio/conferir.py audio/praia.wav previa/revisao.mp4 --relatorio audio/conferencia-abertura.md
   ```

2. Para uma revisão, indique o WAV com as emendas e o MP4 correspondente. Para o vídeo completo, acrescente `--completo`. A saída 2 com relatório indica trechos para escuta. Uma falha de execução ou um relatório de outra versão também impede o envio.
3. Sinalize **toda palavra com confiança abaixo de 85%**, antes de arredondar o valor. Sinalize também palavras sem duração válida e todas as ocorrências de **do, no, da, na, de, em**, mesmo com confiança alta. Confira essas preposições no roteiro para detectar omissões. Uma sílaba pode mudar o lugar ou o nome que o ouvinte entende.
   - Ouça cada ocorrência isoladamente, com uma margem curta de áudio, e depois dentro da frase. Confira também os cortes, os nomes e os números por extenso. Preserve na lista as diferenças de escrita e as contrações, como “pra” e “para”.
   - Para cada alerta, registre a regravação ou justifique no comentário do PR por que a fala original pode ser mantida. Se a escuta for inconclusiva, deixe a ocorrência pendente. A confiança do modelo não substitui a escuta.
4. Se uma palavra dita for diferente da aprovada, regrave o trecho antes de postar. Um erro ouvido pelo Jorge continua pendente mesmo que o transcritor tenha previsto a palavra certa. Confira especialmente “Oceano **do** Sul” na última frase da abertura. Se faltar autorização para uma gravação paga, pare a entrega e peça a confirmação ao Jorge.
5. Após cada emenda, refaça a transcrição e a comparação. Só envie o vídeo sem pendências. Junto com a prévia ou o vídeo final, publique no PR o relatório dos arquivos conferidos e a lista de alertas. Para cada ocorrência, informe o tempo, a palavra, a confiança, o motivo e a decisão com justificativa. Se não houver alertas, registre isso no comentário.

## Emendas e aprovação

Preserve a velocidade e as pausas naturais da gravação. Se for preciso substituir uma frase, obtenha autorização do Jorge antes de uma nova gravação paga. Use a mesma voz e confira a cadência em relação ao restante da fala, com tolerância de 10%. Faça a emenda nas pausas com uma transição curta de áudio e iguale o volume. Ajuste a animação e as legendas à nova tomada.

Antes de continuar para os demais capítulos, mostre a abertura revisada ao Jorge e aguarde a aprovação da prévia.
