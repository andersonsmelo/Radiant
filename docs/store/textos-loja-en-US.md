# Textos de Loja em Inglês Americano (`en-US`), Pesquisa de Preço (D6) e Roteiro de Capturas

> **Status:** rascunho pronto para revisão antes da EUA-B10 (**nada foi cadastrado em console nem publicado**).  
> **Decisões vigentes aplicadas (`docs/plans/2026-11-29-lancamento-eua.md`, § 2):**
> - **D1:** traduzir e adaptar terminologia sem prometer preparo para exame de certificação e **sem usar marcas de terceiros** (`ARRT`, `ASRT`, `ACR`, `RSNA`, etc.) nos textos da loja, palavras-chave, assinaturas, placar ou capturas.
> - **D2:** nome nos EUA ainda aberto — usado o marcador `[US APP NAME]`. Todos os limites de caracteres foram aferidos substituindo `[US APP NAME]` pelo candidato mais longo de [`docs/store/eua/nomes-candidatos.md`](./eua/nomes-candidatos.md): **`RadCadence` (10 caracteres)**.
> - **D3:** vendedor pessoa física (`IRS Form W-8BEN`; nenhum dado pessoal do dono aparece neste documento).
> - **D7:** 1ª onda somente iOS (Google Play entra apenas com texto pronto, sem data de lançamento e sem recursos exclusivos do iOS).
> - **Glossário aplicado (`docs/content/eua/glossario-pt-en.md`):** `Hearts`, `Streak`, `Weekly League`, `Path`, `Review`, `Assessment`, `Daily Goal`, `30-Minute Preview` (nunca *"Free Trial"*), `Apple Account`, `Gold Frame`, `Comet Badge`, `Gold Card`, `exam room`, `radiologic technologist`.
> - **Números reais medidos no repositório em `2026-11-29`:** `40` unidades e `253` aulas em `content-manifest/rtg-2026/aulas/*.json`.

---

## 1. App Store (`en-US` — iOS, 1ª onda)

> **Limites oficiais de referência (Apple App Store Connect, consultados em `2026-11-29`):**  
> `https://developer.apple.com/help/app-store-connect/reference/app-information/app-information` · `https://developer.apple.com/app-store/product-page/` · `https://developer.apple.com/help/app-store-connect/manage-in-app-purchases/create-an-auto-renewable-subscription` · `https://developer.apple.com/help/app-store-connect/reference/game-center/leaderboards/`  
> Nome `≤ 30` · Subtítulo `≤ 30` · Keywords `≤ 100` · Texto promocional `≤ 170` · Descrição `≤ 4.000` · Novidades `≤ 4.000` · Nome de exibição de assinatura e grupo `≤ 30` · Descrição da assinatura `≤ 55`.

### 1.1 Nome do app (`≤ 30` chars)

```text
[US APP NAME]
```
*(Com o candidato mais longo `RadCadence`: **10 / 30 caracteres**.)*

### 1.2 Subtítulo (`≤ 30` chars)

```text
Radiology Study & Practice
```
*(**26 / 30 caracteres.** Compatível com qualquer candidato de `nomes-candidatos.md`; não repete palavras das keywords.)*

### 1.3 Palavras-chave / Keywords (`≤ 100` chars, sem espaços após vírgula)

```text
radiography,x-ray,positioning,anatomy,ct,mri,fluoroscopy,dosimetry,ultrasound,alara,radiation,quiz
```
*(**98 / 100 caracteres.** Zero palavras repetidas do Nome (`RadCadence`) ou do Subtítulo (`Radiology`, `Study`, `Practice`); zero marcas de terceiros.)*

### 1.4 Texto promocional (`≤ 170` chars)

```text
Short exam-room lessons for radiologic technology students. 40 units, spaced review, offline access, and no account needed. Includes Weekly League and iPhone widgets.
```
*(**166 / 170 caracteres.**)*

### 1.5 Descrição — App Store (`≤ 4.000` chars, texto puro pronto para colar)

> **Atenção antes de colar na EUA-B10:** substituir `[US APP NAME]`, `[EN-US PRIVACY URL]` e `[EN-US TERMS URL]` pelas URLs reais (HTTP 200) após D2 e P3. O texto abaixo já está **sem Markdown** e incorpora literalmente o **bloco de assinatura (§ 1.6)** e o **aviso educacional (§ 2.2)** de [`docs/legal/eua/subscription-and-educational-notices-en-US.md`](../legal/eua/subscription-and-educational-notices-en-US.md).

