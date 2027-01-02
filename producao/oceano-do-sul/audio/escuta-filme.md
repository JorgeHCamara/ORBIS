# Conferência integral da narração · O oceano que os mapas apagaram

**Escuta concluída nas duas versões.**

Foram registradas 887 decisões nas duas faixas integrais. Cada arquivo foi comparado com as 1.454 palavras do [roteiro](../roteiro.md), incluindo 209 ocorrências de “do”, “no”, “da”, “na”, “de” e “em”.

O [conferir.py](conferir.py) rodou com `--completo` e Faster Whisper medium em português, sem receber o roteiro, as legendas ou os tempos das palavras. O relógio da edição delimita os capítulos para a escuta. Os intervalos da tabela são os do reconhecimento, a partir do zero de cada arquivo. A comparação conserva acentos, números e contrações.

| Arquivo | Itens | Abaixo de 85% | Duração inválida | Preposições | Itens sinalizados | Divergências | Linhas |
|---|---:|---:|---:|---:|---:|---:|---:|
| voz.wav | 1414 | 163 | 4 | 209 | 368 | 71 | 439 |
| revisao.m4a | 1416 | 181 | 4 | 210 | 380 | 68 | 448 |

O limite de 85% é aplicado antes do arredondamento. Uma palavra pode reunir vários motivos. Cada divergência ocupa uma linha adicional, com as confianças na ordem da fala reconhecida. O símbolo ∅ indica ausência de palavra em um dos textos. Uma omissão na transcrição pode corresponder a uma palavra audível. Uma duração nula pode ocorrer na divisão entre palavras.

Cada decisão considera o recorte com margem curta e a frase em contexto. A escuta incluiu as duas fontes em mono, com trechos longos comprimidos em memória para reprodução. “Regravado” identifica um trecho já substituído e conferido nesta montagem. A coluna Whisper mantém a grafia produzida pelo modelo.

SHA-256 do roteiro `a2d43ab0894109a88d5e367aa93861dc83701fb7f3cda0ad7365d943c0a22d29`.

SHA-256 do relógio da montagem `53815e3c8ce135c16cde6652927285e6e3538e4961fcb2bd285364a9b09e5c8c`.

## Frases regravadas

A lista usa os tempos do roteiro na montagem. Os recortes de escuta a seguir usam os tempos estimados de forma independente pelo Whisper.

| Capítulo | Início–fim | Nova leitura |
|---:|---|---|
| 1 | 00:23,98–00:28,08 | mas até hoje tem praia que muda de oceano quando você troca de mapa. |
| 1 | 00:42,18–00:47,21 | Da mesma praia até o Oceano do Sul são quase dois mil e novecentos quilômetros. |
| 2 | 01:24,17–01:30,41 | Um navio pode seguir esse círculo sempre pra leste e dar a volta no mundo sem esbarrar num continente. |
| 5 | 03:45,79–03:49,31 | Os marinheiros apelidaram essa faixa do sul de quarenta rugidores. |
| 5 | 03:59,87–04:03,93 | Mesmo assim, o vento e as ondas empurraram o Bounty de volta pra leste. |
| 6 | 04:43,43–04:46,41 | A África fica a milhares de quilômetros da Antártida. |
| 7 | 05:44,25–05:49,63 | Essas áreas do continente parecem fatias de pizza que vão se estreitando na direção do Polo Sul. |
| 9 | 07:04,66–07:07,98 | Na passagem de Drake, a água da superfície esfriou de repente. |
| 9 | 07:14,48–07:17,00 | O navio tinha cruzado a borda da água gelada. |

## Nova leitura de “Um navio pode seguir esse círculo…”

A frase inteira foi regravada e conferida no arquivo de origem. Os tempos desta tabela partem do início de `continente.wav`. A única divergência de texto foi “pra” reconhecido como “para o” em 00:02,52–00:02,80. A escuta em contexto e nos recortes confirma “pra leste”.

SHA-256 da tomada `3c397c69f913d21549341198eb84d7cce59aa90ba2176506c0190a8318beabb4`.

| Início–fim | Whisper | Confiança | Decisão e justificativa |
|---|---|---|---|
| 00:00,00–00:00,24 | Um | 80,18% | Manter. O artigo inicial se ouve inteiro. |
| 00:02,14–00:02,52 | sempre | 77,20% | Manter. A voz retoma “sempre” após “círculo”. |
| 00:02,52–00:02,80 | para | 61,62% | Manter. A sílaba é a forma curta “pra”. |
| 00:02,80–00:02,80 | o | 45,80% | Manter. Sem artigo separado antes de “leste”. O modelo indicou duração nula. |
| 00:03,64–00:03,88 | dar | 79,00% | Manter. O verbo liga “e” a “a volta”. |
| 00:04,18–00:04,36 | no | 93,46% | Manter. A locução diz “volta no mundo”. |
| 00:05,62–00:05,76 | num | 71,53% | Manter. O N inicial e a vogal nasal se ouvem em “num continente”. |

## voz.wav

SHA-256 do arquivo `a826d97543ec4cf0910144e88f84804c34d1ff2c4f4de8f34c6e15a9443a5f99`.

<details><summary>Texto integral reconhecido</summary>

Em 1937 um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele o oceano do sul dava volta na Antártida. Na edição de 1953 esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano, basta molhar o pé ali para entrar no oceano do sul. Agora troque para o mapa internacional, o da organização que cuida desse livro. Da mesma praia até o oceano do sul são quase 2 .900 quilômetros. Imagine um mapa retangular que mostre o mundo inteiro até o Polo Sul. Espere um alfinete no canto de baixo, à esquerda, e outro no meio da borda de baixo. Na Terra, que distância separa os dois alfinetes? Zero. Nesse mapa, o Polo Sul, que é um ponto só, fica esticado pela borda de baixo inteira. O limite do Oceano do Sul fica a 60 graus ao sul do Equador. No mapa retangular, essa linha parece tão comprida quanto o Equador. Mas, num globo, uma volta pelo Equador é tão comprida quanto duas voltas nesse círculo. Um navio pode seguir esse círculo sempre para leste e dar a volta no mundo sem esbarrar num continente. A 60 graus ao norte do Equador, o navio não completaria a volta. No Canadá, por exemplo, a linha passa por terra firme. Em 1953, era difícil decidir onde o Oceano do Sul começava. Existe uma faixa onde a água gelada da Antártida encontra a água mais quente que vem do norte. Vamos chamar essa faixa de Borda da Água Gelada. Essa borda muda de lugar com as estações, e por isso não servia como limite fixo no mapa. Então, os autores do livro dividiram o mar em volta da Antártida entre três oceanos. Uma linha ia do Cabo Horn, na ponta da América do Sul, até a Antártida. Outras duas linhas saíam do Sul da África e da Tasmânia, na Austrália. Entre a África e a Tasmânia, o Índico ia até Antártida, dava para embarcar no Rio de Janeiro e chegar a Antártida sem sair do Atlântico. Se você não sabia que dava para ir do Rio a Antártida sem sair do Atlântico, se inscreve no Orbes. Toda semana tem um mapa escondendo uma história. Em 2002, os autores prepararam uma nova edição, com o Oceano do Sul de volta. Mas faltavam duas páginas sobre o mar entre o Japão e a Coreia do Sul. Os dois países discordavam sobre o nome desse mar. A disputa travou a publicação do livro inteiro. Em 2023, a organização que cuida do livro mudou só os limites em volta da Antártida. O Oceano do Sul voltou ao mapa internacional sem uma edição nova Hoje, a mesma viagem do rio Antártida atravessa dois oceanos A 60 graus sul, o navio sai do Atlântico e entra no Oceano do Sul Por que um veleiro na ponta da América do Sul virou em direção a África para chegar ao Taiti? Em 1788, um veleiro chamado Bounty tentou contornar o Cabo Horn. Para chegar ao Taichi por ali, o veleiro precisava seguir para o oeste. Só que perto do Cabo, o vento costuma soprar para o leste. No sul, tem menos terra para frear o vento do que no norte. Por isso, os ventos dos 40 graus sul costumam ser mais fortes que os dos 40 graus norte. Os marinheiros apelidaram essa faixa do sul de 40 rugidores. Mais ao sul vem os 50 furiosos e os 60 oivantes O baunte chegou até os 60 oivantes onde hoje fica o oceano do sul Mesmo assim o vento e as ondas empurraram o baunte de volta para leste. Em 12 dias o veleiro recuou quase 400 quilômetros As ondas entravam no navio e a tripulação tinha que bombear a água pra fora de hora em hora. Depois de um mês tentando contornar o Cabo Horn, o capitão desistiu dessa rota. Virou o navio pra leste, a favor do vento, e atravessou o Atlântico rumo a África. O Bounty contornou o sul da África, cruzou o Índico e passou pelo sul da Austrália. Assim chegou ao Taiti pelo outro lado do Pacífico. Os mesmos ventos que empurraram o Bounty também movem uma corrente de água que dá a volta na Antártida. A África fica a milhares de quilômetros da Antártida. A América do Sul chega bem mais perto. E da Antártida sai uma península cumprida que aponta de volta para a América do Sul. Entre as duas pontas fica a passagem de Drake. Com cerca de 800 km de largura, é o trecho mais estreito da volta. A corrente inteira tem que passar por ali. Imagine toda a água que os rios do mundo despejam juntos no mar em um segundo. No mesmo tempo, a corrente leva, pela passagem de Drake, mais de 100 vezes esse volume em média. Do sul do Chile, navios da Marinha do Brasil atravessam essa corrente até a ilha Rei Jorge. Argentina, Chile e Reino Unido dizem que essa mesma ilha é deles. O Brasil mantém ali a estação de pesquisa Comandante Ferraz. Mas o Brasil não reivindica a ilha, nem qualquer outra parte da Antártida. Ao todo, sete países reivindicam terras na Antártida. Essas áreas do continente parecem fatias de pizza que vão se estreitando na direção do Polo Sul. Do lado do Pacífico sobra um pedaço do continente que nenhum país diz ser seu. Um acordo entre vários países congelou as disputas por terra na Antártida. Nenhum deles precisou abrir mão do que já dizia ser seu. Enquanto o acordo valer, nenhum país pode reivindicar uma fatia nova nem ampliar a anterior. O Polo Sul fica em terra firme, no meio da Antártida. Já o Polo Norte fica no meio de um oceano. Se você furasse o gelo no Polo Norte, encontraria água do mar. No Polo Sul, são cerca de 2 .700 metros de gelo até a rocha. Mesmo apoiada em terra firme, essa camada de gelo se move. Tchau! O que aconteceria se você espetasse um alfinete de verdade no gelo para marcar o Polo Sul? Um ano depois o alfinete estaria a uns 10 metros do lugar certo. O gelo carrega até os prédios da estação de pesquisa do Polo Sul. Todo 1º de janeiro a equipe coloca uma nova marca no lugar exato do polo. E no mar, dá para marcar o começo do Oceano do Sul com um termômetro? Em 2011, um navio de pesquisa saiu do Chile rumo à Antártida. Na passagem de Drake, a água da superfície esfriou de repente. Em apenas 74 km, a temperatura caiu de cerca de 5 graus para 2 ,5. O navio tinha cruzado a borda da água gelada. Mas, no mapa, o Oceano do Sul começa no círculo dos 60 graus, por isso, ainda faltavam quase 150 km para entrar nesse oceano. O círculo que marca o começo do Oceano do Sul no mapa fica sempre no mesmo lugar, já a borda da água gelada dá a volta na Antártida, passando hora por dentro, ora por fora desse círculo. Entre o trecho mais ao norte e o mais ao sul da borda, a diferença passa de dois mil quilômetros. No sul do Atlântico, a ilha da Geórgia do Sul fica a centenas de quilômetros ao norte do círculo. Mas a borda da água gelada passa ainda mais ao norte, além da ilha. Assim, a Geórgia do Sul fica fora do Oceano do Sul no mapa, mais cercada de água antártica. A borda da água gelada também separa grupos de animais. Um exemplo é o crio, um bichinho parecido com um camarão. Na Geórgia do Sul, ele é o principal alimento dos lobos marinhos. Certas espécies de crio são comuns de um lado da borda e raras do outro. Em navios de pesquisa, cientistas puxavam crio com redes e, pelo tipo encontrado, sabiam de que lado da borda estavam. . Em 1953, os mapas apagaram o Oceano do Sul. Hoje, o nome voltou, mas ainda dá para desenhar o começo dele de dois jeitos. E se o mapa fosse seu? Onde você marcaria o começo dele? No círculo a 60 graus ao sul do Equador ou na borda da água gelada.

</details>

### 1. A praia dos cangurus

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V01.01 | 00:00,00–00:00,66 | Em | Em | 89,75% | preposição | Manter. A abertura nasal de “Em mil” é audível. |
| V01.02 | 00:00,66–00:02,12 | mil novecentos e trinta e sete, | 1937 | 98,44% | divergência | Manter. O ano soa por extenso, com “trinta e sete” completo. |
| V01.03 | 00:02,12–00:02,58 | um | um | 32,84% | abaixo de 85% | Manter. O artigo nasal liga o ano a “livro”. |
| V01.04 | 00:05,16–00:05,46 | cada | cada | 82,96% | abaixo de 85% | Manter. “Cada oceano” conserva as duas sílabas de “cada”. |
| V01.05 | 00:07,76–00:08,00 | de | de | 99,80% | preposição | Manter. “Guias de navegação” tem a ligação com D. |
| V01.06 | 00:09,48–00:09,72 | pra | para | 69,19% | divergência | Manter. O áudio traz a forma reduzida “pra saber”. |
| V01.07 | 00:09,48–00:09,72 | pra | para | 69,19% | abaixo de 85% | Manter. O R de “pra” vem junto do P, sem outra vogal entre eles. |
| V01.08 | 00:10,32–00:10,66 | de | de | 99,71% | preposição | Manter. Ouve-se “nome de cada”. |
| V01.09 | 00:11,18–00:11,36 | do | do | 99,71% | preposição | Manter. “Trecho do mar” termina com o D antes de “mar”. |
| V01.10 | 00:12,58–00:12,90 | o | o | 64,70% | abaixo de 85% | Manter. O artigo se ouve depois da pausa de “Nele”. |
| V01.11 | 00:13,22–00:13,48 | do | do | 99,56% | preposição | Manter. “Do Sul” tem D audível entre os dois nomes. |
| V01.12 | 00:13,48–00:13,74 | Sul | sul | 62,06% | abaixo de 85% | Manter. A palavra termina antes de “dava”. |
| V01.13 | 00:14,24–00:14,24 | a | ∅ | — | omissão no ASR | Manter. As duas vogais de “dava a volta” se unem na leitura corrente. |
| V01.14 | 00:14,24–00:14,54 | volta | volta | 59,18% | abaixo de 85% | Manter. O V se destaca na passagem de “dava a” para “volta”. |
| V01.15 | 00:14,54–00:14,74 | na | na | 69,48% | abaixo de 85%, preposição | Manter. Ouve-se o N que liga “volta” a “Antártida”. |
| V01.16 | 00:15,94–00:16,04 | Na | Na | 97,17% | preposição | Manter. O N inicia a nova frase em “Na edição”. |
| V01.17 | 00:16,38–00:16,70 | de | de | 99,71% | preposição | Manter. Há um D breve depois de “edição”. |
| V01.18 | 00:16,70–00:17,90 | mil novecentos e cinquenta e três, | 1953 | 98,83% | divergência | Manter. “Mil novecentos e cinquenta e três” é dito por extenso. |
| V01.19 | 00:17,90–00:18,60 | esse | esse | 69,14% | abaixo de 85% | Manter. Ouve-se “esse nome” após a pausa do ano. |
| V01.20 | 00:19,34–00:19,48 | da | da | 99,37% | preposição | Manter. “Sumiu da lista” traz o D. |
| V01.21 | 00:19,70–00:19,92 | de | de | 99,61% | preposição | Manter. A leitura liga “lista de oceanos”. |
| V01.22 | 00:21,74–00:21,86 | no | no | 99,02% | preposição | Manter. “No mesmo lugar” traz a nasal correta. |
| V01.23 | 00:22,74–00:23,12 | O | O | 77,73% | abaixo de 85% | Manter. O artigo abre “O nome voltou”. |
| V01.24 | 00:26,34–00:26,56 | de | de | 99,37% | preposição | Regravado. Ouve-se “muda de oceano” na nova leitura. |
| V01.25 | 00:27,68–00:27,86 | de | de | 99,22% | preposição | Regravado. O D em “troca de mapa” está preservado. |
| V01.26 | 00:28,86–00:28,96 | No | No | 98,68% | preposição | Manter. “No sul” inicia a frase seguinte de forma nítida. |
| V01.27 | 00:28,96–00:29,16 | sul | sul | 81,64% | abaixo de 85% | Manter. “Sul” tem S de entrada antes de “da”. |
| V01.28 | 00:29,16–00:29,42 | da | da | 97,71% | preposição | Manter. Ouve-se “da Austrália” em sequência. |
| V01.29 | 00:29,84–00:30,06 | tem | tem | 66,06% | abaixo de 85% | Manter. “Tem uma praia” conserva o verbo. |
| V01.30 | 00:30,76–00:31,02 | às | às | 74,56% | abaixo de 85% | Manter. “Às vezes” soa com S ligado ao V. |
| V01.31 | 00:32,26–00:32,44 | na | na | 99,27% | preposição | Manter. O N de “na areia” aparece após “cangurus”. |
| V01.32 | 00:35,68–00:35,92 | pra | para | 63,77% | divergência | Manter. A fala reduz a preposição em “pra entrar”. |
| V01.33 | 00:35,68–00:35,92 | pra | para | 63,77% | abaixo de 85% | Manter. “Ali pra entrar” tem a contração prevista. |
| V01.34 | 00:36,12–00:36,32 | no | no | 98,63% | preposição | Manter. Ouve-se a nasal de “no Oceano” após “entrar”. |
| V01.35 | 00:36,62–00:36,82 | do | do | 99,76% | preposição | Manter. Há D antes de “Sul”. |
| V01.36 | 00:36,82–00:37,00 | Sul. | sul. | 76,51% | abaixo de 85% | Manter. O S de “Sul” é claro no fim da frase. |
| V01.37 | 00:37,90–00:38,24 | troque | troque | 69,42% | abaixo de 85% | Manter. “Troque” está inteiro após a pausa. |
| V01.38 | 00:38,24–00:38,50 | pro | para o | 93,95% / 98,58% | divergência | Manter. A leitura contrai “para o” em “pro mapa”. |
| V01.39 | 00:39,76–00:39,86 | o | o | 80,91% | abaixo de 85% | Manter. O artigo retoma “mapa” depois da pausa. |
| V01.40 | 00:39,86–00:40,02 | da | da | 99,27% | preposição | Manter. Ouve-se “da organização”. |
| V01.41 | 00:42,18–00:42,40 | Da | Da | 99,02% | preposição | Regravado. O D abre “Da mesma praia” na nova frase. |
| V01.42 | 00:44,00–00:44,28 | do | do | 99,46% | preposição | Regravado. O D de “Oceano do Sul” está nítido no último trecho. |
| V01.43 | 00:44,54–00:45,04 | são | são | 64,50% | abaixo de 85% | Regravado. Ouve-se “são quase” antes da distância. |
| V01.44 | 00:45,56–00:46,00 | dois mil e novecentos | 2 | 67,04% | abaixo de 85% | Regravado. “Dois” inicia a distância antes de “mil”. |
| V01.45 | 00:45,56–00:46,54 | dois mil e novecentos | 2 .900 | 67,04% / 92,99% | divergência | Regravado. A voz diz “dois mil e novecentos” por extenso. |
| V01.46 | 00:46,54–00:47,16 | quilômetros. | quilômetros. | 81,44% | abaixo de 85% | Regravado. O final de “quilômetros” permanece inteiro. |

