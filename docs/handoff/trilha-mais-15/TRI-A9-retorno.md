# TRI-A9 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM, com um defeito de navegação e dois pontos de conteúdo para decidir (abaixo).
- **Branch e PR:** `trilha/a9-unidades-m33-m38`, PR em rascunho com base em `trilha/d4-cenas-m36-m38` (número na resposta ao controlador)
- **Run do Loop:** `run-1798131974955-ad49beb6` (estado final e CI na resposta)

## O que entrou

- **M33 a M38 em pt-BR, en-US e es**, depois de M32 e antes dos ramos `s-*`, na ordem da TRI-B1. O texto vem de
  `origin/trilha/b3-unidades-m36-m38` (`517c00dd`).
- **Seis `explainer` com `videoId`**, um por unidade, com as 18 descrições de passo reescritas a partir dos quadros parados.
- Títulos e resumos em `unidades-en-US.json`; em pt-BR e es eles vêm da própria aula. As fontes estão em `sources` de cada aula.
- 26 roteiros novos em `radiant-app/.maestro/figuras/`: o gerador os exige porque as aulas reusam figuras do índice.
- Nenhum MP4, quadro, cena, figura ou imagem mudou.

| Por idioma | Antes | Agora |
| --- | --- | --- |
| Unidades | 40 | 46 |
| Aulas | 253 | 291 |
| Interações | 1.265 | 1.455 |

## Testes que fixavam as contagens

| Arquivo | De | Para |
| --- | --- | --- |
| `LocalizedCurriculumCatalog.test.ts` (4 asserções) | 40 unidades | 46 |
| `rtgBatchFactory.test.ts` | ordem de 40 | ordem de 46 |
| `rtgExpansionProgress.test.ts` | ordem de 40; trilhas antigas com unidade nova logo antes: M02, M04 e M10 | ordem de 46; mais a S-TC |
| `hotspotTouch.test.ts` | 88 itens com pontos ou regiões | 90 (os dois "encontre os riscos" de M35 e M36) |
| `rtg-lesson-lint.test.mjs` | 80 aulas-fonte (pt-BR e en-US) | 92 |

O `hotspotTouch` (recebeu 90) e o `rtg-lesson-lint` (recebeu 92) foram vistos falhando antes do ajuste. Os outros três mudaram
junto com a ordem, sem execução vermelha.

## Correções de texto

- **Descrições:** 18 passos nos três idiomas, na tabela abaixo.
- **Dicas:**

| Aula | pt-BR | en-US | es |
| --- | --- | --- | --- |
| M33.01 i5 | Siga os dois cubos escuros de valor 40. | Follow the two dark cubes marked 40. | Sigue los dos cubos oscuros de valor 40. |
| M35.03 i5 | Compare a lista que vai com a que volta. | Compare the list going out with the one coming back. | Compara la lista que va con la que vuelve. |

- **Legendas:** conferi as 18 contra os quadros. Nenhuma mudou.
- **Pelo verificador:** nenhuma. Ele aceitou as 18 unidades depois da troca para `videoId`.

## Descrições novas

