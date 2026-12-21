# INT-B2 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — A política de privacidade em inglês foi ampliada para leitores de qualquer país (mantendo tudo o que vale para os EUA), as duas páginas de suporte (`en-US` e `pt-BR`) foram alinhadas ao app atual incluindo o Backup no iCloud, o documento de questionários por região confirmou em fonte primária da Apple o prazo **`2027-01-12`**, as palavras-chave sugeridas (`93/100` e `96/100`) foram entregues sem editar a ficha e a omissão do Reino Unido na matriz da `INT-B1` foi corrigida. **Para liberar a Onda 1 no mundo real, falta apenas o dono aprovar e publicar os três HTMLs listados abaixo** (nada foi publicado nem alterado no App Store Connect).
- **Branch e PR:** `int/b2-paginas-legais-internacionais` (criada a partir de `origin/main` em `976c5fba` com `--no-track`; PR contra `main` aberta após o fechamento do run e o push).
- **Run do Loop:** `run-1797866614360-8c63cc0d` (worktree `../Radiant-int-b2`, 12 arquivos declarados em `docs/`; validação e fechamento via `node scripts/loop/fechar.mjs run-1797866614360-8c63cc0d` sob `caffeinate -i`, com resultado completo relatado na PR e na resposta final).

> **Aviso obrigatório:** os documentos produzidos nesta task **não constituem parecer jurídico** e não substituem revisão por advogado licenciado em cada jurisdição.

---

## Feito

1. **Política de privacidade em inglês para leitores de qualquer país** (`docs/legal/eua/publicacao/privacy-policy-en-US.md` e `.html`, atualizada em `2026-12-21`):
   - Removida a frase *"This Policy applies to users in the United States."* (antiga linha 18) e substituída por escopo global para qualquer país ou região onde o `RadTech Daily` seja disponibilizado na App Store.
   - Mantidas integralmente todas as divulgações aplicáveis aos EUA (CalOPPA / *Do Not Track*, CCPA/CPRA, Texas TDPSA, COPPA e *Declared Age Range*).
   - Acrescentados todos os pontos da Seção 5 da matriz (`matriz-de-conformidade.md`):
     - identificação explícita do **responsável pela proteção de dados / controlador** (`Anderson Melo`, desenvolvedor pessoa física no Brasil) e canal de contato e reclamações (`anderson.smelo94@gmail.com`) — atende Quebec Lei 25, PIPEDA, UK GDPR, EU GDPR e NZ Privacy Act;
     - **idade mínima de consentimento digital por região** (`< 13` COPPA, `14` em Quebec/Canadá, `16` na Irlanda/UE e até `18` onde a lei local equipara menores de 18 anos a crianças);
     - **bases legais** (incluindo Art. 6(1)(b), (c) e (f) do UK GDPR e EU GDPR para e-mails de suporte voluntários), declaração de ausência de coleta indireta (NZ IPP 3A), profiling ou decisão automatizada, e reforço de que o app é estritamente educacional e **não é prestador de serviço de saúde** (Austrália Privacy Act 1988);
     - **direitos do titular** (acesso, retificação, exclusão, restrição, oposição, portabilidade e revogação de consentimento) e direito de reclamação direta e perante as autoridades supervisoras — destacando expressamente o **ICO** do Reino Unido (`https://ico.org.uk/`) e a **DPC** da Irlanda (`https://www.dataprotection.ie/`), além de referência a OPC/CAI (Canadá/Quebec), OPC (Nova Zelândia) e NPC (Filipinas);
     - aviso de processamento internacional fora do estado, província (incluindo Quebec/Canadá) ou país.
   - Nada foi alterado no comportamento do app; nenhuma frase diz "sem reembolso" ou promete recurso inexistente.