```text
[US APP NAME] is an educational study app for learning radiologic technology concepts one exam-room scenario at a time.

Instead of a wall of scattered flashcards, [US APP NAME] organizes your study into a guided Path: short lessons built around everyday scenarios from the exam room — verifying an order, adjusting technical factors, checking patient positioning, applying radiation protection, and comparing images. You answer, get immediate feedback that explains why, and move to the next step.

WHAT YOU GET

• Guided Path with 40 units and 253 lessons covering positioning, radiation physics, radiation protection, image quality, equipment, and imaging specialties (CT, MRI, ultrasound, mammography, fluoroscopy, nuclear medicine, densitometry, dental radiography, interventional radiology, and radiation therapy).
• Active practice formats: multiple choice, fill-in-the-blank, true or false, classification, ordering, matching, and image comparison.
• Spaced Review: completed topics return at the right time to reinforce long-term retention, and mistakes never cost Hearts during Review.
• Checkpoints and Assessments along the Path to check what stuck.
• Habits without pressure: XP, Daily Goal, Streak tracking, Achievements, Badges, and profile decorations.

BUILT TO STUDY ANYWHERE

• Works offline: open the app, study lessons, and record progress without an internet connection.
• No account or login required: your study progress stays on your iPhone (and in your private iCloud Backup if enabled).
• Optional local Study Reminders that you control in Settings.

ONLY ON IPHONE

• Optional Weekly League via Apple Game Center: compare your weekly XP with other learners or friends.
• Home Screen Widgets: keep your Streak, Daily Goal, and next lesson in view.

WHO IT IS FOR

Radiologic technology students and imaging learners who want structured daily practice in positioning, physics, anatomy, and radiation safety.

EDUCATIONAL USE ONLY

Educational Use Only: [US APP NAME] is an independent educational study app for learning radiologic technology concepts, anatomy, positioning, physics, and radiation safety. It is not a medical device, does not provide medical advice, clinical diagnosis, or treatment recommendations, and is not affiliated with or endorsed by any certification or licensing organization.

[US APP NAME] UNLIMITED SUBSCRIPTION

All 40 units, lessons, reviews, and assessments are accessible in the free tier using regenerating Hearts (plus an optional one-time 30-Minute Preview of Unlimited Hearts that never charges you).

Unlock Unlimited Hearts and 3 exclusive profile decorations (Gold Frame, Comet Badge, and Gold Card) with a Monthly or Annual auto-renewable subscription. Payment is charged to your Apple Account at confirmation of purchase. Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period. Manage or cancel anytime in iOS Settings -> [Your Name] -> Subscriptions.

Privacy Policy: [EN-US PRIVACY URL]
Terms of Use: [EN-US TERMS URL]
```
*(Com `RadCadence` e URLs exemplo de 34/32 chars: **3.056 / 4.000 caracteres** — conferido por script na Seção 6.)*

### 1.6 Novidades da versão — `1.8.0` (`≤ 4.000` chars)

```text
Welcome to [US APP NAME] 1.8.0 — now available in American English (en-US).

• Full 40-unit, 253-lesson guided Path covering radiologic technology fundamentals, positioning, physics, radiation safety, and imaging specialties.
• Short exam-room scenarios with instant explanations and spaced Review.
• Offline-first study with no account required and optional local Study Reminders.
• Optional Weekly League on Apple Game Center and Home Screen Widgets for Streak, Daily Goal, and next lesson.
• Optional [US APP NAME] Unlimited subscription unlocking Unlimited Hearts and 3 exclusive profile decorations (Gold Frame, Comet Badge, and Gold Card).
```
*(Com `RadCadence`: **639 / 4.000 caracteres**.)*

### 1.7 Assinaturas e Grupo de Assinaturas (App Store Connect — `en-US`)

> **Nota sobre imagens promocionais das assinaturas:** manter **sem imagem** (em branco) no App Store Connect, seguindo a lição da reprovação 2.3.2 da versão 1.4.0 (`textos-loja-pt-BR.md`).

| Campo no App Store Connect | Texto (`en-US`) | Limite | Com `RadCadence` |
| --- | --- | :---: | :---: |
| **Subscription Group — Reference Name** | `[US APP NAME] Unlimited` | 64 | 20 |
| **Subscription Group — Display Name (`en-US`)** | `[US APP NAME] Unlimited` | 30 | 20 |
| **Subscription Group — App Name (`en-US`)** | `[US APP NAME]` | 30 | 10 |
| **Monthly — Product ID (existente)** | *(ID mensal imutável já cadastrado em `RadiantIlimitado.storekit`)* | — | — |
| **Monthly — Display Name (`en-US`)** | `[US APP NAME] Unlimited Monthly` | 30 | 28 |
| **Monthly — Description (`en-US`)** | `Unlimited Hearts and 3 exclusive profile decorations.` | 55 | 53 |
| **Annual — Product ID (existente)** | *(ID anual imutável já cadastrado em `RadiantIlimitado.storekit`)* | — | — |
| **Annual — Display Name (`en-US`)** | `[US APP NAME] Unlimited Annual` | 30 | 27 |
| **Annual — Description (`en-US`)** | `Unlimited Hearts and 3 exclusive profile decorations.` | 55 | 53 |

### 1.8 Placar do Game Center (`radiant.liga.semanal.xp` — `en-US`)

