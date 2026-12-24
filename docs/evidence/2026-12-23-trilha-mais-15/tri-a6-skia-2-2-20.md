# TRI-A6: o tocador do `explainer` com o Skia 2.2.20

Medido em 2026-12-24, na branch `trilha/a6-skia-2-2-20`. Simulador `Radiant EUA-A3 local`
(iOS 26.5), Xcode 27.3, build Debug local, sem EAS. Histórias abertas pelo Storybook.

## A queda acabou

Mesmo simulador, mesmo JavaScript do tocador e mesmo roteiro, trocando só o Skia:

| Skia | Lançamentos frios | Aberturas de história | Quedas |
| --- | --- | --- | --- |
| 2.2.12 (controle) | 4 | 85 | **2** |
| 2.2.20, só alternando | 6 | 144 | **0** |
| 2.2.20, avançar, voltar e repetir, com registro do relógio | 4 | 8 | **0** |
| 2.2.20, alternando e navegando, código final | 3 | 37 | **0** |

Um quarto lançamento da última linha ficou na tela do dev client, sem abrir o app, e não
conta. Registro completo em `tri-a6-alternancias.txt`; as pilhas das duas quedas do controle, em
`tri-a6-queda.txt`, são as mesmas da TRI-A5 (`GrResourceCache::notifyARefCntReachedZero`).

**Por que funciona, lido no código do pacote.** Da 2.2.19 para a 2.2.20 o `~JsiSkImage` passou a
pôr a textura numa fila da linha que a criou (`JsiSkDispatcher.h`), e os comandos de desenho
soltam a imagem na linha principal. O `cpp/` e o `apple/` da 2.2.21 são iguais aos da 2.2.20: a
correção está completa nesta versão.

**O que sobra de risco, também lido no código e não observado.** O destrutor ainda segura uma
referência própria por um instante depois de pôr a imagem na fila. Se a linha principal
esvaziar a fila exatamente nesse instante, a última referência cai na linha errada. A 2.4.21 tem o
mesmo desenho. Zero em 189 aberturas não prova zero.

## O "salto" do tocador era da gravação, não do app

A TRI-A5 relatou um avanço que não tocou e outro que pulou quase 1 s, vistos numa gravação do
`simctl io recordVideo`. O sintoma se repetiu aqui: 2 de 4 avanços "não tocaram". A causa não é
o relógio do `useVideo`:

- O registro do app mostra o relógio saindo do começo pedido e chegando ao fim em todo
  trecho, inclusive nos que "não tocaram" na gravação.
- **A gravação perde blocos de tempo.** Entre o mesmo par de toques, o app contou 14,7 s e a
  gravação, 7,4 s. Em outra, 42,1 s viraram 26,1 s.
- Sem o gravador, com capturas avulsas durante o toque: **55 trechos, nenhum salto**. Em 42 houve
  captura no miolo, com o quadro na hora esperada; nos outros 13 a máquina estava carregada
  demais. Nesses, só o relógio do app e a parada estão medidos.
- As duas gravações desta pasta foram conferidas quadro a quadro, e nelas todos os trechos tocam.

Por isso **o código do tocador voltou sem mudança**. A hipótese da TRI-A5, o quadro rodar
antes de o relógio zerar, não aconteceu em nenhum trecho registrado: todos começam
no ponto pedido.

**Comportamento sob carga.** Se a linha principal trava por quase 1 s, o vídeo segue e o app mostra o
quadro da hora, sem os do meio. Medido uma vez, com a máquina sobrecarregada.

## Reduzir movimento

Com `-radiantReduceMotion 1`, a árvore da tela tem os quatro quadros parados, "Voltar" e
"Avançar", e não tem a tela do Skia nem "Repetir" (`reduzir-movimento.png`).

## O resto que usa Skia

Três partes do app usam o Skia: `ExposureImage` (bancada), `ThemeIllustration`
(medalhas da trilha) e o tocador. As mesmas histórias, com movimento reduzido, na 2.2.12 e na
2.2.20:

| Tela | Pixels diferentes na área da história |
| --- | --- |
| Bancada, exposição, quatro técnicas | 0 |
| Bancada, colimação, quatro campos | 0 |
| Ilustrações, cinco temas em três estados | 0 |
| Trilha, medalhas concluídas | 0 |

No app inteiro, com a 2.2.20, a trilha e a bancada da aula m23-04 abriram e desenharam (metade
direita de `trilha-2220.png` e `bancada-2220.png`). A bancada foi desenhada por uma história
temporária, que não entrou na branch. Skottie em movimento não foi comparado.

## O aviso vermelho "Unexpected error while loading ./quiz/comp…"

É do Storybook, e não do app nem da branch. O texto inteiro é "Unexpected error while loading
./quiz/components/SummaryHero.stories.tsx: Tried to register two views with the same name
RNCSafeAreaProvider". O `@storybook/react-native` traz a própria cópia do
`react-native-safe-area-context` (5.8.0), ao lado da 5.6.2 do app, e as duas registram a mesma
view. A história que chega depois falha. A `main` tem a mesma duplicata no
`package-lock.json`, e o aviso é igual no dev client antigo e no novo. Só as histórias que usam a
área segura ficam sem abrir.

## O que muda para o app

- `@shopify/react-native-skia` sai da 2.2.12, a do Expo SDK 54, para a 2.2.20. Pede build
  nova do dev client e das lojas. `expo install --fix` volta para a 2.2.12.
- O `runtimeVersion` é a impressão digital do nativo: a branch não serve por atualização para
  o app publicado.