2. **Páginas de suporte em inglês e em português alinhadas ao app atual (`1.8.0`)**:
   - **Inglês** (`docs/legal/eua/publicacao/support-page-en-US.md` e `.html`, `2026-12-21`): inclui **Backup no iCloud** opcional na lista de recursos que usam internet, detalha que o backup começa desligado e que desligar o interruptor não apaga a cópia já gravada no iCloud, cita 40 unidades / 253 lições, 5 vidas que regeneram a cada 30 minutos, amostra única de 30 minutos sem conversão, cancelamento/restauração, reembolso via Apple (`https://reportaproblem.apple.com`) sem limitar direitos estatutários do consumidor (zero "no refunds"), lembretes locais, Liga da semana (Game Center), acessibilidade, créditos/licenças e aviso educacional ampliado.
   - **Português** (`docs/legal/pagina-de-suporte.md`, `.html` e atualização sincronizada em `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`, `2026-12-21`): atualizada da versão `2026-10-19` do repositório (e `2026-07-29` no ar, confirmado via `curl` em `2026-12-21`) para alinhar 100% ao app atual, incluindo o **Backup no iCloud** opcional no iPhone (CloudKit privado, desligar não apaga a cópia no iCloud, troca de iPhone e limpeza nos Ajustes do iOS), assinatura `Radiant Ilimitado`, amostra única de 30 minutos, cancelamento/restauração, reembolso pela Apple sem limitar direitos legais do consumidor, Liga da semana (Game Center), acessibilidade, créditos das imagens e licenças (Sora SIL OFL 1.1), mantendo as orientações de Android onde aplicáveis.

