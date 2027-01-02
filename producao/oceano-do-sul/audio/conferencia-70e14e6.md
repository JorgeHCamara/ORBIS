# Conferência da narração · Primeiro capítulo

**Revisão necessária.** Há diferenças ou itens para escuta.

## Escuta da [prévia 70e14e6](https://github.com/JorgeHCamara/ORBIS/blob/70e14e67b4b525f61f89752a5d1c2bb7250a2146/producao/oceano-do-sul/previa/revisao.mp4)

**Duas correções pendentes.** Esta conferência documenta a gravação anterior às [correções solicitadas](https://github.com/JorgeHCamara/ORBIS/pull/6#issuecomment-8296339672). Os horários nesta tabela são os do vídeo.

| Tempo | O que conferir | Resultado da escuta |
| --- | --- | --- |
| 0:00–0:02 e 0:16–0:18 | 1937 e 1953 | O narrador lê os anos por extenso como no roteiro. |
| 0:09, 0:35 e 0:38 | “pra saber”, “pra entrar” e “pro mapa” | As formas curtas são audíveis. O Whisper expandiu as contrações. |
| 0:13–0:15 | “Oceano do Sul dava a volta” | O fim de “dava” e o artigo se juntam na fala. O Whisper registrou o artigo na voz isolada e o omitiu no MP4. A escuta não permite distinguir duas vogais separadas. |
| 0:22–0:28 | “O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa” | O texto está presente. A partir de “mas”, as palavras saem apressadas. Regravar só as 14 palavras a partir de “mas”. |
| 0:29–0:31 | “tem uma praia onde às vezes” | “tem” e “às” são audíveis. |
| 0:39 | “o da organização” | Ouve-se “o”, como na transcrição da voz isolada. O Whisper escreveu “ou” ao processar a mixagem. |
| 0:41–0:46 | “Da mesma praia até o Oceano do Sul são quase dois mil e novecentos quilômetros.” | O número e a unidade são lidos por extenso. Na escuta, “do” pode soar como “no”. Regravar a frase inteira com a consoante de “do” bem nítida. |

O Whisper registrou “do” nas duas versões, com confiança de 68,8% no WAV. Uma segunda transcrição local com Wav2Vec2 em português também produziu “do” no trecho final. O problema de dicção apontado pelo Jorge continuou perceptível na escuta. A próxima versão exige nova comparação e escuta das duas emendas antes do envio.

## Método

Faster Whisper medium, em português, sem legendas nem texto-guia. O relógio parte do zero de cada arquivo. A comparação preserva acentos, contrações e números. Ignora maiúsculas e pontuação externa.

SHA-256 de roteiro.md `2180f7507258b85f0175e586d4f19a8bd48ed4dbe53cff5e6ce65ee2edb2224a`

As diferenças de escrita exigem escuta. Os itens com confiança abaixo de 75% ou duração nula também entram na lista. Uma coincidência de texto não descarta erro de pronúncia nem anula uma correção pedida pelo Jorge.

## praia.wav

SHA-256 do arquivo `de7232c8ea81749aa2a81ebba2492e3ea079c16dc86294974888186fe32248dd`

139 palavras no roteiro e 128 itens na transcrição. 6 trechos divergentes e 9 itens para escuta.

### Transcrição automática

Em 1937, um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele, o Oceano do Sul dava a volta na Antártida. Na edição de 1953, esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano, basta molhar o pé ali para entrar no oceano do sul. Agora, troque para o mapa internacional, o da organização que cuida desse livro. Da mesma praia até o oceano do sul, são quase 2 .900 quilômetros.

| Tempo no arquivo (s) | Roteiro | Whisper |
| --- | --- | --- |
| 0.24–1.70 | mil novecentos e trinta e sete, | 1937, |
| 9.04–9.28 | pra | para |
| 16.28–17.46 | mil novecentos e cinquenta e três, | 1953, |
| 34.92–35.14 | pra | para |
| 37.48–37.74 | pro | para o |
| 44.18–45.14 | dois mil e novecentos | 2 .900 |

| Tempo no arquivo (s) | Palavra | Confiança do modelo |
| --- | --- | --- |
| 9.04–9.28 | para | 68.4% |
| 13.82–13.90 | a | 59.9% |
| 22.32–22.70 | O | 68.1% |
| 24.02–24.02 | mas | 98.8% |
| 29.08–29.30 | tem | 60.9% |
| 30.00–30.24 | às | 68.1% |
| 34.92–35.14 | para | 60.3% |
| 42.88–43.08 | do | 68.8% |
| 44.18–44.58 | 2 | 56.8% |

## revisao.mp4

SHA-256 do arquivo `8217d495449fddce64cd9ed42bf5d24ccb08bbc8a1709bf9f902d1e0fd0b0a9d`

139 palavras no roteiro e 127 itens na transcrição. 8 trechos divergentes e 8 itens para escuta.

### Transcrição automática

Em 1937, um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele, o oceano do sul dava volta na Antártida. Na edição de 1953, esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou. Mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália, tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano, basta molhar o pé ali para entrar no oceano do sul. Agora, troque para o mapa internacional, ou da organização que cuida desse livro. Da mesma praia até o oceano do sul, são quase 2 .900 km.

| Tempo no arquivo (s) | Roteiro | Whisper |
| --- | --- | --- |
| 0.66–2.12 | mil novecentos e trinta e sete, | 1937, |
| 9.48–9.72 | pra | para |
| 14.24–14.24 | a | ∅ |
| 16.68–17.90 | mil novecentos e cinquenta e três, | 1953, |
| 35.34–35.54 | pra | para |
| 37.90–38.16 | pro | para o |
| 39.40–39.52 | o | ou |
| 44.52–46.16 | dois mil e novecentos quilômetros. | 2 .900 km. |

| Tempo no arquivo (s) | Palavra | Confiança do modelo |
| --- | --- | --- |
| 9.48–9.72 | para | 64.7% |
| 13.48–13.72 | sul | 49.4% |
| 14.24–14.54 | volta | 57.2% |
| 23.84–24.34 | Mas | 72.8% |
| 30.44–30.66 | às | 64.4% |
| 35.34–35.54 | para | 55.8% |
| 44.52–44.96 | 2 | 54.3% |
| 45.58–46.16 | km. | 46.0% |
