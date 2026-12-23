# INT-B4 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — A política de privacidade em português (`docs/legal/politica-de-privacidade.md` e `.html`) recebeu toda a cobertura pedida para leitores em Portugal (RGPD, Lei n.º 58/2019, responsável pelo tratamento e contacto, bases legais para o e-mail de suporte, direitos do titular, direito de reclamação à CNPD com endereço oficial, idade de consentimento digital de 13 anos em Portugal e transferência internacional), sem remover nada do que vale para o Brasil (LGPD), sem contradizer a declaração de **não comerciante** na UE nem prometer direito que a ficha europeia nega, com cada afirmação sobre o app sustentada por arquivo e linha no commit `22e585a6`, e com SHA-256 e HTML embutido atualizados em `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`. **Para abrir Portugal na App Store, falta o dono aprovar e publicar `politica-de-privacidade.html` (além da ficha `pt-PT` da `INT-C5` e da versão nova prevista na ADR).**
- **Branch e PR:** `int/b4-privacidade-pt-rgpd` (criada a partir de `origin/main` em `22e585a6` com `--no-track`, na worktree `../Radiant-int-b4`; número e link da PR informados na resposta final ao dono, pois a PR abre após o fechamento do run e o push).
- **Run do Loop:** `run-1798035089531-9edda66f` (4 arquivos declarados em `docs/`; resultado completo da validação e estado final relatados na PR e na resposta final ao dono).

> **Aviso obrigatório:** os documentos atualizados nesta task **não constituem parecer jurídico** e não substituem revisão por advogado licenciado no Brasil ou em Portugal.

---

## Feito