3. **Questionários de loja por região, prazo oficial da Apple e nota interna do UK Children's Code** (`docs/legal/internacional/questionarios-e-classificacao-por-regiao.md`):
   - **Prazo da Apple conferido em fonte primária em `2026-12-21`:** o prazo oficial para responder às duas perguntas novas (`Shared Location` e `Dating and Relationships`, ambas **`Não`**) é **`2027-01-12` (`January 12, 2027`)**, confirmado diretamente em [Apple Developer News (`yxkh08us`, publicado em `2026-11-02`, HTTP 200)](https://developer.apple.com/news/?id=yxkh08us). A data `2027-01-15` em `docs/STATUS.md` está três dias após o prazo real da Apple.
   - Questionário completo de classificação etária (`13+` global / `A12` Brasil), sobreposições regionais nos 12 países (confirmando que Austrália `Games`/loot boxes, fim do `15+` em junho/2026, bloqueio `18+` e *Regulated Medical Device* em EEA/UK/US não disparam para o Radiant), questionários globais (`Data Not Collected`, Content Rights, Export Compliance), DSA (bloqueador da Onda 2 — I5) e formulários fiscais.
   - Nota interna curta de avaliação do **UK Children's Code** (prevista na Seção 5 da matriz).

4. **Sugestão de palavras-chave em inglês (`≤ 100` caracteres)** (`docs/legal/internacional/palavras-chave-en-US-sugestao.md`), partindo da ficha atual em `docs/store/textos-loja-en-US.md` sem editá-la:
   - **Opção A (recomendada, `93/100` chars):** `radiographer,medical,imaging,radiology,x-ray,positioning,anatomy,ct,mri,ultrasound,alara,quiz`
   - **Opção B (alternativa com foco extra em UK/AU/IE da `INT-C1`, `96/100` chars):** `radiographer,medical,imaging,diagnostic,radiology,x-ray,positioning,anatomy,ct,mri,revision,quiz`
   - Ambas cobrem `radiographer` e `medical imaging`, têm zero espaços, zero sobreposição com `RadTech Daily` + `Radiography Study & Review` e zero marcas de terceiros.

5. **Correção pendente da `INT-B1` na matriz** (`docs/legal/internacional/matriz-de-conformidade.md`):
   - Corrigida a linha do **Reino Unido (`gb`)** na Seção 2.7.2 para incluir **`Radiant Radiology Patient`** (`id=6450561634`, Medical, The Trustee for Radiant Imaging Solutions (Pimpama) Unit Trust) e **`Radiant Notes eLibrary`** (`id=6754548485`, Medical, Rafi Ullah), reconferidos em `2026-12-21` via `itunes.apple.com/search` e `lookup?id=6450561634&country=gb`.
   - Atualizada também a contagem na Seção 5 (`7` de 12 países nos 25 primeiros de `term=Radiant`, incluindo GB, e presente via `lookup` nos 12 países) e alinhado o prazo Apple para **`2027-01-12`** confirmado na fonte primária.

---

### Tabela obrigatória — Sustentação no código de cada afirmação da política em inglês (`privacy-policy-en-US.md`)

Todos os caminhos abaixo são relativos à raiz do repositório (`radiant-app/` ou `content-manifest/`), conferidos diretamente no commit base `976c5fba` em `2026-12-21`.

| # | Afirmação na política (`privacy-policy-en-US.md`) | Seção | Arquivo e linha que a sustenta |
| ---: | --- | :---: | --- |
| 1 | App local-first, sem conta obrigatória e sem sincronização com servidor nosso (`REMOTE_SYNC=false`, sem `API_BASE_URL` em produção) | §§ 1, 2, 4, 5 | `radiant-app/eas.json:78-94` (`EXPO_PUBLIC_ENABLE_REMOTE_SYNC: "false"`, ausência de `EXPO_PUBLIC_API_BASE_URL`); `radiant-app/src/config.ts:17-18` |
| 2 | Currículo de 40 unidades (253 aulas) com progresso, quizzes, revisões espaçadas, checkpoints e histórico de tentativas salvos localmente no aparelho | § 3 | `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` unidades, `253` aulas); `radiant-app/src/constants/storageKeys.ts:9,17-21,25,32` (`JOURNEY_PROGRESS`, `LEARNING_ATTEMPTS`, `LEARNING_EVIDENCE`, `ITEM_REVIEW`, `ASSESSMENT_ATTEMPTS`, `SPACED_REPETITION_SCHEDULE`) |
| 3 | Mecânicas e preferências locais: XP, sequência, 5 vidas (`Hearts`), conquistas, decorações de perfil, meta diária e sons/vibração | § 3 | `radiant-app/src/constants/storageKeys.ts:23,30-31,36,38-40,43` (`HEARTS`, `DAILY_GOAL`, `FEEDBACK_PREFERENCES`, `STREAK_FREEZE`, `DAILY_MISSIONS`, `UNIT_CELEBRATIONS`, `DECORATIONS`); `radiant-app/src/features/hearts/HeartsService.ts:3-4` (`MAX_HEARTS = 5`, `REFILL_MIN = 30`) |
| 4 | Diagnósticos locais e contadores de funil (incluindo amostra única de 30 minutos) ficam só no aparelho; nenhum SDK remoto de product analytics ativo | § 3 | `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,37-38,48-54` (`0` chamadores de `registerProductAnalyticsAdapter` em `src/` fora de testes, guardado por `radiant-app/src/features/telemetry/telemetry-privacy-contract.test.ts`); `radiant-app/src/features/conversion/ConversionService.ts:12,23-29,91-96,171` (`SAMPLE_MINUTES = 30`, `STORAGE_KEYS.CONVERSION`) |
| 5 | Lembretes de estudo 100% locais; não registra push token nem envia push de servidor | § 3 | `radiant-app/src/features/push/services/PushService.ts:320` e `radiant-app/src/features/push/personalized/scheduleReminder.ts:56` (`scheduleNotificationAsync`); `0` ocorrências de `getExpoPushTokenAsync` ou `getDevicePushTokenAsync` em `radiant-app/src/`; `radiant-app/src/constants/storageKeys.ts:42` |
| 6 | Backup no iCloud opcional, começa desligado, grava apenas progresso (nós concluídos, agenda de revisão, XP, sequência, recarga de vidas e decorações) no banco **privado** do iCloud do usuário via CloudKit (`iCloud.com.ascendcreative.radiant`), inacessível ao desenvolvedor; desligar interrompe novos backups sem apagar o progresso local nem apagar a cópia remota | § 3 | `radiant-app/app.json:17-22` (container e serviço `CloudKit`); `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167` (`ICloudBackupCard`); `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188` (`enabled: false`, `setEnabled`, `marcarOptOutRemoto`); `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51` (`container.privateCloudDatabase`) |
| 7 | Backup geral do aparelho pela Apple pode incluir o armazenamento local do app | § 3 | `radiant-app/app.json:27` (`RCTAsyncStorageExcludeFromBackup: false`) |
| 8 | Não coleta localização, contatos, fotos, câmera, microfone, IDFA/rastreamento, anúncios nem dados pessoais de saúde do usuário | §§ 1, 4, 6 | `radiant-app/package.json:50-97` (ausência de SDKs de anúncios, ATT/IDFA, localização, contatos, câmera, microfone ou fotos); `radiant-app/app.json:25-29` (`infoPlist` declara apenas `NSUserNotificationUsageDescription`); `radiant-app/src/constants/storageKeys.ts:8-45` (zero campo clínico/saúde do usuário) |
| 9 | Atualizações OTA via Expo Updates (`u.expo.dev`) | § 5.1 | `radiant-app/app.json:94-96` (`updates.url: "https://u.expo.dev/9c56e062-b004-4c54-b646-8b9e90770103"`); `radiant-app/package.json:77` (`expo-updates`) |
| 10 | Assinatura `RadTech Daily Unlimited` via Apple StoreKit 2; o app lê apenas status de direito anônimo (sem cartão, e-mail da Conta Apple, endereço ou ID de transação cruzando a ponte JS) | § 5.2 | `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,74-152,204-221` (retorna apenas `productId`, `verified`, `expirationDate`, `revocationDate`, `willAutoRenew`) |
| 11 | Liga semanal opcional via Apple Game Center (`radiant.liga.semanal.xp`); usa `gamePlayerID` escopado só no nativo, exibe apenas apelido (`alias`), posição e pontuação, inclusive na aba Amigos com permissão do iOS | § 5.3 | `radiant-app/eas.json:91` (`EXPO_PUBLIC_ENABLE_LEAGUE: "true"`); `radiant-app/src/config.ts:51,54`; `radiant-app/modules/radiant-gamecenter/ios/RadiantGameCenterModule.swift:12-14,59-77,101-113,192-199` (`GKLocalPlayer.local.gamePlayerID`, `rank`, `score`, `alias`, `isLocalPlayer`, `.friendsOnly`) |
| 12 | Crash reporting (Sentry) com `sendDefaultPii: false`, `tracesSampleRate: 0`, limpeza de `user`, `server_name`, `device.name` e breadcrumbs `console`/`xhr`/`fetch`, e **desligado** no build de produção atual | § 5.4 | `radiant-app/src/config.ts:23-24` (`SENTRY_DSN` vazio e `ENABLE_CRASH_REPORTING` default `false`); `radiant-app/eas.json:78-94` (não ativa nenhuma das duas variáveis em `production`); `radiant-app/src/features/telemetry/bootstrap.ts:9-11,32-39,48,66-78,88-90` |
| 13 | Pedido nativo de avaliação da App Store sem pré-filtro nem recompensa | § 5.5 | `radiant-app/src/services/RatingPromptService.ts:2,73,93-108` (`StoreReview.requestReview()`) |
| 14 | Faixa etária declarada da Apple (`DeclaredAgeRange`, iOS 26.2+): só pergunta quando `isEligibleForAgeFeatures == true`, recebe apenas faixa (`lowerBound`/`upperBound`), mantém só em memória (não grava, não envia) e nunca bloqueia conteúdo | § 7 | `radiant-app/app.json:23` (`com.apple.developer.declared-age-range: true`); `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:17-36`; `radiant-app/src/app/_layout.tsx:169-171` |
| 15 | Links legais do app abrem as URLs oficiais de privacidade, suporte e contrato padrão da Apple por idioma | §§ 2, 11 | `radiant-app/src/config/legal.ts:3-17` (`pt-BR` → `/radiant/privacidade/`, `/radiant/suporte/`; `en-US` → `/radtech-daily/en/privacy/`, `/radtech-daily/en/support/`; termos → Apple Standard EULA) |

