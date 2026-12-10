# EUA-A7 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — tudo o que a task pedia está feito e validado; duas escolhas de desenho (itens 3 e 4) esperam o aceite do controlador, e a revisão de termos segue para o tecnólogo.
- **Branch e PR:** `eua/a7-especialidades-e-figuras`, criada de `origin/eua/a6-traducao-m10-m16` (`36f688ab`); [PR #114](https://github.com/andersonsmelo/Radiant/pull/114), em rascunho, contra `eua/a6-traducao-m10-m16`.
- **Run do Loop:** `run-1796303086186-cf81ce88` (82 arquivos declarados), `closed` depois de `VALIDATION_PASSED` 15/15, `STEP_SUCCEEDED` e `RUN_CLOSED`. Sessão do cérebro `brain-session-1796302809098-37f02588`, fechada. Um primeiro run, `run-1796302809275-d2acef74`, foi fechado sem validar para ampliar a lista de arquivos (ver "Problemas encontrados").

## Feito

1. **Mescla da EUA-B6** (`06faa2de`). O único conflito foi `locales/en-US/index.ts`, resolvido com `build-rtg-batches.mjs`. O catálogo passou a 32 unidades em inglês.
2. **Quatro especialidades em inglês**, um commit por unidade: `s-od` (`8706893b`), `s-mn` (`6be9c3e5`), `s-ir` (`54acf475`), `s-md` (`90b0ec36`). São 31 aulas, 155 interações, 62 itens de checkpoint e 62 de recuperação. O catálogo tem 36 unidades em inglês. A tradução foi feita por quatro subagentes (um por unidade), com lint e paridade conferidos por mim em cada arquivo.
3. **Texto alternativo das imagens por idioma** (`96296d9e`). O cadastro `imagens.json` continua só em português. Os 22 textos em inglês ficam em `batches/rtgImageAlt.ts`, traduzidos por inteiro do português. O gerador usa esse texto ao montar os lotes `en-US`, e o tocador de aulas usa o mesmo texto ao resolver a imagem (`localizeImageResolver`). Imagem usada sem texto em inglês reprova a unidade, em vez de cair no português.
4. **Descrições de diagramas** (`3771d1ea`). O inglês das 89 descrições fica em `localization/diagramCopy.ts`, e o `DiagramView` escolhe pelo idioma. O aviso "Figura indisponível" passou ao catálogo (`diagramUnavailable`, por `useCopy`). O português continua no `alt` de cada figura, sem mudança de um byte.
5. **Texto desenhado dentro de figura:** nenhuma figura com palavra em português no desenho (lista e limite da busca em "Verificação").
6. **Teste de catálogo ampliado** (`2e89beb2`) para as 4 unidades, com a contagem de aulas de cada uma (8, 8, 8 e 7).

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/`: `s-ir.json`, `s-md.json`, `s-mn.json`, `s-od.json` (novos) e `m25.json` a `m32.json` (vieram da mescla).
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`: 4 lotes novos, 8 da mescla, `index.ts`, `presentations.ts` e os lotes de `m08`, `m23`, `m25`, `m28`, `m29` e `m30`, regenerados pelo item 3.
- `radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts` e `rtgImageAlt.test.ts` (novos); `LocalizedCurriculumCatalog.test.ts`.
- `scripts/content/build-rtg-batches.mjs` e `build-rtg-batches.test.mjs`.
- `radiant-app/src/features/lesson-flow/screens/LessonFlowScreen.tsx`.
- `radiant-app/src/localization/`: `diagramCopy.ts` e `diagramCopy.test.ts` (novos), `catalog.ts`, `copyBoundary.test.ts`, `copyBoundaryPending.json`.
- `radiant-app/src/ui/diagrams/DiagramView.tsx` e `DiagramView.test.tsx`.
- Da mescla: `docs/content/eua/glossario-pt-en.md` e `docs/handoff/lancamento-eua/EUA-B6-retorno.md`, sem edição minha.

## Documentação atualizada

- Este retorno. Nenhum outro documento foi editado; `docs/STATUS.md`, `docs/FILA.md`, `docs/store`, `docs/legal` e `docs/content/eua` ficaram como vieram.

## Verificação (comando e resultado, com números)

Comandos de conteúdo e do app em Node 20.20.2; `loop` em Node 24.

- **Mescla:** `git merge-tree --write-tree --name-only` antes da mescla listou só `locales/en-US/index.ts` em conflito. Depois, `node scripts/content/build-rtg-batches.mjs --check` → `ok: true`, 32 unidades em `en-US`.
- **Lint das 4 unidades:** `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/s-{ir,md,mn,od}.json` → 4/4 `OK`.
- **Paridade e contagem** (o gerador reprova qualquer diferença de fonte ou de lote; contagem conferida à parte):

| Unidade | Aulas (pt/en) | Interações (pt/en) | Checkpoint (pt/en) | Recuperação (pt/en) |
| --- | :---: | :---: | :---: | :---: |
| `s-ir` | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 |
| `s-md` | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 |
| `s-mn` | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 |
| `s-od` | 7 / 7 | 35 / 35 | 14 / 14 | 14 / 14 |

- **Gerador:** `node scripts/content/build-rtg-batches.mjs --check` no fim → `ok: true`, 36 unidades em `en-US`.
- **Nenhum português mudou:** `git diff --exit-code origin/eua/a6-traducao-m10-m16 HEAD` sobre `aulas/*.json` (sem `en-US/`), todos os lotes fora de `locales/en-US/` (sem os dois `rtgImageAlt*` novos), `imagens.json` e `unidades-en-US.json` → código 0.
- **Português nos lotes gerados** (36 arquivos de `locales/en-US/`, todas as strings de valor, `imageAlt` incluído; busca por acento e por 60 palavras comuns do português). A mesma busca acha 7 no lote de `m28` de antes do item 3 e 582 num lote em português, então ela enxerga o que procura.

| Unidades | Strings por lote | Com português | `imageAlt` |
| --- | :---: | :---: | :---: |
| `m01` a `m07`, `m09` a `m27`, `m30` a `m32` (29 lotes) | 682 a 754 | 0 em cada um | 0 |
| `m08` | 697 | 0 | 2, em inglês |
| `m28` | 706 | 0 | 7, em inglês |
| `m29` | 722 | 0 | 5, em inglês |
| `s-ir` | 945 | 0 | 0 |
| `s-md` | 938 | 0 | 0 |
| `s-mn` | 931 | 0 | 0 |
| `s-od` | 833 | 0 | 0 |
| **Total: 36 lotes** | | **0** | **14** |

  O prompt contava 12 `imageAlt` em português (m28 e m29). Eram 14: o lote de `m08` tinha mais 2.
- **Item 3, testes:** `node --test scripts/content/build-rtg-batches.test.mjs` → teste novo prova, com a `m28` real, que os 7 `imageAlt` do lote `en-US` vêm do texto do idioma, que o lote `pt-BR` e o `rtgImages.ts` saem byte a byte iguais com e sem o texto em inglês, e que imagem sem texto em inglês reprova (`rtg-contract-en-US`). `rtgImageAlt.test.ts` (3 testes): as 22 imagens têm texto próprio em inglês, o resolvedor troca só em `en-US`, e nenhum lote em inglês carrega `imageAlt` do português.
- **Item 4, saldo da guarda de textos** (`copyBoundary.test.ts`, com `EUA_A3_PRINT_COPY=1`): **antes 173 literais em 104 arquivos; depois 83 em 14.** Saíram os 89 arquivos de `ui/diagrams/specs/` e o `DiagramView.tsx`; nenhum arquivo entrou e nenhuma contagem dos outros 14 mudou. `diagramCopy.test.ts` (3 testes): uma descrição em inglês por diagrama do registro, sem sobra e sem português; em `pt-BR` a descrição é a da própria figura. `DiagramView.test.tsx` ganhou o caso em inglês (descrição e aviso de figura ausente).
- **Item 5, texto dentro de figura:** nos 89 arquivos de `ui/diagrams/specs/` e nas 45 fontes de `scripts/content/figuras/fontes/`, `grep` por `<text`, `<tspan`, `font-family` e `textPath` → 0 ocorrências. Os comentários das figuras dizem "sem texto" ou "sem rótulos". Nas 22 imagens do cadastro, o texto gravado nos pixels, segundo o texto alternativo de cada uma, é: `Dx` e `Sin` (m08, tórax PA), `L` (m25, crânio), `P` (duas TC axiais da m28), `L`, `ETB` e um círculo (m23), `A`, `B` e `L1` a `L4` (m30). Nenhum é palavra em português. **Lista para o dono: vazia.**
- **Testes de conteúdo:** `node --test --test-concurrency=1 scripts/content/{rtg-parity,rtg-lesson-lint,build-rtg-batches,audit-production-batches}.test.mjs` → 173/173.
- **Testes do app, parciais:** catálogo e lotes → 69/69 em 4 suítes (os 4 casos novos das especialidades falharam antes de os lotes existirem, com o título em português, e passaram depois); `src/localization`, `src/ui/diagrams` e renderizadores → 570/570 em 8 suítes; `tsc --noEmit` sem erro.
- **Bundle Hermes, medido uma vez** em `2e89beb2`, com o comando da EUA-A6 (`expo export --platform ios --platform android --max-workers 3`), `wc -c` e `gzip -9`. A pasta da exportação foi apagada em seguida. A comparação é com o "depois" da EUA-A6 e soma a mescla da EUA-B6 (8 unidades), as 4 especialidades e os textos dos itens 3 e 4.

| Plataforma | Hermes na EUA-A6 | Hermes agora | Delta | `gzip -9` na EUA-A6 | `gzip -9` agora | Delta |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| iOS | 19.724.475 B | 20.477.500 B | +753.025 B | 6.499.866 B | 6.787.646 B | +287.780 B |
| Android | 19.720.444 B | 20.473.394 B | +752.950 B | 6.495.746 B | 6.785.368 B | +289.622 B |

- **`caffeinate -i loop validate --run run-1796303086186-cf81ce88`**, em 2026-12-03, com 74,6 GiB livres e carga de 1 minuto em 3,73 na largada (esperei a validação da faixa B, na outra worktree, terminar) → `VALIDATION_PASSED`, 15/15, no primeiro ciclo. Depois, `loop step finish` → `STEP_SUCCEEDED` e `loop run close` → `RUN_CLOSED`. A validação cobriu a árvore de `2e89beb2` mais este retorno, ainda sem os tempos abaixo.

| Validador | Tempo | Prazo |
| --- | ---: | ---: |
| `docs-contract` | 0,10 s | 120 s |
| `content-foundation` | 0,10 s | 120 s |
| `content-wave1` | 0,06 s | 120 s |
| `content-production` | 7,01 s | 120 s |
| `content-anchoring` | 0,15 s | 120 s |
| `content-anchoring-data` | 0,04 s | 120 s |
| `content-no-verbatim` | 5,25 s | 120 s |
| `content-source-rights` | 0,10 s | 120 s |
| `content-python` | 1,60 s | 120 s |
| `app-quality` | 176,25 s | 180 s |
| `app-test` | 174,46 s | 180 s |
| `api-lint` | 0,69 s | 120 s |
| `api-typecheck` | 1,64 s | 120 s |
| `api-test` | 1,57 s | 120 s |
| `brain-links` | 0,12 s | 120 s |

## Problemas encontrados

- **Run reaberto.** O item 3 regenerou os lotes de `m08` e `m23`, que eu não tinha declarado: o `materialSha256` de cada lote cobre o texto alternativo, e a `m08` tinha 2 `imageAlt` em português que o prompt não contava. Fechei o primeiro run sem validar e abri o segundo com os 36 lotes `en-US` declarados. Nenhum trabalho se perdeu.
- **Divergência entre faixas que não uniformizei:** `manikin` (glossário, m25, e agora `s-md`) contra `mannequin` (22 ocorrências em m02 e m05 a m08). É a 12ª, fora das 11 da EUA-B6.
- **`unidades-en-US.json` já tinha título e resumo das 4 especialidades**, de uma task anterior, e eles diferem do `unit.title` traduzido agora (por exemplo, `Nuclear Medicine Deep Dive` no mapa da trilha e `Nuclear Medicine in Depth` na aula). O mesmo acontece em unidades anteriores (m13). Não mexi.
- **Os dois gates do app passaram a 4 s e a 6 s do prazo** (`app-quality` 176 s, `app-test` 174 s, de 180 s), com a máquina livre. Na EUA-A6b tinham sobrado 30 s e 53 s. A próxima task que acrescentar testes vai estourar o prazo nesta base; a PR 92 (300 s) resolve.
- **Disco:** caiu de 82 para 75 GiB livres durante a task (a exportação do bundle e o cache que ela deixa fora do repositório). A pasta da exportação foi apagada; o cache não apaguei.

## Desvios do pedido e por quê

- **Item 3, onde mora o inglês.** O menor desenho que não toca o cadastro nem os lotes em português foi um módulo no app, `rtgImageAlt.ts`, que o gerador carrega. Não usei `localization/creditsMetadata.ts`, que já tem um texto em inglês por imagem para a tela de créditos, por dois motivos: aqueles textos são resumos, não traduções inteiras, e a faixa B está mexendo nos créditos em paralelo. Fica uma duplicação a resolver: a tela de créditos mostra o resumo, e a aula lê a tradução inteira.
- **Item 4, o português não foi para o catálogo.** O pedido era levar as descrições ao catálogo nos dois idiomas. Os 89 arquivos de figura são gerados por receita ("não editar à mão") e o `alt` em português serve também ao gerador de créditos; tirá-lo de lá mexeria nas receitas e em 89 arquivos. Deixei o português onde está, pus o inglês em `diagramCopy.ts` e fiz a guarda de textos deixar de contar `ui/diagrams/specs/`, com o motivo escrito na própria guarda e um teste que exige inglês para cada diagrama. O saldo caiu por essa exclusão, não por mudança física dos literais. Se o controlador preferir o português dentro do catálogo, é uma task própria.
- **Bundle medido uma vez**, como pedido; por isso não há medida isolada das 4 especialidades.
- **Vocativo "Moça":** tirei de uma fala em `s-ir` e de uma em `s-mn` (os subagentes tinham posto `Dear` e `Miss`), para seguir m04, m05, m06 e m09, que o omitem.
- **Acréscimos pequenos dos tradutores**, mantidos: `(CBCT)` e `(FOV)` na primeira menção em `s-od`; "dual-energy x-ray absorptiometry, also called DEXA" na primeira menção de DXA em `s-md-06`, porque o glossário (seção 3) pede.

## Não feito ou não verificado

- Revisão das traduções por tecnólogo dos EUA (D5) e revisão cruzada da rodada 8. Não reli as 31 aulas frase a frase; conferi lint, paridade, contagem e ausência de português, e li só os trechos que os tradutores apontaram como dúvida.
- Nada foi visto no simulador (limite da task). O texto alternativo em inglês foi provado por teste, não ouvido no VoiceOver.
- Item 5: a busca acha texto como elemento de texto. Letra convertida em contorno dentro de um desenho não seria encontrada por ela; os comentários das figuras dizem que não há, e eu não abri as 89 figuras uma a uma.
- As descrições em inglês dos 26 diagramas com crédito também existem, resumidas, em `creditsMetadata.ts`; não comparei as duas versões.

## Decisões que esperam o dono

- Aceitar ou não o desenho do item 4 (português fica na figura; guarda deixa de contar a pasta).
- Unificar ou não o texto alternativo da tela de créditos com o das aulas (item 3).
- Amostrar as traduções e encaminhar os termos abaixo ao tecnólogo. O merge da PR é do dono.

## O que a próxima task precisa saber

- Imagem nova no cadastro precisa de uma linha em `rtgImageAlt.ts`; sem ela o gerador reprova a unidade em inglês que a usa, e `rtgImageAlt.test.ts` reprova de qualquer jeito. Diagrama novo precisa de uma linha em `diagramCopy.ts`; `diagramCopy.test.ts` reprova sem ela.
- Mudar um texto alternativo regenera o lote `en-US` de toda unidade que usa a imagem (o hash do material muda). Declare no run todos os lotes de `locales/en-US/`.
- A faixa B (EUA-B7a) traduz `s-rm`, `s-rt`, `s-tc` e `s-us`; ao juntar, o conflito esperado é de novo `locales/en-US/index.ts`.
- Antes de `loop validate`: `ls -d radiant-app/node_modules radiant-api/node_modules`.

### Termos fora do glossário ou que merecem confirmação

| Aula | Termo em pt-BR | Escolha em en-US |
| --- | --- | --- |
| s-ir-02 | modo de aquisição de imagens, dispositivo de tempo | `image acquisition mode`, `fluoroscopy timer` |
| s-ir-02, s-ir-07 | produto kerma-área, kerma de referência acumulado | `kerma-area product`, `cumulative reference air kerma` (sem `DAP`: o original fala de kerma) |
| s-ir-02 | angiografia por subtração digital | `digital subtraction angiography` |
| s-ir-02, s-ir-08 | painel do equipamento | `equipment control panel` |
| s-ir-03 | bainha, fio-guia, cateter-balão, dispositivo de fechamento | `sheath`, `guidewire`, `balloon catheter`, `closure device` |
| s-ir-03 | cortinas plumbíferas, protetores móveis | `lead curtains`, `mobile shields` |
| s-ir-03 | "parar de chamar balão de bexiga" | `stop calling the balloon a party balloon` (o trocadilho não existe em inglês) |
| s-ir-03, s-ir-04 | anteparo suspenso | `ceiling-suspended shield` (como na m13) |
| s-ir-04 | equivalência em chumbo, dosímetro padrão, área livre | `lead equivalence`, `control dosimeter`, `outside the controlled area` |
| s-ir-04 | responsável pela proteção radiológica | `radiation safety officer` |
| s-ir-06, s-ir-08 | lista de verificação: entrada, pausa, saída | `safety checklist: sign in, time out, sign out` |
| s-ir-06 | reunião da equipe, conversa no fim, divergência de lado | `team briefing`, `team debriefing`, `laterality discrepancy` |
| s-ir-07 | teste de constância, ferramenta de teste | `constancy test`, `test tool` |
| s-ir-07 | modo pulsado, modo de baixa dose, quadros, arco em C | `pulsed mode`, `low-dose mode`, `frames`, `C-arm` |
| s-ir-08 | punção | `vascular puncture` |
| s-ir, várias | estágio supervisionado ou de observação, ficha, pedido médico | `supervised clinical rotation` ou `observation rotation`, `form`, `exam order` |
| s-md-01, s-md-03 | manequim | `manikin` (glossário; o resto do corpus da faixa A usa `mannequin`) |
| s-md-01 | Dona Célia, arco costal (2º a 6º) | `Ms. Celia`, `second to sixth rib` |
| s-md-02 | dose glandular média, efeito anódico | `average glandular dose`, `anode heel effect` |
| s-md-02 | blocos simuladores, vidro plumbífero do painel | `phantoms`, `lead glass at the control panel` |
| s-md-03, s-md-05 | bucky (mamografia) | `Bucky` (o glossário reserva o termo ao conjunto móvel) |
| s-md-03 | pés afastados | `feet too far back` (lido como "longe do aparelho"; se for "separados entre si", trocar) |
| s-md-03, s-md-06, s-md-07 | suporte do pé, bloco | `support`, `padded block` (como na m12; a m30 e o glossário usam `foot positioner`) |
| s-md-04 | quadrante inferior medial, superior lateral, pequeno peitoral | `lower inner quadrant`, `upper outer quadrant`, `pectoralis minor` |
| s-md-04 | prolongamento para a axila | `extension toward the axilla` (como na m12; alternativa `axillary tail`) |
| s-md-05 | CC exagerada lateral e medial, sulco entre as mamas | `Exaggerated CC, lateral / medial`, `cleavage` (confirmar: `cleavage view` é outra incidência) |
| s-md-05 | compressão seletiva, ampliação geométrica e digital | `spot compression`, `geometric magnification`, `digital magnification` |
| s-md-05 | placa lida num digitalizador, unidade digitalizadora | `plate read in a reader (CR)`, `reader unit` (a forma usual é `CR reader`) |
| s-md-05 | detecção auxiliada por computador, técnico e tecnólogo experientes | `computer-aided detection (CAD)`, `experienced technologists` |
| s-md-06 | simulador (densitometria), rádio 33%, gráfico de controle, precisão | `phantom`, `33% radius`, `control chart`, `precision` |
| s-md-06 | aparelho central, aparelho periférico | `central DXA scanner`, `peripheral device` |
| s-md-07 | calibração cruzada, linha de base, menor mudança significativa | `cross-calibration`, `baseline`, `least significant change` |
| s-md-08 | combinação alvo-filtro | `target-filter combination` |
| s-md, todas | serviço-escola | `teaching clinic` (como na m12) |
| s-mn-02, s-mn-03, s-mn-06 | medidor de atividade, aferir a atividade | `dose calibrator`, `assay` |
| s-mn-02 | gerador, eluição, cíclotron, laboratório | `generator`, `elution`, `cyclotron`, `lab` (sem `hot lab`) |
| s-mn-02, s-mn-04 | manipular | `prepare` no laboratório, `handle` no uso geral |
| s-mn-03 | monitor de taxa de dose, levantamento radiométrico | `dose rate meter`, `radiation survey` |
| s-mn-03, s-mn-04 | monitor de contaminação de superfície | `surface contamination survey meter` (como na m13) |
| s-mn-02, s-mn-04 | monitor individual, monitores de tórax e extremidade | `personal dosimeter`, `torso and extremity dosimeters` |
| s-mn-03 | fotomultiplicadoras, cristal cintilador, colimador de furos paralelos | `photomultiplier tubes`, `scintillation crystal`, `parallel-hole collimator` |
| s-mn-04 | rejeito, segregação, liberação prevista, rouparia | `radioactive waste`, `segregation`, `expected release date`, `linens` |
| s-mn-05, s-mn-06 | cintilografia, lactante | `scintigraphy` ou `scintigraphy scan`, `breastfeeding patient` |
| s-mn-06 | uniformidade em baixa densidade de contagem, centro de rotação, repetibilidade | `low-count uniformity`, `center of rotation`, `repeatability` |
| s-mn-06 | programa de garantia da qualidade | `quality assurance program` |
| s-mn-07 | co-registro, truncamento, localização anatômica, sala de repouso | `coregistration`, `truncation`, `anatomic localization`, `uptake room` |
| s-mn-08 | visto do responsável, direção do serviço, regulador pelas regras locais | `sign-off`, `department leadership`, `the regulator under local rules` |
| s-od-01 | arcada de cima e de baixo | `upper arch`, `lower arch` (`dental arches` no resumo) |
| s-od-01 | incisivos, caninos, pré-molares, molares, coroa, raiz, ápice, polpa | `incisors`, `canines`, `premolars`, `molars`, `crown`, `root`, `apex`, `pulp` |
| s-od-01 | tratamento de canal, retirar o dente | `root canal`, `pulled` |
| s-od-02 | aparelho intraoral, panorâmico, de feixe cônico; cabeçote; maxilares | `intraoral unit`, `panoramic unit`, `cone-beam unit`; `tube head`; `jaws` |
| s-od-02, s-od-05, s-od-07 | tomografia de feixe cônico | `cone-beam CT (CBCT)` na primeira menção |
| s-od-03 | radiografia interproximal, periapical, oclusal, panorâmica | `bitewing radiograph`, `periapical`, `occlusal`, `panoramic radiograph` |
| s-od-03 | pista "uma começa com inter; a outra, com peri" | `One starts with bite; the other, with peri.` (a pista dependia do prefixo em português) |
| s-od-04 | região de foco, queixo elevado, queixo abaixado | `focal trough`, `chin raised`, `chin tipped down` |
| s-od-04 | sombra do palato descrita como "faixa clara" | `light band, like a shadow` (confirmar se `light` soa natural) |
| s-od-04 | degraus na borda inferior da mandíbula | `steps along the lower border of the mandible` |
| s-od-05 | campo de visão | `field of view (FOV)` |
| s-od-06 | posicionador do receptor, imobilizador, acompanhante que contém | `receptor holder`, `immobilization device`, `helper` ou `consenting adult` |
| s-od-06, s-od-07 | proteções do paciente, protetor de tireoide | `patient shielding`, `thyroid shield` |
| s-od-06 | ponto de disparo definido pelo serviço | `exposure position set by the facility` |
| s-od-07 | ficha | `chart` (`mock chart`) |
