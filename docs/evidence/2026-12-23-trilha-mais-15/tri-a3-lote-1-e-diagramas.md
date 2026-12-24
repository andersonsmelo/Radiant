# TRI-A3: lote 1 do espanhol e três diagramas de explicação

Medido em 2026-12-23, na branch `trilha/a3-espanhol-lote-1-e-diagramas`, com testes e gate no Node 20.20.2.

## Parte 1: o lote 1 do espanhol

Fonte: `docs/content/es/aulas/m02.json` a `m14.json`, em `origin/trilha/c2-espanhol-lote-1` (commit `14db5d50`).
**Entraram 12 unidades: m02 a m10, m12, m13 e m14.** Cada cópia tem o mesmo hash de conteúdo do git que o arquivo de origem.

### A m11 ficou de fora

O verificador e a paridade aceitam a m11. Quem a recusa é o contrato de estilo do app, dentro de `npm run quality`:

```text
src/features/student-checkpoints/batches/locales/es/rtg-2026-m11.ts: jargon 1 exceeds 0
```

- **Regra:** `JARGON`, em `radiant-app/scripts/copy-style-contract.mjs`, linha 7. Ela proíbe "jornada", que no app em
  português era o nome interno da trilha.
- **Linha:** `docs/content/es/aulas/m11.json`, linha 398: "Al final de la **jornada** la sala de RM está vacía."
  Em inglês o trecho é "at the end of the workday".
- A palavra está certa em espanhol. É a regra do português aplicada a outro idioma.
- A regra lê o lote gerado, então o verificador de aula não a mostra ao autor.

O texto não foi corrigido, e o teto da regra não foi aumentado. Com a chave ligada, a m11 aparece inteira em inglês.

### Os outros idiomas não mudaram

`git diff --stat` contra a base, restrito aos lotes de pt-BR e en-US e às aulas-fonte deles, sai vazio. O gerador só
criou `locales/es/rtg-2026-<unidade>.ts` e mudou `locales/es/index.ts` e `locales/es/presentations.ts`. Nenhum roteiro
Maestro mudou (`figuras-no-simulador.mjs --check`: `ok: true`).

`LocalizedCurriculumCatalog.test.ts` usava a m02 como exemplo de unidade sem tradução. Agora ele procura a primeira
unidade que ainda não tem tradução, e não precisa mudar a cada lote.

## Parte 2: os três diagramas

| Diagrama | Passo 1 | Passo 2 | Passo 3 |
| --- | --- | --- | --- |
| `mediana-em-fila` | surgem quatro colunas, com 2, 1, 1 e 1 pontos | o ponto de cima desce para o lugar vazio | um anel amarelo se abre em volta do terceiro ponto |
| `aliasing-em-fase` | a curva fina de três ciclos é traçada | surgem quatro amostras em 0, ¼, ½ e ¾ | a curva amarela de um ciclo, invertida, é traçada pelos mesmos pontos |
| `confirmacao-em-circuito` | a seta de ida cresce da esquerda para a direita | a seta de volta cresce da direita para a esquerda | um anel amarelo vem de fora e se fecha em torno das setas |

- Três movimentos por diagrama, uma camada por passo, modo `once`, sem texto nem imagem. Só cores da paleta.
- **Mediana:** o tom de cada ponto é o valor do pixel. Os dois mais escuros são iguais, e a fila vai do escuro ao claro.
  O roteiro não pedia tons; sem eles, cinco pontos iguais não mostrariam ordem nenhuma.
- **Aliasing:** as curvas e os pontos saem da mesma conta. O motor não traça linha: uma cobertura da cor do fundo desliza
  e descobre a curva.
- **Confirmação:** o anel passa pelos dois círculos, com as setas dentro.

As histórias estão em `Aprendizagem/Animação explicativa`, no Storybook: `MedianaEmFila`, `AliasingEmFase` e
`ConfirmacaoEmCircuito`. O texto é o de pt-BR da TRI-B2 (commit `647f122f`), que foi devolvido ao autor. Quando ele mudar,
`EXPLAINER_LOTE_2`, em `radiant-app/src/test/fixtures/explainerSample.ts`, muda junto.

Com os três no registro, os nove arquivos da TRI-B2 (m33, m34 e m35, nos três idiomas) passam no `rtg-lesson-lint`.
Eles **não** foram integrados.

## Capturas

Simulador `Radiant EUA-A2 local` (iOS 26.5), dev client 1.7.0 com o JavaScript desta branch. Pasta `tri-a3-capturas/`:

| Arquivos | O que mostram |
| --- | --- |
| `{mediana,aliasing,confirmacao}-passo-{1,2,3}.png` | cada passo já parado, no Storybook |
| `{mediana,aliasing,confirmacao}-reduzir-movimento.png` | passo 2 com `radiantReduceMotion 1`: quadro parado, sem o botão Repetir |
| `es-trilha.png` | aparelho em `es-MX`, chave ligada: começo da m02, logo depois da m17, que está em inglês |
| `es-trilha-2.png` | começo da m06, logo depois da m22, que está em inglês |
| `es-aula-m08.png`, `es-aula-m08-questao.png` | aula 1 da m08: abertura e primeira pergunta |

O movimento foi visto quadro a quadro em vídeo do simulador, nos passos 2 e 3 dos três diagramas. O vídeo não foi
versionado. O movimento do passo 1 não foi gravado; dele só há o quadro final.

A tarja "Unexpected error while loading" vem de duas histórias antigas, já relatadas na TRI-A1.

## O que as capturas mostraram

1. **A trilha alterna os dois idiomas.** A ordem da trilha não é a numérica: m01, m17, m02, m18, m03, m19, m15, m20,
   m04, m21... Como as unidades do lote 1 se intercalam com as que ainda não foram traduzidas, quem usa o app em
   espanhol passa de uma unidade em espanhol para uma em inglês, quase uma a uma. O cartão da unidade bloqueada mistura
   os dois na mesma frase: "Se abre al completar Patient Safety in the Imaging Room". Com a chave desligada, ninguém vê.
2. **O texto do cartão da unidade bloqueada passa da borda** quando é longo: ver a m06 em `es-trilha-2.png`. O cartão não
   foi mexido nesta task. Não medi se acontece em pt-BR e en-US.
3. **O dev client caiu uma vez** ao abrir o pacote em espanhol: `SIGABRT` em `ReanimatedModule installTurboModule`. O
   Metro registrou dois pedidos do pacote seguidos. A segunda abertura, igual, funcionou. A causa não foi investigada.

## Verificação

| Comando | Resultado |
| --- | --- |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; suíte inteira: 308 suítes, 4.820 testes, todos aprovados |
| `node scripts/content/build-rtg-batches.mjs --check` | `ok: true` |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 587 de 588; falha só `register-source`, que depende do livro local, como na TRI-A1 |
| 18 defeitos injetados | todos reprovados: `tri-a3-vermelho.txt` |

## Não verificado

- VoiceOver, TalkBack, Android, aparelho físico, tela pequena e texto ampliado.
- Leitura do espanhol por falante nativo.
- Aulas das outras 11 unidades integradas no simulador: só a m08 foi aberta, até a primeira pergunta.
- Os três diagramas dentro de uma aula: as unidades deles não estão no manifesto.
