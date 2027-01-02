# Produção de O oceano que os mapas apagaram

## Movimento nas cenas em 3D

O próprio cenário deve se mover, mesmo com a câmera parada. Dê aos animais movimentos discretos de respiração, postura, cabeça e orelhas em ritmos diferentes. Faça as ondas quebrarem e recuarem sobre a areia. A espuma, os reflexos e as sombras devem acompanhar o movimento.

Revise o plano sem som em trechos de dois segundos. Se o único movimento vier da câmera ou da legenda, ajuste a animação. Em Lucky Bay, confira também se os pés do filhote deixam a areia, voltam a tocá-la e continuam visíveis acima da legenda.

## Direção e contato com o chão

Antes de postar cada prévia, avance quadro a quadro e confira a direção de todos os objetos animados. Compare o deslocamento com a orientação do corpo e o movimento dos membros. Use um ponto fixo do cenário como referência para distinguir o movimento da câmera de um deslizamento.

Nos animais, acompanhe cada pata na impulsão, no voo e na chegada. Enquanto sustenta o peso, a pata deve permanecer no mesmo ponto do chão. A sombra de contato se desfaz no salto e volta na aterrissagem. Se o corpo parecer andar de costas ou flutuar, corrija a trajetória ou mantenha o animal em posição de descanso. Repita a checagem na cópia que vai para o PR.

## Fim de cada capítulo

Quando a última legenda sair, mantenha o quadro final legível por 1,5 a 2 segundos antes da transição. Desconte o tempo de escurecimento. Na abertura, mantenha o ponto de Lucky Bay, a régua, o paralelo de 60° S e a distância de quase 2.900 km no mesmo lugar durante a pausa.

## Conferência obrigatória da narração

Antes de enviar ao Jorge qualquer prévia ou vídeo final, faça uma transcrição automática em português da voz gravada e confira também a cópia que ele vai ouvir. Compare cada palavra com o trecho aprovado de [roteiro.md](roteiro.md). Na prévia, use o primeiro capítulo. Na entrega final, use o roteiro inteiro. As legendas e as marcações de tempo vêm do texto e não verificam o que o narrador disse.

1. Execute [audio/conferir.py](audio/conferir.py) no ambiente local do Whisper. Use um relatório novo por versão. O programa lê o áudio dos arquivos sem enviar o roteiro ao reconhecedor. Exemplo para a abertura com a voz original e o MP4 de revisão, a partir da pasta do episódio.

   ```powershell
   python -B audio/conferir.py audio/praia.wav previa/revisao.mp4 --relatorio audio/conferencia-abertura.md
   ```

2. Para uma revisão, indique o WAV com as emendas e o MP4 correspondente. Para o vídeo completo, acrescente `--completo`. A saída 2 com relatório indica trechos para escuta. Uma falha de execução ou um relatório de outra versão também impede o envio.
3. Ouça cada divergência, palavra incerta e corte de voz. Confira nomes, números e preposições mesmo quando a transcrição coincidir com o texto. Registre a conclusão de cada escuta. Uma grafia numérica, como “2.900”, precisa corresponder à leitura de todas as palavras. Não descarte automaticamente diferenças como “pra” e “para”.
4. Se uma palavra dita for diferente da aprovada, regrave o trecho antes de postar. Um erro ouvido pelo Jorge continua pendente mesmo que o transcritor tenha previsto a palavra certa. Confira especialmente “Oceano **do** Sul” na última frase da abertura. Se faltar autorização para uma gravação paga, pare a entrega e peça a confirmação ao Jorge.
5. Após cada emenda, refaça a transcrição e a comparação. Só envie o vídeo sem pendências. Publique junto dele o relatório da versão conferida, com os arquivos analisados, o modelo, as divergências, os tempos e a resolução de cada alerta.

## Emendas e aprovação

Preserve a velocidade e as pausas naturais da gravação. Se for preciso substituir uma frase, obtenha autorização do Jorge antes de uma nova gravação paga. Use a mesma voz e confira a cadência em relação ao restante da fala, com tolerância de 10%. Faça a emenda nas pausas com uma transição curta de áudio e iguale o volume. Ajuste a animação e as legendas à nova tomada.

Antes de continuar para os demais capítulos, mostre a abertura revisada ao Jorge e aguarde a aprovação da prévia.
