# EUA-A4 — retorno

- **Estado:** PARCIAL
- **Pode prosseguir?** COM RESSALVAS — itens 1 a 7 de código, conteúdo piloto `m01`, rótulos das 40 unidades, 6 áreas de UI (434→0), classificação do saldo, fixação Maestro e medição de bundle concluídos e validados (`loop validate` 15/15 verde); apenas as 5 capturas ao vivo no simulador iOS ficaram bloqueadas por disco cheio na máquina (`171 MiB` livres, `no space left on device` ao subir o driver XCTest do Maestro).
- **Branch e PR:** `eua/a4-conteudo-por-idioma` (base: `origin/eua/a3-interface-en-us`, SHA `ad4bc627ca91f256c121eb8a9d6d807141486fb5`); PR em rascunho aberta após push (link informado na resposta final).
- **Runs do Loop:**
  - Run 1 (`run-1795983356339-139e60d2`): `closed` (`VALIDATION_PASSED`, 15/15) — commit `22e63be7`
  - Run 2 (`run-1795985175243-25df1e1f`): `closed` (`VALIDATION_PASSED`, 15/15) — commit `9caf9358`
  - Run 3 (`run-1795987002705-d94503ce`): `closed` (`VALIDATION_PASSED`, 15/15) — commit `e9a38455`
  - Run 4 (`run-1795988413080-24d201d7`): `closed` (`VALIDATION_PASSED`, 15/15) — evidência de bloqueio e este retorno

## Feito

### 1. Canal de conteúdo por idioma (Item 1)
- **Overlay por idioma sem duplicar estrutura nem alterar IDs:**
  - `radiant-app/src/features/student-checkpoints/batches/rtgLocaleOverlay.ts`: extrator (`extractRtgUnitOverlay`) e aplicador puro (`applyRtgLocaleOverlay`) cobrindo todas as 16 famílias de interação, apresentações (hook, concept, closing, diálogos, pontos-chave), checkpoint e recuperação, preservando 100% dos IDs (`unit`, `lesson`, `activity`, `interaction`, `option`, `blank`, `token`, `category`, `item`, `region`, `point`, `label`, `turn`, `statement`, `pair`, `checkpoint`), `contentVersion`, gabaritos, coordenadas e mídia.
  - `radiant-app/src/features/student-checkpoints/batches/rtgBatchFactory.ts`: opção `{ locale?: 'pt-BR' | 'en-US' }` para textos gerados (`TRY_AGAIN_BY_LOCALE`, `FAMILY_LABEL_EN_US`, recompensa de apresentação). Saída `pt-BR` 100% idêntica byte a byte.
  - `radiant-app/src/localization/activeLocale.ts` + `localization.tsx`: estado leve do idioma ativo sincronizado pelo `LocalizationProvider` sem importar `expo-localization` em serviços puros.
  - `radiant-app/src/features/student-checkpoints/ProductionCurriculumCatalog.ts` e `createProductionCurriculumCatalog.ts`: cache preguiçoso por idioma (`getProductionCurriculumCatalog(locale)`), delegando `ProductionCurriculumCatalog.*` ao idioma ativo; unidades sem overlay caem automaticamente em `pt-BR` sem quebrar.
  - `radiant-app/src/features/content/services/LessonCatalogService.ts`: recompõe o manifesto automaticamente quando o idioma ativo muda.
- **Resolução do achado da EUA-A1 (IDs derivados de posição e `contentVersion`):**
  - `scripts/content/rtg-parity.mjs` + `rtg-parity.test.mjs`: valida paridade estrutural na fonte (`validateSourceParity`) e no lote construído (`validateBatchParity`, `structuralSignature`), garantindo mesmos IDs, mesmas chaves de resposta, mesma contagem de itens e mesmo `contentVersion` entre `pt-BR` e `en-US` (inclusive impedindo que tradução de rótulos altere gabaritos derivados de posição).
  - `scripts/content/rtg-lesson-lint.mjs` + `rtg-lesson-lint.test.mjs`: estendido para `{ locale = 'pt-BR' }` (proibição D1 de `ARRT`/`ASRT`, `all/none of the above`, palavras de veredito em `conversation.reply` em `en-US`, auto-detecção de `/en-US/` na CLI).
  - `scripts/content/build-rtg-batches.mjs` + `build-rtg-batches.test.mjs`: lê `content-manifest/rtg-2026/aulas/en-US/*.json` e `content-manifest/rtg-2026/unidades-en-US.json`, roda lint + paridade + extração para `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`, valida o catálogo composto em `en-US` e verifica defasagem/órfãos em `--check`.