Partindo da proposta da EUA-A3 (`PR #106`, validada contra `https://developer.apple.com/help/app-store-connect/reference/game-center/leaderboards/`, acesso `2026-11-29`) e conferida contra `docs/content/eua/glossario-pt-en.md` § 5.7 (`Weekly League`, `XP`, `leaderboard` — 100% aderente, sem necessidade de alteração):

| Campo no App Store Connect (Game Center) | Valor (`en-US`) | Conferência com o glossário |
| --- | --- | --- |
| **Leaderboard ID** | `radiant.liga.semanal.xp` | Inalterado (identificador de código). |
| **Name (`en-US`, ≤ 30 chars)** | `Weekly League` | **13 / 30 chars** — termo exato da § 5.7 (`Liga semanal → Weekly League`). |
| **Description (`en-US`)** | `Earn XP by studying this week to move up the leaderboard.` | **57 chars** — usa `XP` e `leaderboard`, ambos na § 5.7; claro e fiel ao placar semanal. |
| **Score Format Type** | Integer | Mesmo da configuração pt-BR (`runbooks/2026-11-13-liga-game-center.md`). |
| **Score Format Suffix — Singular** | ` XP` | Espaço antes de `XP` (ex.: `1 XP`). |
| **Score Format Suffix — Plural** | ` XP` | Espaço antes de `XP` (ex.: `120 XP`). |

### 1.9 Notas ao revisor da Apple (App Review Notes — `≤ 4.000` chars)

```text
Thank you for reviewing [US APP NAME] 1.8.0 (en-US).

1. No Account or Login Required
[US APP NAME] is local-first and works offline without account creation or sign-in. Open the app, complete or skip the brief Pixel welcome screens, and tap Unit 1 on the Study Path to start a lesson immediately.

2. Testing Auto-Renewable Subscriptions & 3 exclusive decorations
- Go to the Profile tab -> tap the [US APP NAME] Unlimited card (or Settings -> Subscription).
- Monthly and Annual auto-renewable subscriptions are loaded live via StoreKit 2.
- The screen displays total prices, renewal terms, cancellation instructions, Restore Purchases, Manage Subscription (when subscribed), and functional links to our Privacy Policy and Terms of Use.
- Subscribing unlocks Unlimited Hearts and 3 exclusive profile decorations (Gold Frame, Comet Badge, and Gold Card), visible under Profile -> Decorations.

3. Testing the One-Time 30-Minute Preview (Non-Converting)
- Eligible new users who run out of Hearts (5 regenerating Hearts in the free tier) are shown an optional one-time 30-Minute Preview of Unlimited Hearts.
- This preview requires no payment method, does not trigger StoreKit billing, and ends automatically after 30 minutes without converting to a paid subscription.

4. Privacy Policy, Terms of Use & Open Licenses
- Privacy Policy and Terms of Use are accessible inside Settings -> Legal, on the Subscription screen, and in the App Store Description (Guideline 3.1.2).
- Third-party image attributions and the full SIL Open Font License 1.1 notice for the Sora font are available inside Settings -> Image Credits and Open-Source & Font Licenses.

5. Optional Game Center & Widgets
- The Weekly League leaderboard (ID: radiant.liga.semanal.xp) is optional via Apple Game Center and can be viewed from the Profile tab.
- Home Screen Widgets display Streak, Daily Goal, and next lesson using local App Group data.

6. Educational-Only Scope
- [US APP NAME] is strictly an educational self-study app for radiologic technology concepts and is not a medical device or clinical diagnostic tool.
```
*(Com `RadCadence`: **2.079 / 4.000 caracteres**.)*

---

## 2. Google Play (`en-US` — somente texto, sem data de lançamento)

> **Decisão D7:** Android está fora da 1ª onda (sem acesso de produção). Os textos abaixo ficam prontos para uma onda futura e **omitem propositalmente** assinatura, EULA da Apple, Game Center e widgets de iOS, porque nenhum desses recursos existe no build Android atual (mesma regra de `textos-loja-pt-BR.md` e `matriz-de-conformidade.md` § 2.3).  
> **Limites oficiais (Google Play Help, `https://support.google.com/googleplay/android-developer/answer/9859152`, acesso `2026-11-29`):** Título `≤ 30` · Descrição curta `≤ 80` · Descrição longa `≤ 4.000`.

### 2.1 Título (`≤ 30` chars)

```text
[US APP NAME]: Radiology Study
```
*(Com `RadCadence`: `RadCadence: Radiology Study` = **27 / 30 caracteres**.)*

### 2.2 Descrição curta (`≤ 80` chars)

```text
Guided radiology study path with short lessons and review. Offline, no account.
```
*(**79 / 80 caracteres.**)*

### 2.3 Descrição longa (`≤ 4.000` chars, texto puro pronto para colar)