| Passo | pt-BR | en-US | es |
| --- | --- | --- | --- |
| M33 · 1 | Dois cubos escuros empilhados ficam atrás do disco 40. À direita, em fila, três cubos cada vez mais claros têm os discos 90, 150 e 220. | Two dark cubes are stacked behind the 40 disc. To the right, three progressively lighter cubes in a row have discs marked 90, 150 and 220. | Dos cubos oscuros apilados quedan detrás del disco 40. A la derecha, en fila, tres cubos cada vez más claros tienen los discos 90, 150 y 220. |
| M33 · 2 | Cinco cubos de bordas azuis em fila, do mais escuro ao mais claro. Cada um tem um disco à frente: 40, 40, 90, 150 e 220. | Five blue-edged cubes in a row, from darkest to lightest. Each has a disc in front: 40, 40, 90, 150 and 220. | Cinco cubos de bordes azules en fila, del más oscuro al más claro. Cada uno tiene un disco delante: 40, 40, 90, 150 y 220. |
| M33 · 3 | O cubo central e o disco 90 estão em âmbar, e uma moldura contorna o cubo. De cada lado, sob o número 2, uma chave azul reúne dois cubos: 40 e 40, 150 e 220. | The middle cube and the 90 disc are amber, and a frame surrounds the cube. On each side, under the number 2, a blue bracket groups two cubes: 40 and 40, 150 and 220. | El cubo central y el disco 90 están en ámbar, y un marco rodea el cubo. A cada lado, bajo el número 2, una llave azul reúne dos cubos: 40 y 40, 150 y 220. |
| M34 · 1 | Uma fita azul em onda, com três cristas, passa sob quatro sondas recolhidas numa barra. Na base, quatro moedas numeradas de 1 a 4 estão apagadas. | A blue ribbon shaped as a wave with three crests runs beneath four probes retracted into a bar. On the base, four coins numbered 1 to 4 are unlit. | Una cinta azul en forma de onda, con tres crestas, pasa bajo cuatro sondas recogidas en una barra. En la base, cuatro monedas numeradas del 1 al 4 están apagadas. |
| M34 · 2 | As quatro sondas estão abaixadas e tocam a fita azul em pontos brancos: crista, subida, vale e descida. De cada ponto, um fio desce até uma moeda azul, de 1 a 4. | The four probes are lowered and touch the blue ribbon at white points: crest, rise, trough and fall. From each point a wire runs down to a blue coin, 1 to 4. | Las cuatro sondas están abajo y tocan la cinta azul en puntos blancos: cresta, subida, valle y bajada. De cada punto baja un hilo hasta una moneda azul, del 1 al 4. |
| M34 · 3 | As sondas estão recolhidas e a fita azul, escurecida. Uma onda âmbar mais larga, com uma crista e um vale, passa pelos mesmos quatro pontos brancos, ligados às moedas azuis. | The probes are retracted and the blue ribbon is dimmed. A wider amber wave, with one crest and one trough, passes through the same four white points, linked to the blue coins. | Las sondas están recogidas y la cinta azul, oscurecida. Una onda ámbar más ancha, con una cresta y un valle, pasa por los mismos cuatro puntos blancos, unidos a las monedas azules. |
| M35 · 1 | Robô azul à esquerda e robô âmbar à direita. Um arco de pontos azuis passa por cima, e um balão com uma lista está junto do robô âmbar. Só a moeda 1 está acesa. | Blue robot on the left, amber robot on the right. An arc of blue dots passes overhead, and a bubble with a list is beside the amber robot. Only coin 1 is lit. | Robot azul a la izquierda y robot ámbar a la derecha. Un arco de puntos azules pasa por arriba, y un globo con una lista está junto al robot ámbar. Solo la moneda 1 está encendida. |
| M35 · 2 | O balão com a lista está junto do robô azul. Pontos âmbar passam por baixo e completam um círculo com os azuis de cima. As moedas 1 e 2 estão acesas. | The bubble with the list is beside the blue robot. Amber dots pass below and complete a circle with the blue ones above. Coins 1 and 2 are lit. | El globo con la lista está junto al robot azul. Puntos ámbar pasan por debajo y completan un círculo con los azules de arriba. Las monedas 1 y 2 están encendidas. |
| M35 · 3 | Entre os robôs há um anel fechado, azul em cima e âmbar embaixo. No centro, a lista tem um selo com marca de confirmação. As moedas 1, 2 e 3 estão acesas. | Between the robots is a closed ring, blue on top and amber below. In the center, the list has a badge with a check mark. Coins 1, 2 and 3 are lit. | Entre los robots hay un anillo cerrado, azul arriba y ámbar abajo. En el centro, la lista tiene un sello con una marca de confirmación. Las monedas 1, 2 y 3 están encendidas. |
| M36 · 1 | Numa esteira, uma esfera azul está diante de um aro, e um cubo âmbar vem mais atrás. Depois do aro há uma caixa vazia. | On a belt, a blue sphere is in front of a ring, with an amber cube farther back. Beyond the ring is an empty bin. | En una cinta, una esfera azul está ante un aro y un cubo ámbar viene más atrás. Después del aro hay una caja vacía. |
| M36 · 2 | A esfera azul está dentro da caixa, depois do aro. O cubo âmbar continua na esteira, antes da abertura. | The blue sphere is inside the bin, beyond the ring. The amber cube is still on the belt, before the opening. | La esfera azul está dentro de la caja, después del aro. El cubo ámbar sigue en la cinta, antes de la abertura. |
| M36 · 3 | O cubo âmbar está encostado no aro. Marcas amarelas destacam os dois cantos de cima, que não cabem na abertura, e a borda do aro brilha em âmbar. A esfera continua na caixa. | The amber cube rests against the ring. Yellow marks highlight its two top corners, which do not fit the opening, and the rim glows amber. The sphere is still in the bin. | El cubo ámbar está apoyado en el aro. Marcas amarillas destacan las dos esquinas de arriba, que no caben en la abertura, y el borde del aro brilla en ámbar. La esfera sigue en la caja. |
| M37 · 1 | Uma placa quadriculada inclinada tem um losango de células âmbar no alto, à esquerda. Presa à borda de cima, uma etiqueta azul traz outro losango âmbar. | A tilted tiled board has a diamond of amber cells at the upper left. Clipped to the top edge, a blue tag carries another amber diamond. | Una placa cuadriculada inclinada tiene un rombo de celdas ámbar arriba, a la izquierda. Sujeta al borde superior, una etiqueta azul lleva otro rombo ámbar. |
| M37 · 2 | O prendedor da borda de cima está vazio, sem a etiqueta azul. O losango de células âmbar segue na placa. | The clip on the top edge is empty, without the blue tag. The diamond of amber cells is still on the board. | El sujetador del borde superior está vacío, sin la etiqueta azul. El rombo de celdas ámbar sigue en la placa. |
| M37 · 3 | A placa aparece de frente e de perto, com o prendedor vazio. Treze células âmbar formam o losango, em linhas de 1, 3, 5, 3 e 1. | The board appears face on and close up, with the clip empty. Thirteen amber cells form the diamond, in rows of 1, 3, 5, 3 and 1. | La placa aparece de frente y de cerca, con el sujetador vacío. Trece celdas ámbar forman el rombo, en filas de 1, 3, 5, 3 y 1. |
| M38 · 1 | Sobre uma régua de 0 a 6 min, uma barra azul cobre de 0 a 4 min. O último trecho, de 3 a 4, é mais baixo. | Above a ruler from 0 to 6 min, a blue bar covers 0 to 4 min. The last section, from 3 to 4, is shorter in height. | Sobre una escala de 0 a 6 min, una barra azul cubre de 0 a 4 min. El último tramo, de 3 a 4, es más bajo. |
| M38 · 2 | Numa faixa mais alta, uma barra âmbar vai de 3 a 6 min. A azul segue de 0 a 4 min. Uma coluna clara liga as duas entre 3 e 4 min. | In a higher lane, an amber bar runs from 3 to 6 min. The blue one still spans 0 to 4 min. A light column links the two between 3 and 4 min. | En una franja más alta, una barra ámbar va de 3 a 6 min. La azul sigue de 0 a 4 min. Una columna clara une las dos entre 3 y 4 min. |
| M38 · 3 | As barras estão apoiadas na régua, sem intervalo, de 0 a 6 min: azul até 3, âmbar a partir de 4. Entre 3 e 4 min, uma metade clara de cada barra se empilha. | The bars rest on the ruler with no gap, from 0 to 6 min: blue up to 3, amber from 4 on. Between 3 and 4 min, a light half of each bar is stacked. | Las barras están apoyadas en la escala, sin huecos, de 0 a 6 min: azul hasta 3, ámbar desde 4. Entre 3 y 4 min se apila una mitad clara de cada barra. |

