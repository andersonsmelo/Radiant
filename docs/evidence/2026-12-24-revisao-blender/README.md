# Revisão das animações e dos 3Ds no padrão Blender — noite de 2026-12-24 para 25

Pedido do dono em 2026-12-24: reavaliar todo o app e refazer no Blender as animações e os
3Ds abaixo do padrão das cenas aprovadas no mesmo dia, com subagentes Opus 5.6.

## Avaliação (quatro avaliadores, somente leitura)

| Lote | Itens | A | B | C | Anatomia | Relatório |
| --- | --- | --- | --- | --- | --- | --- |
| Diagramas de `anodo-giratorio` a `foco-e-penumbra` | 45 | 0 | 1 | 25 | 19 | [a–f](avaliacao-diagramas-a-f.md) |
| Diagramas de `gestante-campo-e-feixe` a `vertebra-tipica` | 44 | 0 | 1 | 26 | 17 | [g–z](avaliacao-diagramas-g-z.md) |
| Vídeos, tocador, bancada, V3 e figuras do kit | 47 | 4 | 6 | 31 | 4 | [aulas e bancada](avaliacao-aulas-e-bancada.md) |
| Telas fora da aula, personagens, medalhas, marca | 56 | 0 | 21 | 30 | 1 | [telas e personagens](avaliacao-telas-e-personagens.md) |

A = no padrão Blender; B = fica; C = abaixo, refazer. Anatomia e imagem de exame ficam fora
por regra do dono (só imagem real licenciada). Cada avaliador viu os itens rasterizando o SVG
pelo código do app ou por captura; nenhum viu o app rodando.

## O que foi feito

- **Duas cenas antigas sem a emenda do piso:** `inverso-do-quadrado` e `mediana-em-fila`
  renderizadas de novo com `some_na_borda=True`. Mesmos tempos e pausas.
- **Vídeo no conceito da aula:** `concept.video`, exclusivo com `concept.visual`, com o
  tocador do `explainer`. O vídeo `inverso-do-quadrado`, que nenhuma aula usava, entrou no
  conceito da m21-05.
- **Doze cenas novas**, cada uma escrita por um subagente a partir do texto da aula, vista
  em quadros de prova pelo controlador e renderizada inteira (1080×810, 30 fps, mudas, sem
  pessoas, sem anatomia):

| Cena | Aula | Duração | Pausas | MP4 leve |
| --- | --- | --- | --- | --- |
| `tubo-emitindo` | m19-03 | 10,9 s | 3 no cadastro | 431 KiB |
| `anodo-giratorio` | m19-04 | 9,8 s | 3 | 399 KiB |
| `histograma-em-cubos` | m33-05 | 11,0 s | 4 | 505 KiB |
| `relaxacao-t1-t2` | m29-01 | 11,0 s | 4 | 511 KiB |
| `foco-e-penumbra` | m06-01 | 10,4 s | 4 | ver abaixo |
| `colimador-abrindo` | m06-04 | 9,5 s | 3 | 503 KiB |
| `feixe-atenuando` | m04-03 | 10,7 s | 4 | 686 KiB |
| `corte-tomografico-girando` | m10-03 | 11,0 s | 4 | 702 KiB |
| `detector-convertendo` | m05-01 | 11,0 s | 4 | 680 KiB |
| `fluoroscopia-pulsada` | (m26-03) | 11,0 s | 4 | 479 KiB |
| `coincidencia-de-campo` | (m32-03) | 10,8 s | 4 | 530 KiB |
| `teste-de-feixe` | (m32-02) | 10,6 s | 4 | 346 KiB |

  As três últimas têm script versionado e vídeo pronto fora do repositório, mas **não estão
  em aula**: pô-las pede mudar texto de aula, e isso é do dono (ver "Decisões").
- **Correções do controlador sobre a prova:** o anel aquecido do ânodo lia como mais quente
  que o ponto (refeito em brasa fraca); o detector invertia os tons no último passo, o que a
  aula não ensina (refeito abrindo o contraste, mesma polaridade).
- **Amostra, fora do app:** medalha da trilha em 3D, quatro estados e dois temas
  (`scripts/content/animacoes/amostra_medalha.py`). Não entra no app sem o aceite do dono.

## Aceite e segunda leva (2026-12-25)

O dono viu no simulador de iOS (`Radiant TRI-A12`, cliente de desenvolvimento 1.9.1 com o
Metro desta branch) as nove cenas em aula e o `inverso-do-quadrado`, uma captura por cena com
o vídeo tocando, e aprovou: "Aprovo pode prosseguir". Na mesma verificação apareceu que o
vídeo do conceito chega abaixo da dobra (é preciso rolar); isso não foi investigado. O
negrito num ponto-chave não é destaque do passo: o app põe em negrito o início de todo
ponto-chave que tem dois-pontos.