1. **Política de privacidade em português preparada para leitores em Portugal sem remover nada do Brasil (LGPD)** (`docs/legal/politica-de-privacidade.md` e `docs/legal/politica-de-privacidade.html`, atualizadas em `2026-12-23`):
   - **Texto brasileiro (LGPD) preservado integralmente:** todas as seções existentes em português do Brasil (resumo local-first, LGPD — Lei nº 13.709/2018, dados locais, notificações locais, terceiros Expo/Sentry/Game Center/Lojas/iCloud, conta inativa, retenção, direitos LGPD, segurança, alterações, contato e aviso educacional) foram mantidas sem reescrever o texto brasileiro existente.
   - **Alinhamento factual do `.html` com o `.md` já existente (Seção 3.1 e introdução da Seção 4):** `politica-de-privacidade.html` ainda mantinha itens antigos de julho de 2026 (`(Fundamentos, Tórax, Abdome)` — zero ocorrências em `radiant-app/src/` — e sem mencionar decorações do perfil nem os contadores locais da amostra única de 30 minutos), enquanto `politica-de-privacidade.md` já tinha sido atualizado desde a `EUA-B3`. Os itens da Seção 3.1 do `.html` foram alinhados ao texto brasileiro já presente no `.md`, garantindo paridade entre `.md`, `.html` e código atual (`1.9.0`).
   - **Cobertura para Portugal e UE/EEE (Seção 2.1 e linha de Portugal da matriz `matriz-de-conformidade.md`, usando `privacy-policy-en-US.md` como referência de conteúdo):**
     - **RGPD e Lei n.º 58/2019:** menção expressa ao **Regulamento (UE) 2016/679 (RGPD)** e à **Lei n.º 58/2019, de 8 de agosto** (execução do RGPD em Portugal), informando também que o aplicativo pode ser apresentado na App Store em Portugal sob o nome **RadTech Daily** (alinhado à ADR de `2026-12-23` e ao roteamento `pt-*` → `/radiant/privacidade/`).
     - **Responsável pelo tratamento e contacto:** **Anderson Melo** (pessoa física, desenvolvedor individual residente no Brasil), contactável em `anderson.smelo94@gmail.com` para questões de privacidade, exercício de direitos ou reclamações (preservando `Controlador dos dados` da LGPD junto a `Responsável pelo tratamento` do RGPD).
     - **Ausência de recolha indireta, *profiling* e decisões automatizadas (Seção 3.3):** declaração factual de que o único dado pessoal recebido diretamente pelo responsável é um e-mail enviado voluntariamente ao suporte.
     - **Bases legais — incluindo o e-mail de suporte (Seção 6):** execução do serviço solicitado (art. 6.º, n.º 1, alínea b), do RGPD), consentimento revogável a qualquer momento para notificações locais e recursos opcionais (art. 6.º, n.º 1, alínea a), e art. 7.º, n.º 3), **e-mails voluntários de suporte** tratados exclusivamente para responder ao pedido, prestar apoio técnico e tratar reclamações (art. 6.º, n.º 1, alíneas b) e f), ou alínea c) para obrigação jurídica), e interesse legítimo para diagnóstico de estabilidade quando ativo (art. 6.º, n.º 1, alínea f)); mais regra explícita de retenção e apagamento de e-mails de suporte na Seção 8.
     - **Direitos do titular (Seção 9.2):** lista completa dos direitos sob os **arts. 15.º a 22.º e art. 7.º, n.º 3, do RGPD** (acesso, retificação, apagamento/"direito a ser esquecido", limitação do tratamento, portabilidade, oposição, retirada do consentimento e não sujeição a decisões exclusivamente automatizadas) e prazo legal de resposta (em regra 1 mês, art. 12.º, n.º 3, do RGPD), mantendo a Seção 9.1 dedicada à LGPD no Brasil.
     - **Direito de reclamar à CNPD com endereço oficial (Seção 9.2):** **art. 77.º do RGPD** e **Lei n.º 58/2019**, indicando a **Comissão Nacional de Proteção de Dados (CNPD)**, morada oficial **`Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa, Portugal`**, site oficial **`https://www.cnpd.pt/`** e canal online de participações **`https://www.cnpd.pt/cidadaos/participacoes/`** (todos conferidos diretamente em `cnpd.pt` com HTTP 200 em `2026-12-23`), além da menção à respetiva autoridade nacional para residentes noutros Estados-Membros da UE/EEE.
     - **Idade de consentimento digital em Portugal (Seção 10):** classificação etária **`13+`** na App Store; em Portugal, nos termos do **art. 8.º do RGPD** e do **art. 16.º da Lei n.º 58/2019**, a idade mínima para o consentimento digital em serviços da sociedade da informação é de **13 anos** (abaixo dos 13 anos exige autorização dos representantes legais / titulares das responsabilidades parentais), observando que noutros Estados-Membros da UE pode ir até 16 anos; inclui nota factual breve sobre a faixa etária declarada da Apple (*Declared Age Range*, iOS 26.2+, apenas onde a lei local exigir e mantida só em memória).
     - **Transferência internacional (Seção 12):** esclarece para leitores em Portugal/EEE (RGPD, Capítulo V) que o responsável pelo tratamento reside no **Brasil** (fora do EEE) e que os prestadores da Seção 4 (Apple, Expo e, quando ativo, Sentry) podem operar servidores fora do EEE (como nos **Estados Unidos**); referencia a **decisão de adequação adotada pela Comissão Europeia para o Brasil em 26 de janeiro de 2026** (art. 45.º do RGPD, verificada em `commission.europa.eu` com HTTP 200 em `2026-12-23`), a limitação ao estritamente necessário no envio voluntário de e-mails de suporte (art. 49.º, n.º 1, alínea b)) e as salvaguardas próprias dos fornecedores de infraestrutura.
   - **Coerência estrita com a declaração de "não comerciante" na UE (ADR `2026-12-23`):** nenhuma frase caracteriza Anderson Melo como comerciante/empresa na UE nem promete direitos europeus do consumidor (como direito de livre resolução/desistência de 14 dias, Diretiva 2011/83/UE, Diretiva 2019/770 ou garantias legais de consumo) que a ficha de não comerciante na App Store da UE nega. A política trata estritamente de proteção de dados pessoais.