## Verificação

Medido em 2026-12-24, no Node 20.20.2.

| Comando | Resultado |
| --- | --- |
| `rtg-lesson-lint.mjs` nas 6 unidades, em pt-BR, `--locale=en-US` e `--locale=es` | 18 `OK`, saída 0 nas três |
| `validateSourceParity` entre os três idiomas | 18 comparações, 0 erro; com um `id` trocado de propósito, a função acusou |
| `build-rtg-batches.mjs --check` | `ok: true` |
| `figuras-no-simulador.mjs --check` | `ok: true` |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; 309 suítes, 4.787 testes; `visual:qa:strict` sem regressão |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 590 de 591; falha só `register-source`, como nas tasks anteriores |

## O que vi no simulador

iPhone 17 (iOS 26.5) criado para a task e apagado no fim, com o dev client que já existia, sem build novo. A flag do espanhol ficou
ligada só no Metro. Capturas em `docs/evidence/2026-12-23-trilha-mais-15/tri-a9-capturas/`.

- **Trilha** (`trilha-1` a `trilha-3`): M33 vem logo depois do fim de M32; M34 aparece bloqueada, com "Abre ao concluir Estatística
  da imagem"; o fim de M38 é seguido por "Aprofundamento em tomografia computadorizada".
- **`explainer` de M33 dentro da aula, em português** (`m33-pausa-1` a `3`, `m33-pergunta`, `m33-resposta`, `m33-explainer.mp4`): o
  vídeo tocou nas três etapas e parou em cada pausa, a legenda bate com o quadro, a pergunta só aparece na terceira e o 14 deu
  "Resposta correta". A aula foi concluída até o fim numa segunda execução.