### 2. Dois alfinetes no mesmo lugar

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V02.01 | 00:53,78–00:54,00 | Polo | Polo | 72,58% | abaixo de 85% | Manter. O nome “Polo Sul” se ouve antes da pausa. |
| V02.02 | 00:54,84–00:55,10 | Espete | Espere | 77,05% | divergência | Manter. O T de “Espete” soa como em “alfinete”, inclusive na repetição lenta. |
| V02.03 | 00:54,84–00:55,10 | Espete | Espere | 77,05% | abaixo de 85% | Manter. A última sílaba soa “te”, ligada a “um”. |
| V02.04 | 00:55,66–00:55,80 | no | no | 99,32% | preposição | Manter. Ouve-se “no canto” depois de “alfinete”. |
| V02.05 | 00:56,10–00:56,30 | de | de | 97,41% | preposição | Manter. “De baixo” vem após “canto”. |
| V02.06 | 00:57,98–00:58,24 | no | no | 99,56% | preposição | Manter. “Outro no meio” contém o N. |
| V02.07 | 00:58,44–00:58,64 | da | da | 99,22% | preposição | Manter. O D liga “meio” a “borda”. |
| V02.08 | 00:58,90–00:59,06 | de | de | 98,63% | preposição | Manter. A voz completa “borda de baixo”. |
| V02.09 | 01:00,02–01:00,14 | Na | Na | 99,32% | preposição | Manter. “Na Terra” abre a pergunta com N. |
| V02.10 | 01:00,14–01:00,54 | Terra, | Terra, | 49,41% | abaixo de 85% | Manter. “Terra” é clara antes da pausa. |
| V02.11 | 01:09,02–01:09,14 | de | de | 99,46% | preposição | Manter. Ouve-se “borda de baixo inteira”. |
| V02.12 | 01:11,10–01:11,30 | do | do | 99,76% | preposição | Manter. A ligação é “limite do Oceano”. |
| V02.13 | 01:11,60–01:11,80 | do | do | 99,66% | preposição | Manter. Há um D entre “Oceano” e “Sul”. |
| V02.14 | 01:11,98–01:12,28 | fica | fica | 73,58% | abaixo de 85% | Manter. O verbo está presente em “fica a sessenta”. |
| V02.15 | 01:12,44–01:12,86 | sessenta | 60 | 97,80% | divergência | Manter. A latitude é dita por extenso. |
| V02.16 | 01:12,86–01:13,32 | graus | graus | 82,45% | abaixo de 85% | Manter. A unidade “graus” está completa. |
| V02.17 | 01:13,72–01:13,88 | do | do | 99,80% | preposição | Manter. O D aparece em “sul do Equador”. |
| V02.18 | 01:14,94–01:15,04 | No | No | 96,44% | preposição | Manter. “No mapa” começa com som nasal. |
| V02.19 | 01:16,34–01:16,76 | parece | parece | 60,64% | abaixo de 85% | Manter. O verbo vem antes da ênfase em “tão”. |
| V02.20 | 01:19,48–01:19,62 | num | num | 37,55% | abaixo de 85% | Manter. A nasal final de “num” se ouve antes de “globo”. |
| V02.21 | 01:26,28–01:26,70 | sempre | sempre | 80,22% | abaixo de 85% | Regravado. “Sempre” está inteiro na nova leitura, logo após “círculo”. |
| V02.22 | 01:26,70–01:26,96 | pra | para | 89,89% | divergência | Regravado. Ouve-se “pra leste”. A transcrição expande a forma curta. |
| V02.23 | 01:26,96–01:27,40 | leste | leste | 74,55% | abaixo de 85% | Regravado. “Leste” ficou claro antes da conjunção. |
| V02.24 | 01:27,40–01:27,74 | e | e | 84,72% | abaixo de 85% | Regravado. A voz faz a ligação “e dar a volta”. |
| V02.25 | 01:28,04–01:28,14 | a | a | 81,49% | abaixo de 85% | Regravado. O artigo soa ligado ao verbo em “dar a volta”. |
| V02.26 | 01:28,34–01:28,58 | no | no | 97,75% | preposição | Regravado. A leitura traz “no mundo”, com a consoante nasal inicial. |
| V02.27 | 01:29,76–01:29,90 | num | num | 60,60% | abaixo de 85% | Regravado. Ouve-se “num continente” com nasalização da vogal. |
| V02.28 | 01:30,94–01:31,32 | sessenta | 60 | 93,90% | divergência | Manter. O número sessenta é dito por extenso. |
| V02.29 | 01:32,04–01:32,22 | do | do | 99,46% | preposição | Manter. A leitura é “norte do Equador”. |
| V02.30 | 01:34,91–01:35,59 | No | No | 74,71% | abaixo de 85%, preposição | Manter. O N inicial se ouve em “No Canadá”. |
| V02.31 | 01:36,17–01:36,17 | por | por | 99,61% | duração inválida | Manter. Ouve-se “por exemplo” perto de 01:36,10. A duração nula vem do ASR. |

### 3. Do Brasil à Antártida sem sair do Atlântico

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V03.01 | 01:41,09–01:41,67 | Em | Em | 95,51% | preposição | Manter. A nasal em “Em mil” abre o capítulo. |
| V03.02 | 01:41,67–01:42,25 | mil novecentos e cinquenta e três, | 1953, | 99,22% | divergência | Manter. O ano é dito por extenso, terminando em “cinquenta e três”. |
| V03.03 | 01:45,29–01:45,55 | do | do | 99,61% | preposição | Manter. O D em “Oceano do Sul” está presente. |
| V03.04 | 01:49,07–01:49,31 | da | da | 98,54% | preposição | Manter. Ouve-se a ligação “gelada da Antártida”. |
| V03.05 | 01:51,71–01:51,85 | do | do | 99,76% | preposição | Manter. A origem é “do norte”, com D inicial. |
| V03.06 | 01:51,85–01:52,13 | norte. | norte. | 68,12% | abaixo de 85% | Manter. “Norte” encerra a frase sem corte. |
| V03.07 | 01:53,73–01:54,23 | de | de | 98,39% | preposição | Manter. O “de” se ouve antes da pausa que destaca “borda”. |
| V03.08 | 01:54,23–01:54,67 | borda | Borda | 68,40% | abaixo de 85% | Manter. A palavra “borda” recebe a ênfase da voz. |
| V03.09 | 01:54,67–01:54,83 | da | da | 96,34% | preposição | Manter. Ouve-se “borda da água”. |
| V03.10 | 01:56,07–01:56,53 | Essa | Essa | 74,85% | abaixo de 85% | Manter. “Essa” inicia a retomada depois da pausa. |
| V03.11 | 01:57,19–01:57,35 | de | de | 99,41% | preposição | Manter. A voz diz “muda de lugar”. |
| V03.12 | 02:01,17–02:01,31 | no | no | 99,12% | preposição | Manter. O N de “no mapa” é audível. |
| V03.13 | 02:03,37–02:03,51 | do | do | 99,17% | preposição | Manter. A leitura é “autores do livro”. |
| V03.14 | 02:04,73–02:04,99 | em | em | 95,75% | preposição | Manter. O “em” liga “mar” a “volta”. |
| V03.15 | 02:05,19–02:05,43 | da | da | 98,73% | preposição | Manter. Há um D audível em “volta da Antártida”. |
| V03.16 | 02:05,89–02:06,33 | entre | entre | 83,89% | abaixo de 85% | Manter. “Entre” vem antes da ênfase em “três”. |
| V03.17 | 02:08,79–02:08,95 | do | do | 98,54% | preposição | Manter. Ouve-se “ia do cabo Horn”. |
| V03.18 | 02:09,77–02:09,97 | na | na | 98,93% | preposição | Manter. “Na ponta” tem nasal nítida depois da pausa. |
| V03.19 | 02:10,31–02:10,41 | da | da | 99,27% | preposição | Manter. O D liga “ponta” a “América”. |
| V03.20 | 02:10,61–02:10,85 | do | do | 99,66% | preposição | Manter. O nome soa “América do Sul”. |
| V03.21 | 02:14,25–02:14,43 | do | do | 99,61% | preposição | Manter. Em “saíam do sul”, o D confirma a origem. |
| V03.22 | 02:14,43–02:14,67 | sul | Sul | 49,51% | abaixo de 85% | Manter. A leitura traz a palavra “sul”. |
| V03.23 | 02:14,67–02:14,99 | da | da | 98,00% | preposição | Manter. Ouve-se o D em “sul da África”. |
| V03.24 | 02:15,41–02:15,61 | da | da | 96,48% | preposição | Manter. A ligação é “e da Tasmânia”. |
| V03.25 | 02:15,61–02:16,15 | Tasmânia, | Tasmânia, | 77,22% | abaixo de 85% | Manter. “Tasmânia” se ouve inteira antes da pausa. |
| V03.26 | 02:16,23–02:16,45 | na | na | 99,56% | preposição | Manter. O N de “na Austrália” introduz a localização. |
| V03.27 | 02:17,50–02:18,00 | Entre | Entre | 59,33% | abaixo de 85% | Manter. “Entre a África” abre a frase seguinte. |
| V03.28 | 02:18,64–02:18,72 | a | a | 83,89% | abaixo de 85% | Manter. O artigo está ligado ao E em “e a Tasmânia”. |
| V03.29 | 02:18,72–02:19,26 | Tasmânia, | Tasmânia, | 74,35% | abaixo de 85% | Manter. O nome “Tasmânia” é repetido antes de “Índico”. |
| V03.30 | 02:20,44–02:20,44 | a | ∅ | — | omissão no ASR | Manter. O artigo se funde à vogal de “Antártida” logo após “até”. |
| V03.31 | 02:22,26–02:22,40 | pra | para | 76,51% | divergência | Manter. A leitura traz “pra embarcar”. |
| V03.32 | 02:22,26–02:22,40 | pra | para | 76,51% | abaixo de 85% | Manter. A voz reduz “para” a uma sílaba depois de “Dava”. |
| V03.33 | 02:22,76–02:22,90 | no | no | 98,19% | preposição | Manter. O N em “no Rio” confirma o local do embarque. |
| V03.34 | 02:23,02–02:23,16 | de | de | 98,63% | preposição | Manter. O nome “Rio de Janeiro” contém a ligação com D. |
| V03.35 | 02:24,00–02:24,16 | à | a | 72,17% | divergência | Manter. A vogal de ligação se ouve em “chegar à Antártida”. A crase é gráfica. |
| V03.36 | 02:24,00–02:24,16 | à | a | 72,17% | abaixo de 85% | Manter. Há continuidade entre “chegar” e o A de “Antártida”. |
| V03.37 | 02:25,24–02:25,46 | do | do | 99,22% | preposição | Manter. Ouve-se “sem sair do Atlântico” antes da chamada. |
| V03.38 | 02:27,82–02:27,96 | pra | para | 81,74% | divergência | Manter. O áudio reduz a preposição em “pra ir”. |
| V03.39 | 02:27,82–02:27,96 | pra | para | 81,74% | abaixo de 85% | Manter. “Dava pra ir” tem uma sílaba breve entre os verbos. |
| V03.40 | 02:28,08–02:28,22 | do | do | 97,66% | preposição | Manter. O D de “do Rio” marca o ponto de partida. |
| V03.41 | 02:28,22–02:28,50 | Rio | Rio | 71,88% | abaixo de 85% | Manter. “Rio” tem R audível e termina antes da vogal de ligação. |
| V03.42 | 02:28,50–02:28,68 | à | a | 85,11% | divergência | Manter. Ouve-se “do Rio à Antártida”. A grafia do roteiro mantém a crase. |
| V03.43 | 02:29,64–02:29,86 | do | do | 98,49% | preposição | Manter. A chamada repete “do Atlântico”, com D. |
| V03.44 | 02:31,04–02:31,22 | no | no | 99,02% | preposição | Manter. A expressão é “se inscreve no ORBIS”, com N. |
| V03.45 | 02:31,22–02:31,66 | ORBIS. | Orbes. | 66,31% | divergência | Manter. A voz diz ORBIS, com final em “bis”. O reconhecimento grafou “Orbes”. |
| V03.46 | 02:31,22–02:31,66 | ORBIS. | Orbes. | 66,31% | abaixo de 85% | Manter. O I e o S finais do nome do canal são audíveis. |

### 4. As duas páginas que faltavam

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V04.01 | 02:37,04–02:37,36 | Em | Em | 80,37% | abaixo de 85%, preposição | Manter. “Em dois mil” começa pela sílaba nasal. |
| V04.02 | 02:37,36–02:38,00 | dois mil e dois, | 2002, | 99,32% | divergência | Manter. Ouve-se o ano “dois mil e dois” por extenso. |
| V04.03 | 02:40,90–02:41,10 | o | o | 73,63% | abaixo de 85% | Manter. O artigo junta-se à vogal de “Oceano”. |
| V04.04 | 02:41,34–02:41,54 | do | do | 99,46% | preposição | Manter. “Do Sul” traz o D depois de “Oceano”. |
| V04.05 | 02:41,70–02:41,92 | de | de | 97,51% | preposição | Manter. “De volta” está completo no fim da frase. |
| V04.06 | 02:46,74–02:46,94 | do | do | 99,27% | preposição | Manter. O nome “Coreia do Sul” contém o D. |
| V04.07 | 02:52,64–02:52,76 | do | do | 99,71% | preposição | Manter. Ouve-se “publicação do livro”. |
| V04.08 | 02:54,52–02:54,68 | Em | Em | 98,68% | preposição | Manter. Há uma sílaba nasal antes de “dois mil”. |
| V04.09 | 02:54,68–02:55,36 | dois mil e vinte e três, | 2023, | 99,32% | divergência | Manter. “Dois mil e vinte e três” é pronunciado por extenso. |
| V04.10 | 02:56,90–02:57,06 | do | do | 99,37% | preposição | Manter. O D aparece em “cuida do livro”. |
| V04.11 | 02:58,54–02:58,82 | em | em | 99,27% | preposição | Manter. Ouve-se “limites em volta”. |
| V04.12 | 02:59,02–02:59,22 | da | da | 98,68% | preposição | Manter. “Volta da Antártida” preserva o D. |
| V04.13 | 03:00,15–03:00,67 | O | O | 71,44% | abaixo de 85% | Manter. O artigo se ouve no início da frase sobre o retorno do nome. |
| V04.14 | 03:00,99–03:01,21 | do | do | 98,97% | preposição | Manter. O nome é “Oceano do Sul”, com D. |
| V04.15 | 03:05,09–03:05,65 | Hoje, | Hoje, | 38,53% | abaixo de 85% | Manter. “Hoje” marca a passagem para o presente. |
| V04.16 | 03:06,59–03:06,77 | do | do | 98,63% | preposição | Manter. O D em “do Rio” identifica a origem. |
| V04.17 | 03:06,77–03:07,05 | Rio | rio | 76,76% | abaixo de 85% | Manter. O nome “Rio” é claro após a palavra “do”. |
| V04.18 | 03:07,05–03:07,05 | à | ∅ | — | omissão no ASR | Manter. O A ligando “Rio” a “Antártida” se ouve na frase e na repetição mais lenta. |
| V04.19 | 03:09,81–03:10,17 | A | A | 70,02% | abaixo de 85% | Manter. A vogal de início antecede a latitude. |
| V04.20 | 03:10,17–03:10,59 | sessenta | 60 | 80,62% | divergência | Manter. A latitude é dita por extenso. |
| V04.21 | 03:10,17–03:10,59 | sessenta | 60 | 80,62% | abaixo de 85% | Manter. Ouve-se “sessenta”, seguido pela unidade. |
| V04.22 | 03:10,59–03:10,85 | graus | graus | 65,98% | abaixo de 85% | Manter. “Graus” é pronunciado por inteiro. |
| V04.23 | 03:10,85–03:11,15 | sul, | sul, | 45,31% | abaixo de 85% | Manter. “Sul” está claro após “graus”. |
| V04.24 | 03:12,07–03:12,27 | do | do | 99,71% | preposição | Manter. A voz diz “sai do Atlântico”, com D. |
| V04.25 | 03:13,29–03:13,45 | no | no | 99,41% | preposição | Manter. “Entra no Oceano” tem a nasal esperada. |
| V04.26 | 03:13,85–03:14,03 | do | do | 99,66% | preposição | Manter. O D confirma o nome “Oceano do Sul”. |
| V04.27 | 03:14,69–03:14,69 | Por | Por | 78,52% | abaixo de 85%, duração inválida | Manter. O tempo do ASR cai na pausa. O “Por” da pergunta seguinte se ouve em 03:17,05. |