2. **Checksums SHA-256 e HTML embutido atualizados** (`docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`):
   - Nota de atualização de `2026-12-23 (INT-B4)` indicando explicitamente que o arquivo está **pendente de publicação pelo dono** (no ar segue a versão `2026-12-19`, SHA-256 `9f04d312…`).
   - Tabela de checksums atualizada com o novo SHA-256 de `politica-de-privacidade.html` (`029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8`), preservando inalterado o de `pagina-de-suporte.html` (`d56341df53a962c9dbbe7572d3d8633720bef0dfc0a4babbdeda96a8a6ee0d6b`).
   - Bloco `## Arquivo 1 — Política de Privacidade, em /radiant/privacidade` sincronizado byte a byte com `docs/legal/politica-de-privacidade.html`.

---

### Tabela obrigatória — Sustentação no código de cada afirmação sobre o app (`politica-de-privacidade.md` e `.html`)

Todos os caminhos e linhas abaixo foram conferidos diretamente na árvore limpa de `origin/main` (`22e585a6`, versão `1.9.0`) em `2026-12-23`.

| # | Afirmação sobre o app na política | Seção | Arquivo e linha que a sustenta |
| ---: | --- | :---: | --- |
| 1 | App local-first, sem conta obrigatória e sem sincronização com servidor próprio (`REMOTE_SYNC=false`, sem `API_BASE_URL` em produção) | §§ 1, 2, 3.3, 5 | `radiant-app/eas.json:75-94` (`EXPO_PUBLIC_ENABLE_REMOTE_SYNC: "false"`, ausência de `EXPO_PUBLIC_API_BASE_URL`); `radiant-app/src/config.ts:17-18` |
| 2 | Qualquer idioma português (`pt-PT`, `pt-BR`, `pt-AO`, `pt-MZ`) resolve para o catálogo `pt-BR` e abre a URL pública `https://saudediagnostica.com/radiant/privacidade/` | Cabeçalho, § 2 | `radiant-app/src/localization/catalog.ts:85-94` (`resolveLocale`: `if (language === 'pt') return 'pt-BR'`); `radiant-app/src/config/legal.ts:3-17` (`pt-BR` → `/radiant/privacidade/`, `/radiant/suporte/`) |
| 3 | Progresso local de aprendizado ao longo de 40 unidades (253 lições), quizzes, revisões espaçadas, checkpoints e histórico de erros/tentativas | § 3.1 | `content-manifest/rtg-2026/aulas/*.json` (`40` unidades, `253` aulas em português); `radiant-app/src/constants/storageKeys.ts:9,17-21,25,32` (`JOURNEY_PROGRESS`, `LEARNING_ATTEMPTS`, `LEARNING_EVIDENCE`, `ITEM_REVIEW`, `ASSESSMENT_ATTEMPTS`, `SPACED_REPETITION_SCHEDULE`) |
| 4 | Gamificação e preferências locais: XP, sequência de dias, vidas (5 vidas, recarga a cada 30 min), conquistas, decorações do perfil e meta diária | § 3.1 | `radiant-app/src/constants/storageKeys.ts:23,30-31,36,38-40,43` (`HEARTS`, `LEGACY_GAMIFICATION`, `DAILY_GOAL`, `FEEDBACK_PREFERENCES`, `STREAK_FREEZE`, `DAILY_MISSIONS`, `UNIT_CELEBRATIONS`, `DECORATIONS`); `radiant-app/src/features/hearts/HeartsService.ts:3-4` (`MAX_HEARTS = 5`, `REFILL_MIN = 30`); `radiant-app/eas.json:89` (`EXPO_PUBLIC_ENABLE_DECORATIONS: "true"`) |
| 5 | Métricas de uso e funil local (incluindo amostra única de 30 minutos de vidas ilimitadas) permanecem no dispositivo; nenhum adaptador remoto de product analytics ativo | § 3.1 | `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,37-38,48-54` (`0` chamadores de `registerProductAnalyticsAdapter` em `radiant-app/src/` fora de testes, guardado em `radiant-app/src/features/telemetry/telemetry-privacy-contract.test.ts:208,230`); `radiant-app/src/features/conversion/ConversionService.ts:12,23-29,91-96,171` (`SAMPLE_MINUTES = 30`, `STORAGE_KEYS.CONVERSION` em `storageKeys.ts:27`) |
| 6 | Backup geral do sistema (iOS/Android) pode incluir o armazenamento local do app | §§ 1, 3.1, 8 | `radiant-app/app.json:27` (`RCTAsyncStorageExcludeFromBackup: false`) |
| 7 | Backup no iCloud opcional (só iPhone): começa desligado, grava apenas cópia do progresso no banco **privado** do iCloud do utilizador via CloudKit (`iCloud.com.ascendcreative.radiant`), inacessível ao desenvolvedor; desligar não apaga progresso local nem apaga a cópia remota no iCloud | §§ 1, 3.1, 4.5, 8 | `radiant-app/app.json:17-22` (container `iCloud.com.ascendcreative.radiant`, serviço `CloudKit`); `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167` (`ICloudBackupCard`); `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188` (`enabled: false`, `setEnabled`, `marcarOptOutRemoto`); `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-52` (`container.privateCloudDatabase`) |
| 8 | Lembretes de estudo 100% locais; não registra token de push nem envia notificações a partir de servidor | §§ 3.1, 3.2, 6 | `radiant-app/src/features/push/services/PushService.ts:320` e `radiant-app/src/features/push/personalized/scheduleReminder.ts:56` (`scheduleNotificationAsync`); `radiant-app/src/constants/storageKeys.ts:42` (`NOTIFICATION_PREFERENCES`); `0` ocorrências de `getExpoPushTokenAsync` ou `getDevicePushTokenAsync` em `radiant-app/src/` |
| 9 | Não coleta nome, e-mail, telefone, localização, contatos, IDFA/publicidade, dados de pagamento nem dados clínicos/de paciente; sem anúncios, rastreadores de marketing, profiling ou decisão automatizada | §§ 3.3, 7, 9.2 | `radiant-app/package.json:50-97` (`0` SDKs de anúncios, ATT/IDFA, localização, contatos, câmera, microfone ou analytics de marketing); `radiant-app/app.json:25-29` (`infoPlist` declara apenas `NSUserNotificationUsageDescription`); `radiant-app/src/constants/storageKeys.ts:8-45` (`0` campos clínicos ou de identificação civil) |
| 10 | Atualizações OTA via Expo Updates (`u.expo.dev`) | §§ 4, 4.1, 12 | `radiant-app/app.json:94-96` (`updates.url: "https://u.expo.dev/9c56e062-b004-4c54-b646-8b9e90770103"`); `radiant-app/package.json:77` (`expo-updates`) |
| 11 | Relatórios de falha (Sentry) com `sendDefaultPii: false`, limpeza de `user`/`server_name`/`device.name` e breadcrumbs `console`/`xhr`/`fetch`, e **desativado** na build de produção atual | §§ 4, 4.2, 6, 8, 12 | `radiant-app/src/config.ts:23-24` (`SENTRY_DSN` vazio e `ENABLE_CRASH_REPORTING` default `false`); `radiant-app/eas.json:75-94` (não ativa nenhuma das duas variáveis em `production`); `radiant-app/src/features/telemetry/bootstrap.ts:9-11,32-39,48,66-78,88-90` |
| 12 | Liga da semana opcional via Apple Game Center (`radiant.liga.semanal.xp`); envia apenas XP semanal, mostra apenas apelido (`alias`), posição e pontuação (incluindo aba Amigos com permissão), sem nome/e-mail/servidor próprio | §§ 4, 4.3, 6, 12 | `radiant-app/eas.json:91` (`EXPO_PUBLIC_ENABLE_LEAGUE: "true"`); `radiant-app/src/config.ts:54`; `radiant-app/modules/radiant-gamecenter/ios/RadiantGameCenterModule.swift:12-14,59-77,101-113,192-199` (`GKLocalPlayer.local.gamePlayerID`, `rank`, `score`, `alias`, `isLocalPlayer`, `.friendsOnly`) |
| 13 | Distribuição e assinatura opcional processadas pela Apple (StoreKit 2); o app lê apenas estado anónimo de acesso no dispositivo (sem cartão, endereço nem e-mail da Conta Apple) | §§ 4, 4.4 | `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,74-95,204-221` (envelope retorna apenas `productId`, `verified`, `expirationDate`, `revocationDate`, `willAutoRenew`) |
| 14 | Faixa etária declarada da Apple (`DeclaredAgeRange`, iOS 26.2+): só pergunta quando `isEligibleForAgeFeatures == true`, recebe apenas faixa (`lowerBound`/`upperBound`) em memória durante a sessão, sem gravar nem enviar | § 10 | `radiant-app/app.json:23` (`com.apple.developer.declared-age-range: true`); `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:17-36`; `radiant-app/src/app/_layout.tsx:169-171` |