```text
[US APP NAME] is an educational study app for learning radiologic technology concepts one exam-room scenario at a time.

Instead of scattered flashcards, [US APP NAME] organizes your study into a guided Path: short lessons built around everyday scenarios from the exam room — checking an imaging order, adjusting technical factors, verifying patient positioning, applying radiation protection, and comparing images. You answer, see immediate feedback that explains why, and continue along the Path.

WHAT YOU GET

• Guided Path with 40 units and 253 lessons covering positioning, radiation physics, radiation protection, image quality, equipment, and imaging specialties (CT, MRI, ultrasound, mammography, fluoroscopy, nuclear medicine, densitometry, dental radiography, interventional radiology, and radiation therapy).
• Active practice formats: multiple choice, fill-in-the-blank, true or false, classification, ordering, matching, and image comparison.
• Spaced Review: completed topics return at the right time to strengthen retention, and mistakes never cost Hearts during Review.
• Checkpoints and Assessments along the Path to check what stuck.
• Habits without pressure: XP, Daily Goal, Streak tracking, Achievements, and Badges.

BUILT TO STUDY ANYWHERE

• Works offline: open the app, study lessons, and record your progress without an internet connection.
• No account or login required: your study progress stays on your device.
• Optional local Study Reminders that you control in Settings.

WHO IT IS FOR

Radiologic technology students and imaging learners who want structured daily practice in positioning, physics, anatomy, and radiation safety.

EDUCATIONAL USE ONLY

Educational Use Only: [US APP NAME] is an independent educational study app for learning radiologic technology concepts, anatomy, positioning, physics, and radiation safety. It is not a medical device, does not provide medical advice, clinical diagnosis, or treatment recommendations, and is not affiliated with or endorsed by any certification or licensing organization.
```
*(Com `RadCadence`: **2.049 / 4.000 caracteres**; zero menção a assinatura, EULA da Apple, Game Center ou widgets iOS.)*

---

## 3. Pesquisa de concorrentes e recomendação de preço nos EUA (Decisão D6)

> **Importante:** esta seção é **pesquisa interna de mercado** para apoiar a decisão **D6** do dono (nenhum nome de concorrente abaixo vai para o app nem para a ficha da loja). Todos os preços e modelos foram extraídos diretamente das páginas primárias da App Store dos EUA (`apps.apple.com/us/app/...`) e da API oficial `itunes.apple.com/lookup?country=us` em **2026-11-29**. Onde a página da loja não informa explicitamente período grátis ou ciclo de cobrança, o campo está marcado como **`não verificado na página da loja`**.

### 3.1 Tabela de concorrentes nos EUA (estudo de radiografia e tecnologia radiológica)

| Concorrente (EUA) | Modelo / Público | Mensal (USD) | Anual (USD) | Outros planos / Preço único na página | Período grátis / Plano gratuito | Fonte primária (URL da loja EUA) | Data de acesso |
| --- | --- | :---: | :---: | --- | --- | --- | :---: |
| **Prepry — Radiography Exam Prep** *(Imago AI LLC, 254 avaliações)* | Assinatura (banco de questões + logs) | `$49.99` | `$199.99` | Trimestral `$149.99`; 6 meses `$179.99`; Vitalício `$399.99` | Plano gratuito limitado (*Free Question of the Day* e *Quick 10*); duração de trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/prepry-radiography-exam-prep/id6480055398` | 2026-11-29 |
| **StudyBucky** *(EarnIt Learning LLC)* | Assinatura (preparo de radiografia) | `$44.99` | `$199.99` | Trimestral `$79.99` | Download grátis; duração de trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/studybucky-arrt-radiography/id6802804473` | 2026-11-29 |
| **RadReady** *(Isocenter Studios Inc.)* | Assinatura (preparo de radiografia) | `$39.99` | Não listado na página | Trimestral `$89.99`; 6 meses `$149.99` | Descrição indica nível gratuito (*"Free and Pro"*); duração de trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/radready-camrt-arrt-prep/id6772604053` | 2026-11-29 |
| **Radiologic Technologist Exam** *(Exam Prep OU, 37 avaliações)* | Assinatura (questões) | `$34.99` | Não listado na página | Semanal `$14.99`; Trimestral `$59.99` | Download grátis; duração de trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/radiologic-technologist-exam/id6739476450` | 2026-11-29 |
| **MHE RADReview** *(McGraw-Hill, 92 avaliações)* | Compras in-app (banco / curso) | `não verificado` *(ciclo não detalhado nos IAPs)* | `não verificado` *(ciclo não detalhado nos IAPs)* | Question Bank `$42.99` / `$79.99` / `$109.99`; Course `$79.99` / `$119.99` / `$139.99` | Download grátis; trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/mhe-radreview/id1460658649` | 2026-11-29 |
| **Radiologic Technologists Exam** *(Edu Prep, 18 avaliações)* | Assinatura (questões) | `$17.99` | Não listado na página | Semanal `$5.99`; Trimestral `$39.99` | Download grátis; assinatura exigida para acesso completo; trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/radiologic-technologists-exam/id6754094359` | 2026-11-29 |
| **Radiography Exam Prep** *(FLY SKY PTY LTD)* | Assinatura (questões) | `$16.99` *(IAP ativo)* | `$39.99` | Semanal `$6.99`; Vitalício `$79.99` | Descrição indica início gratuito (*"Start free, then unlock everything"*); trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/radiography-exam-prep-for-arrt/id6778985600` | 2026-11-29 |
| **Radiology Board Review 2026** *(GET EXAM SRL, 15 avaliações)* | Assinatura (questões de radiologia) | `$8.99` / `$15.99` | `$39.99` | Semanal `$9.99`; Trimestral `$8.49`–`$16.99` | Download grátis; trial: `não verificado na página da loja` | `https://apps.apple.com/us/app/radiology-board-review-2026/id1498416143` | 2026-11-29 |
| **iRadTech** *(Ballinger & Bruckner, 52 avaliações)* | App pago (guia de posicionamento) | — | — | Compra única **`$24.99`** | Sem plano grátis nem trial | `https://apps.apple.com/us/app/iradtech/id346126006` | 2026-11-29 |
| **X-Ray Positioning & Anatomy** *(Radiology Innovation Ltd, 5 avaliações)* | Freemium + compra única | — | — | Desbloqueio único **`$9.99`** (sem assinatura) | Download grátis; sem assinatura/trial | `https://apps.apple.com/us/app/x-ray-positioning-anatomy/id6797737354` | 2026-11-29 |
| **Basic Radiology** *(Martin Schranz, 159 avaliações)* | Freemium + compra única | — | — | Desbloqueio único Premium **`$9.99`** | Seleção gratuita de questões (*"Access to a selection of questions is available for free"*) | `https://apps.apple.com/us/app/basic-radiology/id1493399182` | 2026-11-29 |
| **Positioning Pro** *(ASA AARON WALDEN, 9 avaliações)* | App pago (posicionamento) | — | — | Compra única **`$4.99`** | Sem plano grátis nem trial | `https://apps.apple.com/us/app/positioning-pro/id6780101920` | 2026-11-29 |

