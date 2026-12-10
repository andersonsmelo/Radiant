# EUA-A9c — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — os 233 achados têm destino e as 20 unidades passam em lint, paridade e validação; seis textos do mapa da trilha ficaram por decidir, e as redações finais são de modelo, sem releitura humana.
- **Branch e PR:** `eua/a9c-correcoes-faixa-a`, criada de `origin/eua/a8-juncao-e-revisao` (`8d4dc06f`), com `origin/eua/b8r-revisao-faixa-a` (`435eb055`) mesclada; [PR #118](https://github.com/andersonsmelo/Radiant/pull/118), em rascunho, contra `eua/a8-juncao-e-revisao`.
- **Run do Loop:** `run-1796387673231-7842706b` (69 arquivos declarados); `closed` depois de `VALIDATION_PASSED` 15/15, `STEP_SUCCEEDED` e `RUN_CLOSED`. Sessão do cérebro `brain-session-1796387673035-f8e50395`, fechada.

## Feito

1. **Os 233 achados têm destino**, numa tabela por unidade em `docs/handoff/lancamento-eua/revisao/EUA-A9c-destino-dos-achados.md`: **164 aplicados, 55 aplicados com outra redação, 14 recusados com motivo, 0 parados** por depender de mudança no português. São 223 nas 20 unidades e 10 em `diagramCopy.ts`.
2. **Os sete confirmados pelo controlador estão corrigidos:** `m15-04` (a opção certa do checkpoint 1 é "The nervous system", com o gabarito no mesmo lugar, e o feedback da recuperação aponta para o sistema que leva oxigênio), `m03-05` ("four times as many turns"), `m03-02` ("How much area does the same light spread over…"), `m06-02` ("comes from misalignment"), `m06-06` ("instead of changing the record on your own") e `s-ir-05` ("in the control room").
3. **`m02` e `m03` relidas por inteiro** contra o português. Além dos achados listados apareceram **43 correções na `m02` e 35 na `m03`** (78 no total).
4. **Padrões recorrentes nas 20 unidades:** aspas simples de citação viraram aspas duplas onde havia (`m02-05`, `m11-05`, `m11-06`, `m12-04`, `m12-06`, todas já apontadas pelo revisor); **91 pronomes** com gênero herdado do português viraram forma neutra.
5. **`m01`:** as nove sugestões de redação entraram com o parecer da EUA-B8r (oito aceitas e a terceira forma no item 4), além dos 35 achados. **A `m01` mudou depois do caderno lado a lado** (108 strings); o caderno `docs/evidence/2026-11-29-lancamento-eua/a4/m01-lado-a-lado.md` foi regenerado com `scripts/content/generate-m01-review-notebook.mjs` (6 aulas, 630 linhas).
6. **Títulos e resumos alinhados ao mapa:** 6 títulos e 18 resumos mudaram na aula. Ficaram diferentes do mapa 1 título e 5 resumos, listados abaixo.
7. **Descrições de diagramas:** 9 das 10 corrigidas em `diagramCopy.ts`, 1 recusada.
8. Lotes regenerados e um commit por unidade (20), mais um para `presentations.ts`.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/`: os 20 JSON da faixa A (545 strings de texto visível).
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`: os 20 lotes correspondentes e `presentations.ts`.
- `radiant-app/src/localization/diagramCopy.ts`.
- `docs/evidence/2026-11-29-lancamento-eua/a4/m01-lado-a-lado.md` (regenerado).
- `docs/handoff/lancamento-eua/revisao/EUA-A9c-destino-dos-achados.md` (novo) e este retorno.
- Da mescla, sem edição minha: `EUA-B8r-retorno.md`, `revisao/EUA-B8r-revisao-faixa-A.md` e `revisao/divergencias-entre-faixas.md`.

## Documentação atualizada

- A tabela de destino dos achados, o caderno da `m01` e este retorno. `docs/STATUS.md`, `docs/FILA.md`, `docs/store`, `docs/legal` e `docs/content/eua` não foram tocados.

## Verificação (comando e resultado, com números)

Conteúdo e app em Node 20.20.2; `loop` em Node 24.

- **Lint:** `node scripts/content/rtg-lesson-lint.mjs` nos 20 JSON → 20/20 `OK`.
- **Paridade e gerador:** `node scripts/content/build-rtg-batches.mjs --check` → `ok: true`, 40 unidades em `en-US`. O gerador reprova qualquer diferença de fonte ou de lote contra o português.
- **Só texto mudou:** um script comparou cada JSON com o commit anterior, campo a campo: 545 strings alteradas, 0 mudanças em chave, tipo, ordem, contagem, `correct`, ids, `alvo`, `speaker`, `sources`, `competency` ou `diagramIdeas`. O `git diff --numstat` de cada arquivo tem o mesmo número de linhas trocadas que o de strings alteradas.
- **Nada fora do escopo:** `git diff --name-only origin/eua/a8-juncao-e-revisao` sobre as aulas em português, `unidades-en-US.json`, `imagens.json`, `rtgImageAlt.ts`, `docs/content/eua` e os lotes fora de `locales/` → 0 arquivos. Nenhum JSON nem lote das 20 unidades da faixa B aparece modificado.
- **Destino dos achados:** o número de linhas da tabela de cada unidade bate com o número de achados do revisor nas 20 (35, 20, 32, 19, 17, 18, 16, 1, 0, 7, 4, 6, 7, 6, 5, 5, 8, 6, 6, 5 = 223).
- **Os sete confirmados:** conferidos por `grep` e pela leitura do checkpoint da `m15-04` no arquivo: as opções são digestive (falsa), nervous system (certa), urinary (falsa) e skeletal (falsa).
- **Português nos 40 lotes gerados:** 0 strings suspeitas em 40 lotes, 14 `imageAlt` em inglês (mesma busca da EUA-A7 e da EUA-A8).
- **Diagramas:** `diagramCopy.test.ts`, `DiagramView.test.tsx` e `copyBoundary.test.ts` → 18/18 em 3 suítes.

- **`caffeinate -i loop validate --run run-1796387673231-7842706b`**, em 2026-12-04, com 180 GiB livres e carga de 1 minuto em 2,92 na largada → `VALIDATION_PASSED`, 15/15, no primeiro ciclo. Depois, `loop step finish` → `STEP_SUCCEEDED` e `loop run close` → `RUN_CLOSED`. A validação cobriu a árvore de `e0bb04e7` mais este retorno, ainda sem os tempos abaixo e sem o número da PR.

| Validador | Tempo | Prazo |
| --- | ---: | ---: |
| `docs-contract` | 0,10 s | 120 s |
| `content-foundation` | 0,10 s | 120 s |
| `content-wave1` | 0,06 s | 120 s |
| `content-production` | 5,29 s | 120 s |
| `content-anchoring` | 0,08 s | 120 s |
| `content-anchoring-data` | 0,03 s | 120 s |
| `content-no-verbatim` | 3,23 s | 120 s |
| `content-source-rights` | 0,08 s | 120 s |
| `content-python` | 1,37 s | 120 s |
| `app-quality` | 140,27 s | 300 s |
| `app-test` | 133,45 s | 300 s |
| `api-lint` | 0,51 s | 120 s |
| `api-typecheck` | 1,02 s | 120 s |
| `api-test` | 1,02 s | 120 s |
| `brain-links` | 0,07 s | 120 s |

## Mapa da trilha: o que não foi copiado e por quê

O mapa (`unidades-en-US.json`) não foi editado. Nestes seis casos a aula ficou com texto próprio:

| Unidade | Campo | Texto do mapa | Por que a aula não o recebeu |
| --- | --- | --- | --- |
| `m01` | resumo | "…patient ID, hand hygiene, pause signals, privacy, and communication." | O achado 9 trocou "pause signals" por "reasons to pause" na aula; o mapa ainda tem a forma antiga. |
| `m02` | resumo | "Build spatial body language: anatomic position, laterality…" | "Body language" em inglês é comunicação não verbal; é decalque de "linguagem espacial do corpo". |
| `m13` | título | "Overview of NM, RT, and Interventional" | "RT" também é a sigla de radiologic technologist, e o glossário fixa `interventional radiology (IR)`, não "Interventional" sozinho. |
| `m15` | resumo | "…tissue radiosensitivity without individual prognosis." | O glossário traduz "prognóstico individual" como "prediction for an individual patient". |
| `m16` | resumo | "…isolation, and nonstandard images…" | O glossário fixa "image that differs from the standard" para a `m16-06`. |
| `s-mn` | resumo | "…in supervised simulation. Not for handling radiotracers." | Omite o "nem administrar" do aviso de escopo do português. |

Copiados, mas com ressalva do corretor: `m11` (o resumo do mapa, "Build MRI safety before entering the room along with magnetic field, RF…", soa decalcado), `s-md` (o resumo do mapa não traz a ressalva "doesn't certify real operation" que a aula tinha) e `m08` (o mapa diz "evaluation" e a aula `m08-06` se chama "Image Review").

## Problemas encontrados

- **Limite de uso da conta.** Na largada, o limite semanal de todos os modelos estava em 90% e a janela de 5 horas em 39%, com reinício em cerca de 3 horas. Lancei os corretores em lotes de 4 e de 6, medindo entre eles: cada um custou perto de 2 pontos da janela de 5 horas e 0,3 do semanal. Não medi o total no fim.
- **Limites do verificador obrigaram a reescrever.** Em vários achados (os corretores relataram ao menos nove) a correção sugerida estourava a regra de 1,2× da alternativa certa ou o teto de 110 palavras do conceito; os corretores encurtaram, e esses casos estão como "aplicado com outra redação".
- **O revisor numera as interações a partir de 1** e os arquivos a partir de 0; os corretores localizaram cada achado pelo texto citado.

## Desvios do pedido e por quê

- **Pronome neutro em cenário de gestação e de mamografia, só na `m01`.** O corretor da `m01` (lote 1) trocou por `they` também pacientes de `m01-04` e `m01-06` cujo sexo faz parte do cenário. Nos lotes seguintes mandei manter o pronome nesses cenários. Não reverti a `m01`; as linhas estão marcadas como `gênero` na tabela.
- **Dois recusados além dos dois que o prompt citava:** a pista de `m16-03` (o português entrega "sentada" do mesmo jeito, mesmo critério da `s-od-03`) e a descrição do diagrama `ciclo-de-testes` (a sugestão acrescentava "testing", que a aula pede para o aluno reconhecer).
- **Trabalho distribuído em 20 subagentes**, um por unidade. A consolidação, os lotes, os commits e as verificações são meus; as descrições de diagramas também.

## Não feito ou não verificado

- **Não reli as redações finais uma a uma.** Conferi estrutura, lint, paridade, contagem e os sete casos graves. As 78 correções de releitura de `m02` e `m03` e as 91 trocas de pronome não tiveram segunda leitura.
- Só `m02` e `m03` foram relidas por inteiro. Nas outras 18 unidades o corretor viu os achados e fez busca de aspas e pronomes.
- Revisão por tecnólogo dos EUA (D5). As 23 divergências entre faixas não foram aplicadas.
- Nada foi visto no simulador.
- Pendência apontada por um corretor e não tratada: `m13-06`, `checkpoint[1].options[1].feedback` ainda diz "call the person in charge", enquanto o enunciado passou a dizer "radiation safety officer". O revisor não citou o campo.

## Decisões que esperam o dono

- Corrigir ou não os seis textos do mapa listados acima (e os três com ressalva).
- Manter `they` nos cenários de gestação e mamografia da `m01` ou voltar ao pronome.
- O merge da PR.

## O que a próxima task precisa saber

- A `m01` em inglês não é mais a do caderno enviado antes; o caderno regenerado é o que vale.
- Depois que o mapa for corrigido, basta copiar título e resumo para as seis aulas e regenerar `presentations.ts`.
- A faixa B corrige as unidades dela na EUA-B9c; ao juntar, o conflito esperado é `locales/en-US/index.ts` e, desta vez, talvez `presentations.ts`.
- Antes de `loop validate`: `ls -d radiant-app/node_modules radiant-api/node_modules`.