### 5. O caminho mais longo pro Taiti

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V05.01 | 03:17,99–03:18,25 | na | na | 94,38% | preposição | Manter. “na ponta” liga o veleiro à posição geográfica. |
| V05.02 | 03:18,65–03:18,77 | da | da | 99,22% | preposição | Manter. “ponta da América” traz o artigo contraído. |
| V05.03 | 03:18,99–03:19,25 | do | do | 99,46% | preposição | Manter. “América do Sul” sai completo. |
| V05.04 | 03:19,91–03:20,07 | em | em | 98,19% | preposição | Manter. “virou em direção” está encadeado e distingue-se o em. |
| V05.05 | 03:20,37–03:20,55 | à | a | 76,90% | divergência | Manter. Em “direção à África”, o som de a corresponde à crase do texto. |
| V05.06 | 03:20,37–03:20,55 | à | a | 76,90% | abaixo de 85% | Manter. O a antes de “África” é breve e audível. A crase só muda a escrita. |
| V05.07 | 03:20,99–03:21,23 | pra | para | 60,06% | divergência | Manter. A fala reduz “para” a “pra” em “pra chegar”. |
| V05.08 | 03:20,99–03:21,23 | pra | para | 60,06% | abaixo de 85% | Manter. O grupo “pra chegar” está inteiro. |
| V05.09 | 03:21,63–03:22,05 | Taiti? | Taiti? | 76,34% | abaixo de 85% | Manter. “Taiti” tem a sílaba final tônica no fim da pergunta. |
| V05.10 | 03:22,67–03:23,15 | Em | Em | 85,60% | preposição | Manter. “Em” abre a data após a pausa. |
| V05.11 | 03:23,15–03:24,51 | mil setecentos e oitenta e oito, | 1788, | 97,27% | divergência | Manter. A data foi lida por extenso, “mil setecentos e oitenta e oito”. |
| V05.12 | 03:27,83–03:27,97 | Horn. | Horn. | 75,29% | abaixo de 85% | Manter. O nome “Horn” vem logo após “cabo”. |
| V05.13 | 03:28,75–03:28,93 | Pra | Para | 82,57% | divergência | Manter. “Pra chegar” inicia a frase seguinte. |
| V05.14 | 03:28,75–03:28,93 | Pra | Para | 82,57% | abaixo de 85% | Manter. O ataque de “pra” é claro depois da pausa. |
| V05.15 | 03:29,37–03:29,61 | Taiti | Taichi | 54,36% | divergência | Manter. “Taiti” tem o ti palatalizado na pronúncia brasileira. |
| V05.16 | 03:29,37–03:29,61 | Taiti | Taichi | 54,36% | abaixo de 85% | Manter. O destino ouvido em “chegar ao Taiti” é o mesmo da pergunta inicial. |
| V05.17 | 03:31,41–03:31,77 | pra | para o | 92,09% / 98,78% | divergência | Manter. Ouve-se “pra oeste”. A vogal inicial de oeste se liga a pra. |
| V05.18 | 03:31,77–03:32,07 | oeste. | oeste. | 78,71% | abaixo de 85% | Manter. A direção é “oeste”, com o início vocálico ligado à preposição. |
| V05.19 | 03:33,23–03:33,51 | perto | perto | 57,32% | abaixo de 85% | Manter. “Só que perto” tem pausa curta e “perto” completo. |
| V05.20 | 03:33,51–03:33,75 | do | do | 99,17% | preposição | Manter. “perto do cabo” está completo. |
| V05.21 | 03:33,75–03:34,15 | cabo | Cabo, | 84,42% | abaixo de 85% | Manter. O termo “cabo” é claro antes de “o vento”. |
| V05.22 | 03:35,01–03:35,41 | soprar | soprar | 82,06% | abaixo de 85% | Manter. O verbo de “costuma soprar” está claro. |
| V05.23 | 03:35,41–03:35,61 | pra | para o | 93,60% / 74,80% | divergência | Manter. Ouve-se “pra leste” depois de “soprar”. |
| V05.24 | 03:35,61–03:35,61 | pra | o | 74,80% | abaixo de 85%, duração inválida | Manter. Não há “o” separado antes de “leste”. O marcador de duração zero é do reconhecedor. |
| V05.25 | 03:36,85–03:37,03 | No | No | 98,83% | preposição | Manter. “No sul” inicia a frase após a pausa. |
| V05.26 | 03:37,03–03:37,31 | sul, | sul, | 63,96% | abaixo de 85% | Manter. “sul” se ouve inteiro antes de “tem menos terra”. |
| V05.27 | 03:38,27–03:38,47 | pra | para | 95,51% | divergência | Manter. “terra pra frear” traz a redução coloquial prevista. |
| V05.28 | 03:39,05–03:39,17 | do | do | 88,13% | preposição | Manter. “vento do que” inclui o do da comparação. |
| V05.29 | 03:39,23–03:39,41 | no | no | 93,70% | preposição | Manter. “no norte” fecha a comparação. |
| V05.30 | 03:41,47–03:41,79 | quarenta | 40 | 98,00% | divergência | Manter. “quarenta” é a leitura do número da latitude sul. |
| V05.31 | 03:41,79–03:42,03 | graus | graus | 73,49% | abaixo de 85% | Manter. “graus” segue o primeiro “quarenta”. |
| V05.32 | 03:42,03–03:42,29 | sul | sul | 82,81% | abaixo de 85% | Manter. “sul” fecha a primeira latitude e distingue o hemisfério. |
| V05.33 | 03:44,15–03:44,47 | quarenta | 40 | 99,51% | divergência | Manter. “quarenta” reaparece por extenso na latitude norte. |
| V05.34 | 03:45,56–03:45,94 | Os | Os | 78,37% | abaixo de 85% | Manter. “Os marinheiros” começa com o artigo plural. |
| V05.35 | 03:47,54–03:47,78 | do | do | 99,41% | preposição | Manter. “faixa do sul” inclui o do. |
| V05.36 | 03:47,78–03:47,90 | sul | sul | 64,99% | abaixo de 85% | Manter. Ouve-se “sul” entre do e de. |
| V05.37 | 03:47,90–03:48,26 | de | de | 96,53% | preposição | Manter. “de quarenta rugidores” introduz o apelido. |
| V05.38 | 03:48,26–03:48,70 | quarenta | 40 | 92,48% | divergência | Manter. O número do apelido é dito “quarenta”. |
| V05.39 | 03:50,56–03:50,80 | vêm | vem | 42,68% | divergência | Manter. “vêm os cinquenta” concorda com a enumeração. O acento distingue o plural na escrita. |
| V05.40 | 03:50,56–03:50,80 | vêm | vem | 42,68% | abaixo de 85% | Manter. A sequência “ao sul vêm os” é contínua. |
| V05.41 | 03:51,20–03:51,64 | cinquenta | 50 | 97,02% | divergência | Manter. “cinquenta furiosos” é dito por extenso. |
| V05.42 | 03:52,80–03:53,88 | sessenta uivantes. | 60 oivantes | 99,22% / 78,10% | divergência | Manter. Em “sessenta uivantes”, a vogal inicial do apelido soa arredondada. |
| V05.43 | 03:53,28–03:53,88 | sessenta uivantes. | oivantes | 78,10% | abaixo de 85% | Manter. O ditongo de “uivantes” soa próximo de “oi”, sem perda do restante do apelido. |
| V05.44 | 03:53,88–03:54,82 | O | O | 18,14% | abaixo de 85% | Manter. O recorte pega a pausa e o artigo que introduz “O Bounty”. O sujeito fica claro no contexto. |
| V05.45 | 03:54,82–03:55,22 | Bounty | baunte | 67,75% | divergência | Manter. O nome inglês Bounty tem a pronúncia aproximada de “báunti”. |
| V05.46 | 03:54,82–03:55,22 | Bounty | baunte | 67,75% | abaixo de 85% | Manter. A sílaba tônica de Bounty se ouve antes de “chegou”. |
| V05.47 | 03:56,06–03:57,14 | sessenta uivantes, | 60 oivantes | 98,44% / 99,40% | divergência | Manter. “sessenta uivantes” é repetido com a mesma abertura do ditongo. |
| V05.48 | 03:57,14–03:57,54 | onde | onde | 54,20% | abaixo de 85% | Manter. “onde hoje” liga o destino do veleiro à localização atual. |
| V05.49 | 03:58,76–03:58,94 | do | do | 99,71% | preposição | Manter. “Oceano do Sul” está completo. |
| V05.50 | 04:00,70–04:01,10 | o | o | 50,44% | abaixo de 85% | Manter. O artigo de “o vento” acompanha “Mesmo assim”. |
| V05.51 | 04:02,68–04:02,90 | Bounty | baunte | 97,09% | divergência | Manter. Ouve-se o mesmo nome Bounty em “empurraram o Bounty”. |
| V05.52 | 04:02,90–04:03,18 | de | de | 99,02% | preposição | Manter. “de volta” inclui o de. |
| V05.53 | 04:03,38–04:03,58 | pra | para | 60,01% | divergência | Manter. A direção vem em “de volta pra leste”. |
| V05.54 | 04:03,38–04:03,58 | pra | para | 60,01% | abaixo de 85% | Manter. A redução “pra” liga volta a leste. |
| V05.55 | 04:03,58–04:04,24 | leste. | leste. | 77,98% | abaixo de 85% | Manter. “leste” termina a frase claramente. |
| V05.56 | 04:04,62–04:04,70 | Em | Em | 97,02% | preposição | Manter. “Em doze dias” começa com a preposição. |
| V05.57 | 04:04,70–04:05,00 | doze | 12 | 95,56% | divergência | Manter. O intervalo é lido “doze dias”. |
| V05.58 | 04:06,74–04:07,44 | quatrocentos | 400 | 98,88% | divergência | Manter. “quatrocentos” é dito por extenso após “quase”. |
| V05.59 | 04:07,44–04:07,98 | quilômetros. | quilômetros | 81,51% | abaixo de 85% | Manter. “quilômetros” está inteiro no fim da medida. |
| V05.60 | 04:08,49–04:09,19 | As | As | 58,01% | abaixo de 85% | Manter. A retomada “As ondas” ocorre depois da pausa. |
| V05.61 | 04:10,09–04:10,23 | no | no | 98,78% | preposição | Manter. “entravam no navio” tem a contração no. |
| V05.62 | 04:10,57–04:10,95 | e | e | 77,64% | abaixo de 85% | Manter. A conjunção liga “navio” a “a tripulação”. |
| V05.63 | 04:12,15–04:12,41 | ∅ | a | 71,34% | acréscimo no ASR | Manter. Em “bombear água”, a vogal final do verbo emenda na vogal tônica de água. Não se distingue um artigo extra. |
| V05.64 | 04:12,15–04:12,41 | ∅ | a | 71,34% | abaixo de 85% | Manter. O trecho “bombear água pra fora” é fluido. O a marcado pelo ASR coincide com a junção das vogais. |
| V05.65 | 04:12,51–04:12,77 | pra | pra | 53,61% | abaixo de 85% | Manter. “pra fora” traz a forma reduzida de para. |
| V05.66 | 04:13,01–04:13,33 | de | de | 61,43% | abaixo de 85%, preposição | Manter. “de hora” introduz a frequência. |
| V05.67 | 04:13,45–04:13,65 | em | em | 99,61% | preposição | Manter. “em hora” completa a expressão “de hora em hora”. |
| V05.68 | 04:15,01–04:15,23 | de | de | 99,71% | preposição | Manter. “Depois de um mês” inclui o de. |
| V05.69 | 04:16,69–04:16,93 | cabo | Cabo | 69,81% | abaixo de 85% | Manter. “cabo Horn” está bem marcado na segunda ocorrência. |
| V05.70 | 04:20,53–04:20,67 | pra | pra | 73,58% | abaixo de 85% | Manter. “Virou o navio pra leste” tem a preposição reduzida. |
| V05.71 | 04:21,33–04:21,45 | a | a | 72,12% | abaixo de 85% | Manter. “a favor” aparece após a indicação de rumo. |
| V05.72 | 04:21,65–04:21,81 | do | do | 99,41% | preposição | Manter. “do vento” completa a locução. |
| V05.73 | 04:23,81–04:23,89 | à | a | 61,52% | divergência | Manter. Em “rumo à África” a vogal a é audível. |
| V05.74 | 04:23,81–04:23,89 | à | a | 61,52% | abaixo de 85% | Manter. A pronúncia do a em “à África” corresponde à crase escrita. |
| V05.75 | 04:25,63–04:25,89 | Bounty | Bounty | 59,78% | abaixo de 85% | Manter. Bounty é retomado como sujeito de “contornou”. |
| V05.76 | 04:26,63–04:26,77 | sul | sul | 62,35% | abaixo de 85% | Manter. “sul da África” é claro no itinerário. |
| V05.77 | 04:26,77–04:27,05 | da | da | 98,88% | preposição | Manter. A contração da liga sul e África. |
| V05.78 | 04:29,43–04:29,71 | da | da | 96,34% | preposição | Manter. Ouve-se “pelo sul da Austrália”. |
| V05.79 | 04:31,33–04:31,69 | chegou | chegou | 44,85% | abaixo de 85% | Manter. O verbo em “Assim, chegou” está inteiro após a pausa. |
| V05.80 | 04:31,85–04:32,25 | Taiti | Taiti | 78,69% | abaixo de 85% | Manter. “Taiti” se ouve em “chegou ao Taiti”. |
| V05.81 | 04:32,93–04:33,11 | do | do | 99,61% | preposição | Manter. “do Pacífico” fecha a explicação do percurso. |

### 6. Onde a corrente se aperta

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V06.01 | 04:36,13–04:36,67 | Os | Os | 83,45% | abaixo de 85% | Manter. “Os mesmos ventos” entra com o artigo plural após a pausa. |
| V06.02 | 04:38,29–04:38,63 | Bounty | Bounty | 53,85% | abaixo de 85% | Manter. Bounty é o mesmo nome de navio ouvido no capítulo anterior. |
| V06.03 | 04:40,41–04:40,75 | de | de | 99,37% | preposição | Manter. “corrente de água” contém o de. |
| V06.04 | 04:41,13–04:41,45 | dá | dá | 82,08% | abaixo de 85% | Manter. Ouve-se “que dá a volta”, com as vogais juntas. |
| V06.05 | 04:41,81–04:42,07 | na | na | 89,36% | preposição | Manter. “na Antártida” está claro no fim da frase. |
| V06.06 | 04:45,09–04:45,29 | de | de | 99,51% | preposição | Manter. “milhares de quilômetros” traz a ligação de antes da unidade. |
| V06.07 | 04:45,65–04:45,85 | da | da | 99,66% | preposição | Manter. “da Antártida” completa a distância da África. |
| V06.08 | 04:47,03–04:47,29 | do | do | 99,71% | preposição | Manter. “América do Sul” está completo. |
| V06.09 | 04:49,45–04:49,65 | da | da | 97,36% | preposição | Manter. “E da Antártida” introduz a origem da península. |
| V06.10 | 04:50,23–04:50,43 | sai | sai | 71,44% | abaixo de 85% | Manter. “sai uma península” inclui o verbo. |
| V06.11 | 04:51,15–04:51,79 | comprida | cumprida | 85,97% | divergência | Manter. A vogal inicial de “comprida” soa fechada. A extensão da península deixa claro o sentido. |
| V06.12 | 04:51,79–04:52,01 | que | que | 76,07% | abaixo de 85% | Manter. “que aponta” aparece depois de “comprida”. |
| V06.13 | 04:52,41–04:52,75 | de | de | 98,88% | preposição | Manter. Ouve-se “aponta de volta”. |
| V06.14 | 04:53,03–04:53,21 | pra | para | 77,25% | abaixo de 85% | Manter. “pra América” é dito de forma ligada. |
| V06.15 | 04:53,03–04:53,31 | pra | para a | 77,25% / 97,02% | divergência | Manter. A última vogal de “pra” se junta à primeira de “América”. O ASR desdobrou a expressão. |
| V06.16 | 04:53,51–04:53,71 | do | do | 99,85% | preposição | Manter. “do Sul” fecha o nome da América do Sul. |
| V06.17 | 04:55,97–04:56,23 | fica | fica | 63,72% | abaixo de 85% | Manter. “fica a passagem” está claro após a inspiração. |
| V06.18 | 04:56,91–04:57,03 | de | de | 99,61% | preposição | Manter. A preposição em “passagem de Drake” está audível. |
| V06.19 | 04:57,85–04:58,33 | Com | Com | 81,74% | abaixo de 85% | Manter. “Com cerca” abre a estimativa de largura. |
| V06.20 | 04:58,59–04:58,85 | de | de | 99,51% | preposição | Manter. “cerca de oitocentos” traz o de antes do número. |
| V06.21 | 04:58,85–04:59,77 | oitocentos quilômetros | 800 km | 99,41% / 55,52% | divergência | Manter. A largura foi lida “oitocentos quilômetros”, que o ASR abreviou. |
| V06.22 | 04:59,25–04:59,77 | oitocentos quilômetros | km | 55,52% | abaixo de 85% | Manter. “quilômetros” está dito por extenso antes de “de largura”. |
| V06.23 | 04:59,77–05:00,05 | de | de | 97,36% | preposição | Manter. O trecho “de largura” vem completo. |
| V06.24 | 05:01,87–05:02,03 | da | da | 99,56% | preposição | Manter. A contração da é audível em “mais estreito da volta”. |
| V06.25 | 05:07,87–05:08,11 | do | do | 99,37% | preposição | Manter. Ouve-se “os rios do mundo”. |
| V06.26 | 05:09,35–05:09,53 | no | no | 97,90% | preposição | Manter. “juntos no mar” contém o no. |
| V06.27 | 05:09,75–05:10,13 | em | em | 85,21% | preposição | Manter. “em um segundo” liga duas vogais nasais e mantém o sentido temporal. |
| V06.28 | 05:10,13–05:10,31 | um | um | 53,61% | abaixo de 85% | Manter. O numeral “um” precede “segundo”, ligado a em. |
| V06.29 | 05:11,61–05:11,79 | No | No | 98,44% | preposição | Manter. “No mesmo tempo” reaparece após a pausa. |
| V06.30 | 05:14,07–05:14,25 | de | de | 99,32% | preposição | Manter. A segunda passagem de Drake também tem o de. |
| V06.31 | 05:14,95–05:15,33 | de | de | 99,85% | preposição | Manter. “mais de cem” traz a preposição antes do número. |
| V06.32 | 05:15,33–05:15,61 | cem | 100 | 76,46% | divergência | Manter. O número é pronunciado “cem” e aparece em algarismos no ASR. |
| V06.33 | 05:15,33–05:15,61 | cem | 100 | 76,46% | abaixo de 85% | Manter. A expressão “cem vezes” tem o multiplicador inteiro. |
| V06.34 | 05:16,59–05:16,91 | em | em | 66,80% | abaixo de 85%, preposição | Manter. “em média” é audível na ressalva final. |

### 7. Três países, uma ilha e uma estação brasileira

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V07.01 | 05:19,91–05:20,29 | Do | Do | 80,42% | abaixo de 85%, preposição | Manter. O começo “Do sul do Chile” traz a contração de abertura. |
| V07.02 | 05:20,29–05:20,53 | sul | sul | 74,71% | abaixo de 85% | Manter. Ouve-se a direção “sul” no início da frase. |
| V07.03 | 05:20,53–05:20,79 | do | do | 94,04% | preposição | Manter. O segundo do introduz Chile. |
| V07.04 | 05:21,63–05:21,85 | da | da | 98,68% | preposição | Manter. “navios da Marinha” inclui da. |
| V07.05 | 05:21,85–05:22,07 | Marinha | Marinha | 78,37% | abaixo de 85% | Manter. O nome “Marinha” está completo. |
| V07.06 | 05:22,07–05:22,23 | do | do | 99,27% | preposição | Manter. “do Brasil” fecha o nome da Marinha. |
| V07.07 | 05:24,73–05:24,99 | Rei | Rei | 77,93% | abaixo de 85% | Manter. “Rei” precede o nome da ilha. |
| V07.08 | 05:24,99–05:25,37 | George. | Jorge. | 92,19% | divergência | Manter. Ouve-se a pronúncia brasileira de George, que soa como Jorge. A legenda mantém o topônimo aprovado. |
| V07.09 | 05:27,59–05:27,83 | e | e | 84,38% | abaixo de 85% | Manter. O e de “Chile e Reino Unido” é breve e se liga à última vogal de Chile. |
| V07.10 | 05:32,99–05:33,19 | de | de | 99,85% | preposição | Manter. Ouve-se “estação de pesquisa”. |
| V07.11 | 05:34,17–05:34,57 | Ferraz. | Ferraz. | 82,52% | abaixo de 85% | Manter. “Ferraz” fecha o nome da estação com a sílaba tônica final. |
| V07.12 | 05:38,99–05:39,17 | da | da | 99,27% | preposição | Manter. Ouve-se “parte da Antártida”. |
| V07.13 | 05:41,41–05:41,63 | sete | sete | 84,52% | abaixo de 85% | Manter. O número é “sete” antes de “países”. |
| V07.14 | 05:42,95–05:43,13 | na | na | 98,78% | preposição | Manter. “terras na Antártida” contém na. |
| V07.15 | 05:45,01–05:45,23 | do | do | 99,27% | preposição | Manter. “áreas do continente” inclui o do. |
| V07.16 | 05:46,71–05:46,99 | de | de | 99,71% | preposição | Manter. Ouve-se “fatias de pizza”. |
| V07.17 | 05:47,23–05:47,61 | que | que | 76,46% | abaixo de 85% | Manter. “que vão” liga a imagem das fatias à descrição da forma. |
| V07.18 | 05:48,49–05:48,63 | na | na | 98,10% | preposição | Manter. A contração na se ouve em “na direção”. |
| V07.19 | 05:48,95–05:49,11 | do | do | 99,27% | preposição | Manter. “direção do Polo” traz o do. |
| V07.20 | 05:49,11–05:49,39 | Polo | Polo | 69,60% | abaixo de 85% | Manter. “Polo Sul” fecha a indicação de direção. |
| V07.21 | 05:50,63–05:50,73 | Do | Do | 97,36% | preposição | Manter. “Do lado” introduz a nova frase. |
| V07.22 | 05:50,93–05:51,13 | do | do | 94,82% | preposição | Manter. O segundo do antecede Pacífico. |
| V07.23 | 05:51,77–05:52,07 | sobra | sobra | 73,75% | abaixo de 85% | Manter. Ouve-se “sobra um pedaço” depois de Pacífico. |
| V07.24 | 05:52,49–05:52,71 | do | do | 99,02% | preposição | Manter. O do liga “pedaço” a “continente”. |
| V07.25 | 05:53,91–05:54,15 | diz | diz | 37,33% | abaixo de 85% | Manter. “diz ser seu” tem sibilantes contíguas. O verbo diz está presente. |
| V07.26 | 05:58,79–05:58,97 | na | na | 98,49% | preposição | Manter. “por terra na Antártida” traz na antes do nome. |
| V07.27 | 06:01,85–06:02,01 | do | do | 98,78% | preposição | Manter. A frase contém “abrir mão do que”. |
| V07.28 | 06:07,65–06:08,15 | nem | nem | 60,40% | abaixo de 85% | Manter. A sequência “fatia nova nem ampliar” mantém o nem de exclusão. |

