# Radiant App

Cliente mobile do Radiant, construído com Expo, React Native, Expo Router e TypeScript.

## QA e continuidade

- Estado operacional: [STATUS](../docs/STATUS.md), único documento vivo.
- Trabalho executável: [FILA](../docs/FILA.md).
- Pacote local `13ee173`, 2026-10-14: [remediação de QA](../docs/evidence/2026-10-14-qa-remediacao.md).
- Procedimentos e fixtures: [runbook E2E](docs/E2E_RUNBOOK.md).

O relatório distingue testes de código, execução nativa Debug, memória,
acessibilidade parcial e gates externos; não representa aprovação de Release.

## Objetivo

O app implementa o núcleo do produto Radiant:

- estudo em microlições;
- quiz com feedback imediato;
- revisão por spaced repetition;
- gamificação leve;
- onboarding progressivo;
- telemetry e heurísticas para validação controlada de uso;
- camada de App Store para hábito, reputação e monetização saudável.

## Stack atual

- Expo 54
- React Native 0.81
- React 19
- Expo Router
- TypeScript
- AsyncStorage
- Reanimated
- Gesture Handler

## Estrutura principal

```text
src/app/                 # router root principal do produto
src/features/            # domínios do produto
src/ui/                  # design system, motion, personagens
src/types/               # contratos de domínio
src/data/                # seed local e catálogo inicial
src/storage/             # persistência local
src/config.ts            # configuração central e flags do app
```

## Features atuais

- `home`
- `journey` (rollout controlado)
- `lesson-flow` (mínimo inicial)
- `quiz`
- `review`
- `spaced-repetition`
- `gamification`
- `annotation`
- `telemetry`
- `heuristics`
- `onboarding`
- `push`
- `beta`
- `progress`
- `auth`
- `sync`

A lista acima é a de 2026-04. Em 2026-11-16, `src/features/` tem também
`hearts`, `subscription`, `progress-sync`, `missions`, `daily-goal`, `rewards`,
`student-checkpoints`, `profile`, `settings` e, da atualização 1.6, `league`,
`widgets`, `decorations` e `conversion`. A lista de verdade é a pasta:

```bash
ls src/features
```

### Atualização 1.6 (versão `1.6.0`, na `main` desde 2026-11-15)