- **Espanhol, M37.03, e inglês, M38.06** (`es-explainer`, `en-explainer`): primeira pausa, com interface e texto no idioma.
- **Primeira tela da aula 1 das seis unidades** (`m33-aula-01` a `m38-aula-01`): título, lugar e fala inteiros, sem corte.

## Problemas encontrados

1. **A Home abre no lugar errado para quem está longe na trilha.** Com M33 iniciada, o app reaberto parou na M17, e não na M33,
   onde estava a próxima etapa. O aluno precisa rolar cerca de 30 unidades. Repeti com a M14 iniciada, unidade antiga, e
   ele parou na M02: não nasce das unidades novas, mas elas alongam a trilha. Causa provável, lida e não testada:
   `JourneyTrail.tsx` desiste após 3 tentativas de 50 ms (`ANCHOR_MAX_RETRIES`). Medido no dev client, que é mais lento; não medi
   em build de produção. Não corrigi, por estar fora do pedido.
2. **As figuras dos conceitos são reaproveitadas e algumas têm pouca relação com a aula.** A TRI-B1 pedia uma figura nova por aula.
   `histograma-e-lut` serve a seis das sete aulas de M33, inclusive a de quartis; M35.03, sobre mensagem em circuito fechado,
   mostra `transferencia-maca-mesa`. Nada está quebrado. Não desenhei nada.
3. **Títulos em inglês com outra caixa.** As 40 unidades anteriores usam "Equipment Quality Control and DRLs"; as novas usam
   "Image statistics", na unidade e nas aulas. O verificador aceita. Não mexi, porque o pedido era não reescrever aula.

## Não verificado

- No simulador, os `explainer` de M34, M35 e M36, e as pausas 2 e 3 de M37 e M38.
- As outras aulas das seis unidades: têm só o verificador e os testes.
- Os 26 roteiros novos do Maestro, que não rodei como estão gravados. As capturas usaram cópias fora do git, com o alvo centrado
  na tela e o menu do dev client fechado pelo `xmark`.
- Android, aparelho físico, build de produção, tela pequena, texto ampliado, VoiceOver e TalkBack. As descrições não foram ouvidas.
- Inglês e espanhol lidos por falante nativo.
- A gravação do simulador pode perder trechos de tempo (TRI-A6): serve para ver que o vídeo toca, não para medir o ritmo.

## Riscos

- O dono ainda não viu `marca-na-matriz` e `tempo-em-comum`. Se uma mudar, as três descrições dela precisam ser refeitas nos três
  idiomas e os lotes, regerados.
- Quem terminou M32 e ainda não começou a S-TC passa a ter M33 como próxima. Quem já começou a S-TC continua nela, com M33 aberta.