- **Progresso cruzado e paridade testados:**
  - `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` (3/3 verdes): prova que nenhum ID mudou, que a contagem de itens da `m01` é igual nos dois idiomas (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação), que os 40 títulos de unidade e os 6 títulos de aula da `m01` aparecem em `en-US` com fallback de `m02` para `pt-BR`, e que progresso na trilha, revisão espaçada (`ItemReviewCoordinator`) e recuperação de checkpoint (`AssessmentAttemptRepository`) feitos em um idioma aparecem no outro.

### 2. Piloto `m01` traduzido em `en-US` (Item 2)
- `content-manifest/rtg-2026/aulas/en-US/m01.json`: tradução completa das 6 aulas (`m01-01` a `m01-06`, 664 cadeias de texto incluindo falas, itens, explicações, pistas e textos alternativos), seguindo `glossario-pt-en.md` e `guia-de-estilo-en-US.md`. Zero ocorrências de `ARRT`/`ASRT`. Zero erros em `rtg-lesson-lint.mjs` e `rtg-parity.mjs`.
- Gerado `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m01.ts` (89.749 B fonte vs 245.986 B do lote `pt-BR` completo — 63,5% menor). Todos os 40 lotes `pt-BR` tiveram 0 bytes alterados.

### 3. Rótulos do currículo em `en-US` (Item 3)
- `content-manifest/rtg-2026/unidades-en-US.json`: nomes e resumos das 40 unidades (`m01`–`m32` e `s-ct`, `s-mr`, `s-us`, `s-mm`, `s-fl`, `s-od`, `s-bd`, `s-nm`) em `en-US`, gerando `locales/en-US/presentations.ts` (18.459 B) e `locales/en-US/index.ts`.
- Títulos e descrições das avaliações de estágio localizados em `journeyCopy.ts` e aplicados em `createProductionCurriculumCatalog.ts`.

### 4. Interface do fluxo de aula (Item 4 — 434 ocorrências → 0)
- Criados 5 catálogos em `radiant-app/src/localization/` registrados em `catalog.ts`, mantendo 100% da copy `pt-BR` idêntica:
  - `lessonFlowCopy.ts` — 24 arquivos de `features/lesson-flow/` (230 ocorrências → 0)
  - `checkpointCopy.ts` — `checkpointRuleCopy.ts` e `CheckpointScreen.tsx` (53 ocorrências → 0)
  - `homeCopy.ts` — `HomeScreen.tsx` e `HomeDashboardService.ts` (44 ocorrências → 0)
  - `quizCopy.ts` — `LessonSummary.tsx`, `QuizFeedback.tsx`, `QuizQuestion.tsx`, `QuizTopBar.tsx`, `QuizScreen.tsx` (42 ocorrências → 0)
  - `rewardsCopy.ts` — `RewardScreen.tsx` (38 ocorrências → 0)
  - `features/progress/` (27 ocorrências → 0): `AccountSyncCard.tsx` já usava `useCopy()` (os 15 literais eram tons visuais `'error' | 'success' | 'warning'`, classificados em `nonCopyValues`) e `IosHomologationService.ts` (12 rótulos internos de reset) é importado apenas por `DevConsoleScreen.tsx` (excluído como não-produção).