Em 2026-11-17 entraram o refinamento visual (PR #84) e o texto novo da apresentação
inicial (PR #86). A `1.6.0 (18)` saiu de `abd9c7f8` e foi aprovada pela Apple em
2026-11-18. Peças que mudaram: `src/components/ui/ChoiceOption.tsx` (alternativa com
relevo), `src/features/lesson-flow/components/AnswerFeedbackSheet.tsx` (folha de
retorno), `pieceRelief` em `src/ui/styles.ts`, `scripts/style-literal-contract.mjs`
(guarda de cor, tamanho e caixa alta) e `standingStreakDays` / `shownStreakDays`
(sequência parada mostra 0).

| O que entrou | Onde | Chave |
| --- | --- | --- |
| Quatro formatos de interação: `cloze`, `true-false`, `categorize`, `multi-select` | `src/types/learningActivity.ts`, `src/features/lesson-flow` | nenhuma |
| Em 2026-11-19, só na branch `claude/trilha-dobrada-fase-b`, sem merge: sete formatos (`hotspot`, `label`, `risk-hunt`, `conversation`, `blitz`, `bench`, `parameter-lab`), 16 diagramas em código e o `visual` do conceito. Nada visto em aparelho | `src/ui/diagrams`, `src/features/lesson-flow/renderers`, `src/features/parameter-lab` | nenhuma |
| Trilha com 24 unidades e 157 aulas, e desbloqueio que respeita unidade inserida no meio | `src/features/student-checkpoints/batches/`, `src/features/journey/services/JourneyTrackUnlockService.ts` | nenhuma |
| Elenco de cinco personagens com expressões comuns | `src/ui/characters/cast/` | nenhuma |
| Sons e microinterações da aula | `src/features/lesson-flow`, `assets/sounds/` | `EXPO_PUBLIC_ENABLE_RICH_FEEDBACK` |
| Liga semanal no Game Center, rota `/league` | `src/features/league`, `modules/radiant-gamecenter`, `plugins/with-game-center.js` | `EXPO_PUBLIC_ENABLE_LEAGUE` |
| Widgets do iOS (alvo `RadiantHomeWidgets`, iOS 17 ou mais novo) | `src/features/widgets`, `modules/radiant-widgets`, `plugins/with-widgets.js` | `EXPO_PUBLIC_ENABLE_WIDGETS` |
| Lembrete personalizado | `src/features/push` | `EXPO_PUBLIC_ENABLE_PERSONALIZED_NOTIFICATIONS` |
| Decorações do perfil, rota `/decoracoes` | `src/features/decorations` | `EXPO_PUBLIC_ENABLE_DECORATIONS` |
| Convites de assinatura | `src/features/conversion` | `EXPO_PUBLIC_ENABLE_CONVERSION_PROMPTS` |

As seis chaves são `false` por padrão em `src/config.ts`; só o texto `true`
liga. O perfil `production` do `eas.json` liga as seis. `ENABLE_LEAGUE` e
`ENABLE_WIDGETS` mudam o binário (permissão do Game Center, alvo do widget e App
Group), então só valem por build nova, nunca por OTA. Decisões em
[`../docs/adr/`](../docs/adr/) (2026-11-13 e 2026-11-15); roteiros do dono em
[`../docs/runbooks/2026-11-13-liga-game-center.md`](../docs/runbooks/2026-11-13-liga-game-center.md)
e [`../docs/runbooks/2026-11-15-widgets-ios.md`](../docs/runbooks/2026-11-15-widgets-ios.md).

Módulos nativos locais em `modules/`: `radiant-storekit`, `radiant-cloudkit`,
`radiant-gamecenter` e `radiant-widgets`.

## Conteúdo

O app usa atualmente um catálogo local versionado para alimentar Quiz e Review:

- catálogo: `src/data/lessons.ts`
- manifesto: `src/data/catalog.ts`
- adapter de leitura: `src/features/content/services/LessonCatalogService.ts`

Essa camada substitui o uso anterior de mocks hardcoded em tela e hook. O catálogo local também alimenta a `Learning Road V2`: as trilhas em `src/data/catalog.ts` viram definições de jornada em `src/features/journey/services/JourneyDefinitionService.ts`.

Estado runtime do catálogo em 2026-04-09:

- `Fundamentos` (`track-radiology-foundations`) — trilha padrão;
- `Tórax` (`track-thorax-patterns`) — trilha selecionável na jornada;
- `Abdome` (`track-abdomen-essentials`) — trilha selecionável na jornada;
- refresh remoto opcional via `/v1/content/catalog`, sem bloquear o fallback local.

Isso é histórico. Desde a 1.5.0 (2026-11-11) o conteúdo do aluno é a trilha
`rtg-2026`, de graduação tecnológica: cada unidade é um arquivo em
`../content-manifest/rtg-2026/aulas/`, e os lotes gerados ficam em
`src/features/student-checkpoints/batches/`. Veja
[`../docs/CONTENT_PIPELINE.md`](../docs/CONTENT_PIPELINE.md).

## Learning Road

A Learning Road é a **home oficial do produto** desde 2026-07-27 e é o que lança na v1.3 — ver [ADR da home de produção](../docs/adr/ADR-2026-07-27-learning-road-como-home.md). A flag `EXPO_PUBLIC_ENABLE_LEARNING_ROAD` deixou de ser um interruptor de redesign em andamento e passou a ser um **kill switch de rollback**: seu default é `true` e ela é declarada em `development`, `preview` e `production`. Desligá-la restaura a `HomeScreen` clássica, que permanece no código apenas para essa reversão e deve ser removida depois do beta.

Estado atual:

- foundation visual V2 centralizada em `src/ui/theme.ts`, `src/ui/styles.ts` e `src/ui/motion.ts`;
- primitives novas em `src/components/ui/*` com `AppButton`, `SurfaceCard`, `ProgressRing`, `SpeechBubble` e `StatItem`;
- mascote oficial `Pixel` encapsulado em `src/ui/characters/PixelIllustration.tsx`;
- corpo do mascote desenhado em vetor por `src/ui/characters/PixelBody.tsx`, com as poses em `src/ui/characters/pixelPoses.ts`;
- domínio `journey` implementado em `src/types/journey.ts` e `src/features/journey/services/*`;
- persistência local versionada para progresso da jornada (`journey-progress.v2`);
- progresso separado por trilha, preservado ao alternar entre `Fundamentos`, `Tórax` e `Abdome`;
- migração segura do store legado `journey-progress.v1` para o bucket da trilha padrão;
- Home de produção (Learning Road) em `src/features/journey/screens/JourneyHomeScreen.tsx`;
- prateleira `Trilhas disponíveis` em `src/features/journey/components/JourneyTrackShelf.tsx`;
- cards acionáveis de trilha em `src/features/journey/components/JourneyTrackCard.tsx`;
- estado inline de trilha pausada quando não existe próximo nó elegível para abrir;
- `lesson-flow` declarativo já remodelado visualmente em `src/features/lesson-flow/*`;
- `checkpoint` dedicado navegável pela rota `/checkpoint`;
- `reward` dedicado navegável pela rota `/reward`;
- `quiz` e `review` já migrados para o novo sistema visual;
- trilhas prioritárias navegáveis pelas rotas dedicadas `/learn`, `/checkpoint`, `/reward`, `/quiz` e `/review`.

Status funcional:

- a flag é ligada por padrão e em todos os perfis do `eas.json`; desligá-la é rollback, não configuração normal;
- a Home do produto é a trilha; a `HomeScreen` clássica só aparece com a flag desligada;
- a Home mostra as trilhas disponíveis e abre o próximo nó real da trilha selecionada;
- quando não houver próximo nó elegível, a Home mantém a trilha ativa e explica o estado no próprio fluxo;
- cada trilha monta sua própria definição de nós a partir das lições do catálogo;
- `checkpoint` já possui flow dedicado e persiste conclusão localmente;
- `reward` já possui flow dedicado e persiste a conquista localmente;
- `review` e `quiz` mantêm a engine atual, com o chrome e as superfícies atuais;
- `reward` fecha o ciclo dedicado da jornada e entra no smoke do fluxo crítico.

### Telas entregues da Learning Road

As telas que compõem a home de produção e o fluxo crítico da v1.3:

- `Journey Home`
- `Journey Track Shelf`
- `Lesson Flow`
- `Checkpoint`
- `Reward`
- `Review`
- `Quiz`

Arquivos principais deste rollout:

- `src/features/journey/screens/JourneyHomeScreen.tsx`
- `src/features/journey/components/JourneyTrackShelf.tsx`
- `src/features/journey/components/JourneyTrackCard.tsx`
- `src/features/journey/services/JourneyDefinitionService.ts`
- `src/features/journey/services/JourneyProgressService.ts`
- `src/features/lesson-flow/screens/LessonFlowScreen.tsx`
- `src/features/checkpoint/screens/CheckpointScreen.tsx`
- `src/features/rewards/screens/RewardScreen.tsx`
- `src/features/review/screens/ReviewScreen.tsx`
- `src/features/quiz/screens/QuizScreen.tsx`

### Remoção da `HomeScreen` clássica (pós-beta)

A `HomeScreen` clássica não é mais a home do produto: ela só é montada quando
`EXPO_PUBLIC_ENABLE_LEARNING_ROAD` é desligada, que hoje é o caminho de rollback.
Ela permanece no código apenas como esse kill switch e é dívida rastreada — deve
sair depois que o beta estabilizar a Learning Road em produção.

Plano de remoção (executar quando o beta confirmar a Learning Road como home
estável, sem necessidade de rollback):

1. Remover o branch de flag em `src/app/(tabs)/index.tsx`, deixando a rota
   renderizar `JourneyHomeScreen` diretamente.
2. Excluir `src/features/home/screens/HomeScreen.tsx` e
   `src/features/home/screens/HomeScreen.flow.test.tsx`.
3. Retirar a flag `ENABLE_LEARNING_ROAD` de `src/config.ts` e dos perfis do
   `eas.json` (o comportamento passa a ser fixo, não mais configurável).
4. Atualizar esta seção e o exemplo de rollback abaixo, que deixa de existir.

Enquanto o rollback for necessário, a flag e a `HomeScreen` ficam; a remoção é
uma única passada mecânica depois que o caminho de reversão puder ser aposentado.

**Onboarding órfão (investigado na task B6, 2026-07-27).** A adoção da Learning
Road deixou duas superfícies de onboarding sem uso em produção. O **wizard** já
foi removido (2026-07-28, ver abaixo); o **onboarding suave** ainda depende da
`HomeScreen` e sai junto com ela:

- O **onboarding suave** (`OnboardingService`, cartão de intro no Dia 0 e banner
  de encerramento no Dia 7) é consumido **apenas** pela `HomeScreen` clássica.
  A Learning Road não o fia, então ele nunca aparece em produção. Sai junto com a
  `HomeScreen`; se o intro/closure for desejado na Learning Road, ele precisa ser
  reconectado à `JourneyHomeScreen` de propósito.
- O **wizard de onboarding** em `src/app/onboarding/*` (welcome → especialidade →
  meta) era um **protótipo inacabado** que **não persistia as escolhas** (o
  "Build my plan →" só fazia `router.replace('/(tabs)')`) e que nenhuma tela de
  produção navegava — só o deep link `radiantapp://onboarding`. **Removido em
  2026-07-28**: as rotas `onboarding/index`, `onboarding/value`, `onboarding/goal`
  e o `Stack.Screen name="onboarding"` fantasma do `_layout` (a rota real era
  `onboarding/index`, então o Metro o acusava a cada boot). O smoke
  `onboarding-to-home.yaml`, que dirigia esse wizard e já afirmava strings em
  inglês tornadas obsoletas pela migração pt-BR de 07-27, foi repontado para
  `boot-to-home.yaml` (instalação limpa → `Foco de hoje`). Se um setup guiado for
  desejado no futuro, deve ser **reconstruído** como feature real (pt-BR, trilhas
  do catálogo, persistindo especialidade e meta diária).

**Apresentação vigente (decidida em 2026-08-02, encurtada em 2026-08-09).** A
instalação limpa abre três telas puláveis narradas pelo Pixel. **Começar**
persiste a saída, consulta a jornada e abre o próximo nó elegível; **Pular
apresentação** abre a Home. Não há wizard de especialidade/meta, id de lição
hardcoded nem login no caminho. Rever a apresentação não navega automaticamente
ao final. O flow focado passou no iOS e no Android em 2026-08-09.

## Sistema visual V2

O app agora usa uma camada visual clara e progress-driven inspirada na direção `Radiology Journey` da segunda versão do Stitch.

### Direção

- app de aprendizado em radiologia, não health companion;
- superfícies claras com branco azulado e glow ciano controlado;
- azul elétrico como primária;
- Pixel como guia emocional recorrente;
- foco em próximo passo, não em dashboard de métricas.

### Tokens

- cores e sombras: `src/ui/theme.ts`
- spacing, radius e tipografia: `src/ui/styles.ts`
- motion com reduced motion: `src/ui/motion.ts`

### Primitives base

- `AppButton`
- `SurfaceCard`
- `ProgressRing`
- `SpeechBubble`
- `StatItem`

Esses componentes são a base obrigatória para telas novas do rollout V2. `PrimaryButton` permanece apenas como wrapper de compatibilidade.

## Sistema do Pixel

O mascote oficial do app é `Pixel`, com contrato técnico em:

- `src/ui/characters/PixelIllustration.tsx` — o frame: tamanho, rótulo de acessibilidade e flutuação;
- `src/ui/characters/PixelBody.tsx` — o corpo em vetor, em três tons por material, sem rosto;
- `src/ui/characters/pixelPoses.ts` — as poses dos braços e a tabela `poseForState`;
- `src/ui/characters/PixelFace.tsx` — o rosto ciano, desenhado por cima da tela do corpo.

Estratégia atual (prancheta aprovada em 2026-10-21, [`docs/design/2026-10-21-pixel-medalhao.html`](../docs/design/2026-10-21-pixel-medalhao.html)):

- tamanhos `sm`, `md` e `lg`, com o desenho na mesma caixa de 576 × 864 do PNG antigo;
- cada estado vira uma pose dos braços: `idle` e `oops` em `repouso`, `guide` em `aponta`, `thinking` em `pensa`, `happy` em `acena` e `celebrate` em `comemora`;
- `happy` acena com o braço direito; o Pixel inteiro flutua devagar em todos os estados, e com "reduzir movimento" nada se move;
- `variant="head"` recorta só a cabeça da mesma caixa, sempre em `repouso` e sem aceno, para ficar ao lado de uma medalha;
- o `tier` segue na API, mas não muda mais o desenho; não há halo, grade, painel nem partícula.

Superfícies principais já padronizadas com hero compartilhado do mascote:

- `journey`
- `checkpoint`
- `review`
- `quiz` (summary/result state)

## Auth e sync remoto

O app já possui integração funcional com o `radiant-api` para:

- bootstrap de sessão persistida;
- refresh automático de access token expirado;
- login e cadastro por email/senha **só quando `EXPO_PUBLIC_ENABLE_REMOTE_SYNC=true` e há API configurada** — o build de produção não os exibe (removidos da tela em 2026-09-11; a 1.4 substitui conta própria por backup no iCloud, ver ADR 2026-09-14);
- logout com revogação de refresh token;
- fila local para sync posterior de:
  - `lesson_progress`;
  - `review_cards`.

A implementação atual também endurece o comportamento offline-first:

- startup com estados explícitos de loading, pronto e erro;
- timeout de API no cliente HTTP;
- fila local com retry/backoff, normalização de itens legados e flush idempotente;
- estudo local não bloqueado por falha remota durante review e progresso.

A superfície atual de homologação fica na tela `Progresso`, que expõe:

- status da API configurada;
- teste manual de `GET /health`;
- autenticação;
- quantidade de itens pendentes na fila;
- último erro de sync conhecido;
- flush manual da fila.

Em builds de produção, detalhes técnicos e telas de debug ficam restritos por flags de ambiente.

## App Store Operating System no app

O runtime do app já implementa uma camada operacional de App Store voltada a
retenção, reputação e monetização sem pressionar o usuário cedo demais.

Estado atual:

- o onboarding já registra `first_value_moment_reached`;
- `RatingPromptService` decide elegibilidade e registra
  `rating_prompt_eligible`, `rating_prompt_shown`, `rating_prompt_deferred` e
  `rating_prompt_blocked`;
- o paywall antigo (`PaywallService`, `UpgradeInterestService`) saiu em
  2026-11-10: nada o chamava, e a assinatura vive em `features/subscription`;
- `TelemetryDebugScreen` mostra o card `App Store Ops` e permite compartilhar um
  war room snapshot textual.

Arquivos principais:

- `src/services/RatingPromptService.ts`
- `src/features/telemetry/services/AppStoreOpsService.ts`
- `src/features/telemetry/screens/TelemetryDebugScreen.tsx`

## Release e EAS

Versões publicadas, aprovações e configuração externa são medições datadas no
[status canônico](../docs/STATUS.md). Não use snapshots arquivados como instrução
de release. A build local de QA e o binário distribuído têm proveniências
diferentes, identificadas no relatório correspondente.

Perfis principais em [`eas.json`](eas.json):

- `development`
- `development-simulator`
- `preview`
- `production`

Estado dos caminhos iOS:

- `development-simulator`: simulador sem assinatura de distribuição;
- `preview`: distribuição interna com o team Apple ativo;
- `production`: App Store/TestFlight. A versão efetivamente distribuída e sua
  proveniência estão no [STATUS](../docs/STATUS.md). Builds de produção usam
  checkout limpo; confira a worktree de release com `git worktree list`.

## Comandos

```bash
npm install
npm run start
npm run ios
npm run ios:v2
npm run ios:doctor
npm run ios:preflight
npm run android
npm run lint
npm run typecheck
npm run visual:qa
npm run quality
```

Para homologação iOS antes de build distribuível:

- `npm run ios:doctor` valida Xcode, `simctl`, resolução da config Expo e, quando
  o projeto iOS existe, igualdade de versão/buildNumber com `app.json`;
- `npm run ios:preflight` executa qualidade do app e o check do ambiente iOS em sequência;
- `npm run ios:v2` sobe o simulador com a combinação oficial de flags da Learning Road V2.

Se houver divergência no projeto iOS gerado, execute no Node 20:

```bash
node scripts/check-native-version.mjs
node scripts/check-native-version.mjs --sync
```

`--sync` altera somente `CFBundleShortVersionString` e `CFBundleVersion` no
Info.plist existente, preservando as demais customizações. Não regenerar o
projeto para corrigir esses campos. App/testes usam Node 20; a CLI Loop usa 24.

Para build Android local (usado no E2E de 2026-07-28, o primeiro do projeto):

- `CI=1 npx expo prebuild --platform android --no-install` gera `android/`.
  **O `--no-install` é obrigatório** — sem ele o prebuild roda o gerenciador de
  pacotes e mexe no `package-lock.json`, que é versionado.
- `./gradlew assembleRelease` dentro de `android/`, com as sete variáveis
  `EXPO_PUBLIC_*` do perfil `e2e-test` exportadas, produz um APK Release com o
  bundle JS embutido — sem dev client e sem Metro.
- A memória da JVM do Gradle vem do config plugin
  [`plugins/with-gradle-memory.js`](plugins/with-gradle-memory.js), registrado
  em `app.json`. O valor gerado por padrão pelo prebuild não basta: o KSP do
  `expo-updates` estoura o metaspace, e o Gradle **trava no shutdown sem
  imprimir a causa** — o sintoma é um build parado, não um erro. Como o
  `gradle.properties` é gerado, ajustá-lo à mão não sobrevive ao próximo
  prebuild; por isso o plugin. `expo-build-properties` não cobre este caso.
- Receita completa e resultado da suíte em
  [`docs/evidence/2026-07-28-android-e2e-first-run.md`](docs/evidence/2026-07-28-android-e2e-first-run.md).

Para release iOS em nuvem:

- build sem team Apple: `eas build --platform ios --profile development-simulator`
- build distribuível interno: `eas build --platform ios --profile preview`

Para o ritual operacional de App Store:

- `npm run app-store:ops-save` salva o snapshot exportado da tela de debug;
- `npm run app-store:ops-check` valida o artefato em modo advisory;
- `npm run app-store:ops-check:strict` transforma o snapshot em gate real.

## Variáveis de ambiente

Use `.env.example` como base:

```bash
cp .env.example .env
```

Variáveis esperadas:

- `EXPO_PUBLIC_APP_ENV`
- `EXPO_PUBLIC_APP_VERSION`
- `EXPO_PUBLIC_API_BASE_URL`
- `EXPO_PUBLIC_ENABLE_REMOTE_SYNC`
- `EXPO_PUBLIC_ENABLE_REMOTE_CONTENT_CATALOG`
- `EXPO_PUBLIC_ENABLE_CRASH_REPORTING`
- `EXPO_PUBLIC_SENTRY_DSN`
- `EXPO_PUBLIC_ENABLE_LEARNING_ROAD`
- `EXPO_PUBLIC_ENABLE_REVIEW` — kill switch do pedido de avaliação; padrão `true`, desligar com `false` num build ou OTA
- `EXPO_PUBLIC_ENABLE_DEV_TOOLS`
- `EXPO_PUBLIC_ENABLE_TELEMETRY_DEBUG_SCREEN`
- `EXPO_PUBLIC_ENABLE_BETA_GATE`
- `EXPO_PUBLIC_BETA_INVITE_CODE`
- `EXPO_PUBLIC_ENABLE_PUSH` — padrão `true`
- as seis chaves da 1.6, todas com padrão `false`: `EXPO_PUBLIC_ENABLE_RICH_FEEDBACK`,
  `EXPO_PUBLIC_ENABLE_LEAGUE`, `EXPO_PUBLIC_ENABLE_WIDGETS`,
  `EXPO_PUBLIC_ENABLE_PERSONALIZED_NOTIFICATIONS`, `EXPO_PUBLIC_ENABLE_DECORATIONS` e
  `EXPO_PUBLIC_ENABLE_CONVERSION_PROMPTS`
- `EXPO_PUBLIC_ENABLE_SPANISH`: padrão `false`. Ligada, aparelho em espanhol usa o app em `es`, e a unidade sem aula
  em `content-manifest/rtg-2026/aulas/es/` aparece em inglês. O nome sob o ícone, o pedido de notificação e o widget
  mudam na build (`plugins/with-spanish.js`), nunca por OTA

Com `EXPO_PUBLIC_ENABLE_REMOTE_SYNC=false`, o app continua operando apenas no modo local-first.
Com `EXPO_PUBLIC_ENABLE_REMOTE_CONTENT_CATALOG=false`, o runtime usa apenas o catálogo local.
Mesmo com o endpoint `/v1/content/catalog` já publicado, o override remoto deve permanecer desligado até a API expor o manifesto completo esperado pelo app.

Exemplo de configuração para homologação contra o VPS:

```dotenv
EXPO_PUBLIC_API_BASE_URL=https://api.radiant.ascendcreative.com.br
EXPO_PUBLIC_ENABLE_REMOTE_SYNC=true
EXPO_PUBLIC_ENABLE_CRASH_REPORTING=true
EXPO_PUBLIC_SENTRY_DSN=https://examplePublicKey@o0.ingest.sentry.io/0
```

Exemplo para reproduzir localmente a `HomeScreen` clássica (caminho de rollback):

```dotenv
EXPO_PUBLIC_ENABLE_LEARNING_ROAD=false
```

## Homologação iOS local da Learning Road V2

O fluxo oficial de homologação local da V2 é `local-first` e não depende de backend remoto.

### Pré-check

```bash
npm run ios:doctor
npm run quality
```

### Subir o app no simulador com a V2

```bash
npm run ios:v2
```

Esse comando força o modo de homologação local com:

- `EXPO_PUBLIC_ENABLE_LEARNING_ROAD=true`
- `EXPO_PUBLIC_ENABLE_REMOTE_SYNC=false`
- `EXPO_PUBLIC_ENABLE_BETA_GATE=false`
- `EXPO_PUBLIC_ENABLE_TELEMETRY_DEBUG_SCREEN=true`
- `EXPO_PUBLIC_ENABLE_DEV_TOOLS=true`

### Reset determinístico do estado local

Abra a aba `Progresso` e use o botão `Resetar estado local da V2`.

Esse reset limpa o estado local relevante para repetir o smoke:

- progresso da jornada;
- spaced repetition;
- daily goal;
- gamification;
- fila de sync;
- sessão local de auth;
- beta access;
- telemetry, heuristics e health score;
- onboarding.

### Smoke flow manual obrigatório

1. O app abre sem `Beta Gate`.
2. A rota inicial cai na `Journey Home`.
3. A seção `Trilhas disponíveis` mostra `Fundamentos`, `Tórax` e `Abdome`.
4. Tocar em uma trilha muda a trilha ativa e abre o próximo nó elegível.
5. Se a trilha não tiver próximo nó elegível, a `Journey Home` mostra o estado inline sem `Alert`.
6. O `Lesson Flow` avança sem travar.
7. O `Checkpoint` conclui e libera o próximo passo.
8. `Quiz` e `Review` continuam navegáveis dentro do chrome V2.
9. Fechar e reabrir o app preserva o progresso local por trilha.
10. A aba `Progresso` mostra `Sync remoto: desativado` sem erro operacional.

### Evidências mínimas

Capture pelo menos estas telas durante a homologação:

- `Journey Home`
- `Journey Home` com prateleira de trilhas
- `Journey Home` com estado inline de trilha sem próximo passo
- `Lesson Flow`
- `Checkpoint` concluído

## Release e distribuição

O app já possui scaffolding explícito para distribuição:

- [`eas.json`](eas.json) com perfis `development`, `preview` e `production`;
- perfil `development-simulator` para gerar build de iOS Simulator via EAS;
- identificadores mobile em [`app.json`](app.json):
  - iOS `com.ascendcreative.radiant`
  - Android `com.ascendcreative.radiant`
- workflow de qualidade em [`.github/workflows/radiant-app-quality.yml`](../.github/workflows/radiant-app-quality.yml).

### Soft launch iOS

- [`IOS_SOFT_LAUNCH_CHECKLIST.md`](docs/release/IOS_SOFT_LAUNCH_CHECKLIST.md)
- [`APP_STORE_METADATA.md`](docs/release/APP_STORE_METADATA.md)
- [`TESTFLIGHT_SMOKE.md`](docs/release/TESTFLIGHT_SMOKE.md)

Uso esperado dos perfis:

- `preview`: internal QA e validação de soft launch
- `production`: candidato de App Store só depois do checklist passar

Comandos principais:

```bash
eas build --platform ios --profile preview
eas build --platform ios --profile production
```

### Preflight local de iOS

Antes de homologar no simulador, rode:

```bash
npm run ios:doctor
```

O script valida:

- `xcode-select` apontando para o Xcode completo;
- disponibilidade de `xcodebuild`;
- disponibilidade de `simctl`;
- resolução do `app.json` via Expo.

Para gerar artefato de simulador no EAS, use o perfil `development-simulator`.

### Preflight de release

Antes de gerar build distribuível, rode:

```bash
npm run release:preflight
```

Esse preflight valida:

- Node.js 20.x;
- presença de `EXPO_PUBLIC_API_BASE_URL` quando o sync remoto estiver ativo;
- disponibilidade de `eas`;
- autenticação Expo via `eas login` ou `EXPO_TOKEN`;
- tooling Apple local via `npm run ios:doctor`.

A homologação local e seus limites estão no
[relatório de QA de 2026-10-14](../docs/evidence/2026-10-14-qa-remediacao.md).
Gates históricos de aparelho/VoiceOver não substituem validação do pacote
local atual. Versões e aprovações externas ficam no [STATUS](../docs/STATUS.md).

### Gate de comando central (repositório)

Para validar app + API em uma única rotina, rode no diretório raiz do monorepo:

```bash
cd "$(git rev-parse --show-toplevel)"
bash scripts/launch-war-room.sh
```

Essa rotina é diagnóstico auxiliar. Para o gate do app, use
`EXPO_NO_DOTENV=1 npm run quality` no Node 20; o comando é governado por
[CI](../.github/workflows/radiant-app-quality.yml). O Loop executa os validadores
configurados do monorepo. Resultados e data da execução ficam no STATUS.

## Estado do projeto

O [STATUS](../docs/STATUS.md) distingue o produto distribuído dos pacotes locais
ainda em validação, integração ou preparação para release.

Prioridades imediatas (lista de 2026-09; as de hoje estão no STATUS e na
[FILA](../docs/FILA.md)):

- (concluído em 2026-09-14) a App Review da `1.3.1` foi aprovada com a build `(11)` e a versão liberada;
- no Android, alcançar 12 opt-ins e completar os 14 dias do teste fechado;
- resolver os direitos do primeiro lote de mídia antes dos jogos visuais da
  Task 10;
- antes da Task 12, tornar explícita a guarda de ativação do agendador por
  competência;
- varrer o padrão `jest.spyOn` sobre mocks oficiais nas demais suítes;
- manter API, auth e sync fora do caminho distribuído enquanto a implantação da
  estratégia de catálogo remoto não acontecer.

## Documentação

- mapa e precedência: [`../docs/README.md`](../docs/README.md)
- PRD: [`../docs/PRD.md`](../docs/PRD.md)
- arquitetura vigente: [`../docs/ARCHITECTURE_STATE.md`](../docs/ARCHITECTURE_STATE.md)
- fluxo do cliente: [`../docs/CLIENT_FLOW.md`](../docs/CLIENT_FLOW.md)
- status canônico: [`../docs/STATUS.md`](../docs/STATUS.md)
- roadmap ativo: [`../docs/plans/2026-07-27-radiant-launch-roadmap.md`](../docs/plans/2026-07-27-radiant-launch-roadmap.md)
- checklist de release: [`../docs/release/CHECKLIST_RELEASE_V1.3.md`](../docs/release/CHECKLIST_RELEASE_V1.3.md)
- acessibilidade: [`docs/ACCESSIBILITY_QA_V1.md`](docs/ACCESSIBILITY_QA_V1.md)
- E2E local-first: [`docs/E2E_RUNBOOK.md`](docs/E2E_RUNBOOK.md)
- evidências datadas: [`docs/evidence/README.md`](docs/evidence/README.md)
