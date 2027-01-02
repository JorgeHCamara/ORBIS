# Conferência da narração · Primeiro capítulo

**Conferência da quinta prévia · 49,70 s.** A mudança desta versão é visual. Copiei o áudio da [quarta prévia](escuta-previa-v4.md) sem recodificar. O SHA-256 dos pacotes AAC do MP4 de revisão é idêntico nas duas cópias, `1b9a58d53b7622e381c66e8238839f9321268f17e511d291c8d218738dd2375f`. Também conferi a igualdade dos fluxos das versões locais de 1080p e 720p com os respectivos originais.

Refiz a transcrição do WAV e do novo MP4. Só mudou o identificador do arquivo de vídeo. Os dois textos, os tempos, as pontuações e as divergências coincidiram integralmente com o relatório anterior. As decisões da escuta isolada abaixo se aplicam aos mesmos 67 recortes. As linhas marcadas como regravadas se referem à sessão da quarta prévia. Nenhuma fala foi gerada nesta revisão.

**Resultado da escuta.** Conferi as 139 palavras do primeiro capítulo na voz isolada e na cópia de revisão com música e efeitos. Abaixo de 85% de confiança ficaram 14 ocorrências no WAV e 15 no MP4. Com a conferência das preposições, ouvi 34 recortes do WAV e 33 do MP4. As tabelas registram as decisões por ocorrência.

Na primeira passagem, mantive “O nome voltou” e substituí as 14 palavras de “mas” até “mapa”. Na segunda, substituí as 15 palavras de “Da mesma praia” até “quilômetros”. As duas leituras vieram da mesma sessão. As [emendas](praia_revisada.emendas.json) têm transições de 18 ms nas pausas. Mantive a velocidade original das gravações. Contando as pausas, as duas passagens têm 178,57 e 169,11 palavras por minuto, ante 179,50 no restante.

No MP4, o “do” de “Oceano do Sul” começa por volta de 0:44. Ouve-se a consoante inicial nas duas versões do áudio. Em relação à [prévia antes das emendas](escuta-70e14e6.md), a confiança do Whisper nessa palavra passou de 68,80% para 99,51% no WAV e de 82,57% para 99,56% no MP4.

Conferi também os seis trechos em que a transcrição difere do roteiro em cada arquivo. O narrador diz os dois anos e a distância por extenso, inclusive “quilômetros”. O Whisper escreveu os números em algarismos e abreviou a unidade no WAV. Ouve-se “pra saber”, “pra entrar” e “pro mapa”, como no roteiro. O modelo expandiu as três contrações. Mantive as leituras e a grafia do roteiro nas legendas.

Faster Whisper medium, em português, sem legendas nem texto-guia. O relógio parte do zero de cada arquivo. A comparação preserva acentos, contrações e números. Ignora maiúsculas e pontuação externa.

SHA-256 de roteiro.md `2180f7507258b85f0175e586d4f19a8bd48ed4dbe53cff5e6ce65ee2edb2224a`

Ouvir cada divergência e cada palavra abaixo de 85% de confiança. O limite é aplicado antes de arredondar. Conferir também durações inválidas e todas as ocorrências de “do”, “no”, “da”, “na”, “de” e “em”. Registrar a regravação ou justificar a manutenção após escuta isolada. Uma coincidência de texto não anula uma correção pedida pelo Jorge.

## praia_revisada.wav

SHA-256 do arquivo `432b62aaa853d10e3c924419482115e1933070f31c119e0f446d69a4716fc6f8`

139 palavras no roteiro e 128 itens na transcrição. 6 trechos divergentes e 34 itens para escuta.

### Transcrição automática

Em 1937, um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele, o Oceano do Sul dava a volta na Antártida. Na edição de 1953, esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano, basta molhar o pé ali para entrar no oceano do sul. Agora, troque para o mapa internacional, o da organização que cuida desse livro. Da mesma praia até o oceano do sul são quase 2 .900 km.

| Tempo no arquivo (s) | Roteiro | Whisper |
| --- | --- | --- |
| 0.24–1.70 | mil novecentos e trinta e sete, | 1937, |
| 9.04–9.28 | pra | para |
| 16.28–17.46 | mil novecentos e cinquenta e três, | 1953, |
| 35.26–35.50 | pra | para |
| 37.82–38.08 | pro | para o |
| 45.16–46.68 | dois mil e novecentos quilômetros. | 2 .900 km. |

### Escuta por ocorrência