Segunda leva, sete conceitos sem pessoas nem anatomia, um autor Opus por cena, prova vista
pelo controlador antes do render inteiro. Todas com quatro pausas imóveis no `render.log`:

| Cena | Aula | Duração | MP4 leve |
| --- | --- | --- | --- |
| `retificacao-de-onda` | m19-02 | 11,0 s | 619 KiB |
| `produto-dose-area` | m21-04 | 10,7 s | 312 KiB |
| `histograma-e-lut` | m22-01 | 10,8 s | 490 KiB |
| `realce-e-suavizacao` | m22-02 | 11,0 s | 683 KiB |
| `compressao-de-imagem` | m22-05 | 11,0 s | 655 KiB |
| `linha-do-tempo-tr-te` | m29-02 | 11,0 s | 361 KiB |
| `ciclo-de-testes` | m32-01 | 11,0 s | 345 KiB |

A compressão saiu com 814 KiB no primeiro `finalizar` e foi recomprimida com `-crf 28`, sem
novo render.

O dono viu as sete no mesmo simulador, uma captura por cena com o vídeo tocando (todas do
início do vídeo), e aprovou em 2026-12-25: "aprovo". Pontos que ele recebeu junto:

- Na m19-02 a fala de abertura diz "a tela mostra três traçados empilhados", e o vídeo mostra
  uma onda só, que se transforma. O texto da aula não foi alterado.
- `linha-do-tempo-tr-te` abre com a metade direita do quadro vazia, até o tempo correr.

- `realce-e-suavizacao` é a mais densa: três perfis empilhados, fileiras de pixels pequenas.
- `histograma-e-lut`: valor alto vira tom claro, como a aula diz ("neste esquema, o valor do
  pixel cresce com a exposição") e como o diagrama antigo; é o inverso da radiografia exibida.
- Elementos que as aulas não citam: o painel de quatro lâmpadas da saída (dose-área), a
  leitura fora da linha no terceiro teste de constância e o feixe fraco como causa (ciclo),
  os três aparelhos em fila, que podem sugerir ligação em série (retificação).
- Proporções ilustrativas, sem número na aula: campo 4 vezes maior, arquivos a 49% e 11%.

## Decisões que ficaram para o dono

1. As doze cenas novas não foram vistas por ele. O padrão de 2026-12-24 foi "amostra antes
   do volume"; aqui o volume veio na mesma noite, por ordem dele. Qualquer cena reprovada
   sai trocando `concept.video` de volta.
2. `fluoroscopia-pulsada` (m26-03): o conceito descreve os eixos do gráfico antigo.
   `coincidencia-de-campo` (m32-03) e `teste-de-feixe` (m32-02): o conceito passa das 80
   palavras do teto para aula com figura (100 e 87 em pt). Entram se ele aprovar o texto.
3. m21-05 em espanhol foi encurtada de 90 para 80 palavras para caber no teto; o trecho
   "(ley del inverso del cuadrado)" saiu. Texto antigo e novo no relatório do engenheiro.
4. Pessoas em cena: dez diagramas C em uso têm gente (sala, transferência, fluoroscopia). O
   kit Blender não tem pessoa. Falta escolher: robôs nos papéis ou malha humana licenciada.
5. Pixel em 3D e medalhas 3D mexem em marca; o ADR de 2026-10-21 aprovou o Pixel em vetor.
6. Hoje toda medalha de aula mostra o mesmo átomo: o catálogo grava `theme: 'base'`.
7. O fantoma da bancada (m23-04/05) é um joelho desenhado por código; três exames
   desenhados por código seguem em uso (`artefatos-do-detector`, `artefatos-de-rm`).
8. No Android o `explainer` não anima; o vídeo no conceito segue a mesma regra e mostra o
   quadro parado.

## Não verificado

Nada foi visto em simulador nem em aparelho: nem o vídeo no conceito, nem as cenas novas
tocando. Os vídeos foram vistos em quadros parados, não em movimento. Android, VoiceOver e
a leitura a 360 pt reais não foram medidos. O espanhol e o inglês das descrições não tiveram
leitura de falante nativo.

## Máquina

O Mac reiniciou sozinho às 06h07 de 2026-12-25 (`panic-full-2026-12-25-060755`), com os
renders em fila. Onze cenas já estavam salvas; a penumbra foi renderizada de novo depois.