### 5. Classificação do saldo de `copyBoundaryPending.json` (Item 5)
- `copyBoundaryPending.json` reduzido de **963** para **141** literais em 102 arquivos (todos alcançáveis em produção).
- **Exclusões adicionadas em `copyBoundary.test.ts` (não chegam ao usuário em produção):**
  - `app/dev-console.tsx`, `app/telemetry.tsx` (6) — rotas protegidas por `SHOW_DEV_TOOLS` / `ENABLE_TELEMETRY_DEBUG_SCREEN` (`false` em produção).
  - `features/dev-console/**` (67) — console de desenvolvimento (`SHOW_DEV_TOOLS === false` em produção).
  - `features/telemetry/screens/TelemetryDebugScreen.tsx` (70) — diagnóstico de telemetria (`ENABLE_TELEMETRY_DEBUG_SCREEN === false`).
  - `features/editorial-preview/**` (39) — laboratório local de prévia (`__DEV__ && EXPO_PUBLIC_RADIANT_EDITORIAL_PREVIEW === '1'`).
  - `features/curriculum-v3/{hybrid-l1,l1-body-reference,l2-slicing-space}/**` (186) — pilotos V3 não publicados (`app/licao-hibrida.tsx` retorna `ContentUpdatedScreen`).
  - `features/progress/services/IosHomologationService.ts` (12) — utilitário de reset usado apenas pelo `DevConsoleScreen`.
- **Valores técnicos não-copy classificados em `nonCopyValues`:** tons visuais (`AccountSyncCard`), estados de opção (`MultipleChoiceStepRenderer`), prefixos de ID (`CheckpointScreen`), nomes de campos de contrato (`EditorialWideContract`), código interno StoreKit (`StoreKit2Adapter`), ações de acessibilidade (`BenchControlRow`), diagnósticos Skia/Skottie (`ExposureImage`, `ThemeIllustration`) e caminhos SVG (`PixelBody`, `PixelFace`, `MissionIcons`).
- **Saldo restante para a EUA-A9 (141 literais alcançáveis em produção):**

| Área | Arquivos | Literais | Observação |
| --- | ---: | ---: | --- |
| `ui/diagrams` | 90 | 90 | `DiagramView.tsx` (1) + descrições `pt-BR` de 89 diagramas em código |
| `features/journey` | 2 | 24 | `nodeCopy.ts` (14) + `JourneyDefinitionService.ts` (10) |
| `features/bench` | 2 | 6 | `BenchControlRow.tsx` (4) + `CollimationImage.tsx` (2) |
| `features/telemetry` | 1 | 5 | `HeuristicsService.ts` (5 mensagens de alerta para a Home) |
| `constants/dailyGoal.ts` | 1 | 4 | Rótulos dos níveis de meta diária |
| `features/review` | 1 | 4 | `useReview.ts` (4 mensagens de erro) |
| `components/ui` | 1 | 2 | `ChoiceOption.tsx` (`certa`, `errada` em a11y) |
| `features/onboarding` | 1 | 2 | `OnboardingService.ts` (2 frases auxiliares) |
| `features/parameter-lab` | 1 | 2 | `labModels.ts` (2 nomes de modelos) |
| `data/journey` | 1 | 1 | `defaultTrack.ts` (`Sua trilha`) |
| `ui/characters` | 1 | 1 | `PixelIllustration.tsx` (`Mascote Pixel`) |
| **Total EUA-A9** | **102** | **141** | — |

### 6. Maestro (Item 6)
- `radiant-app/src/localization/localeLaunchArgument.ts` + `localeLaunchArgument.test.ts`: lê `-radiantLocale <tag>` via `Settings.get('radiantLocale')` no iOS (mesmo padrão de `motionLaunchArgument.ts`, sem dependência nova) e integra em `LocalizedRootLayout` (`src/app/_layout.tsx`).
- `scripts/qa/generate-rtg-maestro.mjs` (`flowFile`): agora inclui `radiantLocale: 'pt-BR'` por padrão em todos os roteiros gerados (`.maestro/rtg-2026/*.yaml` e `.maestro/figuras/*.yaml`), além de `.maestro/f2-formatos/m01..m03.yaml`.
- `radiant-app/.maestro/eua-a4-m01-en-us.yaml`: novo roteiro 100% por IDs (zero seletores por texto) que lança o app com `radiantLocale: 'en-US'` e `radiantReduceMotion: '1'` e percorre `m01-01` inteira (trilha → hook → concept → i1..i5 → closing → resumo → volta à trilha), coberto pelo contrato de IDs em `radiant-app/scripts/maestro-contract.test.mjs`.

### 7. Medição do peso do bundle (Item 7)
Medido em Node `v20.20.2` com `npx expo export --platform ios --platform android` (bytecode Hermes `.hbc`):