### 8. O alfinete que sai do lugar

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V08.01 | 06:11,47–06:11,99 | O | O | 78,22% | abaixo de 85% | Manter. O artigo entra antes de “Polo Sul”. |
| V08.02 | 06:12,93–06:13,11 | em | em | 99,61% | preposição | Manter. A nasal de “em” liga “fica” a “terra firme”. |
| V08.03 | 06:14,17–06:14,27 | no | no | 99,27% | preposição | Manter. Ouve-se “no meio” depois da pausa. |
| V08.04 | 06:14,45–06:14,71 | da | da | 99,76% | preposição | Manter. “Da” antecede a primeira sílaba de “Antártida”. |
| V08.05 | 06:17,25–06:17,45 | no | no | 99,22% | preposição | Manter. Em “fica no meio”, o “no” está presente. |
| V08.06 | 06:17,59–06:17,75 | de | de | 99,71% | preposição | Manter. Ouve-se a ligação “de um oceano”. |
| V08.07 | 06:20,33–06:20,45 | no | no | 96,88% | preposição | Manter. “Gelo no Polo Norte” tem o “no” antes de “Polo”. |
| V08.08 | 06:22,43–06:22,57 | do | do | 96,88% | preposição | Manter. “Água do mar” termina com as três palavras. |
| V08.09 | 06:23,59–06:23,75 | No | No | 99,22% | preposição | Manter. “No” abre a frase sobre a espessura do gelo. |
| V08.10 | 06:24,97–06:25,35 | de | de | 99,46% | preposição | Manter. Ouve-se “cerca de dois mil”. |
| V08.11 | 06:25,35–06:25,57 | dois mil e setecentos | 2 | 81,35% | abaixo de 85% | Manter. O numeral começa com “dois” bem articulado. |
| V08.12 | 06:25,35–06:26,11 | dois mil e setecentos | 2 .700 | 81,35% / 96,09% | divergência | Manter. “Dois mil e setecentos” corresponde a 2.700 por extenso. |
| V08.13 | 06:26,77–06:27,01 | de | de | 99,76% | preposição | Manter. “Metros de gelo” inclui “de”. |
| V08.14 | 06:29,65–06:29,79 | em | em | 99,51% | preposição | Manter. Ouve-se “apoiada em terra”. |
| V08.15 | 06:31,15–06:31,35 | de | de | 99,66% | preposição | Manter. O “de” está presente em “camada de gelo”. |
| V08.16 | 06:32,01–06:32,09 | ∅ | Tchau! | 47,69% | acréscimo no ASR | Manter. “Se move” dá lugar a uma pausa antes de “O que aconteceria”. Não há despedida. |
| V08.17 | 06:32,01–06:32,09 | ∅ | Tchau! | 47,69% | abaixo de 85% | Manter. O recorte traz a última sílaba de “move”, sem “tchau”. |
| V08.18 | 06:32,44–06:33,08 | O | O | 79,64% | abaixo de 85% | Manter. O “O” de “O que aconteceria” é breve e audível. |
| V08.19 | 06:35,50–06:35,72 | de | de | 99,46% | preposição | Manter. Ouve-se “alfinete de verdade”. |
| V08.20 | 06:36,14–06:36,36 | no | no | 99,22% | preposição | Manter. “Verdade no gelo” inclui o “no”. |
| V08.21 | 06:36,70–06:36,86 | pra | para | 80,81% | divergência | Manter. A voz diz “pra marcar”. O reconhecimento expandiu a contração. |
| V08.22 | 06:36,70–06:36,86 | pra | para | 80,81% | abaixo de 85% | Manter. A ligação de “pra” com “marcar” é clara. |
| V08.23 | 06:37,36–06:37,58 | Polo | Polo | 78,20% | abaixo de 85% | Manter. A pergunta termina em “Polo Sul”. |
| V08.24 | 06:39,52–06:39,96 | o | o | 29,93% | abaixo de 85% | Manter. O artigo aparece ligado ao começo de “alfinete”. |
| V08.25 | 06:41,30–06:41,56 | dez | 10 | 89,60% | divergência | Manter. Ouve-se “uns dez metros”. A transcrição usou algarismos. |
| V08.26 | 06:41,94–06:42,08 | do | do | 99,17% | preposição | Manter. Está presente o “do” em “metros do lugar certo”. |
| V08.27 | 06:45,14–06:45,34 | da | da | 99,17% | preposição | Manter. Ouve-se “prédios da estação”. |
| V08.28 | 06:45,34–06:45,64 | estação | estação | 81,84% | abaixo de 85% | Manter. “Estação” soa completa antes de “de pesquisa”. |
| V08.29 | 06:45,64–06:45,84 | de | de | 99,90% | preposição | Manter. O “de” une “estação” e “pesquisa”. |
| V08.30 | 06:46,22–06:46,40 | do | do | 99,02% | preposição | Manter. Ouve-se “pesquisa do Polo Sul”. |
| V08.31 | 06:48,06–06:48,54 | primeiro | 1º | 63,79% | divergência | Manter. A data começa por “todo primeiro”. O ordinal veio abreviado no reconhecimento. |
| V08.32 | 06:48,06–06:48,54 | primeiro | 1º | 63,79% | abaixo de 85% | Manter. “Primeiro” soa por extenso e sem corte. |
| V08.33 | 06:48,54–06:48,64 | de | de | 99,12% | preposição | Manter. Ouve-se “primeiro de janeiro”. |
| V08.34 | 06:48,64–06:49,16 | janeiro, | janeiro | 84,51% | abaixo de 85% | Manter. “Janeiro” termina antes de uma pequena pausa. |
| V08.35 | 06:49,16–06:49,44 | a | a | 84,72% | abaixo de 85% | Manter. O artigo está ligado a “equipe”. |
| V08.36 | 06:50,96–06:51,14 | no | no | 98,14% | preposição | Manter. Ouve-se “no lugar exato”. |
| V08.37 | 06:51,78–06:51,96 | do | do | 99,51% | preposição | Manter. “Do” está presente em “exato do polo”. |
| V08.38 | 06:51,96–06:52,24 | polo. | polo. | 77,32% | abaixo de 85% | Manter. “Polo” fecha a frase de forma completa. |

### 9. A água fria chega antes

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V09.01 | 06:54,98–06:55,24 | E | E | 79,35% | abaixo de 85% | Manter. O “E” abre a pergunta, ligado ao “no”. |
| V09.02 | 06:55,24–06:55,38 | no | no | 97,61% | preposição | Manter. A pergunta começa com “E no mar”. |
| V09.03 | 06:56,26–06:56,38 | pra | para | 56,01% | divergência | Manter. Ouve-se a forma curta “pra marcar”. |
| V09.04 | 06:56,26–06:56,38 | pra | para | 56,01% | abaixo de 85% | Manter. “Pra” liga “dá” a “marcar”, sem pausa. |
| V09.05 | 06:57,38–06:57,62 | do | do | 99,56% | preposição | Manter. “Começo do Oceano” mantém o “do”. |
| V09.06 | 06:57,62–06:57,94 | Oceano | Oceano | 81,64% | abaixo de 85% | Manter. “Oceano” soa completo antes de “do Sul”. |
| V09.07 | 06:57,94–06:58,16 | do | do | 99,66% | preposição | Manter. Ouve-se “Oceano do Sul”. |
| V09.08 | 07:00,06–07:00,16 | Em | Em | 94,53% | preposição | Manter. “Em” introduz o ano depois da pergunta. |
| V09.09 | 07:00,16–07:00,82 | dois mil e onze, | 2011, | 98,10% | divergência | Manter. “Dois mil e onze” foi reconhecido em algarismos. |
| V09.10 | 07:01,60–07:01,76 | de | de | 99,85% | preposição | Manter. Ouve-se “navio de pesquisa”. |
| V09.11 | 07:02,42–07:02,62 | do | do | 98,68% | preposição | Manter. “Saiu do Chile” conserva o “do”. |
| V09.12 | 07:03,34–07:03,50 | à | à | 53,12% | abaixo de 85% | Manter. O “à” se liga ao início de “Antártida” na expressão “rumo à Antártida”. |
| V09.13 | 07:04,64–07:04,74 | Na | Na | 98,78% | preposição | Manter. Ouve-se “na passagem” no início da frase. |
| V09.14 | 07:05,22–07:05,38 | de | de | 99,27% | preposição | Manter. O “de” antecede “Drake”. |
| V09.15 | 07:06,36–07:06,60 | da | da | 98,68% | preposição | Manter. “Água da superfície” tem o artigo contraído. |
| V09.16 | 07:07,46–07:07,68 | de | de | 97,07% | preposição | Manter. A locução “de repente” está inteira. |
| V09.17 | 07:08,78–07:08,90 | Em | Em | 99,22% | preposição | Manter. “Em apenas” antecede a distância. |
| V09.18 | 07:09,26–07:10,50 | setenta e quatro quilômetros, | 74 km, | 98,88% / 44,19% | divergência | Manter. A voz diz “setenta e quatro quilômetros”, abreviado pela transcrição. |
| V09.19 | 07:09,94–07:10,50 | setenta e quatro quilômetros, | km, | 44,19% | abaixo de 85% | Manter. A unidade “quilômetros” está completa depois de “quatro”. |
| V09.20 | 07:11,76–07:11,94 | de | de | 99,66% | preposição | Manter. Ouve-se “caiu de cerca”. |
| V09.21 | 07:12,14–07:12,46 | de | de | 98,73% | preposição | Manter. “Cerca de cinco” mantém o segundo “de”. |
| V09.22 | 07:12,46–07:12,68 | cinco | 5 | 95,80% | divergência | Manter. Ouve-se “cinco” antes da unidade. |
| V09.23 | 07:12,68–07:13,12 | graus | graus | 81,25% | abaixo de 85% | Manter. A palavra “graus” soa até a consoante final. |
| V09.24 | 07:13,12–07:13,96 | pra dois e meio. | para 2 ,5. | 92,38% / 94,82% / 90,72% | divergência | Manter. Ouve-se “pra dois e meio”. O reconhecimento usou a forma decimal. |
| V09.25 | 07:16,34–07:16,48 | da | da | 95,46% | preposição | Manter. A voz diz “borda da água gelada”, com “da”. |
| V09.26 | 07:17,16–07:17,84 | Mas, | Mas, | 74,61% | abaixo de 85% | Manter. “Mas” introduz o contraste com o mapa. |
| V09.27 | 07:18,00–07:18,18 | no | no | 98,78% | preposição | Manter. Ouve-se “no mapa”. |
| V09.28 | 07:18,18–07:18,50 | mapa, | mapa, | 84,77% | abaixo de 85% | Manter. “Mapa” termina antes da breve pausa. |
| V09.29 | 07:19,30–07:19,54 | do | do | 99,37% | preposição | Manter. O “do” está presente em “Oceano do Sul”. |
| V09.30 | 07:20,02–07:20,22 | no | no | 98,34% | preposição | Manter. Ouve-se “começa no círculo”. |
| V09.31 | 07:20,82–07:21,26 | sessenta | 60 | 97,85% | divergência | Manter. “Sessenta” corresponde aos algarismos do reconhecimento. |
| V09.32 | 07:21,26–07:21,96 | graus. | graus, | 81,42% | abaixo de 85% | Manter. “Graus” fecha a frase antes de “por isso”. |
| V09.33 | 07:24,04–07:25,70 | cento e cinquenta quilômetros pra | 150 km para | 98,97% / 42,21% / 85,60% | divergência | Manter. A fala é “cento e cinquenta quilômetros pra entrar”, com a distância por extenso. |
| V09.34 | 07:24,82–07:25,40 | cento e cinquenta quilômetros pra | km | 42,21% | abaixo de 85% | Manter. “Quilômetros” aparece entre “cinquenta” e “pra entrar”. |

### 10. A ilha do lado frio

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| V10.01 | 07:31,12–07:31,36 | do | do | 98,78% | preposição | Manter. Ouve-se “começo do Oceano”. |
| V10.02 | 07:31,72–07:31,96 | do | do | 99,22% | preposição | Manter. O segundo “do” vem antes de “Sul”. |
| V10.03 | 07:32,10–07:32,26 | no | no | 89,11% | preposição | Manter. Há um “no” entre “Sul” e “mapa”. |
| V10.04 | 07:32,60–07:32,98 | fica | fica | 73,19% | abaixo de 85% | Manter. “Fica” está entre “mapa” e “sempre”. |
| V10.05 | 07:33,42–07:33,62 | no | no | 99,56% | preposição | Manter. Ouve-se “sempre no mesmo lugar”. |
| V10.06 | 07:35,46–07:35,60 | da | da | 97,56% | preposição | Manter. “Borda da água” tem o “da”. |
| V10.07 | 07:35,60–07:35,74 | água | água | 74,02% | abaixo de 85% | Manter. A água é nomeada antes de “gelada”. |
| V10.08 | 07:36,28–07:36,66 | dá | dá | 60,45% | abaixo de 85% | Manter. Ouve-se “dá a volta”, com as vogais ligadas. |
| V10.09 | 07:37,04–07:37,28 | na | na | 95,46% | preposição | Manter. “Na Antártida” está completo. |
| V10.10 | 07:38,40–07:38,58 | ora | hora | 95,02% | divergência | Manter. O primeiro “ora” introduz “por dentro”. A grafia com h tem o mesmo som. |
| V10.11 | 07:39,14–07:39,50 | ora | ora | 43,24% | abaixo de 85% | Manter. O segundo “ora” retoma a alternância antes de “por fora”. |
| V10.12 | 07:40,06–07:40,30 | desse | desse | 50,49% | abaixo de 85% | Manter. “Desse” antecede “círculo”. |
| V10.13 | 07:41,89–07:42,45 | Entre | Entre | 82,91% | abaixo de 85% | Manter. “Entre” abre a comparação dos dois trechos. |
| V10.14 | 07:44,79–07:44,99 | da | da | 99,07% | preposição | Manter. Ouve-se “ao sul da borda”. |
| V10.15 | 07:46,41–07:46,79 | de | de | 99,37% | preposição | Manter. “Passa de dois mil” mantém a preposição. |
| V10.16 | 07:46,79–07:47,07 | dois | dois | 25,90% | abaixo de 85% | Manter. O numeral “dois” recebe ênfase antes de “mil”. |
| V10.17 | 07:49,27–07:49,39 | No | No | 98,93% | preposição | Manter. Ouve-se “no sul” no início da frase. |
| V10.18 | 07:49,57–07:49,79 | do | do | 99,41% | preposição | Manter. “Do Atlântico” completa a localização. |
| V10.19 | 07:50,87–07:51,09 | da | da | 97,61% | preposição | Manter. Ouve-se “ilha da Geórgia”. |
| V10.20 | 07:51,09–07:51,45 | Geórgia | Geórgia | 81,82% | abaixo de 85% | Manter. “Geórgia” está clara no nome da ilha. |
| V10.21 | 07:51,45–07:51,69 | do | do | 99,17% | preposição | Manter. A sequência “Geórgia do Sul” mantém o “do”. |
| V10.22 | 07:52,29–07:52,53 | a | a | 84,13% | abaixo de 85% | Manter. O “a” se liga ao final de “fica” em “fica a centenas”. |
| V10.23 | 07:53,01–07:53,21 | de | de | 99,37% | preposição | Manter. “Centenas de quilômetros” contém o “de”. |
| V10.24 | 07:54,09–07:54,31 | do | do | 99,51% | preposição | Manter. Ouve-se “ao norte do círculo”. |
| V10.25 | 07:56,77–07:56,95 | da | da | 98,54% | preposição | Manter. “Da” liga “borda” a “água gelada”. |
| V10.26 | 07:56,95–07:57,07 | água | água | 70,36% | abaixo de 85% | Manter. “Água” vem antes de “gelada”. |
| V10.27 | 07:59,69–07:59,87 | da | da | 99,76% | preposição | Manter. Ouve-se “além da ilha”. |
| V10.28 | 08:02,49–08:02,71 | do | do | 99,66% | preposição | Manter. “Geórgia do Sul” mantém o nome completo. |
| V10.29 | 08:03,53–08:03,69 | do | do | 99,51% | preposição | Manter. Ouve-se “fora do Oceano”. |
| V10.30 | 08:03,69–08:04,07 | Oceano | Oceano | 82,95% | abaixo de 85% | Manter. “Oceano” está claro no trecho “fora do Oceano do Sul”. |
| V10.31 | 08:04,07–08:04,23 | do | do | 99,17% | preposição | Manter. O segundo “do” precede “Sul”. |
| V10.32 | 08:04,33–08:04,51 | no | no | 94,48% | preposição | Manter. A locução termina em “no mapa”. |
| V10.33 | 08:05,19–08:05,43 | mas | mais | 76,07% | divergência | Manter. O “mas” de contraste soa como “mais”, pronúncia corrente em português brasileiro. |
| V10.34 | 08:05,19–08:05,43 | mas | mais | 76,07% | abaixo de 85% | Manter. A pausa antes de “mas cercada” deixa claro o contraste. |
| V10.35 | 08:05,97–08:06,15 | de | de | 99,41% | preposição | Manter. Ouve-se “cercada de água antártica”. |
| V10.36 | 08:07,81–08:08,33 | A | A | 80,18% | abaixo de 85% | Manter. O artigo inicia “A borda”. |
| V10.37 | 08:08,67–08:08,83 | da | da | 97,90% | preposição | Manter. “Borda da água” conserva o “da”. |
| V10.38 | 08:10,69–08:10,93 | de | de | 99,71% | preposição | Manter. Ouve-se “grupos de animais”. |
| V10.39 | 08:11,87–08:11,87 | Um | Um | 96,68% | duração inválida | Manter. “Um” abre “Um exemplo” e se liga à palavra seguinte. |
| V10.40 | 08:12,57–08:12,75 | krill, | crio, | 69,17% | divergência | Manter. Ouve-se “krill” em uma sílaba, com o L final vocalizado. O contexto identifica o animal. |
| V10.41 | 08:12,57–08:12,75 | krill, | crio, | 69,17% | abaixo de 85% | Manter. A pronúncia curta de “krill” é coerente com as outras duas ocorrências. |
| V10.42 | 08:14,35–08:14,45 | um | um | 78,42% | abaixo de 85% | Manter. Ouve-se “com um camarão” com a ligação nasal. |
| V10.43 | 08:15,75–08:15,87 | Na | Na | 98,83% | preposição | Manter. “Na” introduz o nome da ilha. |
| V10.44 | 08:15,87–08:16,21 | Geórgia | Geórgia | 79,57% | abaixo de 85% | Manter. “Geórgia” aparece na expressão “Na Geórgia do Sul”. |
| V10.45 | 08:16,21–08:16,43 | do | do | 99,46% | preposição | Manter. O “do” está presente antes de “Sul”. |
| V10.46 | 08:18,25–08:19,15 | lobos-marinhos. | lobos marinhos. | 98,58% / 90,87% | divergência | Manter. Ouve-se “lobos-marinhos”. A diferença está na grafia do hífen. |
| V10.47 | 08:21,05–08:21,23 | de | de | 99,17% | preposição | Manter. Ouve-se “espécies de krill”. |
| V10.48 | 08:21,23–08:21,49 | krill | crio | 98,34% | divergência | Manter. O mesmo som de “krill”, com L vocalizado, se repete após “espécies de”. |
| V10.49 | 08:22,23–08:22,37 | de | de | 98,44% | preposição | Manter. “De um lado” está audível em sequência. |
| V10.50 | 08:22,67–08:22,89 | da | da | 99,27% | preposição | Manter. Ouve-se “lado da borda”. |
| V10.51 | 08:23,81–08:24,05 | do | do | 98,44% | preposição | Manter. A oposição termina em “do outro”. |
| V10.52 | 08:25,13–08:25,35 | Em | Em | 98,58% | preposição | Manter. “Em” abre a frase sobre os navios. |
| V10.53 | 08:25,61–08:25,81 | de | de | 99,95% | preposição | Manter. Ouve-se “navios de pesquisa”. |
| V10.54 | 08:27,81–08:28,07 | krill | crio | 97,80% | divergência | Manter. “Krill” tem a mesma pronúncia nos três exemplos, aqui entre “puxavam” e “com redes”. |
| V10.55 | 08:28,61–08:29,15 | e, | e, | 57,91% | abaixo de 85% | Manter. O “e” ocorre entre “redes” e “pelo tipo”. |
| V10.56 | 08:30,89–08:31,13 | de | de | 99,51% | preposição | Manter. Ouve-se “sabiam de que lado”. |
| V10.57 | 08:31,49–08:31,69 | da | da | 98,05% | preposição | Manter. “Da” liga “lado” a “borda”. |
| V10.58 | 08:32,25–08:32,39 | ∅ | . | 3,54% | acréscimo no ASR | Manter. O reconhecimento inseriu um ponto na pausa após “estavam”. |
| V10.59 | 08:32,25–08:32,39 | ∅ | . | 3,54% | abaixo de 85% | Manter. Ouve-se a pausa antes da data, sem palavra adicional. |
| V10.60 | 08:34,02–08:34,54 | Em | Em | 90,28% | preposição | Manter. “Em” introduz o ano na retomada histórica. |
| V10.61 | 08:34,54–08:35,06 | mil novecentos e cinquenta e três, | 1953, | 98,58% | divergência | Manter. Ouve-se “mil novecentos e cinquenta e três”, o ano indicado em algarismos. |
| V10.62 | 08:37,24–08:37,44 | do | do | 99,46% | preposição | Manter. Ouve-se “Oceano do Sul”. |
| V10.63 | 08:41,04–08:41,16 | pra | para | 47,46% | divergência | Manter. A voz diz “pra desenhar”. A transcrição expandiu “pra”. |
| V10.64 | 08:41,04–08:41,16 | pra | para | 47,46% | abaixo de 85% | Manter. A forma breve “pra” está presente após “dá”. |
| V10.65 | 08:42,34–08:42,66 | de | de | 98,93% | preposição | Manter. Ouve-se “de dois jeitos”. |
| V10.66 | 08:48,70–08:48,90 | No | No | 97,61% | preposição | Manter. “No círculo” inicia a alternativa final. |
| V10.67 | 08:49,32–08:49,54 | a | a | 50,15% | abaixo de 85% | Manter. O “a” se liga ao final de “círculo” antes de “sessenta”. |
| V10.68 | 08:49,54–08:49,90 | sessenta | 60 | 94,92% | divergência | Manter. O número foi dito como “sessenta”. |
| V10.69 | 08:49,90–08:50,26 | graus | graus | 66,17% | abaixo de 85% | Manter. A unidade “graus” soa antes de “ao sul”. |
| V10.70 | 08:50,58–08:50,72 | do | do | 99,41% | preposição | Manter. Ouve-se “ao sul do Equador”. |
| V10.71 | 08:51,18–08:51,66 | ou | ou | 66,02% | abaixo de 85% | Manter. “Ou” separa as alternativas depois da breve respiração. |
| V10.72 | 08:51,66–08:51,88 | na | na | 99,22% | preposição | Manter. Ouve-se “na borda”. |
| V10.73 | 08:52,22–08:52,34 | da | da | 91,46% | preposição | Manter. “Da” aparece entre “borda” e “água”. |
| V10.74 | 08:52,34–08:52,44 | água | água | 65,72% | abaixo de 85% | Manter. A pergunta termina com “água gelada”, sem corte. |