### 3.2 Preços atuais do Radiant (Brasil) e faixas de preço da Apple em dólar mais próximas

- **Preços atuais no Brasil** (`radiant-app/ios/RadiantIlimitado.storekit`, auditado em `2026-11-29`):
  - **Mensal (`P1M`):** `R$ 19,90` (sem oferta introdutória paga; há apenas a `30-Minute Preview` gratuita não recorrente no app).
  - **Anual (`P1Y`):** `R$ 149,90` (~`R$ 12,49/mês`; **37,2% de desconto** sobre 12 × `R$ 19,90 = R$ 238,80`).
- **Conversão cambial de referência (Banco Central Europeu / Frankfurter API em `2026-11-27`, `https://api.frankfurter.app/latest?from=BRL&to=USD`, acesso `2026-11-29`):** `1 BRL = 0.18187 USD` (`1 USD ≈ R$ 5,50`).
  - `R$ 19,90` ≈ **`US$ 3.62`**
  - `R$ 149,90` ≈ **`US$ 27.26`**
- **Sistema de faixas da Apple em dólar (App Store Connect):** desde a atualização de preços de assinaturas da Apple (`https://developer.apple.com/help/app-store-connect/manage-in-app-purchases/manage-pricing-for-auto-renewable-subscriptions`, acesso `2026-11-29`), o desenvolvedor escolhe entre **900 pontos de preço** em USD (com passos de `$0.10`–`$1.00` terminando em `.99`, `.49` ou `.00`). Os pontos padrão `.99` mais próximos da conversão direta são:
  - **Mensal (equivalência direta):** `$2.99`, **`$3.99`** (imediatamente acima de `$3.62`), **`$4.99`**, `$5.99`, `$6.99`.
  - **Anual (equivalência direta):** `$24.99`, **`$27.99`** (imediatamente acima de `$27.26`), **`$29.99`**, **`$39.99`**, `$49.99`.

### 3.3 Recomendação de preço para a Decisão D6 (quem decide é o dono)

| Plano | Recomendação principal | Alternativa conservadora (paridade cambial) | Alternativa de margem (se retenção EUA = 30%) |
| --- | :---: | :---: | :---: |
| **Mensal** | **`$4.99 / month`** | `$3.99 / month` | `$6.99 / month` |
| **Anual** | **`$39.99 / year`** (`$3.33/mo`, 33% de desconto) | `$29.99 / year` (`$2.50/mo`, 37% de desconto sobre `$3.99`) | `$49.99 / year` (`$4.17/mo`, 40% de desconto) |