| Medição | iOS raw | iOS `gzip -9` | Android raw | Android `gzip -9` |
| --- | ---: | ---: | ---: | ---: |
| Antes (`ad4bc627`) | 18.290.558 B | 5.933.048 B | 18.286.744 B | 5.929.880 B |
| Depois (`e9a38455`) | 18.432.712 B | 5.998.114 B | 18.428.695 B | 5.995.040 B |
| **Delta total EUA-A4** | **+142.154 B (+138,8 KiB)** | **+65.066 B (+63,5 KiB)** | **+141.951 B (+138,6 KiB)** | **+65.160 B (+63,6 KiB)** |

**Custo por unidade traduzida (overlay):**
- O overlay `locales/en-US/rtg-2026-m01.ts` pesa **89.749 B** em fonte (**19.174 B** em `gzip -9`), contra 245.986 B (26.772 B `gzip -9`) do lote `pt-BR` completo.
- Em bytecode Hermes no bundle, cada unidade adicional traduzida em overlay acrescenta aproximadamente **~85–95 KiB raw (~19–22 KiB `gzip -9`)** (descontando os custos fixos pagos uma única vez nesta task: motor de overlay + apresentações das 40 unidades + 5 catálogos de UI ≈ 50 KiB raw / 44 KiB `gzip -9`).
- Projeção para as 39 unidades restantes (rodadas 5–7): **~3,4–3,7 MiB raw (~0,75–0,85 MiB `gzip -9`)** no total.

## Arquivos alterados

- **Conteúdo e geradores:** `content-manifest/rtg-2026/aulas/en-US/m01.json`, `content-manifest/rtg-2026/unidades-en-US.json`, `scripts/content/rtg-parity.mjs`, `scripts/content/rtg-parity.test.mjs`, `scripts/content/rtg-lesson-lint.mjs`, `scripts/content/rtg-lesson-lint.test.mjs`, `scripts/content/build-rtg-batches.mjs`, `scripts/content/build-rtg-batches.test.mjs`.
- **Canal de conteúdo no app:** `radiant-app/src/localization/activeLocale.ts`, `radiant-app/src/localization/localization.tsx`, `radiant-app/src/localization/journeyCopy.ts`, `radiant-app/src/features/student-checkpoints/batches/rtgBatchFactory.ts`, `radiant-app/src/features/student-checkpoints/batches/rtgLocaleOverlay.ts`, `radiant-app/src/features/student-checkpoints/batches/locales/en-US/{index.ts,presentations.ts,rtg-2026-m01.ts}`, `radiant-app/src/features/student-checkpoints/createProductionCurriculumCatalog.ts`, `radiant-app/src/features/student-checkpoints/ProductionCurriculumCatalog.ts`, `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts`, `radiant-app/src/features/content/services/LessonCatalogService.ts`.
- **Localização das 6 áreas e guarda de copy:** `radiant-app/src/localization/{lessonFlowCopy.ts,checkpointCopy.ts,homeCopy.ts,quizCopy.ts,rewardsCopy.ts,catalog.ts,copyBoundary.test.ts,copyBoundaryPending.json}`, 24 arquivos de `radiant-app/src/features/lesson-flow/`, 2 de `features/checkpoint/`, 2 de `features/home/`, 5 de `features/quiz/` e 1 de `features/rewards/`.
- **Maestro e argumento de idioma:** `radiant-app/src/localization/localeLaunchArgument.ts`, `radiant-app/src/localization/localeLaunchArgument.test.ts`, `radiant-app/src/app/_layout.tsx`, `scripts/qa/generate-rtg-maestro.mjs`, `scripts/qa/generate-rtg-maestro.test.mjs`, `radiant-app/scripts/maestro-contract.test.mjs`, `radiant-app/.maestro/eua-a4-m01-en-us.yaml`, `radiant-app/.maestro/f2-formatos/m01..m03.yaml`, `radiant-app/.maestro/rtg-2026/*.yaml`, `radiant-app/.maestro/figuras/*.yaml`.
- **Evidência e handoff:** `docs/evidence/2026-11-29-lancamento-eua/a4/README.md`, `docs/handoff/lancamento-eua/EUA-A4-retorno.md`.

## Documentação atualizada