## revisao.m4a

SHA-256 do arquivo `b4d363d31c3fb42da13473503f96dbf69efea0525bc7887eb46edb6ac7e387c8`.

SHA-256 dos pacotes AAC `d1e866f6db014119542e1bf025ad5266151401892de8cddea1989a621b7c8a6c`.

<details><summary>Texto integral reconhecido</summary>

Em 1937, um livro mostrava onde começava e terminava cada oceano. Quem fazia mapas e guias de navegação consultava o livro para saber o nome de cada trecho do mar. Nele, o oceano do Sul dava a volta na Antártida. Na edição de 1953, esse nome sumiu da lista de oceanos. A água continuou no mesmo lugar. O nome voltou, mas até hoje tem praia que muda de oceano quando você troca de mapa. No sul da Austrália tem uma praia onde às vezes aparecem cangurus na areia. Pelo mapa australiano basta molhar o pé ali para entrar no oceano do sul. Agora troque para o mapa internacional, o da organização que cuida desse livro. da mesma praia até o oceano do sul são quase 2 .900 quilômetros imagine um mapa retangular que mostre o mundo inteiro até o polo sul espere um alfinete no canto de baixo à esquerda e outro no meio da borda de baixo na terra que distância separa os dois alfinetes? zero Nesse mapa, o polo sul, que é um ponto só, fica esticado pela borda de baixo inteira. O limite do oceano do sul fica a 60 graus ao sul do Equador. No mapa retangular, essa linha parece tão comprida quanto o Equador. Mas num globo, uma volta pelo Equador é tão comprida quanto duas voltas nesse círculo. Um navio pode seguir esse círculo sempre para o leste e dar a volta no mundo sem esbarrar num continente. A 60 graus ao norte do Equador, o navio não completaria a volta. No Canadá, por exemplo, a linha passa por terra firme. Em 1953, era difícil decidir onde o Oceano do Sul começava. Existe uma faixa onde a água gelada da Antártida encontra a água mais quente que vem do Norte. Vamos chamar essa faixa de borda da água gelada. Essa borda muda de lugar com as estações e por isso não servia como limite fixo no mapa. Então, os autores do livro dividiram o mar em volta da Antártida entre três oceanos. Uma linha ia do Cabo Horn, na ponta da América do Sul, até a Antártida. Outras duas linhas saíam do sul da África e da Tasmânia, na Austrália. Entre a África e a Tasmânia, o Índico ia até a Antártida. Dava para embarcar no Rio de Janeiro e chegar à Antártida sem sair do Atlântico. Se você não sabia que dava para ir do Rio a Antártida sem sair do Atlântico, se inscreve no Orbes. Toda semana tem um mapa escondendo uma história. Em 2002, os autores prepararam uma nova edição com o Oceano do Sul de volta. Mas faltavam duas páginas sobre o mar entre o Japão e a Coreia do Sul. Os dois países discordavam sobre o nome desse mar. A disputa travou a publicação do livro inteiro. Em 2023... A organização que cuida do livro mudou só os limites em volta da Antártida. O Oceano do Sul voltou ao mapa internacional sem uma edição nova. Hoje a mesma viagem do rio Antártida atravessa dois oceanos. A 60 graus sul, o navio sai do Atlântico e entra no Oceano do Sul. Por que um veleiro na ponta da América do Sul virou em direção a África para chegar ao Taiti? Em 1788, um veleiro chamado Bounty tentou contornar o Cabo Horn. Para chegar ao Taiti por ali, o veleiro precisava seguir para o oeste. Só que perto do Cabo, o vento costuma soprar para o leste. No sul, tem menos terra para frear o vento do que no norte. Por isso os ventos dos 40 graus sul costumam ser mais fortes que os dos 40 graus norte Os marinheiros apelidaram essa faixa do sul de 40 rugidores Mais ao sul vem os 50 furiosos e os 60 oivantes O baunte chegou até os 60 oivantes, onde hoje fica o oceano do sul Mesmo assim, o vento e as ondas empurraram o baunte de volta pra leste Em 12 dias o veleiro recuou quase 400 quilômetros As ondas entravam no navio e a tripulação tinha que bombear água para fora de hora em hora Depois de um mês tentando contornar o Cabo Horn, o capitão desistiu dessa rota Virou o navio para leste a favor do vento e atravessou o Atlântico rumo a África O Bounty contornou o sul da África, cruzou o índico e passou pelo sul da Austrália Assim, chegou ao Taiti pelo outro lado do Pacífico. Os mesmos ventos que empurraram o Baonte também movem uma corrente de água que dá a volta na Antártida. A África fica a milhares de quilômetros da Antártida. A América do Sul chega bem mais perto. E da Antártida sai uma península comprida que aponta de volta para a América do Sul. Entre as duas pontas fica a passagem de Drake, com cerca de 800 quilômetros de largura é o trecho mais estreito da volta A corrente inteira tem que passar por ali Imagine toda a água que os rios do mundo despejam juntos no mar em um segundo No mesmo tempo a corrente leva pela passagem de Drake mais de 100 vezes esse volume em média Do sul do Chile, navios da Marinha do Brasil atravessam essa corrente até a ilha Rei Jorge. Argentina, Chile e Reino Unido dizem que essa mesma ilha é deles. O Brasil mantém ali a estação de pesquisa Comandante Ferraz, mas o Brasil não reivindica a ilha, nem qualquer outra parte da Antártida. Ao todo, sete países reivindicam terras na Antártida. Essas áreas do continente parecem fatias de pizza que vão se estreitando na direção do Polo Sul. Do lado do Pacífico, sobra um pedaço do continente que nenhum país diz ser seu. Um acordo entre vários países congelou as disputas por terra na Antártida. Nenhum deles precisou abrir mão do que já dizia ser seu. Enquanto o acordo valer, nenhum país pode reivindicar uma fatia nova, nem ampliar a anterior. O Polo Sul fica em terra firme, no meio da Antártida. Já o Polo Norte fica no meio de um oceano. Se você furasse o gelo no Polo Norte, encontraria água do mar. No Polo Sul... São cerca de 2 .700 metros de gelo até a rocha, mesmo apoiada em terra firme, essa camada de gelo se move. O que aconteceria se você espetasse um alfinete de verdade no gelo para marcar o Paulo Sou. Um ano depois, o alfinete estaria a uns 10 metros do lugar certo. O gelo carrega até os prédios da estação de pesquisa do Polo Sul. Em todo o primeiro de janeiro, a equipe coloca uma nova marca no lugar exato do polo. E no mar? Dá para marcar o começo do Oceano do Sul com um termômetro? Em 2011, um navio de pesquisa saiu do Chile rumo à Antártida. Na passagem de Drake a água da superfície esfriou de repente. Em apenas 74 km a temperatura caiu de cerca de 5 graus para 2 ,5. O navio tinha cruzado a borda da água gelada. Mas no mapa o oceano do sul começa no círculo dos 60 graus. Por isso ainda faltavam quase 150 km para entrar nesse oceano. O círculo que marca o começo do Oceano do Sul no mapa fica sempre no mesmo lugar, já a borda da água gelada dá a volta na Antártida passando hora por dentro, hora por fora desse círculo. Entre o trecho mais ao norte e o mais ao sul da borda, a diferença passa de 2 mil quilômetros. No sul do Atlântico, a ilha da Geórgia do Sul, Fica a centenas de quilômetros ao norte do círculo, mas a borda da água gelada passa ainda mais ao norte, além da ilha. Assim, a geórgia do sul fica fora do oceano do sul no mapa, mas cercada de água antártica. A borda da água gelada também separa grupos de animais. Um exemplo é o crio, um bichinho parecido com um camarão. Na Geórgia do Sul, ele é o principal alimento dos lobos marinhos. Certas espécies de crio são comuns de um lado da borda e raras do outro. Em navios de pesquisa, cientistas puxavam crio com redes e, pelo tipo encontrado, sabiam de que lado da borda estavam. Em 1953, os mapas apagaram o Oceano do Sul. Hoje, o nome voltou, mas ainda dá para desenhar o começo dele de dois jeitos. E se o mapa fosse seu? Onde você marcaria o começo dele? No círculo, a 60 graus ao sul do Equador, ou na borda da água gelada?

</details>

### 1. A praia dos cangurus

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A01.01 | 00:00,00–00:00,66 | Em | Em | 81,98% | abaixo de 85%, preposição | Manter. A abertura nasal de “Em mil” é audível. |
| A01.02 | 00:00,66–00:02,14 | mil novecentos e trinta e sete, | 1937, | 98,10% | divergência | Manter. O ano soa por extenso, com “trinta e sete” completo. |
| A01.03 | 00:07,78–00:07,98 | de | de | 99,71% | preposição | Manter. “Guias de navegação” tem a ligação com D. |
| A01.04 | 00:09,48–00:09,70 | pra | para | 62,94% | divergência | Manter. O áudio traz a forma reduzida “pra saber”. |
| A01.05 | 00:09,48–00:09,70 | pra | para | 62,94% | abaixo de 85% | Manter. O R de “pra” vem junto do P, sem outra vogal entre eles. |
| A01.06 | 00:10,32–00:10,66 | de | de | 99,51% | preposição | Manter. Ouve-se “nome de cada”. |
| A01.07 | 00:11,18–00:11,36 | do | do | 99,61% | preposição | Manter. “Trecho do mar” termina com o D antes de “mar”. |
| A01.08 | 00:12,90–00:13,22 | Oceano | oceano | 84,05% | abaixo de 85% | Manter. A palavra “Oceano” se ouve inteira após “Nele”. |
| A01.09 | 00:13,22–00:13,48 | do | do | 99,37% | preposição | Manter. “Do Sul” tem D audível entre os dois nomes. |
| A01.10 | 00:13,48–00:13,74 | Sul | Sul | 57,96% | abaixo de 85% | Manter. A palavra termina antes de “dava”. |
| A01.11 | 00:14,24–00:14,32 | a | a | 51,56% | abaixo de 85% | Manter. As duas vogais de “dava a volta” se unem na leitura corrente. |
| A01.12 | 00:14,54–00:14,74 | na | na | 79,00% | abaixo de 85%, preposição | Manter. Ouve-se o N que liga “volta” a “Antártida”. |
| A01.13 | 00:15,96–00:16,04 | Na | Na | 97,61% | preposição | Manter. O N inicia a nova frase em “Na edição”. |
| A01.14 | 00:16,38–00:16,70 | de | de | 99,22% | preposição | Manter. Há um D breve depois de “edição”. |
| A01.15 | 00:16,70–00:17,90 | mil novecentos e cinquenta e três, | 1953, | 99,17% | divergência | Manter. “Mil novecentos e cinquenta e três” é dito por extenso. |
| A01.16 | 00:19,34–00:19,46 | da | da | 98,83% | preposição | Manter. “Sumiu da lista” traz o D. |
| A01.17 | 00:19,70–00:19,90 | de | de | 99,12% | preposição | Manter. A leitura liga “lista de oceanos”. |
| A01.18 | 00:20,56–00:21,02 | A | A | 66,02% | abaixo de 85% | Manter. O artigo liga-se à vogal inicial de “água”. |
| A01.19 | 00:21,72–00:21,84 | no | no | 98,68% | preposição | Manter. “No mesmo lugar” traz a nasal correta. |
| A01.20 | 00:26,36–00:26,56 | de | de | 99,41% | preposição | Regravado. Ouve-se “muda de oceano” na nova leitura. |
| A01.21 | 00:27,68–00:27,86 | de | de | 98,49% | preposição | Regravado. O D em “troca de mapa” está preservado. |
| A01.22 | 00:28,84–00:28,98 | No | No | 98,78% | preposição | Manter. “No sul” inicia a frase seguinte de forma nítida. |
| A01.23 | 00:28,98–00:29,16 | sul | sul | 81,88% | abaixo de 85% | Manter. “Sul” tem S de entrada antes de “da”. |
| A01.24 | 00:29,16–00:29,42 | da | da | 97,27% | preposição | Manter. Ouve-se “da Austrália” em sequência. |
| A01.25 | 00:29,84–00:30,06 | tem | tem | 60,16% | abaixo de 85% | Manter. “Tem uma praia” conserva o verbo. |
| A01.26 | 00:30,76–00:31,00 | às | às | 66,80% | abaixo de 85% | Manter. “Às vezes” soa com S ligado ao V. |
| A01.27 | 00:32,28–00:32,44 | na | na | 99,07% | preposição | Manter. O N de “na areia” aparece após “cangurus”. |
| A01.28 | 00:34,44–00:34,86 | basta | basta | 64,45% | abaixo de 85% | Manter. O B de “basta” destaca-se depois da pausa. |
| A01.29 | 00:35,68–00:35,92 | pra | para | 60,60% | divergência | Manter. A fala reduz a preposição em “pra entrar”. |
| A01.30 | 00:35,68–00:35,92 | pra | para | 60,60% | abaixo de 85% | Manter. “Ali pra entrar” tem a contração prevista. |
| A01.31 | 00:36,12–00:36,32 | no | no | 98,24% | preposição | Manter. Ouve-se a nasal de “no Oceano” após “entrar”. |
| A01.32 | 00:36,62–00:36,82 | do | do | 99,56% | preposição | Manter. Há D antes de “Sul”. |
| A01.33 | 00:36,82–00:37,02 | Sul. | sul. | 82,23% | abaixo de 85% | Manter. O S de “Sul” é claro no fim da frase. |
| A01.34 | 00:37,80–00:38,24 | troque | troque | 83,57% | abaixo de 85% | Manter. “Troque” está inteiro após a pausa. |
| A01.35 | 00:38,24–00:38,50 | pro | para o | 92,87% / 98,24% | divergência | Manter. A leitura contrai “para o” em “pro mapa”. |
| A01.36 | 00:39,76–00:39,88 | o | o | 74,46% | abaixo de 85% | Manter. O artigo retoma “mapa” depois da pausa. |
| A01.37 | 00:39,88–00:40,02 | da | da | 99,41% | preposição | Manter. Ouve-se “da organização”. |
| A01.38 | 00:41,55–00:42,37 | Da | da | 49,15% | abaixo de 85%, preposição | Regravado. O D abre “Da mesma praia” na nova frase. |
| A01.39 | 00:43,99–00:44,25 | do | do | 99,37% | preposição | Regravado. O D de “Oceano do Sul” está nítido no último trecho. |
| A01.40 | 00:45,49–00:46,01 | dois mil e novecentos | 2 | 48,56% | abaixo de 85% | Regravado. “Dois” inicia a distância antes de “mil”. |
| A01.41 | 00:45,49–00:46,53 | dois mil e novecentos | 2 .900 | 48,56% / 93,53% | divergência | Regravado. A voz diz “dois mil e novecentos” por extenso. |
| A01.42 | 00:46,53–00:48,73 | quilômetros. | quilômetros | 81,18% | abaixo de 85% | Regravado. O final de “quilômetros” permanece inteiro. |

### 2. Dois alfinetes no mesmo lugar

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A02.01 | 00:49,93–00:50,53 | Imagine | imagine | 79,20% | abaixo de 85% | Manter. “Imagine” abre o convite após a pausa. |
| A02.02 | 00:52,05–00:52,35 | mostre | mostre | 79,98% | abaixo de 85% | Manter. “Mostre” se ouve antes de “o mundo”. |
| A02.03 | 00:53,77–00:53,99 | Polo | polo | 81,52% | abaixo de 85% | Manter. O nome “Polo Sul” se ouve antes da pausa. |
| A02.04 | 00:54,63–00:55,11 | Espete | espere | 78,15% | divergência | Manter. O T de “Espete” soa como em “alfinete”, inclusive na repetição lenta. |
| A02.05 | 00:54,63–00:55,11 | Espete | espere | 78,15% | abaixo de 85% | Manter. A última sílaba soa “te”, ligada a “um”. |
| A02.06 | 00:55,67–00:55,81 | no | no | 98,78% | preposição | Manter. Ouve-se “no canto” depois de “alfinete”. |
| A02.07 | 00:56,11–00:56,31 | de | de | 97,27% | preposição | Manter. “De baixo” vem após “canto”. |
| A02.08 | 00:56,59–00:56,89 | à | à | 65,33% | abaixo de 85% | Manter. O A liga “baixo” a “esquerda”. |
| A02.09 | 00:58,01–00:58,23 | no | no | 99,27% | preposição | Manter. “Outro no meio” contém o N. |
| A02.10 | 00:58,43–00:58,65 | da | da | 99,61% | preposição | Manter. O D liga “meio” a “borda”. |
| A02.11 | 00:58,91–00:59,05 | de | de | 96,24% | preposição | Manter. A voz completa “borda de baixo”. |
| A02.12 | 00:59,51–01:00,17 | Na | na | 76,07% | abaixo de 85%, preposição | Manter. “Na Terra” abre a pergunta com N. |
| A02.13 | 01:00,61–01:01,03 | que | que | 76,22% | abaixo de 85% | Manter. Ouve-se “que distância” no início da pergunta. |
| A02.14 | 01:03,69–01:03,77 | Zero. | zero | 57,28% | abaixo de 85% | Manter. A resposta isolada é “Zero”. |
| A02.15 | 01:04,31–01:05,03 | Nesse | Nesse | 77,59% | abaixo de 85% | Manter. “Nesse mapa” retoma o exemplo. |
| A02.16 | 01:05,63–01:05,87 | Polo | polo | 71,15% | abaixo de 85% | Manter. O nome “Polo Sul” é repetido sem corte. |
| A02.17 | 01:09,01–01:09,15 | de | de | 94,14% | preposição | Manter. Ouve-se “borda de baixo inteira”. |
| A02.18 | 01:11,09–01:11,27 | do | do | 99,41% | preposição | Manter. A ligação é “limite do Oceano”. |
| A02.19 | 01:11,61–01:11,81 | do | do | 99,32% | preposição | Manter. Há um D entre “Oceano” e “Sul”. |
| A02.20 | 01:11,81–01:11,99 | Sul | sul | 81,20% | abaixo de 85% | Manter. O S inicial e o fim de “Sul” são claros. |
| A02.21 | 01:12,43–01:12,85 | sessenta | 60 | 94,14% | divergência | Manter. A latitude é dita por extenso. |
| A02.22 | 01:13,71–01:13,87 | do | do | 99,66% | preposição | Manter. O D aparece em “sul do Equador”. |
| A02.23 | 01:13,87–01:14,29 | Equador. | Equador. | 83,45% | abaixo de 85% | Manter. “Equador” encerra a descrição do limite. |
| A02.24 | 01:14,95–01:15,03 | No | No | 96,09% | preposição | Manter. “No mapa” começa com som nasal. |
| A02.25 | 01:19,41–01:19,61 | num | num | 24,44% | abaixo de 85% | Manter. A nasal final de “num” se ouve antes de “globo”. |
| A02.26 | 01:24,04–01:24,40 | Um | Um | 67,29% | abaixo de 85% | Regravado. A nova frase começa com “Um navio”, sem corte da primeira sílaba. |
| A02.27 | 01:26,70–01:26,96 | pra | para o | 66,41% / 36,52% | divergência | Regravado. A voz diz “pra leste” de forma contínua. |
| A02.28 | 01:26,70–01:26,96 | pra | para | 66,41% | abaixo de 85% | Regravado. O P e o R de “pra” soam juntos. |
| A02.29 | 01:26,96–01:26,96 | pra | o | 36,52% | abaixo de 85%, duração inválida | Regravado. O modelo separa um “o” de duração nula. Ouve-se apenas “pra leste”. |
| A02.30 | 01:27,76–01:28,06 | dar | dar | 83,74% | abaixo de 85% | Regravado. É audível o verbo na expressão “e dar a volta”. |
| A02.31 | 01:28,06–01:28,16 | a | a | 84,67% | abaixo de 85% | Regravado. Ouve-se o artigo antes de “volta”. |
| A02.32 | 01:28,34–01:28,54 | no | no | 93,95% | preposição | Regravado. A expressão é “no mundo”, com o N nítido. |
| A02.33 | 01:29,78–01:29,92 | num | num | 61,67% | abaixo de 85% | Regravado. A nova tomada preserva a nasal de “num continente” mesmo com a trilha. |
| A02.34 | 01:30,92–01:31,30 | sessenta | 60 | 87,01% | divergência | Manter. O número sessenta é dito por extenso. |
| A02.35 | 01:31,30–01:31,62 | graus | graus | 82,81% | abaixo de 85% | Manter. A unidade “graus” está completa. |
| A02.36 | 01:32,04–01:32,22 | do | do | 98,93% | preposição | Manter. A leitura é “norte do Equador”. |
| A02.37 | 01:35,50–01:35,60 | No | No | 97,07% | preposição | Manter. O N inicial se ouve em “No Canadá”. |
| A02.38 | 01:36,16–01:36,16 | por | por | 99,07% | duração inválida | Manter. Ouve-se “por exemplo” perto de 01:36,10. A duração nula vem do ASR. |