**Raciocínio da recomendação (`$4.99/month` e `$39.99/year`):**
1. **Diferença de proposta frente aos bancos de questões de `$35–$50/mês`:** Prepry (`$49.99/mês`), StudyBucky (`$44.99/mês`), RadReady (`$39.99/mês`) e similares trancam o conteúdo atrás de paywall e vendem promessa de exame. No `[US APP NAME]`, **todas as 40 unidades e 253 aulas ficam abertas no plano gratuito** — a assinatura libera apenas **Unlimited Hearts + 3 decorações exclusivas**. Cobrar `$17–$40/mês` sem paywall de conteúdo provocaria baixa conversão e cancelamentos rápidos.
2. **Posicionamento acessível abaixo de toda a concorrência de assinatura nos EUA:** a `$4.99/mês` e `$39.99/ano`, o app fica **44% a 90% abaixo** dos planos mensais dos concorrentes de assinatura observados (`$8.99`–`$49.99/mês`) e empata com o piso anual (`$39.99/ano`), preservando compra por impulso para estudantes universitários nos EUA.
3. **Margem frente a impostos sem tratado Brasil–EUA:** com D3 = pessoa física (`W-8BEN`) e sem tratado de bitributação Brasil–EUA, o contador ainda precisa confirmar se a retenção na fonte americana sobre vendas na App Store EUA será `0%` ou `30%` (somada à comissão de 15% do Apple Small Business Program ou 30% padrão). Ficar em `$4.99 / $39.99` (em vez de `$3.99 / $27.99`) protege a receita líquida por assinante caso haja retenção de 30%. *(Se o contador confirmar retenção de `30%` e o dono quiser manter margem líquida próxima ao BR, avaliar a alternativa `$6.99 / $49.99` antes de fechar D6.)*

---

## 4. Roteiro das capturas de tela em inglês (para Faixa A / EUA-B9)

> **Somente o roteiro:** as capturas reais pertencem à Faixa A (`EUA-A9`) e normalização à `EUA-B9`, seguindo `docs/store/ASSETS_DE_LOJA.md` (iPhone 6,7" `1290×2796` e 6,5" `1242×2688`, barra de status `9:41` + bateria cheia, variáveis do perfil `production`, RGB sem canal alfa, sem progresso zerado nas telas de perfil/trilha).

| Ordem | Arquivo sugerido | Tela do app a capturar (`en-US`) | Estado obrigatório na tela | Título na moldura (opcional, ≤ 38 chars) | Subtítulo (opcional, ≤ 52 chars) |
| :---: | --- | --- | --- | --- | --- |
| **1** | `01-path.png` | Aba **Study** (Trilha / Path) | Unidade 1 já com 1ª aula concluída (mostrar `XP > 0`, `Streak 1d`, `Hearts` visíveis, próximo passo destacado — nunca zerado). | `A clear path for radiology study` | `40 guided units, one short step at a time` |
| **2** | `02-lesson.png` | Abertura de uma aula da **Unidade 1** | Cena de sala com personagem (Pixel / equipe) em inglês americano natural, sem cortes de texto. | `Real exam-room scenarios` | `Practice positioning, physics, and safety` |
| **3** | `03-quiz.png` | Questão respondida com **folha de explicação** | Resposta correta selecionada + feedback explicativo no rodapé em inglês. | `Instant feedback that explains why` | `Build clinical reasoning, not rote guessing` |
| **4** | `04-formats.png` | Exercício interativo variado | Tela de classificar, ordenar ou comparar imagem/figura (já traduzida) com resposta conferida. | `Active practice across 40 units` | `From x-ray positioning to CT, MRI, and ultrasound` |
| **5** | `05-review.png` | Resumo da aula / fluxo de **Review** | Cartão de conclusão com estrelas, `+XP` e reforço da revisão espaçada. | `Spaced review that makes it stick` | `Revisit key concepts right before they fade` |
| **6** | `06-profile.png` | Aba **Profile** | Medalha/Badge conquistada, sequência ativa, meta diária e entrada da `Weekly League` (iOS). | `Study offline, with no account` | `Track your streak, badges, and Weekly League` |
| *(Extra revisão)* | `subscription-review.png` | Tela `[US APP NAME] Unlimited` *(só para App Review, não vai na galeria pública)* | Planos Mensal e Anual em **USD** via StoreKit Sandbox, mostrando Unlimited Hearts + 3 decorações, renovação, `Restore Purchases`, `Privacy Policy` e `Terms of Use`. | *(sem moldura — captura pura)* | *(sem moldura)* |

---

## 5. Tabela de auditoria: alegações da loja × Matriz de Conformidade × Código real

> Separada propositalmente dos textos acima (nada desta tabela vai para a loja). Cada alegação das Seções 1, 2 e 4 foi conferida contra [`docs/legal/eua/matriz-de-conformidade.md`](../legal/eua/matriz-de-conformidade.md) e contra o comportamento real verificado no repositório.

