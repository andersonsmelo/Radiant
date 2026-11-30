# Contrato de telemetria e privacidade — Radiant

> Insumo direto dos **privacy labels** (App Store) e do **data safety** (Google
> Play), e da [política de privacidade](politica-de-privacidade.md). Descreve o
> que o app pode registrar, o que é **proibido** registrar, e como isso é
> **imposto por teste** e **higienizado** antes de qualquer envio remoto.

**Última atualização:** 2026-11-29

## 1. Estado atual (verificado no código)

- A telemetria de uso fica **apenas no dispositivo** (`AsyncStorage`, chaves
  `telemetry.*.v1`). **Nenhum adaptador de product analytics é registrado** — é
  isso, e não uma flag, que impede o envio: nenhum evento vai a um servidor de
  analytics. A trava é o `telemetry-privacy-contract.test.ts`, que lê a AST e
  reprova qualquer chamada de produção a `registerProductAnalyticsAdapter`.
  *(Até 2026-09-23 este item citava `ENABLE_PRODUCT_ANALYTICS=false`; a flag não
  tinha leitor em código nenhum e foi apagada.)*
- **Convites de assinatura e funil local (`ConversionService`, F8 — 1.6):**
  ativo em `production` (`ENABLE_CONVERSION_PROMPTS="true"`). Persiste apenas em
  `AsyncStorage` (`STORAGE_KEYS.CONVERSION`) o dia local do último convite
  (`lastInviteDay`), o carimbo da amostra única de 30 minutos (`sampleTakenAt`)
  e contadores inteiros dos seis eventos fechados do tipo `FunnelEvent`
  (`invite_seen_hearts_empty`, `invite_seen_unit_complete`, `screen_opened`,
  `purchase_started`, `purchase_completed`, `sample_taken`). Nenhum valor sai do
  aparelho nem é encaminhado a analytics ou Sentry.
- **Liga semanal no Game Center (`radiant-gamecenter`, F4 — 1.6):** ativo em
  `production` no iOS (`EXPO_PUBLIC_ENABLE_LEAGUE="true"`), **opcional** para o
  usuário. Quando o aluno entra no Game Center da Apple, o app envia à Apple
  apenas o total semanal de XP para o placar recorrente
  `radiant.liga.semanal.xp`. O módulo nativo
  (`radiant-app/modules/radiant-gamecenter/ios/RadiantGameCenterModule.swift`)
  utiliza somente o identificador escopado `GKLocalPlayer.local.gamePlayerID`
  (não o `playerID` legado) e expõe à camada JS apenas `rank`, `score`, `alias`
  e `isLocalPlayer` (e a aba "Amigos" somente com permissão explícita do iOS).
  Nenhum dado do Game Center é copiado ou enviado a servidor próprio do Radiant.
- O **único** caminho pelo qual uma propriedade de evento de telemetria pode
  sair do device é o **relatório de falhas (Sentry)**, que transforma cada
  evento em um breadcrumb. O Sentry está **desligado no perfil `production`**: o
  portão exige `SENTRY_DSN` **e** `EXPO_PUBLIC_ENABLE_CRASH_REPORTING`, e nenhum
  dos dois é ativado em produção. Usa `sendDefaultPii=false` e
  `tracesSampleRate=0`.
- Portanto, na build distribuída hoje, **nenhuma propriedade de telemetria ou do
  funil de convites sai do dispositivo**. Este contrato governa o comportamento
  correto para quando o relatório de falhas for habilitado (ex.: monitoramento
  crash-free no beta) e delimita a fronteira do Game Center.

## 2. Allowlist de eventos

O **nome** de todo evento é restrito, em tempo de compilação, ao tipo
`TelemetryEventName` em
[`src/features/telemetry/telemetry.types.ts`](../../radiant-app/src/features/telemetry/telemetry.types.ts).
`TelemetryService.track(name, props)` só aceita nomes desse union — um nome novo
exige adicioná-lo ao tipo, o que torna a allowlist a fonte única e revisável.

Domínios de eventos hoje emitidos: ciclo de vida (`app_open`, `bootstrap_*`),
navegação (`screen_view`), aprendizado (`review_*`, `xp_awarded`,
`journey_track_selected`), onboarding (`onboarding_*`, `first_value_moment_reached`),
autenticação (`auth_*`), catálogo (`catalog_*`), sincronização (`sync_*`),
notificações (`push_*`), avaliação na loja (`rating_prompt_*`) e monetização
(`paywall_*`). Autenticação, sync, catálogo remoto e paywall correspondem a
recursos hoje **inativos** (sem API configurada / flags desligadas).