---

### Arquivo pronto para publicação pelo dono (pendente de aprovação e ordem)

Nenhuma página foi publicada nesta task. Após aprovar o texto e concluir o merge, o arquivo a publicar no host `sd-hostgator` antes de abrir Portugal é:

| Arquivo pronto no repositório | Destino no servidor (`sd-hostgator`) | URL pública final | SHA-256 local (`2026-12-23`) | Estado atual no ar |
| --- | --- | --- | --- | --- |
| `docs/legal/politica-de-privacidade.html` | `public_html/radiant/privacidade/index.html` | `https://saudediagnostica.com/radiant/privacidade/` | `029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8` | Versão `2026-12-19` (`9f04d312…`) |

---

## Arquivos alterados

- `docs/legal/politica-de-privacidade.md` (editado — acréscimo de cobertura para Portugal/UE: RGPD, Lei n.º 58/2019, responsável pelo tratamento, bases legais do e-mail de suporte, direitos do titular, CNPD com endereço oficial, idade de consentimento digital de 13 anos e transferência internacional; preservado o texto LGPD existente)
- `docs/legal/politica-de-privacidade.html` (editado — HTML autocontido espelhando integralmente o `.md`, incluindo o alinhamento dos itens da Seção 3.1 que estavam desatualizados desde julho de 2026)
- `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md` (editado — nota `2026-12-23 (INT-B4)`, SHA-256 atualizado e bloco HTML do Arquivo 1 sincronizado byte a byte)
- `docs/handoff/abertura-internacional/INT-B4-retorno.md` (criado — este retorno)