### 3. Do Brasil à Antártida sem sair do Atlântico

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A03.01 | 01:40,96–01:41,60 | Em | Em | 98,05% | preposição | Manter. A nasal em “Em mil” abre o capítulo. |
| A03.02 | 01:41,60–01:42,24 | mil novecentos e cinquenta e três, | 1953, | 98,97% | divergência | Manter. O ano é dito por extenso, terminando em “cinquenta e três”. |
| A03.03 | 01:44,96–01:45,30 | Oceano | Oceano | 84,00% | abaixo de 85% | Manter. O nome começa por “Oceano”, com as vogais claras. |
| A03.04 | 01:45,30–01:45,56 | do | do | 99,32% | preposição | Manter. O D em “Oceano do Sul” está presente. |
| A03.05 | 01:46,66–01:47,16 | Existe | Existe | 79,59% | abaixo de 85% | Manter. A palavra “Existe” abre a explicação após a pausa. |
| A03.06 | 01:49,08–01:49,30 | da | da | 99,22% | preposição | Manter. Ouve-se a ligação “gelada da Antártida”. |
| A03.07 | 01:51,70–01:51,88 | do | do | 99,56% | preposição | Manter. A origem é “do norte”, com D inicial. |
| A03.08 | 01:51,88–01:52,54 | norte. | Norte. | 60,71% | abaixo de 85% | Manter. “Norte” encerra a frase sem corte. |
| A03.09 | 01:53,74–01:54,20 | de | de | 98,05% | preposição | Manter. O “de” se ouve antes da pausa que destaca “borda”. |
| A03.10 | 01:54,20–01:54,68 | borda | borda | 55,60% | abaixo de 85% | Manter. A pausa dá destaque a “borda da água gelada”. |
| A03.11 | 01:54,68–01:54,84 | da | da | 95,46% | preposição | Manter. Ouve-se “borda da água”. |
| A03.12 | 01:57,20–01:57,36 | de | de | 99,71% | preposição | Manter. A voz diz “muda de lugar”. |
| A03.13 | 01:58,40–01:58,94 | e | e | 59,08% | abaixo de 85% | Manter. O E é audível antes de “por isso”. |
| A03.14 | 01:58,94–01:59,12 | por | por | 77,69% | abaixo de 85% | Manter. “Por isso” está completo depois de “estações”. |
| A03.15 | 02:01,16–02:01,30 | no | no | 98,93% | preposição | Manter. O N de “no mapa” é audível. |
| A03.16 | 02:03,38–02:03,52 | do | do | 99,32% | preposição | Manter. A leitura é “autores do livro”. |
| A03.17 | 02:04,74–02:04,98 | em | em | 96,58% | preposição | Manter. O “em” liga “mar” a “volta”. |
| A03.18 | 02:05,20–02:05,42 | da | da | 99,46% | preposição | Manter. Há um D audível em “volta da Antártida”. |
| A03.19 | 02:07,86–02:08,30 | Uma | Uma | 72,36% | abaixo de 85% | Manter. “Uma linha” introduz o primeiro traçado. |
| A03.20 | 02:08,78–02:08,94 | do | do | 98,05% | preposição | Manter. Ouve-se “ia do cabo Horn”. |
| A03.21 | 02:08,94–02:09,30 | cabo | Cabo | 82,67% | abaixo de 85% | Manter. Ouve-se o nome “cabo Horn”. |
| A03.22 | 02:09,78–02:09,98 | na | na | 97,56% | preposição | Manter. “Na ponta” tem nasal nítida depois da pausa. |
| A03.23 | 02:10,30–02:10,40 | da | da | 98,93% | preposição | Manter. O D liga “ponta” a “América”. |
| A03.24 | 02:10,60–02:10,86 | do | do | 99,56% | preposição | Manter. O nome soa “América do Sul”. |
| A03.25 | 02:14,26–02:14,44 | do | do | 99,51% | preposição | Manter. Em “saíam do sul”, o D confirma a origem. |
| A03.26 | 02:14,44–02:14,66 | sul | sul | 44,19% | abaixo de 85% | Manter. A leitura traz a palavra “sul”. |
| A03.27 | 02:14,66–02:14,98 | da | da | 98,73% | preposição | Manter. Ouve-se o D em “sul da África”. |
| A03.28 | 02:15,40–02:15,60 | da | da | 97,12% | preposição | Manter. A ligação é “e da Tasmânia”. |
| A03.29 | 02:15,60–02:16,14 | Tasmânia, | Tasmânia, | 73,06% | abaixo de 85% | Manter. “Tasmânia” se ouve inteira antes da pausa. |
| A03.30 | 02:16,22–02:16,44 | na | na | 99,22% | preposição | Manter. O N de “na Austrália” introduz a localização. |
| A03.31 | 02:19,60–02:19,96 | Índico | Índico | 82,64% | abaixo de 85% | Manter. A voz retoma “o Índico” depois de “Tasmânia”. |
| A03.32 | 02:22,28–02:22,38 | pra | para | 70,90% | divergência | Manter. A leitura traz “pra embarcar”. |
| A03.33 | 02:22,28–02:22,38 | pra | para | 70,90% | abaixo de 85% | Manter. A voz reduz “para” a uma sílaba depois de “Dava”. |
| A03.34 | 02:22,76–02:22,90 | no | no | 98,83% | preposição | Manter. O N em “no Rio” confirma o local do embarque. |
| A03.35 | 02:23,02–02:23,16 | de | de | 99,37% | preposição | Manter. O nome “Rio de Janeiro” contém a ligação com D. |
| A03.36 | 02:24,00–02:24,18 | à | à | 72,17% | abaixo de 85% | Manter. A vogal de ligação se ouve em “chegar à Antártida”. A crase é gráfica. |
| A03.37 | 02:25,24–02:25,46 | do | do | 99,37% | preposição | Manter. Ouve-se “sem sair do Atlântico” antes da chamada. |
| A03.38 | 02:27,84–02:27,98 | pra | para | 82,28% | divergência | Manter. O áudio reduz a preposição em “pra ir”. |
| A03.39 | 02:27,84–02:27,98 | pra | para | 82,28% | abaixo de 85% | Manter. “Dava pra ir” tem uma sílaba breve entre os verbos. |
| A03.40 | 02:28,08–02:28,24 | do | do | 97,75% | preposição | Manter. O D de “do Rio” marca o ponto de partida. |
| A03.41 | 02:28,24–02:28,48 | Rio | Rio | 82,13% | abaixo de 85% | Manter. “Rio” tem R audível e termina antes da vogal de ligação. |
| A03.42 | 02:28,48–02:28,68 | à | a | 65,48% | divergência | Manter. Ouve-se “do Rio à Antártida”. A grafia do roteiro mantém a crase. |
| A03.43 | 02:28,48–02:28,68 | à | a | 65,48% | abaixo de 85% | Manter. A ligação de “Rio” a “Antártida” continua clara com a trilha. |
| A03.44 | 02:29,64–02:29,86 | do | do | 98,58% | preposição | Manter. A chamada repete “do Atlântico”, com D. |
| A03.45 | 02:31,04–02:31,20 | no | no | 99,27% | preposição | Manter. A expressão é “se inscreve no ORBIS”, com N. |
| A03.46 | 02:31,20–02:31,48 | ORBIS. | Orbes. | 67,36% | divergência | Manter. A voz diz ORBIS, com final em “bis”. O reconhecimento grafou “Orbes”. |
| A03.47 | 02:31,20–02:31,48 | ORBIS. | Orbes. | 67,36% | abaixo de 85% | Manter. O I e o S finais do nome do canal são audíveis. |
| A03.48 | 02:31,81–02:32,27 | Toda | Toda | 73,82% | abaixo de 85% | Manter. “Toda semana” começa depois que o nome do canal termina. |

### 4. As duas páginas que faltavam

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A04.01 | 02:37,33–02:37,37 | Em | Em | 96,39% | preposição | Manter. “Em dois mil” começa pela sílaba nasal. |
| A04.02 | 02:37,37–02:38,01 | dois mil e dois, | 2002, | 99,46% | divergência | Manter. Ouve-se o ano “dois mil e dois” por extenso. |
| A04.03 | 02:40,43–02:40,87 | com | com | 55,96% | abaixo de 85% | Manter. Ouve-se “edição com o Oceano”. |
| A04.04 | 02:40,87–02:41,05 | o | o | 50,05% | abaixo de 85% | Manter. O artigo junta-se à vogal de “Oceano”. |
| A04.05 | 02:41,35–02:41,53 | do | do | 99,32% | preposição | Manter. “Do Sul” traz o D depois de “Oceano”. |
| A04.06 | 02:41,69–02:41,89 | de | de | 97,56% | preposição | Manter. “De volta” está completo no fim da frase. |
| A04.07 | 02:46,75–02:46,95 | do | do | 99,41% | preposição | Manter. O nome “Coreia do Sul” contém o D. |
| A04.08 | 02:52,63–02:52,77 | do | do | 99,66% | preposição | Manter. Ouve-se “publicação do livro”. |
| A04.09 | 02:54,91–02:55,39 | Em | Em | 98,24% | preposição | Manter. Há uma sílaba nasal antes de “dois mil”. |
| A04.10 | 02:55,39–02:55,59 | dois mil e vinte e três, | 2023... | 66,92% | divergência | Manter. “Dois mil e vinte e três” é pronunciado por extenso. |
| A04.11 | 02:55,39–02:55,59 | dois mil e vinte e três, | 2023... | 66,92% | abaixo de 85% | Manter. O final “vinte e três” está audível antes da pausa. |
| A04.12 | 02:55,59–02:55,93 | a | A | 74,80% | abaixo de 85% | Manter. A vogal do artigo introduz “organização”. |
| A04.13 | 02:56,91–02:57,09 | do | do | 99,41% | preposição | Manter. O D aparece em “cuida do livro”. |
| A04.14 | 02:58,55–02:58,81 | em | em | 97,51% | preposição | Manter. Ouve-se “limites em volta”. |
| A04.15 | 02:59,03–02:59,23 | da | da | 95,61% | preposição | Manter. “Volta da Antártida” preserva o D. |
| A04.16 | 03:00,99–03:01,23 | do | do | 99,22% | preposição | Manter. O nome é “Oceano do Sul”, com D. |
| A04.17 | 03:05,69–03:05,97 | a | a | 39,04% | abaixo de 85% | Manter. O artigo se ouve na retomada “Hoje, a mesma viagem”. |
| A04.18 | 03:06,59–03:06,75 | do | do | 98,93% | preposição | Manter. O D em “do Rio” identifica a origem. |
| A04.19 | 03:06,75–03:07,05 | Rio | rio | 83,57% | abaixo de 85% | Manter. Ouve-se “do Rio”, nome da cidade de partida. |
| A04.20 | 03:07,05–03:07,05 | à | ∅ | — | omissão no ASR | Manter. A voz liga “Rio à Antártida”. O A se funde ao som inicial de “Antártida”. |
| A04.21 | 03:10,21–03:10,59 | sessenta | 60 | 86,23% | divergência | Manter. A latitude é dita por extenso. |
| A04.22 | 03:10,59–03:10,89 | graus | graus | 78,78% | abaixo de 85% | Manter. “Graus” é pronunciado por inteiro. |
| A04.23 | 03:10,89–03:11,17 | sul, | sul, | 75,15% | abaixo de 85% | Manter. A latitude termina em “graus sul”, antes da pausa. |
| A04.24 | 03:12,07–03:12,27 | do | do | 99,76% | preposição | Manter. A voz diz “sai do Atlântico”, com D. |
| A04.25 | 03:13,29–03:13,47 | no | no | 98,88% | preposição | Manter. “Entra no Oceano” tem a nasal esperada. |
| A04.26 | 03:13,83–03:14,03 | do | do | 99,61% | preposição | Manter. O D confirma o nome “Oceano do Sul”. |
| A04.27 | 03:15,78–03:15,78 | Por | Por | 51,51% | abaixo de 85%, duração inválida | Manter. O tempo do ASR cai na pausa. O “Por” da pergunta seguinte se ouve em 03:17,05. |

### 5. O caminho mais longo pro Taiti

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A05.01 | 03:17,98–03:18,24 | na | na | 85,50% | preposição | Manter. O N se ouve na ligação “veleiro na ponta”. |
| A05.02 | 03:18,66–03:18,78 | da | da | 98,97% | preposição | Manter. “ponta da América” traz o artigo contraído. |
| A05.03 | 03:18,98–03:19,24 | do | do | 99,37% | preposição | Manter. “América do Sul” sai completo. |
| A05.04 | 03:19,90–03:20,04 | em | em | 97,95% | preposição | Manter. “virou em direção” está encadeado e distingue-se o em. |
| A05.05 | 03:20,38–03:20,54 | à | a | 70,17% | divergência | Manter. Em “direção à África”, o som de a corresponde à crase do texto. |
| A05.06 | 03:20,38–03:20,54 | à | a | 70,17% | abaixo de 85% | Manter. O a antes de “África” é breve e audível. A crase só muda a escrita. |
| A05.07 | 03:21,02–03:21,24 | pra | para | 63,23% | divergência | Manter. A fala reduz “para” a “pra” em “pra chegar”. |
| A05.08 | 03:21,02–03:21,24 | pra | para | 63,23% | abaixo de 85% | Manter. O grupo “pra chegar” está inteiro. |
| A05.09 | 03:21,64–03:22,30 | Taiti? | Taiti? | 76,34% | abaixo de 85% | Manter. “Taiti” tem a sílaba final tônica no fim da pergunta. |
| A05.10 | 03:23,04–03:23,18 | Em | Em | 97,46% | preposição | Manter. “Em” abre a data após a pausa. |
| A05.11 | 03:23,18–03:24,50 | mil setecentos e oitenta e oito, | 1788, | 97,31% | divergência | Manter. A data foi lida por extenso, “mil setecentos e oitenta e oito”. |
| A05.12 | 03:25,62–03:26,24 | Bounty | Bounty | 80,83% | abaixo de 85% | Manter. O nome Bounty vem após “um veleiro chamado”. |
| A05.13 | 03:27,84–03:28,00 | Horn. | Horn. | 84,33% | abaixo de 85% | Manter. “Horn” encerra o nome do cabo, com apoio vocálico breve. |
| A05.14 | 03:28,74–03:28,94 | Pra | Para | 94,14% | divergência | Manter. “Pra chegar” inicia a frase seguinte. |
| A05.15 | 03:31,40–03:31,76 | pra | para o | 93,02% / 98,34% | divergência | Manter. Ouve-se “pra oeste”. A vogal inicial de oeste se liga a pra. |
| A05.16 | 03:31,76–03:32,08 | oeste. | oeste. | 76,90% | abaixo de 85% | Manter. A direção é “oeste”, com o início vocálico ligado à preposição. |
| A05.17 | 03:33,22–03:33,52 | perto | perto | 69,58% | abaixo de 85% | Manter. “Só que perto” tem pausa curta e “perto” completo. |
| A05.18 | 03:33,52–03:33,74 | do | do | 98,78% | preposição | Manter. “perto do cabo” está completo. |
| A05.19 | 03:35,40–03:35,60 | pra | para o | 93,85% / 68,80% | divergência | Manter. Ouve-se “pra leste” depois de “soprar”. |
| A05.20 | 03:35,60–03:35,60 | pra | o | 68,80% | abaixo de 85%, duração inválida | Manter. Não há “o” separado antes de “leste”. O marcador de duração zero é do reconhecedor. |
| A05.21 | 03:36,90–03:37,04 | No | No | 98,88% | preposição | Manter. “No sul” inicia a frase após a pausa. |
| A05.22 | 03:37,04–03:37,30 | sul, | sul, | 57,86% | abaixo de 85% | Manter. “sul” se ouve inteiro antes de “tem menos terra”. |
| A05.23 | 03:38,26–03:38,46 | pra | para | 94,19% | divergência | Manter. “terra pra frear” traz a redução coloquial prevista. |
| A05.24 | 03:39,04–03:39,16 | do | do | 87,26% | preposição | Manter. “vento do que” inclui o do da comparação. |
| A05.25 | 03:39,22–03:39,40 | no | no | 95,51% | preposição | Manter. “no norte” fecha a comparação. |
| A05.26 | 03:40,19–03:40,53 | Por | Por | 59,08% | abaixo de 85% | Manter. “Por isso” inicia a explicação após a pausa. |
| A05.27 | 03:40,77–03:40,93 | os | os | 60,16% | abaixo de 85% | Manter. “os ventos” inclui o artigo plural, ligado a isso. |
| A05.28 | 03:41,47–03:41,81 | quarenta | 40 | 97,27% | divergência | Manter. “quarenta” é a leitura do número da latitude sul. |
| A05.29 | 03:41,81–03:42,05 | graus | graus | 77,32% | abaixo de 85% | Manter. “graus” segue o primeiro “quarenta”. |
| A05.30 | 03:44,13–03:44,47 | quarenta | 40 | 99,07% | divergência | Manter. “quarenta” reaparece por extenso na latitude norte. |
| A05.31 | 03:44,99–03:45,89 | Os | Os | 45,75% | abaixo de 85% | Manter. “Os marinheiros” entra com o artigo após a pausa. |
| A05.32 | 03:47,55–03:47,75 | do | do | 98,88% | preposição | Manter. “faixa do sul” inclui o do. |
| A05.33 | 03:47,93–03:48,29 | de | de | 97,51% | preposição | Manter. “de quarenta rugidores” introduz o apelido. |
| A05.34 | 03:48,29–03:48,71 | quarenta | 40 | 87,06% | divergência | Manter. O número do apelido é dito “quarenta”. |
| A05.35 | 03:49,55–03:50,09 | Mais | Mais | 84,77% | abaixo de 85% | Manter. “Mais ao sul” apresenta as outras faixas de latitude. |
| A05.36 | 03:50,55–03:50,81 | vêm | vem | 71,63% | divergência | Manter. “vêm os cinquenta” concorda com a enumeração. O acento distingue o plural na escrita. |
| A05.37 | 03:50,55–03:50,81 | vêm | vem | 71,63% | abaixo de 85% | Manter. A sequência “ao sul vêm os” é contínua. |
| A05.38 | 03:51,19–03:51,65 | cinquenta | 50 | 96,78% | divergência | Manter. “cinquenta furiosos” é dito por extenso. |
| A05.39 | 03:52,79–03:54,01 | sessenta uivantes. | 60 oivantes | 99,17% / 85,94% | divergência | Manter. Em “sessenta uivantes”, a vogal inicial do apelido soa arredondada. |
| A05.40 | 03:54,83–03:55,23 | Bounty | baunte | 48,55% | divergência | Manter. O nome inglês Bounty tem a pronúncia aproximada de “báunti”. |
| A05.41 | 03:54,83–03:55,23 | Bounty | baunte | 48,55% | abaixo de 85% | Manter. A sílaba tônica de Bounty se ouve antes de “chegou”. |
| A05.42 | 03:56,05–03:57,15 | sessenta uivantes, | 60 oivantes, | 99,22% / 99,32% | divergência | Manter. Ouve-se “sessenta uivantes” novamente, com o ditongo inicial próximo de “oi”. O número é lido por extenso. |
| A05.43 | 03:58,77–03:58,95 | do | do | 99,61% | preposição | Manter. “Oceano do Sul” está completo. |
| A05.44 | 04:02,67–04:02,93 | Bounty | baunte | 97,97% | divergência | Manter. Ouve-se o mesmo nome Bounty em “empurraram o Bounty”. |
| A05.45 | 04:02,93–04:03,19 | de | de | 99,02% | preposição | Manter. “de volta” inclui o de. |
| A05.46 | 04:03,37–04:03,59 | pra | pra | 50,44% | abaixo de 85% | Manter. “de volta pra leste” traz a redução prevista. |
| A05.47 | 04:04,26–04:04,70 | Em | Em | 79,39% | abaixo de 85%, preposição | Manter. “Em doze dias” entra com a preposição. |
| A05.48 | 04:04,70–04:05,00 | doze | 12 | 86,62% | divergência | Manter. O intervalo é lido “doze dias”. |
| A05.49 | 04:05,46–04:05,66 | o | o | 62,40% | abaixo de 85% | Manter. O artigo antecede “veleiro” depois de “doze dias”. |
| A05.50 | 04:06,74–04:07,40 | quatrocentos | 400 | 98,73% | divergência | Manter. “quatrocentos” é dito por extenso após “quase”. |
| A05.51 | 04:07,40–04:08,30 | quilômetros. | quilômetros | 77,47% | abaixo de 85% | Manter. “quilômetros” está inteiro no fim da medida. |
| A05.52 | 04:08,30–04:09,20 | As | As | 31,08% | abaixo de 85% | Manter. A retomada “As ondas” ocorre depois da pausa. |
| A05.53 | 04:10,12–04:10,22 | no | no | 99,02% | preposição | Manter. “entravam no navio” tem a contração no. |
| A05.54 | 04:12,16–04:12,50 | água | água | 41,24% | abaixo de 85% | Manter. Ouve-se “água” na ligação com “bombear”. |
| A05.55 | 04:12,50–04:12,78 | pra | para | 41,16% | divergência | Manter. Diz “água pra fora” com a forma reduzida prevista. |
| A05.56 | 04:12,50–04:12,78 | pra | para | 41,16% | abaixo de 85% | Manter. “pra” está claro entre água e fora. |
| A05.57 | 04:13,02–04:13,34 | de | de | 82,18% | abaixo de 85%, preposição | Manter. “De” inicia a expressão “de hora em hora”. |
| A05.58 | 04:13,46–04:13,64 | em | em | 99,51% | preposição | Manter. “em hora” completa a expressão “de hora em hora”. |
| A05.59 | 04:14,40–04:15,02 | Depois | Depois | 62,30% | abaixo de 85% | Manter. “Depois” abre a retomada após “de hora em hora”. |
| A05.60 | 04:15,02–04:15,22 | de | de | 99,85% | preposição | Manter. “Depois de um mês” inclui o de. |
| A05.61 | 04:16,70–04:16,92 | cabo | Cabo | 72,84% | abaixo de 85% | Manter. “cabo Horn” está bem marcado na segunda ocorrência. |
| A05.62 | 04:20,52–04:20,66 | pra | para | 80,08% | divergência | Manter. A voz reduz a preposição em “navio pra leste”. |
| A05.63 | 04:20,52–04:20,66 | pra | para | 80,08% | abaixo de 85% | Manter. Ouve-se “navio pra leste” com a preposição reduzida. |
| A05.64 | 04:20,66–04:21,12 | leste, | leste | 71,68% | abaixo de 85% | Manter. A direção leste está clara antes de “a favor do vento”. |
| A05.65 | 04:21,12–04:21,44 | a | a | 66,75% | abaixo de 85% | Manter. “a favor” aparece após a indicação de rumo. |
| A05.66 | 04:21,64–04:21,84 | do | do | 99,46% | preposição | Manter. “do vento” completa a locução. |
| A05.67 | 04:23,00–04:23,16 | o | o | 81,01% | abaixo de 85% | Manter. O artigo se liga à vogal final de “atravessou” antes de “Atlântico”. |
| A05.68 | 04:23,84–04:23,92 | à | a | 53,32% | divergência | Manter. Em “rumo à África” a vogal a é audível. |
| A05.69 | 04:23,84–04:23,92 | à | a | 53,32% | abaixo de 85% | Manter. A pronúncia do a em “à África” corresponde à crase escrita. |
| A05.70 | 04:25,60–04:25,88 | Bounty | Bounty | 55,86% | abaixo de 85% | Manter. Ouve-se “o Bounty” antes de “contornou”. |
| A05.71 | 04:26,66–04:26,76 | sul | sul | 77,83% | abaixo de 85% | Manter. “sul da África” é claro no itinerário. |
| A05.72 | 04:26,76–04:27,04 | da | da | 98,97% | preposição | Manter. A contração da liga sul e África. |
| A05.73 | 04:28,16–04:28,44 | Índico | índico | 76,68% | abaixo de 85% | Manter. Ouve-se “o Índico” entre as referências à África e à Austrália. |
| A05.74 | 04:29,44–04:29,70 | da | da | 97,71% | preposição | Manter. Ouve-se “pelo sul da Austrália”. |
| A05.75 | 04:31,86–04:32,26 | Taiti | Taiti | 81,18% | abaixo de 85% | Manter. “Taiti” se ouve em “chegou ao Taiti”. |
| A05.76 | 04:32,94–04:33,12 | do | do | 99,46% | preposição | Manter. “do Pacífico” fecha a explicação do percurso. |