> **Correção datada de 2026-08-03 — `app_open` esteve declarado aqui sem ser
> emitido.** Este parágrafo afirmava o evento entre os "hoje emitidos", e a
> afirmação era falsa: o único ponto de emissão vivia na home legada
> (`HomeScreen`), que deixou de ser alcançável quando a Learning Road passou a
> ser a home oficial — `(tabs)/index.tsx` só renderiza a legada com
> `ENABLE_LEARNING_ROAD=false`, e nenhum perfil do `eas.json` declara isso.
> Nenhuma build emitiu `app_open` nessa janela. O evento voltou a ser emitido
> nesta data, agora pelo hook `useAppOpenLifecycle`, que ambas as homes
> consomem — a legada inclusive, para que desligar o kill switch não mova a
> responsabilidade de lugar outra vez.
>
> O que isso significa para o contrato com o titular dos dados: **menos** dado
> foi coletado do que este documento anunciava, nunca mais. Nenhuma promessa de
> minimização foi violada; a divergência era de completude, no sentido seguro.
> A janela não é datável com precisão porque o histórico do repositório está
> espremido no commit `847a12d`, que traz a troca de home e o ponto de emissão
> juntos.

## 3. Proibições de propriedades

As propriedades (`props`) de um evento só podem ser **enums/literais, contagens,
booleanos, durações e identificadores gerados pelo app**. É **proibido** passar:

- **PII**: nome, e-mail, telefone, CPF/documento, endereço.
- **Credenciais**: senha, token, secret, chave de API.
- **Conteúdo clínico ou livre**: texto de resposta de quiz, conteúdo de lição,
  dado de paciente, ou qualquer texto livre não auditável.

A lista de padrões de chave proibidos vive em
[`sanitizeTelemetryProps.ts`](../../radiant-app/src/features/telemetry/sanitizeTelemetryProps.ts)
(`PROHIBITED_KEY_PATTERNS`).

### Exceções revisadas

Chaves que casam com um padrão proibido por substring mas foram **auditadas** como
seguras ficam em `REVIEWED_SAFE_KEYS`, cada uma com justificativa. Hoje há uma:
`tokenPreviewAvailable` — um **booleano** que indica se um token de reset existe,
nunca o valor do token. Adicionar uma exceção é uma decisão explícita e rastreável.

## 4. Imposição (duas camadas)

1. **Prevenção — teste de contrato** que falha o build:
   [`telemetry-privacy-contract.test.ts`](../../radiant-app/src/features/telemetry/telemetry-privacy-contract.test.ts)
   varre todas as chamadas `TelemetryService.track(...)` do `src` e falha se
   qualquer chave de propriedade for proibida (respeitando as exceções revisadas).
   Roda no `npm test` / gate `app-test`, então nenhuma nova sessão consegue
   introduzir uma chave proibida sem quebrar o gate.
2. **Defesa em profundidade — scrub no Sentry**: o
   [adapter do Sentry](../../radiant-app/src/features/telemetry/adapters/SentryCrashReportingAdapter.ts)
   passa toda `data` de breadcrumb e todo `context` de captura por
   `sanitizeTelemetryProps`, que **remove chaves proibidas** e **descarta objetos e
   arrays aninhados** (risco de texto livre), mantendo só escalares seguros. O
   identificador de usuário enviado ao Sentry é apenas um `id` (sem e-mail), e
   `sendDefaultPii` fica desligado.

## 5. Mapeamento para as fichas das lojas

Com a configuração atual (Sentry desligado, sem analytics remoto, sem sync,
`ConversionService` 100% local):

- **App Store — Privacy labels:** *Data Not Collected* pelo app. A entrega de
  atualizações via Expo processa metadados técnicos de infraestrutura; o funil
  de convites (`ConversionService`) fica integralmente em `AsyncStorage` local;
  e o Game Center (1.6) opera pela camada first-party do GameKit da Apple com
  `gamePlayerID` escopado, sem servidor próprio do Radiant. **Ressalva
  obrigatória antes de cada envio (EUA-B10):** confirmar no questionário vivo do
  App Store Connect se a Apple exige declarar **User Content → Gameplay
  Content** (*não vinculado à identidade* e *sem rastreamento*) por causa do
  placar opcional do Game Center.
- **Google Play — Data safety:** nenhum dado coletado ou compartilhado (Game
  Center e StoreKit não existem no Android).

Quando o **relatório de falhas (Sentry)** for habilitado:

- **App Store:** declarar **Diagnostics → Crash Data**, *não vinculado à
  identidade* e *não usado para rastreamento (tracking)*.
- **Google Play:** declarar **App info and performance → Crash logs**, coletados,
  não compartilhados, com trânsito criptografado; opcional para o usuário na
  medida em que o recurso puder ser desligado.

Se autenticação/sync forem ativados no futuro (ADR da API), este contrato e as
fichas precisam ser revistos para cobrir e-mail e progresso sincronizado.

## 6. Como evoluir com segurança

- **Novo evento:** adicione o nome a `TelemetryEventName`. Sem isso, `track` não
  compila.
- **Nova propriedade:** garanta que a chave e o valor sejam benignos (enum,
  contagem, booleano, duração, id). Se a chave casar com um padrão proibido mas
  for comprovadamente segura, adicione-a a `REVIEWED_SAFE_KEYS` com justificativa.
- **Nunca** passe texto livre, resposta de usuário, conteúdo clínico ou PII — o
  teste de contrato falha e o scrub removeria de qualquer forma.