## Documentação atualizada

- Apenas os 4 arquivos listados acima em `docs/legal/` e `docs/handoff/abertura-internacional/`, respeitando estritamente os limites da task (nenhuma edição em `docs/STATUS.md`, `docs/plans/2026-12-19-abertura-internacional.md`, `docs/FILA.md`, `docs/README.md`, `docs/store/`, `radiant-app/` ou `radiant-api/`).

---

## Verificação (comando e resultado, com números)

- **Fontes primárias jurídicas verificadas ao vivo em `2026-12-23` (Python `urllib.request`):**
  - `GET https://www.cnpd.pt/` → **HTTP 200** — confirmados nome oficial (**CNPD**), morada oficial (`Av. D. Carlos I, 134, 1º`, `1200-651 Lisboa`) e e-mail geral (`geral@cnpd.pt`).
  - `GET https://www.cnpd.pt/cidadaos/participacoes/` → **HTTP 200** — confirmado canal oficial de participações/reclamações online e mesma morada oficial no rodapé.
  - `GET https://diariodarepublica.pt/dr/detalhe/lei/58-2019-123815982` e `.../dr/legislacao-consolidada/lei/2019-123815982` → **HTTP 200** (página oficial da Lei n.º 58/2019 no Diário da República; teor do Art. 16.º — idade de 13 anos — já confirmado na matriz da `INT-B1` e reconferido via busca web em `diariodarepublica.pt`/`pgdlisboa.pt`).
  - `GET https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en` → **HTTP 200** — confirmada adoção da **decisão de adequação recíproca da Comissão Europeia para o Brasil em `26 January 2026`** (*"Today, the European Commission and Brazil adopted mutual adequacy decisions"*).
  - `GET https://eur-lex.europa.eu/eli/reg/2016/679/oj` e `.../eli/dec_impl/2026/179/oj` → **HTTP 202** (barreira anti-bot do portal EUR-Lex em GET automatizado; por isso, o número de jornal oficial `2026/179` não foi fixado no texto público da política, mantendo apenas a data e o ato verificados em HTTP 200 na página da Comissão Europeia).