---

### Lista exata de arquivos que o dono precisa publicar e em que endereço

Nenhuma página foi publicada nesta task. Após aprovar os textos, o dono precisa subir estes **3 arquivos HTML** para o host `sd-hostgator`:

| # | Arquivo pronto no repositório | Destino no servidor (`sd-hostgator`) | URL pública final | SHA-256 local (`2026-12-21`) | Motivo |
| ---: | --- | --- | --- | --- | --- |
| 1 | `docs/legal/eua/publicacao/privacy-policy-en-US.html` | `public_html/radtech-daily/en/privacy/index.html` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `99aa9481e090c8a60c06d506c524748002fe394ba0b383dbc76f7c00e2a264d8` | **Condição da Onda 1:** remove limitação aos EUA e acrescenta idade por região, responsável/contato, direitos e autoridades ICO (UK) e DPC (IE). |
| 2 | `docs/legal/eua/publicacao/support-page-en-US.html` | `public_html/radtech-daily/en/support/index.html` | `https://saudediagnostica.com/radtech-daily/en/support/` | `df7e228bafb1c23cba6b714f4410a74e104936fe3066a85c8412f2138d6ebdfd` | Alinha suporte em inglês ao Backup no iCloud (incl. uso de rede e exclusão) e direitos estatutários de reembolso. |
| 3 | `docs/legal/pagina-de-suporte.html` | `public_html/radiant/suporte/index.html` | `https://saudediagnostica.com/radiant/suporte/` | `d56341df53a962c9dbbe7572d3d8633720bef0dfc0a4babbdeda96a8a6ee0d6b` | Substitui a página antiga de `2026-07-29` no ar (achado L3 da `INT-A1`), incluindo Backup no iCloud, Radiant Ilimitado, Liga da semana e créditos/licenças. |