- `docs/evidence/2026-11-29-lancamento-eua/a4/README.md` (registro honesto do bloqueio de disco e comando de reprodução).
- `docs/handoff/lancamento-eua/EUA-A4-retorno.md` (este documento, incluindo o passo a passo de tradução de unidade para as rodadas 5–7).
- `docs/STATUS.md`, `docs/FILA.md`, `docs/store/`, `docs/legal/` e `docs/content/eua/` **não foram tocados**.

## Verificação (comando e resultado, com números)

Todas as medições de código e testes do app foram executadas em **Node `v20.20.2`**; comandos `loop` em **Node `v24.14.1`**:
- `node --test scripts/content/rtg-parity.test.mjs scripts/content/rtg-lesson-lint.test.mjs scripts/content/build-rtg-batches.test.mjs` → **168/168 passaram**.
- `npx jest --runInBand src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` → **3/3 passaram**.
- `npx jest --runInBand src/localization/copyBoundary.test.ts src/localization/localeLaunchArgument.test.ts src/storage/storageInventory.test.ts` → **13/13 passaram** (`copyBoundaryPending.json` = 141 literais).
- `npx jest --runInBand src/features/lesson-flow src/features/checkpoint src/features/home src/features/quiz src/features/rewards src/localization` → **53/53 suítes, 997/997 testes passaram**.
- `node --test scripts/qa/generate-rtg-maestro.test.mjs scripts/qa/figuras-no-simulador.test.mjs radiant-app/scripts/maestro-contract.test.mjs` → **36/36 passaram**.
- `npm run typecheck` → **0 erros**; `npm run lint` → **0 erros** (23 warnings pré-existentes fora dos arquivos alterados).
- `loop validate` (Runs 1, 2, 3 e 4) → **`VALIDATION_PASSED` (15/15 validadores verdes em todos os runs)**, incluindo `app-quality` (`EXPO_NO_DOTENV=1 npm run quality`), `app-test`, `content-production`, `docs-contract`, `api-*` e `brain-links`.

## Problemas encontrados

1. **`storageInventory.test.ts` (G7):** chaves de copy contendo `Prefix` ou `Key` no nome (`lessonHelpPrefix`, `lessonReinforceKeyLine`, `homeBetaPrefix`) foram interpretadas pelo scanner estático como chaves de `AsyncStorage`. Renomeadas para `lessonHelpText`, `lessonReinforceAnswerLine` e `homeBetaTag`; suíte verde.
2. **`AnswerFeedbackSheet.test.tsx`:** adicionar `testID` próprio ao `AppButton` da folha sobrescreveu o `testID="app-button-face"` esperado pelo teste; revertido para o padrão do componente e usado `id: app-button-face` no roteiro Maestro.
3. **Espaço em disco insuficiente no host durante a captura no simulador:** ao subir o Maestro sobre o simulador iOS 26.5 (`Radiant EUA-A3 local`), o volume raiz atingiu 99% de uso (`171 MiB` livres), causando `LocalXCTestInstaller$IOSDriverTimeoutException` e `no space left on device`. Simulador e Metro foram encerrados de imediato.

## Desvios do pedido e por quê

- **Nenhuma mudança de texto em `pt-BR`:** 100% da copy `pt-BR` foi preservada idêntica (inclusive erros de acentuação já congelados em testes, como `Nao foi possivel carregar a conquista.` em `RewardScreen`).
- **Capturas visuais da `m01` em `en-US` não geradas nesta sessão** pelo bloqueio de espaço em disco descrito acima; o roteiro `eua-a4-m01-en-us.yaml` está pronto, validado pelo contrato Maestro e documentado em `docs/evidence/2026-11-29-lancamento-eua/a4/README.md`.

## Não feito ou não verificado

- Execução ao vivo no simulador iOS das 5 capturas em `docs/evidence/2026-11-29-lancamento-eua/a4/` (`m01-trilha`, `m01-aula`, `m01-quiz`, `m01-resultado`, `m01-revisao`) — bloqueada por `171 MiB` livres em disco na máquina.
- Execução ao vivo no simulador dos flows `pt-BR` após a adição de `radiantLocale: 'pt-BR'` (verificados estaticamente pelos contratos e por teste unitário de `localeLaunchArgument.test.ts`).

## Decisões que esperam o dono

