# TRI-A1: evidência da animação explicativa (`explainer`)

Medido em 2026-12-23, na branch `trilha/a1-explainer`, com testes e gate no Node 20.20.2.

## A amostra

Lei do inverso do quadrado em 4 passos, no diagrama novo `inverso-do-quadrado-passos`.
Fica fora da trilha publicada: história do Storybook `Aprendizagem/Animação explicativa`,
fixture `radiant-app/src/test/fixtures/explainerSample.ts` e a aula sintética `m01-06` de
`scripts/content/fixtures/unidade-formatos.json`.

| Passo | O que se move | Legenda |
| --- | --- | --- |
| 1 | a luz sai da fonte até o primeiro plano | cobre 1 quadrado |
| 2 | a mesma luz vai ao plano 2 vezes mais longe | cobre 4 |
| 3 | a mesma luz vai ao plano 3 vezes mais longe | cobre 9 |
| 4 | aparece um quadrado azul do tamanho do primeiro | recebe um nono |

Os planos estão em projeção oblíqua. Nela, ampliar a luz em torno da fonte é o mesmo que
levá-la para mais longe, então a figura está em proporção. A pergunta usa 4 vezes a
distância, que a animação não mostra: a resposta é 1/16.

## Capturas no simulador

Simulador `Radiant EUA-A2 local` (iOS 26.5), dev client 1.7.0 com o JavaScript desta
branch, pelo Storybook, na pasta `tri-a1-capturas/`:

- `pt-BR-passo-1` a `4`, `pt-BR-pergunta` e os mesmos em `en-US`;
- `pt-BR-reduzir-movimento` e `en-US-reduzir-movimento`: passo 2 com
  `radiantReduceMotion 1`, quadro parado e sem o botão Repetir;
- `pt-BR-movimento`: oito quadros do vídeo do passo 2, a 4 por segundo.

A faixa "Loading from Metro" e a barra de baixo são do ambiente de desenvolvimento.

## Dois defeitos do motor que só o simulador mostrou

Com todos os testes verdes, a primeira captura saiu **sem a luz** nos passos 1 e 2, e a
primeira captura com movimento reduzido mostrava o quadrado azul **antes da hora**.

1. **Origem do giro e da escala.** `DiagramLayerMotion` passava `transformOrigin` como
   texto. O React Native só lê porcentagem inteira nesse formato
   (`processTransformOrigin.js`, expressão `\d+(?:%|px)`): `36.04%` virava outra coisa, e
   a camada saía do quadro. No dev client, `colimador-abrindo` em laço quebrava a tela com
   erro. Corrigido passando a origem em lista. Atinge também `foco-e-penumbra` e
   `precessao-rm`. Nenhuma aula publicada usa esses diagramas (busca por `visual` e
   `diagramId` em `content-manifest/rtg-2026/aulas/`).
2. **Camada invisível no quadro parado.** O `react-native-svg` 15.12.1 no iOS ignora
   `opacity="0"` num nó novo (`RNSVGNode.mm`, `setOpacity` sai cedo porque o valor inicial
   já é 0) e desenha a camada inteira. Corrigido tirando a camada do SVG parado. Pela
   conta, `grandezas-de-dose`, da M21 publicada, tinha uma camada nessa situação para quem
   usa "reduzir movimento". **Isso foi deduzido do código, e não visto no app publicado.**

As duas correções estão em código compartilhado e têm guarda própria (itens 47 e 48 do
arquivo de vermelho).

## Verificação

| Comando | Resultado |
| --- | --- |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; suíte inteira: 307 suítes, 4.760 testes, todos aprovados |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 1 falha, `register-source`, que depende do arquivo local do livro piloto e já falhava em worktree (`docs/STATUS.md`) |
| `node scripts/content/build-rtg-batches.mjs --check` | `ok: true`: nenhum lote gerado mudou |
| 48 injeções de defeito | todas reprovaram; ver `tri-a1-vermelho.txt` |

## Não verificado

- VoiceOver e TalkBack de verdade: a árvore de acessibilidade do simulador traz a
  descrição do passo, mas ninguém ouviu.
- Aparelho físico, Android, iPhone pequeno e texto ampliado.
- O formato dentro da tela da aula no simulador: lá só há teste de componente. A captura é
  do Storybook.
- O roteiro Maestro gerado: a geração tem teste, e os seletores `explainer-next` e
  `lesson-option-*` funcionaram nas capturas, mas nenhuma aula real usa o formato.