### 6. Onde a corrente se aperta

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A06.01 | 04:38,26–04:38,62 | Bounty | Baonte | 46,14% | divergência | Manter. A pronúncia de Bounty se mantém na retomada dos ventos. “Baonte” é aproximação fonética do ASR. |
| A06.02 | 04:38,26–04:38,62 | Bounty | Baonte | 46,14% | abaixo de 85% | Manter. O nome do veleiro é reconhecível entre “empurraram o” e “também”. |
| A06.03 | 04:38,62–04:39,18 | também | também | 79,05% | abaixo de 85% | Manter. Ouve-se “também movem” em seguida ao nome do navio. |
| A06.04 | 04:40,42–04:40,76 | de | de | 99,41% | preposição | Manter. “corrente de água” contém o de. |
| A06.05 | 04:41,82–04:42,06 | na | na | 91,80% | preposição | Manter. “na Antártida” está claro no fim da frase. |
| A06.06 | 04:45,10–04:45,28 | de | de | 99,46% | preposição | Manter. “milhares de quilômetros” traz a ligação de antes da unidade. |
| A06.07 | 04:45,66–04:45,84 | da | da | 99,76% | preposição | Manter. “da Antártida” completa a distância da África. |
| A06.08 | 04:47,04–04:47,26 | do | do | 99,61% | preposição | Manter. “América do Sul” está completo. |
| A06.09 | 04:49,46–04:49,62 | da | da | 97,90% | preposição | Manter. “E da Antártida” introduz a origem da península. |
| A06.10 | 04:50,24–04:50,44 | sai | sai | 58,50% | abaixo de 85% | Manter. “sai uma península” inclui o verbo. |
| A06.11 | 04:51,80–04:52,04 | que | que | 82,13% | abaixo de 85% | Manter. “que aponta” aparece depois de “comprida”. |
| A06.12 | 04:52,40–04:52,74 | de | de | 98,97% | preposição | Manter. Ouve-se “aponta de volta”. |
| A06.13 | 04:53,02–04:53,22 | pra | para | 68,41% | abaixo de 85% | Manter. “pra América” é dito de forma ligada. |
| A06.14 | 04:53,02–04:53,32 | pra | para a | 68,41% / 96,97% | divergência | Manter. A última vogal de “pra” se junta à primeira de “América”. O ASR desdobrou a expressão. |
| A06.15 | 04:53,50–04:53,70 | do | do | 99,76% | preposição | Manter. “do Sul” fecha o nome da América do Sul. |
| A06.16 | 04:54,45–04:54,97 | Entre | Entre | 63,33% | abaixo de 85% | Manter. “Entre as duas pontas” começa com a preposição inteira. |
| A06.17 | 04:55,97–04:56,23 | fica | fica | 80,22% | abaixo de 85% | Manter. “fica a passagem” está claro após a inspiração. |
| A06.18 | 04:56,91–04:57,05 | de | de | 99,41% | preposição | Manter. A preposição em “passagem de Drake” está audível. |
| A06.19 | 04:58,59–04:58,79 | de | de | 99,61% | preposição | Manter. “cerca de oitocentos” traz o de antes do número. |
| A06.20 | 04:58,79–04:59,27 | oitocentos | 800 | 98,68% | divergência | Manter. “oitocentos” é dito por extenso na medida da passagem. |
| A06.21 | 04:59,27–04:59,79 | quilômetros | quilômetros | 72,48% | abaixo de 85% | Manter. A unidade quilômetros é audível antes de “de largura”. |
| A06.22 | 04:59,79–05:00,03 | de | de | 99,56% | preposição | Manter. O trecho “de largura” vem completo. |
| A06.23 | 05:00,43–05:00,69 | é | é | 51,95% | abaixo de 85% | Manter. O verbo em “é o trecho” aparece após largura. |
| A06.24 | 05:01,87–05:02,05 | da | da | 99,41% | preposição | Manter. A contração da é audível em “mais estreito da volta”. |
| A06.25 | 05:03,02–05:03,29 | A | A | 7,84% | abaixo de 85% | Manter. O artigo abre “A corrente inteira”. |
| A06.26 | 05:05,65–05:06,31 | Imagine | Imagine | 40,38% | abaixo de 85% | Manter. “Imagine” inicia a comparação com os rios. |
| A06.27 | 05:06,87–05:07,13 | a | a | 73,83% | abaixo de 85% | Manter. Em “toda a água”, as vogais contíguas se fundem na leitura. |
| A06.28 | 05:07,87–05:08,13 | do | do | 99,46% | preposição | Manter. Ouve-se “os rios do mundo”. |
| A06.29 | 05:09,35–05:09,55 | no | no | 97,95% | preposição | Manter. “juntos no mar” contém o no. |
| A06.30 | 05:09,77–05:10,13 | em | em | 94,63% | preposição | Manter. “em um segundo” liga duas vogais nasais e mantém o sentido temporal. |
| A06.31 | 05:10,85–05:11,77 | No | No | 58,35% | abaixo de 85%, preposição | Manter. “No mesmo tempo” começa com a contração prevista. |
| A06.32 | 05:12,49–05:12,83 | a | a | 70,90% | abaixo de 85% | Manter. O artigo se ouve antes de “corrente leva”. |
| A06.33 | 05:13,43–05:13,65 | pela | pela | 82,71% | abaixo de 85% | Manter. Ouve-se a contração “pela” em “pela passagem”. |
| A06.34 | 05:14,11–05:14,25 | de | de | 99,27% | preposição | Manter. A segunda passagem de Drake também tem o de. |
| A06.35 | 05:14,95–05:15,35 | de | de | 99,76% | preposição | Manter. “mais de cem” traz a preposição antes do número. |
| A06.36 | 05:15,35–05:15,61 | cem | 100 | 78,52% | divergência | Manter. O número é pronunciado “cem” e aparece em algarismos no ASR. |
| A06.37 | 05:15,35–05:15,61 | cem | 100 | 78,52% | abaixo de 85% | Manter. A expressão “cem vezes” tem o multiplicador inteiro. |
| A06.38 | 05:16,61–05:16,89 | em | em | 86,33% | preposição | Manter. “em média” está claro após volume. |

### 7. Três países, uma ilha e uma estação brasileira

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A07.01 | 05:19,68–05:20,28 | Do | Do | 66,70% | abaixo de 85%, preposição | Manter. O começo “Do sul do Chile” traz a contração de abertura. |
| A07.02 | 05:20,28–05:20,54 | sul | sul | 72,71% | abaixo de 85% | Manter. Ouve-se a direção “sul” no início da frase. |
| A07.03 | 05:20,54–05:20,78 | do | do | 92,19% | preposição | Manter. O segundo do introduz Chile. |
| A07.04 | 05:21,64–05:21,84 | da | da | 97,85% | preposição | Manter. “navios da Marinha” inclui da. |
| A07.05 | 05:21,84–05:22,06 | Marinha | Marinha | 76,51% | abaixo de 85% | Manter. “Marinha” está clara entre “da” e “do Brasil”. |
| A07.06 | 05:22,06–05:22,22 | do | do | 99,37% | preposição | Manter. “do Brasil” fecha o nome da Marinha. |
| A07.07 | 05:24,42–05:24,72 | ilha | ilha | 84,16% | abaixo de 85% | Manter. “Ilha” precede o nome Rei George. |
| A07.08 | 05:24,72–05:24,96 | Rei | Rei | 79,88% | abaixo de 85% | Manter. “Rei” precede o nome da ilha. |
| A07.09 | 05:24,96–05:25,64 | George. | Jorge. | 86,96% | divergência | Manter. Ouve-se a pronúncia brasileira de George, que soa como Jorge. A legenda mantém o topônimo aprovado. |
| A07.10 | 05:27,56–05:27,82 | e | e | 80,57% | abaixo de 85% | Manter. O e de “Chile e Reino Unido” é breve e se liga à última vogal de Chile. |
| A07.11 | 05:32,26–05:32,50 | ali | ali | 83,94% | abaixo de 85% | Manter. A leitura é “mantém ali a estação”. |
| A07.12 | 05:33,00–05:33,20 | de | de | 99,61% | preposição | Manter. Ouve-se “estação de pesquisa”. |
| A07.13 | 05:33,60–05:34,18 | Comandante | Comandante | 83,10% | abaixo de 85% | Manter. “Comandante” aparece no nome da estação. |
| A07.14 | 05:38,98–05:39,16 | da | da | 99,02% | preposição | Manter. Ouve-se “parte da Antártida”. |
| A07.15 | 05:41,45–05:41,65 | sete | sete | 77,83% | abaixo de 85% | Manter. O número é “sete” antes de “países”. |
| A07.16 | 05:42,93–05:43,13 | na | na | 98,93% | preposição | Manter. “terras na Antártida” contém na. |
| A07.17 | 05:45,01–05:45,19 | do | do | 99,17% | preposição | Manter. “áreas do continente” inclui o do. |
| A07.18 | 05:46,71–05:46,97 | de | de | 99,76% | preposição | Manter. Ouve-se “fatias de pizza”. |
| A07.19 | 05:47,23–05:47,61 | que | que | 81,59% | abaixo de 85% | Manter. “que vão” liga a imagem das fatias à descrição da forma. |
| A07.20 | 05:48,49–05:48,63 | na | na | 98,29% | preposição | Manter. A contração na se ouve em “na direção”. |
| A07.21 | 05:48,95–05:49,11 | do | do | 99,07% | preposição | Manter. “direção do Polo” traz o do. |
| A07.22 | 05:49,11–05:49,39 | Polo | Polo | 71,62% | abaixo de 85% | Manter. “Polo Sul” fecha a indicação de direção. |
| A07.23 | 05:50,65–05:50,75 | Do | Do | 97,51% | preposição | Manter. “Do lado” introduz a nova frase. |
| A07.24 | 05:50,91–05:51,13 | do | do | 96,78% | preposição | Manter. O segundo do antecede Pacífico. |
| A07.25 | 05:52,49–05:52,69 | do | do | 99,46% | preposição | Manter. O do liga “pedaço” a “continente”. |
| A07.26 | 05:53,93–05:54,15 | diz | diz | 41,28% | abaixo de 85% | Manter. “diz ser seu” tem sibilantes contíguas. O verbo diz está presente. |
| A07.27 | 05:58,79–05:58,97 | na | na | 98,83% | preposição | Manter. “por terra na Antártida” traz na antes do nome. |
| A07.28 | 06:01,87–06:02,01 | do | do | 98,49% | preposição | Manter. A frase contém “abrir mão do que”. |
| A07.29 | 06:04,33–06:04,53 | o | o | 72,95% | abaixo de 85% | Manter. O artigo em “enquanto o acordo” se liga à vogal anterior. |

### 8. O alfinete que sai do lugar

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A08.01 | 06:12,01–06:12,27 | Polo | Polo | 79,44% | abaixo de 85% | Manter. Ouve-se “Polo Sul” na abertura. |
| A08.02 | 06:12,93–06:13,11 | em | em | 99,66% | preposição | Manter. A nasal de “em” liga “fica” a “terra firme”. |
| A08.03 | 06:14,13–06:14,25 | no | no | 99,27% | preposição | Manter. Ouve-se “no meio” depois da pausa. |
| A08.04 | 06:14,45–06:14,71 | da | da | 99,61% | preposição | Manter. “Da” antecede a primeira sílaba de “Antártida”. |
| A08.05 | 06:16,97–06:17,25 | fica | fica | 79,64% | abaixo de 85% | Manter. “Fica” vem entre “Norte” e “no meio”. |
| A08.06 | 06:17,25–06:17,45 | no | no | 98,97% | preposição | Manter. Em “fica no meio”, o “no” está presente. |
| A08.07 | 06:17,59–06:17,77 | de | de | 99,61% | preposição | Manter. Ouve-se a ligação “de um oceano”. |
| A08.08 | 06:20,35–06:20,45 | no | no | 95,61% | preposição | Manter. “Gelo no Polo Norte” tem o “no” antes de “Polo”. |
| A08.09 | 06:22,43–06:22,59 | do | do | 97,56% | preposição | Manter. “Água do mar” termina com as três palavras. |
| A08.10 | 06:23,59–06:23,73 | No | No | 98,68% | preposição | Manter. “No” abre a frase sobre a espessura do gelo. |
| A08.11 | 06:24,03–06:24,34 | Sul, | Sul... | 71,62% | abaixo de 85% | Manter. A pausa depois de “Sul” não corta o nome. |
| A08.12 | 06:24,34–06:24,68 | são | São | 56,98% | abaixo de 85% | Manter. A forma verbal “são” inicia a medida. |
| A08.13 | 06:24,98–06:25,46 | de | de | 99,32% | preposição | Manter. Ouve-se “cerca de dois mil”. |
| A08.14 | 06:25,46–06:25,58 | dois mil e setecentos | 2 | 68,65% | abaixo de 85% | Manter. O numeral começa com “dois” bem articulado. |
| A08.15 | 06:25,46–06:26,12 | dois mil e setecentos | 2 .700 | 68,65% / 94,97% | divergência | Manter. “Dois mil e setecentos” corresponde a 2.700 por extenso. |
| A08.16 | 06:26,80–06:27,04 | de | de | 99,56% | preposição | Manter. “Metros de gelo” inclui “de”. |
| A08.17 | 06:29,66–06:29,80 | em | em | 99,51% | preposição | Manter. Ouve-se “apoiada em terra”. |
| A08.18 | 06:31,14–06:31,36 | de | de | 99,51% | preposição | Manter. O “de” está presente em “camada de gelo”. |
| A08.19 | 06:35,50–06:35,72 | de | de | 99,51% | preposição | Manter. Ouve-se “alfinete de verdade”. |
| A08.20 | 06:36,14–06:36,40 | no | no | 98,97% | preposição | Manter. “Verdade no gelo” inclui o “no”. |
| A08.21 | 06:36,72–06:36,86 | pra | para | 70,17% | divergência | Manter. A voz diz “pra marcar”. O reconhecimento expandiu a contração. |
| A08.22 | 06:36,72–06:36,86 | pra | para | 70,17% | abaixo de 85% | Manter. A ligação de “pra” com “marcar” é clara. |
| A08.23 | 06:37,36–06:37,54 | Polo Sul? | Paulo | 65,53% | abaixo de 85% | Manter. Ouve-se “Polo” no fim da pergunta. |
| A08.24 | 06:37,36–06:37,70 | Polo Sul? | Paulo Sou. | 65,53% / 18,59% | divergência | Manter. A pergunta termina em “marcar o Polo Sul”. O modelo transcreveu “Paulo Sou”. |
| A08.25 | 06:37,54–06:37,70 | Polo Sul? | Sou. | 18,59% | abaixo de 85% | Manter. “Sul” tem o L final vocalizado e encerra a pergunta. |
| A08.26 | 06:41,30–06:41,56 | dez | 10 | 92,72% | divergência | Manter. Ouve-se “uns dez metros”. A transcrição usou algarismos. |
| A08.27 | 06:41,94–06:42,06 | do | do | 98,97% | preposição | Manter. Está presente o “do” em “metros do lugar certo”. |
| A08.28 | 06:43,50–06:43,78 | O | O | 61,91% | abaixo de 85% | Manter. O artigo inicia “O gelo carrega”. |
| A08.29 | 06:45,14–06:45,32 | da | da | 98,19% | preposição | Manter. Ouve-se “prédios da estação”. |
| A08.30 | 06:45,64–06:45,84 | de | de | 99,66% | preposição | Manter. O “de” une “estação” e “pesquisa”. |
| A08.31 | 06:46,24–06:46,38 | do | do | 98,49% | preposição | Manter. Ouve-se “pesquisa do Polo Sul”. |
| A08.32 | 06:47,78–06:48,06 | ∅ | Em | 36,99% | acréscimo no ASR | Manter. O intervalo antes de “Todo” tem a música de fundo, sem “Em”. |
| A08.33 | 06:47,78–06:48,06 | ∅ | Em | 36,99% | abaixo de 85%, preposição | Manter. Não há palavra nova entre o fim da frase e “Todo primeiro”. |
| A08.34 | 06:48,08–06:48,26 | ∅ | o | 67,43% | acréscimo no ASR | Manter. Ouve-se “todo primeiro”, sem um artigo separado. |
| A08.35 | 06:48,08–06:48,26 | ∅ | o | 67,43% | abaixo de 85% | Manter. O som de “o” pertence ao fim de “todo”. |
| A08.36 | 06:48,26–06:48,46 | primeiro | primeiro | 29,13% | abaixo de 85% | Manter. O ordinal “primeiro” está inteiro antes de “de janeiro”. |
| A08.37 | 06:48,46–06:48,64 | de | de | 98,97% | preposição | Manter. Ouve-se “primeiro de janeiro”. |
| A08.38 | 06:50,96–06:51,14 | no | no | 97,90% | preposição | Manter. Ouve-se “no lugar exato”. |
| A08.39 | 06:51,78–06:51,96 | do | do | 99,32% | preposição | Manter. “Do” está presente em “exato do polo”. |
| A08.40 | 06:51,96–06:52,24 | polo. | polo. | 73,50% | abaixo de 85% | Manter. “Polo” fecha a frase de forma completa. |