1. **Liberar espaço em disco** no Mac antes de rodar o roteiro `eua-a4-m01-en-us.yaml` para capturar os 5 PNGs em `docs/evidence/2026-11-29-lancamento-eua/a4/`.
2. **Dúvidas de terminologia levantadas na tradução da `m01`** (nenhum termo inventado fora do glossário; pontos para confirmação do revisor/dono):
   - *Técnico em radiologia / tecnólogo*: usado **`radiologic technologist`** (e na forma curta **`technologist`**) conforme o glossário (`glossario-pt-en.md`), em vez de *radiographer* (mantido apenas quando o contexto cita o papel geral).
   - *Laudo médico / laudar*: traduzido como **`radiology report`** / **`interpret the image`** (em vez de *diagnosis* quando se refere especificamente ao documento formal do radiologista).
   - *Pedido médico / solicitação de exame*: traduzido como **`exam order`** (padrão clínico nos EUA; *prescription* foi evitado por ser de medicamento).
   - *Prontuário*: traduzido como **`medical record`** (ou **`patient chart`** em fala informal).
   - *Acompanhante*: traduzido como **`companion`** / **`family member`** (conforme o contexto da sala de espera).
   - *Unidade (módulo do currículo)*: usado **`unit`** na UI e títulos, preservando o nome próprio do elenco (**`Pixel`**, **`Dr. Carlos`**, **`Prof. Lia`** → mantido **`Prof. Lia`** como nome próprio).

## O que a próxima task precisa saber

### Passo a passo para traduzir uma unidade (rodadas 5 a 7 — repetir 39 vezes)

1. **Ler o contrato de termos:** consultar `docs/content/eua/glossario-pt-en.md` e `docs/content/eua/guia-de-estilo-en-US.md`. Nunca usar `ARRT` ou `ASRT`; unidades segundo a seção 2 do glossário (SI para dose/atividade; distância nas duas formas, ex. `40 in (100 cm)`; ponto decimal `.`).
2. **Criar o arquivo-fonte traduzido:** copiar `content-manifest/rtg-2026/aulas/<unit>.json` para `content-manifest/rtg-2026/aulas/en-US/<unit>.json`.
   - **Nunca alterar** `unit.id`, `lessons[i].id`, `interactions[j].type`, `correta` (índice), `verdadeira`, `alvo`, `imageRef`, coordenadas `x/y/width/height`, `model`, `start`, `goal`, `competencias`, nem a contagem/ordem de aulas, interações, opções, lacunas, categorias, pontos ou turnos.
   - Traduzir **apenas** os campos de texto visível: `unit.title`, `unit.summary`, títulos/falas/textos/pontos-chave de `hook`/`concept`/`closing`, enunciados (`enunciado`), opções/rótulos/pares/categorias/afirmações/turnos, `pista`, `explicacao`, `alt`, itens de `checkpoint` e `recuperacao`.
   - **Atenção ao `cloze`:** manter o comprimento da resposta dentro de `1,2×` o maior distrator (regra checada pelo linter).
   - **Atenção ao `conversation.reply`:** não incluir palavras de veredito (`correct`, `right`, `wrong`, `incorrect`, `exactly`) na fala de reação do personagem antes da conferência.
3. **Validar lint e paridade na fonte (Node 20):**
   ```bash
   export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
   node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/<unit>.json
   node --test scripts/content/rtg-parity.test.mjs scripts/content/rtg-lesson-lint.test.mjs
   ```
4. **Regenerar os overlays e o índice `en-US` (apenas Faixa A toca em `locales/en-US/index.ts`; Faixa B entrega o JSON e pede a regeneração no retorno):**
   ```bash
   node scripts/content/build-rtg-batches.mjs
   node scripts/content/build-rtg-batches.mjs --check
   ```
   O gerador cria automaticamente `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-<unit>.ts`, atualiza `locales/en-US/index.ts`, verifica paridade de IDs e `contentVersion` contra o lote `pt-BR` e garante 0 alterações nos arquivos `pt-BR`.
5. **Confirmar catálogo e testes no app (Node 20):**
   ```bash
   cd radiant-app
   npx jest --runInBand src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts
   npm run typecheck
   ```
6. **Fechar pelo Loop (Node 24):** declarar `content-manifest/rtg-2026/aulas/en-US/<unit>.json` e os arquivos gerados em `locales/en-US/` no `abrir.mjs`, rodar `loop validate` e fechar sem `&&`.