*(A política de privacidade em português `docs/legal/politica-de-privacidade.html`, SHA-256 `9f04d3120aa2d9d6f8e6c6e2a486ab183bc4dbd2ca2452ea374ecbdc1b011282`, já foi publicada em `2026-12-19` e **não** precisa ser republicada para a Onda 1.)*

---

## Arquivos alterados

- `docs/legal/internacional/matriz-de-conformidade.md` (editado — correção do Reino Unido na Seção 2.7.2 + contagem na Seção 5 + prazo Apple `2027-01-12` confirmado)
- `docs/legal/eua/publicacao/privacy-policy-en-US.md` (editado — política em inglês para qualquer país)
- `docs/legal/eua/publicacao/privacy-policy-en-US.html` (editado — HTML pronto para publicação)
- `docs/legal/eua/publicacao/support-page-en-US.md` (editado — suporte em inglês alinhado ao app atual e Backup no iCloud)
- `docs/legal/eua/publicacao/support-page-en-US.html` (editado — HTML pronto para publicação)
- `docs/legal/eua/publicacao/README.md` (editado — novos SHA-256 e estado pendente de republicação)
- `docs/legal/pagina-de-suporte.md` (editado — suporte em português alinhado ao app atual e Backup no iCloud)
- `docs/legal/pagina-de-suporte.html` (editado — HTML pronto para publicação)
- `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md` (editado — nota de atualização, SHA-256 e HTML embutido do Arquivo 2 sincronizados com `pagina-de-suporte.html`)
- `docs/legal/internacional/questionarios-e-classificacao-por-regiao.md` (criado — questionários de loja por região, prazo Apple `2027-01-12` e nota interna do UK Children's Code)
- `docs/legal/internacional/palavras-chave-en-US-sugestao.md` (criado — sugestão de keywords `≤ 100` caracteres sem editar a ficha)
- `docs/handoff/abertura-internacional/INT-B2-retorno.md` (criado — este retorno)

## Documentação atualizada

- Apenas os 12 arquivos acima em `docs/legal/` e `docs/handoff/abertura-internacional/`, respeitando integralmente os limites da task (zero alterações em `radiant-app/`, `docs/store/textos-loja-en-US.md`, `docs/plans/`, `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` ou `docs/store/ROTEIRO_ABERTURA_PAISES.md`).

## Verificação (comando e resultado, com números)

- **Fonte primária da Apple para o prazo de classificação etária (`2026-12-21`):**
  - `GET https://developer.apple.com/news/?id=yxkh08us` → **HTTP 200** — confirmado prazo **`January 12, 2027`** (`2027-01-12`) para `Shared Location` e `Dating and Relationships`.
  - `GET https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/` → **HTTP 200** — confirmadas definições vigentes de todos os descritores e sobreposições regionais (Austrália, Brasil, Coreia do Sul, França, Vietnã).
  - `GET https://developer.apple.com/news/?id=nyqbfz1y` (`Regulated Medical Device`), `yrrb45pw` (Austrália/Vietnã), `f5zj08ey` (bloqueio `18+` e Declared Age Range), `tlur8uvi` (`Social Media`) → **HTTP 200** em todas.
- **Reconferência da App Store do Reino Unido (`2026-12-21`):**
  - `GET https://itunes.apple.com/lookup?id=6450561634&country=gb` → **HTTP 200**, `count: 1` (`Radiant Radiology Patient`, Medical).
  - `GET https://itunes.apple.com/search?term=Radiant&country=gb&entity=software&limit=25` → **HTTP 200**, `count: 22` — inclui `Radiant Radiology Patient` (`id=6450561634`, Medical) e `Radiant Notes eLibrary` (`id=6754548485`, Medical), além de `Radiant: Speaking Challenges` (`id=6751936053`, Education).
  - `GET https://itunes.apple.com/lookup?id=6450561634&country=<cc>` nos 12 países → **12/12 `count=1`**.
- **Conferência da página de suporte `pt-BR` no ar (`2026-12-21`):**
  - `curl -sS https://saudediagnostica.com/radiant/suporte/` → confirmou que a versão publicada ainda exibía `Última atualização: 29 de julho de 2026`.
- **Conferência de código (`radiant-app/` e `content-manifest/` em `976c5fba`):**
  - Contagem en-US e pt-BR (`content-manifest/rtg-2026/aulas/`): `en-US: 40 unidades / 253 aulas`, `pt-BR: 40 unidades / 253 aulas`.
  - `registerProductAnalyticsAdapter` em `radiant-app/src/` fora de testes: apenas a própria definição (`TelemetryService.ts:21`, `0` registros).
  - `getExpoPushTokenAsync` / `getDevicePushTokenAsync` / IDFA / location / contacts / camera em `radiant-app/src/` e `package.json`: `0` ocorrências.
- **Conferência das palavras-chave sugeridas (script Python em `palavras-chave-en-US-sugestao.md`):**
  - Opção A: **`93/100`** caracteres, `spaces=False`, `overlap=[]`, `dups=[]`, `forbidden=[]`, `radiographer=True`, `medical+imaging=True`.
  - Opção B: **`96/100`** caracteres, `spaces=False`, `overlap=[]`, `dups=[]`, `forbidden=[]`, `radiographer=True`, `medical+imaging=True`.
- **Conferência dos textos legais (ausência de restrição aos EUA, marcadores ou "sem reembolso"):**
  - `grep` em `privacy-policy-en-US.md/.html`, `support-page-en-US.md/.html` e `pagina-de-suporte.md/.html`: `0` ocorrências de `applies to users in the United States`, `no refunds`, `all sales final`, `sem reembolso`, `[SELLER NAME]` ou caminho absoluto local de máquina.
- **Checksums SHA-256 (`shasum -a 256`):** conferidos e registrados na tabela de publicação acima, em `docs/legal/eua/publicacao/README.md` e em `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`.
- **Validação completa do Loop (`node scripts/loop/fechar.mjs run-1797866614360-8c63cc0d` sob `caffeinate -i`):** executada logo após a escrita deste arquivo, com resultado completo e contagem dos validadores relatados na PR e na resposta final.

## Problemas encontrados

- **Divergência de prazo da Apple (`2027-01-12` vs `2027-01-15`):** o comunicado primário da Apple (`developer.apple.com/news/?id=yxkh08us`) confirma **`2027-01-12`** — portanto `docs/STATUS.md` (linha 1226) cita uma data 3 dias após o prazo oficial. Como `docs/STATUS.md` está fora do escopo desta task, a correção fica sinalizada ao controlador.
- **Nuance no descritor `Age Assurance` do App Store Connect:** a página atual da Apple (`age-ratings-values-and-definitions`, lida em `2026-12-21`) lista `declared age range API` sob `Age Assurance` (`In-App Controls`, faixa `4+`). Como o Radiant passou a integrar `DeclaredAgeRange` em `2026-12-17` sem restringir conteúdo, essa escolha foi destacada para conferência do dono ao reabrir o questionário (sem impacto na classificação `13+`).
- **Omissão da `INT-B1` no Reino Unido:** `Radiant Radiology Patient` (`id=6450561634`) aparece de fato na App Store do Reino Unido (`gb`), assim como `Radiant Notes eLibrary` (`id=6754548485`), e o `lookup` confirmou presença de `6450561634` nas 12 lojas; a tabela da matriz foi corrigida com data `2026-12-21`.

## Desvios do pedido e por quê

- Nenhum desvio de escopo ou limites. Atualizei `docs/legal/eua/publicacao/README.md` e `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md` (ambos em `docs/legal/`) para manter os hashes SHA-256 e o HTML embutido sincronizados com os HTMLs atualizados, seguindo o padrão adotado nos commits anteriores de `docs/legal/` (`f360e690` e `aefd994a`).

## Não feito ou não verificado

- **Publicação das 3 páginas HTML no servidor `sd-hostgator`:** não executada (proibida pela task; aguarda aprovação e ordem do dono).
- **Alteração da ficha da loja (`docs/store/textos-loja-en-US.md`) e preenchimento do App Store Connect:** não executados (proibidos pela task).
- **Atualização de `docs/STATUS.md` (trocar `2027-01-15` por `2027-01-12`):** não executada (arquivo reservado ao controlador).
- **Política de privacidade em português (`docs/legal/politica-de-privacidade.md/.html`) para Portugal (RGPD/CNPD):** não alterada nesta task (Portugal pertence à Onda 2, bloqueada por I5/I6 na Porta P2).
- **Texto integral dos 15 padrões do UK Children's Code em `ico.org.uk` / `legislation.gov.uk`:** retorno HTTP 403/202 em acesso automatizado já registrado na `INT-B1` (não contornado); nota interna limitada ao comportamento factual do app.
- **Revisão jurídica por advogado licenciado:** não realizada (decisão D4 nos EUA; itens que pedem advogado seguem listados na Seção 4 da matriz).

## Decisões que esperam o dono

1. **Aprovar e publicar os 3 arquivos HTML** na tabela acima (especialmente `privacy-policy-en-US.html`, condição da Onda 1; e `pagina-de-suporte.html`, que corrige a página de `2026-07-29` no ar no Brasil).
2. **Responder às duas perguntas novas do questionário de classificação etária no App Store Connect até `2027-01-12`** (`Shared Location = Não`, `Dating and Relationships = Não`), decidindo na mesma abertura se ajusta `Age Assurance` (por causa do `DeclaredAgeRange`) e `Contests` (por causa da Liga semanal) — ambos sem alterar a classificação `13+`.
3. **Escolher a opção de palavras-chave `en-US`** (Opção A `93/100` recomendada ou Opção B `96/100` com `diagnostic`/`revision`) para aplicar na próxima atualização editável da ficha na App Store.

## O que a próxima task precisa saber

- **Controlador:**
  - Corrigir em `docs/STATUS.md` (linha 1226) o prazo das novas perguntas de classificação etária da Apple de `2027-01-15` para **`2027-01-12`** (fonte primária: `https://developer.apple.com/news/?id=yxkh08us`).
  - Na Porta P2, colher a aprovação do dono para publicar os 3 HTMLs (`privacy-policy-en-US.html`, `support-page-en-US.html` e `pagina-de-suporte.html`) antes de disparar a **`INT-K2`** (Onda 1: Canadá, Filipinas, Reino Unido e Austrália).
- **`INT-B3` (respostas de suporte e plano de reversão por país):** reutilizar os textos exatos de reembolso/desistência via `https://reportaproblem.apple.com` (sem nunca dizer "sem reembolso"), os caminhos de exclusão do Backup no iCloud e as autoridades ICO (UK) e DPC (IE) já alinhados nas páginas desta task.
- **Pré-Onda 2 (Portugal):** se o dono liberar I5 e I6 na Porta P2, acrescentar seção breve de RGPD/CNPD (Lei n.º 58/2019) em `docs/legal/politica-de-privacidade.md/.html` antes de abrir `PRT`.