### 9. A água fria chega antes

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A09.01 | 06:55,22–06:55,38 | no | no | 97,61% | preposição | Manter. A pergunta começa com “E no mar”. |
| A09.02 | 06:56,24–06:56,38 | pra | para | 48,63% | divergência | Manter. Ouve-se a forma curta “pra marcar”. |
| A09.03 | 06:56,24–06:56,38 | pra | para | 48,63% | abaixo de 85% | Manter. “Pra” liga “dá” a “marcar”, sem pausa. |
| A09.04 | 06:57,40–06:57,62 | do | do | 99,46% | preposição | Manter. “Começo do Oceano” mantém o “do”. |
| A09.05 | 06:57,94–06:58,16 | do | do | 99,46% | preposição | Manter. Ouve-se “Oceano do Sul”. |
| A09.06 | 06:59,96–07:00,16 | Em | Em | 98,34% | preposição | Manter. “Em” introduz o ano depois da pergunta. |
| A09.07 | 07:00,16–07:00,80 | dois mil e onze, | 2011, | 98,49% | divergência | Manter. “Dois mil e onze” foi reconhecido em algarismos. |
| A09.08 | 07:01,62–07:01,76 | de | de | 99,76% | preposição | Manter. Ouve-se “navio de pesquisa”. |
| A09.09 | 07:02,42–07:02,62 | do | do | 98,68% | preposição | Manter. “Saiu do Chile” conserva o “do”. |
| A09.10 | 07:03,36–07:03,52 | à | à | 56,88% | abaixo de 85% | Manter. O “à” se liga ao início de “Antártida” na expressão “rumo à Antártida”. |
| A09.11 | 07:04,14–07:04,74 | Na | Na | 65,53% | abaixo de 85%, preposição | Manter. Ouve-se “na passagem” no início da frase. |
| A09.12 | 07:05,24–07:05,38 | de | de | 98,78% | preposição | Manter. O “de” antecede “Drake”. |
| A09.13 | 07:05,68–07:06,14 | a | a | 31,62% | abaixo de 85% | Regravado. O artigo se liga a “água” depois de “Drake”. |
| A09.14 | 07:06,36–07:06,60 | da | da | 98,49% | preposição | Manter. “Água da superfície” tem o artigo contraído. |
| A09.15 | 07:07,46–07:07,68 | de | de | 96,58% | preposição | Manter. A locução “de repente” está inteira. |
| A09.16 | 07:08,78–07:08,90 | Em | Em | 98,24% | preposição | Manter. “Em apenas” antecede a distância. |
| A09.17 | 07:09,28–07:10,54 | setenta e quatro quilômetros, | 74 km | 98,78% / 40,55% | divergência | Manter. A voz diz “setenta e quatro quilômetros” por extenso. |
| A09.18 | 07:09,94–07:10,54 | setenta e quatro quilômetros, | km | 40,55% | abaixo de 85% | Manter. “Quilômetros” está inteiro após “quatro”. |
| A09.19 | 07:10,54–07:11,04 | a | a | 64,50% | abaixo de 85% | Manter. O artigo introduz “a temperatura”. |
| A09.20 | 07:11,76–07:11,94 | de | de | 99,41% | preposição | Manter. Ouve-se “caiu de cerca”. |
| A09.21 | 07:12,14–07:12,46 | de | de | 98,58% | preposição | Manter. “Cerca de cinco” mantém o segundo “de”. |
| A09.22 | 07:12,46–07:12,70 | cinco | 5 | 96,09% | divergência | Manter. Ouve-se “cinco” antes da unidade. |
| A09.23 | 07:12,70–07:13,12 | graus | graus | 79,69% | abaixo de 85% | Manter. A palavra “graus” soa até a consoante final. |
| A09.24 | 07:13,12–07:13,36 | pra dois e meio. | para | 81,49% | abaixo de 85% | Manter. Ouve-se “pra” no começo da indicação da segunda temperatura. |
| A09.25 | 07:13,12–07:13,96 | pra dois e meio. | para 2 ,5. | 81,49% / 86,08% / 81,42% | divergência | Manter. Ouve-se “pra dois e meio”. O reconhecimento usou a forma decimal. |
| A09.26 | 07:13,68–07:13,96 | pra dois e meio. | ,5. | 81,42% | abaixo de 85% | Manter. “E meio” é a parte fracionária de “dois e meio”. |
| A09.27 | 07:16,02–07:16,34 | borda | borda | 81,45% | abaixo de 85% | Regravado. Ouve-se “borda da água” com o D marcado. |
| A09.28 | 07:16,34–07:16,48 | da | da | 94,19% | preposição | Manter. A voz diz “borda da água gelada”, com “da”. |
| A09.29 | 07:17,90–07:18,18 | no | no | 75,34% | abaixo de 85%, preposição | Manter. Ouve-se “no mapa” após “mas”. |
| A09.30 | 07:18,68–07:19,00 | o | o | 76,17% | abaixo de 85% | Manter. O artigo antecede “Oceano” na retomada após “mapa”. |
| A09.31 | 07:19,30–07:19,54 | do | do | 99,61% | preposição | Manter. O “do” está presente em “Oceano do Sul”. |
| A09.32 | 07:19,54–07:19,66 | Sul | sul | 64,99% | abaixo de 85% | Manter. “Sul” fecha o nome antes de “começa”. |
| A09.33 | 07:20,02–07:20,22 | no | no | 97,41% | preposição | Manter. Ouve-se “começa no círculo”. |
| A09.34 | 07:20,82–07:21,26 | sessenta | 60 | 99,46% | divergência | Manter. “Sessenta” corresponde aos algarismos do reconhecimento. |
| A09.35 | 07:23,04–07:23,30 | ainda | ainda | 78,61% | abaixo de 85% | Manter. “Ainda” está presente entre “por isso” e “faltavam”. |
| A09.36 | 07:24,18–07:25,70 | cento e cinquenta quilômetros pra | 150 km para | 99,12% / 80,81% / 88,72% | divergência | Manter. A fala é “cento e cinquenta quilômetros pra entrar”, com a distância por extenso. |
| A09.37 | 07:24,80–07:25,42 | cento e cinquenta quilômetros pra | km | 80,81% | abaixo de 85% | Manter. A unidade “quilômetros” vem antes de “pra entrar”. |

### 10. A ilha do lado frio

| ID | Início–fim | Roteiro | Whisper | Confiança | Motivo | Decisão e justificativa |
|---|---|---|---|---|---|---|
| A10.01 | 07:29,20–07:29,72 | O | O | 78,86% | abaixo de 85% | Manter. O artigo aparece na abertura “O círculo”. |
| A10.02 | 07:31,12–07:31,36 | do | do | 99,46% | preposição | Manter. Ouve-se “começo do Oceano”. |
| A10.03 | 07:31,36–07:31,70 | Oceano | Oceano | 81,21% | abaixo de 85% | Manter. Ouve-se “Oceano” no nome logo no início. |
| A10.04 | 07:31,70–07:31,92 | do | do | 98,93% | preposição | Manter. O segundo “do” vem antes de “Sul”. |
| A10.05 | 07:32,06–07:32,26 | no | no | 94,87% | preposição | Manter. Há um “no” entre “Sul” e “mapa”. |
| A10.06 | 07:32,62–07:32,96 | fica | fica | 80,18% | abaixo de 85% | Manter. “Fica” está entre “mapa” e “sempre”. |
| A10.07 | 07:33,42–07:33,62 | no | no | 99,46% | preposição | Manter. Ouve-se “sempre no mesmo lugar”. |
| A10.08 | 07:35,44–07:35,60 | da | da | 97,07% | preposição | Manter. “Borda da água” tem o “da”. |
| A10.09 | 07:36,28–07:36,64 | dá | dá | 49,22% | abaixo de 85% | Manter. Ouve-se “dá a volta”, com as vogais ligadas. |
| A10.10 | 07:37,04–07:37,28 | na | na | 94,97% | preposição | Manter. “Na Antártida” está completo. |
| A10.11 | 07:37,84–07:38,40 | passando | passando | 74,34% | abaixo de 85% | Manter. “Passando” liga a volta à alternância entre dentro e fora. |
| A10.12 | 07:38,40–07:38,58 | ora | hora | 91,65% | divergência | Manter. O primeiro “ora” introduz “por dentro”. A grafia com h tem o mesmo som. |
| A10.13 | 07:39,46–07:39,52 | ora | hora | 97,56% | divergência | Manter. O segundo “ora” introduz “por fora”. A grafia “hora” é homófona. |
| A10.14 | 07:44,80–07:45,00 | da | da | 98,93% | preposição | Manter. Ouve-se “ao sul da borda”. |
| A10.15 | 07:46,40–07:46,78 | de | de | 99,02% | preposição | Manter. “Passa de dois mil” mantém a preposição. |
| A10.16 | 07:46,78–07:47,08 | dois | 2 | 47,17% | divergência | Manter. Ouve-se “dois” antes de “mil”, com o número transcrito em algarismos. |
| A10.17 | 07:46,78–07:47,08 | dois | 2 | 47,17% | abaixo de 85% | Manter. O numeral “dois” recebe ênfase antes de “mil”. |
| A10.18 | 07:47,08–07:47,22 | mil | mil | 68,02% | abaixo de 85% | Manter. Ouve-se “mil quilômetros” depois de “dois”. |
| A10.19 | 07:49,26–07:49,40 | No | No | 98,88% | preposição | Manter. Ouve-se “no sul” no início da frase. |
| A10.20 | 07:49,40–07:49,58 | sul | sul | 80,32% | abaixo de 85% | Manter. Ouve-se “sul” antes de “do Atlântico”. |
| A10.21 | 07:49,58–07:49,80 | do | do | 99,12% | preposição | Manter. “Do Atlântico” completa a localização. |
| A10.22 | 07:50,88–07:51,06 | da | da | 96,48% | preposição | Manter. Ouve-se “ilha da Geórgia”. |
| A10.23 | 07:51,06–07:51,46 | Geórgia | Geórgia | 80,00% | abaixo de 85% | Manter. “Geórgia” está clara no nome da ilha. |
| A10.24 | 07:51,46–07:51,68 | do | do | 99,12% | preposição | Manter. A sequência “Geórgia do Sul” mantém o “do”. |
| A10.25 | 07:51,93–07:52,33 | fica | Fica | 59,52% | abaixo de 85% | Manter. O verbo “fica” segue o nome da ilha após pausa breve. |
| A10.26 | 07:53,01–07:53,21 | de | de | 99,46% | preposição | Manter. “Centenas de quilômetros” contém o “de”. |
| A10.27 | 07:54,11–07:54,31 | do | do | 99,12% | preposição | Manter. Ouve-se “ao norte do círculo”. |
| A10.28 | 07:56,79–07:56,97 | da | da | 97,80% | preposição | Manter. “Da” liga “borda” a “água gelada”. |
| A10.29 | 07:59,69–07:59,89 | da | da | 99,66% | preposição | Manter. Ouve-se “além da ilha”. |
| A10.30 | 08:02,19–08:02,49 | Geórgia | geórgia | 75,76% | abaixo de 85% | Manter. O nome é “Geórgia”, com a tônica audível. |
| A10.31 | 08:02,49–08:02,71 | do | do | 98,05% | preposição | Manter. “Geórgia do Sul” mantém o nome completo. |
| A10.32 | 08:02,71–08:02,85 | Sul | sul | 73,19% | abaixo de 85% | Manter. “Sul” completa “Geórgia do Sul”. |
| A10.33 | 08:03,53–08:03,71 | do | do | 99,41% | preposição | Manter. Ouve-se “fora do Oceano”. |
| A10.34 | 08:04,09–08:04,25 | do | do | 96,53% | preposição | Manter. O segundo “do” precede “Sul”. |
| A10.35 | 08:04,35–08:04,51 | no | no | 87,35% | preposição | Manter. Ouve-se “no mapa” antes de “mas cercada”. |
| A10.36 | 08:05,23–08:05,43 | mas | mas | 49,71% | abaixo de 85% | Manter. A pausa antes de “mas cercada” deixa claro o contraste. |
| A10.37 | 08:05,97–08:06,15 | de | de | 99,12% | preposição | Manter. Ouve-se “cercada de água antártica”. |
| A10.38 | 08:08,71–08:08,85 | da | da | 98,44% | preposição | Manter. “Borda da água” conserva o “da”. |
| A10.39 | 08:10,69–08:10,93 | de | de | 99,71% | preposição | Manter. Ouve-se “grupos de animais”. |
| A10.40 | 08:12,57–08:12,77 | krill, | crio, | 70,70% | divergência | Manter. Ouve-se “krill” em uma sílaba, com o L final vocalizado. O contexto identifica o animal. |
| A10.41 | 08:12,57–08:12,77 | krill, | crio, | 70,70% | abaixo de 85% | Manter. A pronúncia curta de “krill” é coerente com as outras duas ocorrências. |
| A10.42 | 08:14,35–08:14,49 | um | um | 81,49% | abaixo de 85% | Manter. Ouve-se “com um camarão” com a ligação nasal. |
| A10.43 | 08:15,09–08:15,85 | Na | Na | 74,27% | abaixo de 85%, preposição | Manter. “Na” introduz o nome da ilha. |
| A10.44 | 08:15,85–08:16,21 | Geórgia | Geórgia | 74,06% | abaixo de 85% | Manter. “Geórgia” aparece na expressão “Na Geórgia do Sul”. |
| A10.45 | 08:16,21–08:16,43 | do | do | 99,07% | preposição | Manter. O “do” está presente antes de “Sul”. |
| A10.46 | 08:18,25–08:19,39 | lobos-marinhos. | lobos marinhos. | 95,90% / 93,97% | divergência | Manter. “Lobos-marinhos” é audível. A diferença está no hífen. |
| A10.47 | 08:21,07–08:21,31 | de | de | 99,51% | preposição | Manter. Ouve-se “espécies de krill”. |
| A10.48 | 08:21,31–08:21,43 | krill | crio | 70,35% | divergência | Manter. O mesmo som de “krill”, com L vocalizado, se repete após “espécies de”. |
| A10.49 | 08:21,31–08:21,43 | krill | crio | 70,35% | abaixo de 85% | Manter. O nome do animal soa como “criu” pelo L final vocalizado, como na primeira ocorrência. |
| A10.50 | 08:22,25–08:22,37 | de | de | 98,49% | preposição | Manter. “De um lado” está audível em sequência. |
| A10.51 | 08:22,67–08:22,87 | da | da | 99,27% | preposição | Manter. Ouve-se “lado da borda”. |
| A10.52 | 08:23,81–08:24,05 | do | do | 98,49% | preposição | Manter. A oposição termina em “do outro”. |
| A10.53 | 08:25,21–08:25,35 | Em | Em | 97,90% | preposição | Manter. “Em” abre a frase sobre os navios. |
| A10.54 | 08:25,61–08:25,79 | de | de | 99,90% | preposição | Manter. Ouve-se “navios de pesquisa”. |
| A10.55 | 08:27,83–08:28,09 | krill | crio | 98,41% | divergência | Manter. “Krill” tem a mesma pronúncia nos três exemplos, aqui entre “puxavam” e “com redes”. |
| A10.56 | 08:28,61–08:29,19 | e, | e, | 69,78% | abaixo de 85% | Manter. O “e” ocorre entre “redes” e “pelo tipo”. |
| A10.57 | 08:30,89–08:31,13 | de | de | 99,41% | preposição | Manter. Ouve-se “sabiam de que lado”. |
| A10.58 | 08:31,49–08:31,69 | da | da | 96,24% | preposição | Manter. “Da” liga “lado” a “borda”. |
| A10.59 | 08:33,93–08:34,47 | Em | Em | 99,22% | preposição | Manter. “Em” introduz o ano na retomada histórica. |
| A10.60 | 08:34,47–08:35,01 | mil novecentos e cinquenta e três, | 1953, | 98,97% | divergência | Manter. Ouve-se “mil novecentos e cinquenta e três”, o ano indicado em algarismos. |
| A10.61 | 08:37,23–08:37,45 | do | do | 99,61% | preposição | Manter. Ouve-se “Oceano do Sul”. |
| A10.62 | 08:38,60–08:39,10 | Hoje, | Hoje, | 71,48% | abaixo de 85% | Manter. “Hoje” precede a breve pausa antes de “o nome voltou”. |
| A10.63 | 08:41,02–08:41,18 | pra | para | 46,22% | divergência | Manter. A voz diz “pra desenhar”. A transcrição expandiu “pra”. |
| A10.64 | 08:41,02–08:41,18 | pra | para | 46,22% | abaixo de 85% | Manter. A forma breve “pra” está presente após “dá”. |
| A10.65 | 08:42,34–08:42,62 | de | de | 98,00% | preposição | Manter. Ouve-se “de dois jeitos”. |
| A10.66 | 08:48,70–08:48,90 | No | No | 95,36% | preposição | Manter. “No círculo” inicia a alternativa final. |
| A10.67 | 08:49,42–08:49,52 | a | a | 82,03% | abaixo de 85% | Manter. O “a” se liga ao final de “círculo” antes de “sessenta”. |
| A10.68 | 08:49,52–08:49,92 | sessenta | 60 | 91,94% | divergência | Manter. O número foi dito como “sessenta”. |
| A10.69 | 08:49,92–08:50,26 | graus | graus | 73,69% | abaixo de 85% | Manter. A unidade “graus” soa antes de “ao sul”. |
| A10.70 | 08:50,58–08:50,72 | do | do | 99,46% | preposição | Manter. Ouve-se “ao sul do Equador”. |
| A10.71 | 08:51,68–08:51,90 | na | na | 98,49% | preposição | Manter. Ouve-se “na borda”. |
| A10.72 | 08:52,20–08:52,34 | da | da | 93,36% | preposição | Manter. “Da” aparece entre “borda” e “água”. |
| A10.73 | 08:52,34–08:52,44 | água | água | 80,76% | abaixo de 85% | Manter. A pergunta termina com “água gelada”, sem corte. |
