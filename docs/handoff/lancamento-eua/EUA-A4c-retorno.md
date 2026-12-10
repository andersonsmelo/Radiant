# EUA-A4c — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — a prova técnica da M01 está na PR #108 para a avaliação da P2.
- **Branch e PR:** `eua/a4-conteudo-por-idioma`, [PR #108](https://github.com/andersonsmelo/Radiant/pull/108), base `eua/a3-interface-en-us`.
- **Run do Loop:** `run-1796033319330-4892ec90`, `closed`. Sessão do cérebro `brain-session-1796033260225-6c32eec7`, fechada.

## Feito

- Passei as 12 frases do resumo para o catálogo do quiz nos dois idiomas. `LessonFlowScreen` e `QuizScreen` guardam a chave escolhida e resolvem o texto por `useCopy` ao renderizar. As 12 frases em pt-BR preservam os caracteres e a ordem originais.
- Ampliei a guarda para detectar literais no módulo de frases do resumo e prosa em arrays fora de JSX. O saldo passou de 141 ocorrências em 102 arquivos para 173 em 104. As 32 novas ocorrências ficaram no saldo para a EUA-A9, sem tradução nesta rodada.
- Repeti a M01.01 em `en-US` e `pt-BR` no mesmo simulador. Após a conclusão, a rota `/review` exibiu o aviso de conteúdo atualizado nos dois idiomas. Mantive o fluxo de revisão.
- Substituí a captura do resultado em inglês e acrescentei a da revisão em português. O resultado mostra “Perfect. You got every answer right.” e 5 de 5 acertos, com todo o texto visível em inglês.

## Arquivos alterados

- Catálogo `quizCopy.ts`, seletor `lessonSummaryPhrases.ts` e seu teste, `LessonFlowScreen.tsx` e `QuizScreen.tsx`.
- `copyBoundary.test.ts` e `copyBoundaryPending.json`.
- `m01-resultado.png`, `m01-revisao-pt-br.png`, README da evidência e `EUA-A4c-retorno.md`. [Arquivos da PR #108](https://github.com/andersonsmelo/Radiant/pull/108/files).

## Documentação atualizada

- O README reúne os comandos, os resultados dos dois roteiros e a lista das 32 ocorrências novas. [Evidência da M01](https://github.com/andersonsmelo/Radiant/tree/eua/a4-conteudo-por-idioma/docs/evidence/2026-11-29-lancamento-eua/a4).

## Verificação (comando e resultado, com números)

- `EUA_A3_COPY_DETAILS=1 EXPO_NO_DOTENV=1 ./node_modules/.bin/jest --runInBand src/localization/copyBoundary.test.ts` detectou as 12 frases antigas antes da migração.
- `jq '{arquivos:length, ocorrencias:(map(.count)|add)}' src/localization/copyBoundaryPending.json` → 104 arquivos, 173 ocorrências.
- Reintroduzir temporariamente “Perfeito. Nenhum erro nesta lição.” no módulo seletor fez a guarda reprovar pelo arquivo e pela frase. Retirei a injeção e rodei 7 suítes focadas → 259/259 testes passaram, incluindo o catálogo e o teste do resumo nos dois idiomas.
- Comparei os literais com a AST do commit `08fbbdf4` → 12/12 frases de `pt-BR` idênticas em UTF-8, na ordem original.
- A prova diagnóstica do estado pós-aula passou em `pt-BR` e `en-US` (2/2). Usou o catálogo da M01.01 e os cartões persistidos em memória, com vencimento no dia seguinte.
- `loop validate --run run-1796033319330-4892ec90` → `VALIDATION_PASSED`, 15/15 validadores, incluindo `app-quality` e `app-test`.
- `maestro --device "$SIM" test --no-reinstall-driver --test-output-dir "$OUT/en-final" radiant-app/.maestro/eua-a4-m01-en-us.yaml` → passou em 121 s. A cópia temporária para `pt-BR` passou em 109 s, com asserções do título e do botão de revisão.
- `sips -g pixelWidth -g pixelHeight` confirmou 1.206 × 2.622 px nos dois PNGs. A inspeção visual confirmou o resultado em inglês e a revisão em português.
- `node scripts/qa/docs-contract.mjs` passou com as capturas e os documentos finais.

## Problemas encontrados

- As frases antigas estavam em arrays de um `.ts` sem um dos sufixos cobertos pela heurística de prosa. Nenhuma das posições de interface já monitoradas alcançava esses literais.
- Na primeira tentativa, o menu tardio do dev client cobriu a apresentação, e o disco chegou a 2,0 GiB. A limpeza autorizada do cache do npm levou o espaço livre a 122 GiB antes do novo boot. Encerrei o simulador e o Metro após as duas execuções e deixei o checkout principal em `claude/lancamento-eua`.

## Desvios do pedido e por quê

- O glossário e o guia de estilo ainda não estavam na branch da PR #108. Li ambos pelo Git em `origin/eua/b2-glossario-e-nome`, sem mesclar a branch.
- Na execução do roteiro em inglês, fechei o menu nativo do dev client enquanto o Maestro aguardava a abertura do app. Para a comparação em português, adaptei uma cópia temporária do roteiro, com espera maior para o menu e os IDs da categorização em `pt-BR`.

## Não feito ou não verificado

- Aceite editorial e técnico da P2 pelo dono e pelo tecnólogo dos EUA.

## Decisões que esperam o dono

- Aceite da P2 e decisão sobre as nove sugestões editoriais da A4b. As sugestões e os JSON da M01 permanecem como estavam.

## O que a próxima task precisa saber

- A EUA-A9 recebe 20 falas do Pixel em `pixelPhrases.ts` e 12 incentivos em `encouragement.ts`. A lista completa está no README da evidência. As pendências anteriores preservam os destinos da A4.