| Tempo (s) | Palavra | Confiança | Motivo | Decisão e justificativa |
| --- | --- | --- | --- | --- |
| 0.00–0.24 | Em | 90.92% | preposição | Manter. Ouve-se “Em” antes do ano de 1937. |
| 7.34–7.56 | de | 99.76% | preposição | Manter. O “de” liga “guias” a “navegação”. |
| 9.04–9.28 | para | 68.41% | abaixo de 85% | Manter. Ouve-se “pra saber”, como no roteiro. O modelo expandiu a contração. |
| 9.90–10.24 | de | 99.51% | preposição | Manter. “Nome de cada trecho” está nítido. |
| 10.76–10.94 | do | 99.66% | preposição | Manter. A expressão é “trecho do mar”. |
| 12.48–12.80 | Oceano | 83.01% | abaixo de 85% | Manter. “Oceano” está audível antes de “do Sul”. |
| 12.80–13.06 | do | 99.12% | preposição | Manter. A consoante de “do” está clara no primeiro “Oceano do Sul”. |
| 13.82–13.90 | a | 59.91% | abaixo de 85% | Manter a leitura ligada. O “a” se funde com a vogal final de “dava”. O Whisper registrou o artigo no WAV. |
| 14.12–14.30 | na | 75.73% | abaixo de 85%, preposição | Manter. Ouve-se “na Antártida”, com as vogais ligadas. |
| 15.52–15.62 | Na | 98.49% | preposição | Manter. A frase começa com “Na edição”. |
| 15.96–16.28 | de | 99.32% | preposição | Manter. O “de” introduz o ano de 1953. |
| 18.92–19.06 | da | 99.17% | preposição | Manter. “Sumiu da lista” está nítido. |
| 19.28–19.50 | de | 99.41% | preposição | Manter. A locução diz “lista de oceanos”. |
| 21.30–21.44 | no | 99.22% | preposição | Manter. Ouve-se “no mesmo lugar”. |
| 22.32–22.70 | O | 76.51% | abaixo de 85% | Manter. O artigo de “O nome” soa como “u”, sem omissão. |
| 25.94–26.14 | de | 99.41% | preposição | Regravado. A preposição em “muda de oceano” liga as duas palavras sem engolir a vogal seguinte. |
| 27.26–27.44 | de | 99.12% | preposição | Regravado. Ouve-se “troca de mapa” ao fim do trecho. |
| 28.44–28.54 | No | 98.58% | preposição | Manter. A frase começa com “No sul”. |
| 28.54–28.74 | sul | 82.08% | abaixo de 85% | Manter. “Sul” indica a região da Austrália e é audível. |
| 28.74–29.00 | da | 97.51% | preposição | Manter. Ouve-se “sul da Austrália”. |
| 29.42–29.64 | tem | 69.38% | abaixo de 85% | Manter. “Tem uma praia” está presente na voz. |
| 30.34–30.60 | às | 78.17% | abaixo de 85% | Manter. Ouve-se a locução “às vezes”. |
| 31.84–32.02 | na | 99.37% | preposição | Manter. O fim da frase é “cangurus na areia”. |
| 35.26–35.50 | para | 60.99% | abaixo de 85% | Manter. Ouve-se “pra entrar” na leitura ligada. O modelo expandiu “pra”. |
| 35.70–35.90 | no | 98.63% | preposição | Manter. O “no” de “entrar no Oceano” está nítido. |
| 36.20–36.40 | do | 99.76% | preposição | Manter. Aqui se ouve “do Sul” depois de “entrar no Oceano”. |
| 36.40–36.56 | sul. | 77.10% | abaixo de 85% | Manter. “Sul” fecha o nome do oceano antes da pausa. |
| 39.34–39.44 | o | 81.88% | abaixo de 85% | Manter. Ouve-se o artigo “o” em “o da organização”. |
| 39.44–39.60 | da | 99.41% | preposição | Manter. A referência é “o da organização”. |
| 41.76–41.98 | Da | 99.07% | preposição | Regravado. A frase começa com “Da mesma praia”, com a consoante inicial nítida. |
| 43.58–43.86 | do | 99.51% | preposição | Regravado. O “d” se distingue em “Oceano do Sul”, inclusive no recorte isolado. |
| 44.12–44.62 | são | 62.40% | abaixo de 85% | Regravado. “São” é audível após a pausa antes da distância. |
| 45.16–45.58 | 2 | 67.48% | abaixo de 85% | Regravado. A fala traz “dois mil e novecentos” por extenso. O modelo separou o número em dois itens. |
| 46.12–46.68 | km. | 40.62% | abaixo de 85% | Regravado. O narrador diz “quilômetros” até a última sílaba. O modelo abreviou a unidade. |

## revisao.mp4

SHA-256 do arquivo `fe691c48d7cab74f8693977f13deba63da7b8faf938adb8491c1920b9558c8a4`

139 palavras no roteiro e 128 itens na transcrição. 6 trechos divergentes e 33 itens para escuta.

### Transcrição automática

Em 1937, um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele, o Oceano do Sul dava a volta na Antártida. Na edição de 1953, esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano basta molhar o pé ali para entrar no oceano do sul. Agora troque para o mapa internacional, o da organização que cuida desse livro. da mesma praia até o oceano do sul são quase 2 .900 quilômetros

| Tempo no arquivo (s) | Roteiro | Whisper |
| --- | --- | --- |
| 0.66–2.12 | mil novecentos e trinta e sete, | 1937, |
| 9.48–9.70 | pra | para |
| 16.70–17.90 | mil novecentos e cinquenta e três, | 1953, |
| 35.68–35.92 | pra | para |
| 38.24–38.50 | pro | para o |
| 45.51–46.53 | dois mil e novecentos | 2 .900 |