- **Conferência de código na worktree `../Radiant-int-b4` (`origin/main` em `22e585a6`, `2026-12-23`):**
  - Contagem de conteúdo em `content-manifest/rtg-2026/aulas/*.json`: **`40` unidades / `253` aulas** em português (`40` / `253` também em `en-US/`).
  - Linhas exatas verificadas em 17 arquivos de `radiant-app/` (`eas.json`, `app.json`, `package.json`, `config.ts`, `legal.ts`, `storageKeys.ts`, `catalog.ts`, `HeartsService.ts`, `TelemetryService.ts`, `telemetry-privacy-contract.test.ts`, `ConversionService.ts`, `PushService.ts`, `scheduleReminder.ts`, `SettingsScreen.tsx`, `ProgressSyncService.ts`, `LocalProgressAdapter.ts`, `bootstrap.ts`, `RatingPromptService.ts`, `AgeAssuranceService.ts`, `_layout.tsx`, `RadiantCloudKitModule.swift`, `RadiantStoreKitModule.swift`, `RadiantGameCenterModule.swift`, `RadiantAgeRangeModule.swift`).
  - `grep` em `radiant-app/src/` e `package.json`: `0` registros de `registerProductAnalyticsAdapter` fora de testes, `0` chamadas a `getExpoPushTokenAsync`/`getDevicePushTokenAsync`, `0` SDKs de anúncios/rastreamento/localização/contatos/câmera/microfone, `0` ocorrências das trilhas antigas `(Fundamentos, Tórax, Abdome)`.
- **Auditoria automatizada de texto, HTML e checksums (`2026-12-23`):**
  - `HTMLParser` em `docs/legal/politica-de-privacidade.html`: **`HTML_BALANCE: OK`** (tags balanceadas).
  - Verificação de termos obrigatórios (LGPD, RGPD, Lei n.º 58/2019, CNPD, morada oficial, `13 anos`, bases legais art. 6.º, art. 77.º, transferência internacional, `RadTech Daily`): **`0` ausências** no `.md` e no `.html`.
  - Verificação de termos proibidos (não comerciante / promessas de direito do consumidor da UE / placeholders / caminhos locais): **`0` ocorrências** de `comerciante`, `trader`, `direito de desistência`, `livre resolução`, `14 dias`, `2011/83`, `2019/770`, `direitos do consumidor`, `livro de reclamações`, `sem reembolso`, `Fundamentos, Tórax, Abdome`, `/Users/`, `/Volumes/`, `[SELLER`, `[ENDERE`.
  - `shasum -a 256 docs/legal/politica-de-privacidade.html` → `029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8` (idêntico ao gravado em `PROMPT_PUBLICACAO_PAGINAS.md` e ao HTML embutido do Arquivo 1).
- **Validação completa do Loop (`node scripts/loop/fechar.mjs run-1798035089531-9edda66f` sob `caffeinate -i`):**
  - Executada imediatamente após a escrita deste arquivo na worktree `../Radiant-int-b4`, após confirmar carga da máquina abaixo de 5; resultado completo dos validadores, estado final do run e estado da sessão cerebral informados na PR e na resposta final ao dono.

---

## Problemas encontrados

- **Divergência pré-existente entre `politica-de-privacidade.md` e `politica-de-privacidade.html` (Seção 3.1):** no commit base `22e585a6`, `politica-de-privacidade.html` ainda listava `(Fundamentos, Tórax, Abdome)` (trilhas antigas removidas antes da 1.6, com `0` ocorrências em `radiant-app/src/`) e omitia decorações do perfil e contadores locais da amostra única de 30 minutos, enquanto `politica-de-privacidade.md` já trazia o texto atualizado em português do Brasil. Como o item 3 da task exige que cada afirmação sobre o app tenha arquivo e linha que a sustente, os itens da Seção 3.1 do `.html` foram alinhados ao texto brasileiro já existente no `.md`.
- **EUR-Lex retornou HTTP 202 em GET automatizado:** a consulta direta a `eur-lex.europa.eu` recebeu HTTP 202 com corpo vazio; a adoção da decisão de adequação UE–Brasil em `26 January 2026` foi confirmada diretamente com HTTP 200 na página oficial da Comissão Europeia (`commission.europa.eu/.../adequacy-decisions_en`), evitando citar número de jornal oficial não lido diretamente em HTTP 200.