| Alegação usada nos textos de loja (`en-US`) | O que o app faz no código (verificado em `2026-11-29`) | Linha da `matriz-de-conformidade.md` | Situação |
| --- | --- | --- | --- |
| *"40 units and 253 lessons"* | Contagem direta em `content-manifest/rtg-2026/aulas/*.json`: `40` arquivos (`m01`–`m32` e 8 `s-*`) somando `253` aulas. *(Apenas publicar quando a tradução das 40 unidades fechar nas rodadas 5–8.)* | § 2.2 — Seção 5 da Lei da FTC (`15 U.S.C. § 45`) | **Conforme** (condicionado à conclusão da tradução das 40 unidades antes da 1.8.0) |
| *"positioning, radiation physics, radiation protection, image quality, equipment, and imaging specialties (CT, MRI, ultrasound, mammography, fluoroscopy, nuclear medicine, densitometry, dental radiography, interventional radiology, and radiation therapy)"* | Corresponde exatamente aos módulos `m01`–`m32` e às 8 especialidades `s-tc`, `s-rm`, `s-us`, `s-mn`, `s-md`, `s-od`, `s-ir`, `s-rt` + mamografia/fluoroscopia do catálogo. | § 2.2 — FTC Seção 5 | **Conforme** |
| *"Works offline"* / *"No account or login required: your study progress stays on your iPhone (and in your private iCloud Backup if enabled)"* | Arquitetura 100% local-first (`EXPO_PUBLIC_API_BASE_URL` ausente, `EXPO_PUBLIC_ENABLE_REMOTE_SYNC="false"`, AsyncStorage local + backup privado iCloud). | § 1, § 2.2 — FTC Seção 5, CalOPPA, Fichas de privacidade; § 3 | **Conforme** |
| *"Optional local Study Reminders that you control in Settings"* | `expo-notifications` 100% local (zero `getExpoPushTokenAsync` / `getDevicePushTokenAsync`), configurável nos Ajustes. | § 1, § 2.2 — FTC Seção 5, § 3 | **Conforme** |
| *"Optional Weekly League via Apple Game Center"* (somente App Store; omitido no Google Play) | `radiant-gamecenter` ativo em iOS (`EXPO_PUBLIC_ENABLE_LEAGUE="true"`), placar `radiant.liga.semanal.xp`, `gamePlayerID` escopado, opcional; inexistente no Android. | § 2.2 — Fichas de privacidade / Game Center; § 2.1 — Classificação etária | **Conforme** |
| *"Home Screen Widgets"* (somente App Store; omitido no Google Play) | `@bacons/apple-targets` (widget Swift com App Group local) ativo apenas no iOS. | § 1, § 2.2 — FTC Seção 5 | **Conforme** |
| *"All 40 units, lessons, reviews, and assessments are accessible in the free tier using regenerating Hearts (plus an optional one-time 30-Minute Preview of Unlimited Hearts that never charges you)"* | Conteúdo aberto no plano gratuito; `ConversionService.ts` implementa `SAMPLE_MINUTES = 30` uma única vez sem StoreKit nem conversão automática. Nunca chamado de *"Free Trial"*. | § 2.3 — ROSCA (`15 U.S.C. §§ 8401–8405`), Califórnia ARL (AB 2863); § 2.2 — FTC Seção 5 | **Conforme** (revisão final do texto da amostra pelo advogado em D4) |
| *"Unlock Unlimited Hearts and 3 exclusive profile decorations (Gold Frame, Comet Badge, and Gold Card) with a Monthly or Annual auto-renewable subscription... Manage or cancel anytime in iOS Settings..."* + links Privacy Policy & Terms of Use (somente App Store; omitido no Google Play) | StoreKit 2 mensal e anual em iOS; benefícios completos alinhados com `subscriptionCopy.ts` (`moldura-ouro`, `selo-cometa`, `cartao-dourado`); links exigidos pela Apple 3.1.2; Android não vende assinatura. | § 2.3 — ROSCA, Califórnia ARL (AB 2863), Apple Diretriz 3.1.2, Google Play Assinaturas; § 2.2 — FTC Seção 5 | **Conforme** (exige URLs HTTP 200 na EUA-B10) |
| *"Educational Use Only... It is not a medical device, does not provide medical advice, clinical diagnosis, or treatment recommendations, and is not affiliated with or endorsed by any certification or licensing organization."* | Mantém categoria **Education**, uso estritamente educacional e zero promessa clínica ou de exame. | § 2.4 — FDA *Non-Device Software Functions* (`21 U.S.C. § 360j(o)`); § 2.5 — Lanham Act / marcas de terceiros; Decisão D1 | **Conforme** |
| **Ausência total** de *"ARRT"*, *"ASRT"*, *"exam prep"*, *"pass your exam"*, *"certified"*, *"approved by"*, *"board-certified"*, depoimentos ou rankings (`"#1"`) em todos os textos de loja, keywords e capturas | Conferido por script automático na Seção 6 (`0` ocorrências nos blocos de loja). | § 2.5 — FTC Endorsement Guides (`16 CFR Part 255`), FTC Consumer Reviews Rule (`16 CFR Part 465`), Lanham Act; Decisão D1 | **Conforme** |