### Escuta por ocorrência

| Tempo (s) | Palavra | Confiança | Motivo | Decisão e justificativa |
| --- | --- | --- | --- | --- |
| 0.00–0.66 | Em | 81.45% | abaixo de 85%, preposição | Manter. Ouve-se “Em” antes do ano de 1937. |
| 7.78–7.98 | de | 99.66% | preposição | Manter. O “de” liga “guias” a “navegação”. |
| 9.48–9.70 | para | 65.04% | abaixo de 85% | Manter. Ouve-se “pra saber”, como no roteiro. O modelo expandiu a contração. |
| 10.32–10.66 | de | 99.37% | preposição | Manter. “Nome de cada trecho” está nítido. |
| 11.18–11.36 | do | 99.61% | preposição | Manter. A expressão é “trecho do mar”. |
| 12.90–13.20 | Oceano | 78.32% | abaixo de 85% | Manter. “Oceano” está audível antes de “do Sul”. |
| 13.20–13.46 | do | 98.93% | preposição | Manter. A consoante de “do” está clara no primeiro “Oceano do Sul”. |
| 14.24–14.32 | a | 55.71% | abaixo de 85% | Manter a leitura ligada. O artigo em “dava a volta” soa junto com o último “a” de “dava”. Ambas as transcrições registram o artigo. |
| 14.54–14.74 | na | 82.28% | abaixo de 85%, preposição | Manter. Ouve-se “na Antártida”, com as vogais ligadas. |
| 15.96–16.04 | Na | 97.85% | preposição | Manter. A frase começa com “Na edição”. |
| 16.38–16.70 | de | 99.27% | preposição | Manter. O “de” introduz o ano de 1953. |
| 19.34–19.48 | da | 98.83% | preposição | Manter. “Sumiu da lista” está nítido. |
| 19.70–19.88 | de | 99.17% | preposição | Manter. A locução diz “lista de oceanos”. |
| 20.56–21.04 | A | 62.11% | abaixo de 85% | Manter. O artigo e a vogal inicial de “água” se ligam naturalmente em “A água continuou”. |
| 21.72–21.86 | no | 98.49% | preposição | Manter. Ouve-se “no mesmo lugar”. |
| 26.38–26.56 | de | 99.41% | preposição | Regravado. A preposição em “muda de oceano” liga as duas palavras sem engolir a vogal seguinte. |
| 27.68–27.86 | de | 98.54% | preposição | Regravado. Ouve-se “troca de mapa” ao fim do trecho. |
| 28.84–28.96 | No | 98.73% | preposição | Manter. A frase começa com “No sul”. |
| 28.96–29.16 | sul | 81.25% | abaixo de 85% | Manter. “Sul” indica a região da Austrália e é audível. |
| 29.16–29.42 | da | 97.02% | preposição | Manter. Ouve-se “sul da Austrália”. |
| 29.84–30.06 | tem | 64.45% | abaixo de 85% | Manter. “Tem uma praia” está presente na voz. |
| 30.78–31.00 | às | 67.97% | abaixo de 85% | Manter. Ouve-se a locução “às vezes”. |
| 32.28–32.44 | na | 99.07% | preposição | Manter. O fim da frase é “cangurus na areia”. |
| 34.44–34.86 | basta | 59.38% | abaixo de 85% | Manter. Depois de “mapa australiano”, ouve-se “basta molhar o pé” sobre o som da praia. |
| 35.68–35.92 | para | 59.18% | abaixo de 85% | Manter. Ouve-se “pra entrar” na leitura ligada. O modelo expandiu “pra”. |
| 36.12–36.34 | no | 98.39% | preposição | Manter. O “no” de “entrar no Oceano” está nítido. |
| 36.62–36.82 | do | 99.61% | preposição | Manter. Aqui se ouve “do Sul” depois de “entrar no Oceano”. |
| 36.82–37.04 | sul. | 79.69% | abaixo de 85% | Manter. “Sul” fecha o nome do oceano antes da pausa. |
| 39.78–39.88 | o | 77.98% | abaixo de 85% | Manter. Ouve-se o artigo “o” em “o da organização”. |
| 39.88–40.02 | da | 99.46% | preposição | Manter. A referência é “o da organização”. |
| 41.55–42.37 | da | 36.67% | abaixo de 85%, preposição | Regravado. Ouve-se “Da mesma praia” após a pausa. A primeira sílaba está completa tanto na voz isolada quanto na mixagem. |
| 43.99–44.25 | do | 99.56% | preposição | Regravado. O “d” se distingue em “Oceano do Sul”, inclusive no recorte isolado. |
| 45.51–45.99 | 2 | 48.39% | abaixo de 85% | Regravado. A fala traz “dois mil e novecentos” por extenso. O modelo separou o número em dois itens. |