---

## Desvios do pedido e por quê

- Nenhum desvio de escopo ou limites. Além dos SHA-256 em `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`, atualizei também a nota de histórico e o bloco HTML embutido do Arquivo 1 no mesmo documento (como feito na `INT-B2` para o Arquivo 2), para evitar divergência entre o checksum da tabela e o HTML colado no prompt de publicação.

---

## Não feito ou não verificado

- **Publicação de `docs/legal/politica-de-privacidade.html` no servidor `sd-hostgator`:** não executada (proibida pela task; aguarda aprovação e ordem do dono).
- **App Store Connect, `docs/STATUS.md`, plano `docs/plans/2026-12-19-abertura-internacional.md` e merge da PR:** não tocados (proibidos pela task).
- **Texto integral da Decisão de Adequação UE–Brasil no EUR-Lex (`eur-lex.europa.eu/eli/dec_impl/2026/179/oj`):** retornou HTTP 202 em GET automatizado (não contornado); apenas a existência e a data oficial (`26 January 2026`) foram verificadas em HTTP 200 em `commission.europa.eu`.
- **Revisão jurídica por advogado licenciado em Portugal/UE ou no Brasil:** não realizada (mantido o aviso obrigatório de que não constitui parecer jurídico). Em particular, permanece pendente com advogado da UE — já registrado na Seção 4 da matriz — confirmar formalmente o enquadramento na exceção de dispensa de representante na UE (**art. 27.º, n.º 2, alínea a), do RGPD**).

---

## Decisões que esperam o dono

1. **Revisar e aprovar o texto da política de privacidade em português** (`docs/legal/politica-de-privacidade.md` e `.html`) e autorizar o merge da PR.
2. **Publicar `docs/legal/politica-de-privacidade.html` em `https://saudediagnostica.com/radiant/privacidade/`** (conferindo o SHA-256 `029d7ad9…`) antes de abrir Portugal na App Store.
3. **Opcional (risco já registrado na ADR e na matriz):** se desejar validação jurídica formal antes ou após abrir Portugal, submeter a política e a dispensa de representante na UE (art. 27.º, n.º 2, alínea a), do RGPD) a advogado habilitado em Portugal/UE.

---

## O que a próxima task precisa saber

- **Controlador / pré-abertura de Portugal:**
  - Depois do merge desta PR e da aprovação do dono, publicar `docs/legal/politica-de-privacidade.html` (SHA-256 `029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8`) em `public_html/radiant/privacidade/index.html` e confirmar HTTP 200 na URL `https://saudediagnostica.com/radiant/privacidade/`.
  - A página de suporte em português (`docs/legal/pagina-de-suporte.html`, SHA-256 `d56341df…`, já publicada em `2026-12-22`) **não foi alterada** nesta task. Atenção ao abrir Portugal: a página de suporte em português atualmente diz *"Nada nesta página limita os direitos legais do consumidor aplicáveis no seu país"* (genérico e sem contradizer diretamente a ficha, mas vale o controlador conferir se deseja qualquer ajuste antes de abrir Portugal sob o status de não comerciante na UE).
- **`INT-C5` (ficha `pt-PT` com nome `RadTech Daily`):** a política de privacidade em `https://saudediagnostica.com/radiant/privacidade/` já referencia expressamente o nome **`RadTech Daily`** para utilizadores em Portugal, mantendo consistência entre a ficha `pt-PT` e o link legal aberto pelo app (`radiant-app/src/config/legal.ts:4,9-10`).