---

## 6. Script de conferência de limites, sobreposição de keywords e termos proibidos

O comando abaixo confere automaticamente todos os limites de caracteres (substituindo `[US APP NAME]` por `RadCadence` — o candidato mais longo de `nomes-candidatos.md` — e as URLs por exemplos realistas de 35 chars), verifica **zero repetição de palavras** entre Nome+Subtítulo e Keywords, e garante **zero marcas de terceiros ou termos proibidos** em todo texto voltado à loja (Seções 1, 2 e 4):

```bash
python3 - <<'PY'
import re

text = open("docs/store/textos-loja-en-US.md").read()
longest_name = "RadCadence" # 10 chars (mais longo em docs/store/eua/nomes-candidatos.md)
sample_priv = "https://radcadence.com/privacy-us/"
sample_terms = "https://radcadence.com/terms-us/"

def sub_placeholders(s):
    return (s.replace("[US APP NAME]", longest_name)
             .replace("[EN-US PRIVACY URL]", sample_priv)
             .replace("[EN-US TERMS URL]", sample_terms))

blocks = re.findall(r'```text\n(.*?)\n```', text, re.S)
# Expected order of ```text blocks:
# 0: App Store Name, 1: Subtitle, 2: Keywords, 3: Promo, 4: App Store Desc, 5: What's New,
# 6: Review Notes, 7: Play Title, 8: Play Short Desc, 9: Play Long Desc
specs = [
    ("App Store Name", blocks[0], 30),
    ("App Store Subtitle", blocks[1], 30),
    ("App Store Keywords", blocks[2], 100),
    ("App Store Promo Text", blocks[3], 170),
    ("App Store Description", blocks[4], 4000),
    ("App Store What's New (1.8.0)", blocks[5], 4000),
    ("App Store Review Notes", blocks[6], 4000),
    ("Google Play Title", blocks[7], 30),
    ("Google Play Short Description", blocks[8], 80),
    ("Google Play Long Description", blocks[9], 4000),
    ("Sub Group Display Name", "[US APP NAME] Unlimited", 30),
    ("Sub Monthly Display Name", "[US APP NAME] Unlimited Monthly", 30),
    ("Sub Monthly Description", "Unlimited Hearts and 3 exclusive profile decorations.", 55),
    ("Sub Annual Display Name", "[US APP NAME] Unlimited Annual", 30),
    ("Sub Annual Description", "Unlimited Hearts and 3 exclusive profile decorations.", 55),
    ("Game Center Leaderboard Name", "Weekly League", 30),
]

for label, raw, limit in specs:
    val = sub_placeholders(raw.strip())
    n = len(val)
    status = "OK" if n <= limit else "FAIL"
    print(f"[{status}] {label:32s}: {n:4d} / {limit:4d}")
    assert n <= limit, f"Exceeded {label}: {n} > {limit}"

# Keyword overlap check against Name + Subtitle (and all 10 candidate names)
name_sub_words = set(re.findall(r"[a-z0-9]+", sub_placeholders(blocks[0] + " " + blocks[1]).lower()))
kw_tokens = [k.strip().lower() for k in blocks[2].strip().split(",")]
overlap = [k for k in kw_tokens if k in name_sub_words]
print(f"[{'OK' if not overlap else 'FAIL'}] Keyword overlap with Name+Subtitle: {overlap}")
assert not overlap

# Forbidden terms / third-party trademarks check across all store-facing text (Sections 1, 2 and 4)
store_facing = "\n".join(blocks) + "\n" + text.split("## 4. Roteiro", 1)[1].split("## 5. Tabela", 1)[0]
store_low = store_facing.lower()
forbidden = [
    "arrt", "asrt", "acr", "rsna", "free trial", "exam prep", "prepare for the exam",
    "pass your", "board-certified", "approved by", "certified by", "lux", "doctor"
]
hits = [f for f in forbidden if re.search(r"\b" + re.escape(f) + r"\b", store_low)]
# Check Google Play text does NOT mention iOS-only features
play_low = (blocks[7] + "\n" + blocks[8] + "\n" + blocks[9]).lower()
play_forbidden = ["subscription", "unlimited", "game center", "weekly league", "widget", "apple", "eula", "iphone", "ios"]
play_hits = [f for f in play_forbidden if re.search(r"\b" + re.escape(f) + r"\b", play_low)]

print(f"[{'OK' if not hits else 'FAIL'}] Forbidden terms/trademarks in store copy: {hits}")
print(f"[{'OK' if not play_hits else 'FAIL'}] iOS-only leakage in Google Play copy: {play_hits}")
assert not hits and not play_hits
print("ALL STORE COPY CHECKS PASSED.")
PY
```
