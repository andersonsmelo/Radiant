# Respostas de suporte por país — RadTech Daily (`en-US`, iOS)

> **Aviso obrigatório:** este documento **não é parecer jurídico** e **não substitui** orientação de advogado licenciado em cada jurisdição. Trata-se de material operacional de atendimento ao cliente elaborado em **2026-12-22**, baseado exclusivamente nas páginas legais e de suporte já publicadas e no comportamento verificado no código do aplicativo (`origin/main`, commit `fc6eef9d`, iOS).

---

## 1. Contexto medido e regras operacionais de uso (`2026-12-22`)

### 1.1 Estado operacional e fontes publicadas

| Item | Estado medido em `2026-12-22` | Fonte no repositório |
| --- | --- | --- |
| **Política de privacidade em inglês** | Publicada em `2026-12-22` em `https://saudediagnostica.com/radtech-daily/en/privacy/` (SHA-256 `99aa9481…`, data efetiva `December 21, 2026`) | `docs/legal/eua/publicacao/privacy-policy-en-US.md`, `docs/legal/eua/publicacao/README.md` |
| **Página de suporte em inglês** | Publicada em `2026-12-22` em `https://saudediagnostica.com/radtech-daily/en/support/` (SHA-256 `df7e228b…`, atualizada em `December 21, 2026`) | `docs/legal/eua/publicacao/support-page-en-US.md`, `docs/legal/eua/publicacao/README.md` |
| **Página de suporte em português** | Publicada em `2026-12-22` em `https://saudediagnostica.com/radiant/suporte/` (SHA-256 `d56341df…`) | `docs/legal/pagina-de-suporte.md`, `docs/legal/eua/publicacao/README.md` |
| **Termos de Uso (EULA)** | Contrato Padrão da Apple (`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`) em todos os idiomas (decisão D4) | `radiant-app/src/config/legal.ts:6,15` |
| **Nova Zelândia (`NZL`)** | Aberta desde `2026-12-21`, ficha em inglês (`RadTech Daily`, `NZD 49.99` mensal / `NZD 249.99` anual) | `docs/store/ROTEIRO_ABERTURA_PAISES.md` |
| **Onda 1 (`CAN`, `GBR`, `AUS`, `PHL`)** | Preços aprovados agendados para entrar em vigor em **`2026-12-23`**; territórios ainda **fechados** em `2026-12-22` | `docs/store/ROTEIRO_ABERTURA_PAISES.md` |
| **Versão no ar na App Store** | `1.8.0 (24)` (somente iOS). A `main` já contém ajustes da `1.9.0` ainda não publicados (`formatShortDate` sem ambiguidade em inglês e widget seguindo inglês quando o aparelho não tem `pt`/`en`) | `docs/STATUS.md`, `radiant-app/src/localization/catalog.ts:104-112`, `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift:8-12` |

### 1.2 Regras inegociáveis para quem responde ao suporte

1. **Reembolso e desistência:** toda cobrança, cancelamento e pedido de reembolso ou desistência passa **sempre pela Apple** em `https://reportaproblem.apple.com`. **Nunca** escreva frases que neguem reembolso, declarem vendas finais ou limitem garantias e direitos legais obrigatórios do consumidor em nenhum país.
2. **Não inventar recursos:** o app **não** tem conta/login, **não** tem servidor de sincronização do desenvolvedor, **não** tem botão interno de reset de progresso, **não** tem seletor interno de idioma, **não** tem versão em francês e **não** é curso oficial de certificação nem dispositivo médico.
3. **Versão `1.8.0` vs. `1.9.0`:** ao responder sobre datas na tela de assinatura ou idioma do widget em aparelho configurado apenas em `fr-CA` ou `fil-PH`, lembre que a correção do formato de data (`Jan 5, 2027`) e a correção do idioma do widget (`WidgetLanguage.swift`) entram na `1.9.0` — não prometa a data de lançamento antes de o dono publicar a versão.
4. **Canal oficial e dados sensíveis:** todas as respostas saem por `anderson.smelo94@gmail.com` em nome de `Anderson Melo`. Nunca peça dados de cartão, senha da Conta Apple, exames pessoais ou dados identificáveis de pacientes.

---

## 2. Mapa rápido por país (Onda 0 e Onda 1)

| País (`ISO`) | Estado em `2026-12-22` | Moeda e preços aprovados (mensal / anual) | Termos Apple Media Services da loja (verificados HTTP 200 em `2026-12-22`) | Autoridade de privacidade citada na política | Particularidades de suporte |
| --- | --- | --- | --- | --- | --- |
| **Nova Zelândia** (`NZL`) | Aberta (`2026-12-21`) | `NZD 49.99` / `NZD 249.99` | `https://www.apple.com/legal/internet-services/itunes/nz/terms.html` | Office of the Privacy Commissioner (**OPC NZ**) | Garantias não renunciáveis do *Consumer Guarantees Act 1993* (CGA) e *Fair Trading Act 1986*; GST (15%) recolhido pela Apple. |
| **Canadá** (`CAN`) | Fechada (preço em `2026-12-23`) | `CAD 39.99` / `CAD 199.99` | `https://www.apple.com/legal/internet-services/itunes/ca/terms.html` · FR: `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html` | **OPC Canada** e **CAI** (Quebec) | **Pergunta extra obrigatória:** por que o app está em inglês e não em francês; *Privacy Officer* nomeado (`Anderson Melo`); consentimento `< 14` em Quebec; GST/HST/QST/PST via Apple. |
| **Reino Unido** (`GBR`) | Fechada (preço em `2026-12-23`) | `GBP 29.99` / `GBP 149.99` | `https://www.apple.com/legal/internet-services/itunes/uk/terms.html` | Information Commissioner's Office (**ICO** — `https://ico.org.uk/`) | Direito de desistência de 14 dias nos termos Apple UK; *Consumer Rights Act 2015* e regime de assinaturas do *DMCC Act 2024* (a partir de `2027-01-01`); UK VAT (20%) via Apple; UK GDPR (bases legais + ICO). |
| **Austrália** (`AUS`) | Fechada (preço em `2026-12-23`) | `AUD 49.99` / `AUD 249.99` | `https://www.apple.com/legal/internet-services/itunes/au/terms.html` | Office of the Australian Information Commissioner (**OAIC**) | Garantias não renunciáveis da *Australian Consumer Law* (ACL); GST (10%) via Apple; reforço de app estritamente educacional (não prestador de serviço de saúde nem rede social). |
| **Filipinas** (`PHL`) | Fechada (preço em `2026-12-23`) | `PHP 1,490` / `PHP 7,490` | `https://www.apple.com/legal/internet-services/itunes/ph/terms.html` | National Privacy Commission (**NPC**) | *Consumer Act* (RA 7394) e *Internet Transactions Act* (RA 11967); VAT digital (12%) via Apple; aparelho só em `fil-PH` abre o app em inglês (`en-US`). |

*(Nota operacional sobre preços: o valor exato exibido ao usuário na tela de planos e na folha de confirmação da Apple vem sempre do StoreKit 2 no momento da compra. Nunca confirme manualmente um preço diferente do que o StoreKit exibe no aparelho.)*

---

## 3. Nova Zelândia (`NZL`) — Respostas prontas em inglês

### 3.1 Reembolso e desistência (`NZL`)

**Suggested subject:** `Re: Refund Request for RadTech Daily Unlimited (New Zealand)`

> Hi there,
>
> Thank you for contacting us.
>
> All billing, payments, cancellations, and refund or statutory consumer remedy requests for `RadTech Daily Unlimited` are processed directly by Apple through the App Store. As an independent developer, we do not receive your payment details and cannot issue App Store refunds directly.
>
> To request a refund from Apple:
> 1. Visit `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Select the reason, choose your `RadTech Daily` subscription, and submit.
>
> If you also want to stop future renewals, please make sure to cancel the subscription in **iOS Settings → [Your Name] → Subscriptions**.
>
> Nothing in this message or on our support pages limits any mandatory rights or guarantees you have under New Zealand consumer law (including the Consumer Guarantees Act 1993 and Fair Trading Act 1986), and Apple's New Zealand Media Services Terms apply to App Store purchases. If you experienced a technical issue with the app, please let us know your iPhone model, iOS version, and app version so we can investigate.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,181-191` (cobrança exclusiva via Apple; sem dados de pagamento na ponte JS; revogação/reembolso escutados via `Transaction.updates`); `radiant-app/src/features/subscription/SubscriptionService.ts:103,168-175` (trata `revokedAt` e remoção de entitlement); `docs/legal/eua/publicacao/support-page-en-US.md:52-53`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:44,60-61`; Apple Support `118223` (`https://support.apple.com/en-us/118223`, lido em `2026-12-22`); Apple Media Services NZ (`https://www.apple.com/legal/internet-services/itunes/nz/terms.html`, lido em `2026-12-22`).

---

### 3.2 Cancelamento (`NZL`)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription`

> Hi there,
>
> You can cancel or change your `RadTech Daily Unlimited` subscription at any time through Apple:
>
> - **Inside the app:** open **Profile → Settings → RadTech Daily Unlimited → Manage Subscription** (this opens Apple's native subscription management sheet); or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → RadTech Daily → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** so you are not charged for the next billing period. After canceling, you keep Unlimited Hearts and the 3 exclusive profile decorations through the end of the period you already paid for. Once it expires, the app returns to the free version with **5 regenerating Hearts** (1 Heart refills every 30 minutes, and mistakes during Review never cost a Heart), and all of your study progress across all 40 units (253 lessons) stays intact.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139` (`SubscriptionCard`); `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267` (`manage()`, `subscriptionManage`, `subscriptionCancelInstructions`); `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146` e `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168` (`AppStore.showManageSubscriptions`); `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,204-209,291-298` (volta para vidas cheias ao expirar); `radiant-app/src/features/hearts/HeartsService.ts:3-5` (`MAX_HEARTS = 5`, `REFILL_MIN = 30`, `REVIEW_REWARD = 1`); `radiant-app/src/localization/subscriptionCopy.ts:2-6,80,93-95,105-108,118,142`; `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` unidades, `253` lições); `docs/legal/eua/publicacao/support-page-en-US.md:40-48`.

---

### 3.3 Restauração de compra (`NZL`)

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Purchase`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Confirm your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and go to **Profile → Settings → RadTech Daily Unlimited**.
> 3. Tap **Restore Purchases** and wait a moment while Apple verifies your active subscription (iOS may prompt for your Apple Account password and requires an internet connection).
>
> If your subscription still does not appear, please check **iOS Settings → [Your Name] → Subscriptions** to verify that `RadTech Daily Unlimited` is active on that Apple Account. If it is active and still not restoring, reply with your iPhone model, iOS version, and app version so we can help troubleshoot.
>
> *(Note: restoring a purchase restores your subscription entitlement; to transfer study progress to a new iPhone, turn on optional **iCloud Backup** in **Settings → iCloud Backup** on your previous iPhone or restore from an Apple device backup.)*
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139,167`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350` (`restore()`, `subscriptionRestore`); `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132` (`native.sync()`, `currentEntitlement()`); `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144` (`Transaction.currentEntitlements`, `AppStore.sync()`); `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `docs/legal/eua/publicacao/support-page-en-US.md:32-33,49-50`.

---

### 3.4 Preço e moeda (`NZL`)

**Suggested subject:** `Re: RadTech Daily Unlimited Pricing and Currency (NZD)`

> Hi there,
>
> Thank you for asking about pricing for `RadTech Daily Unlimited`.
>
> - **Local currency (NZD):** On the New Zealand App Store, prices are displayed and billed in **New Zealand Dollars (NZD)** directly through Apple's StoreKit. The exact price and billing period shown on the subscription screen and on Apple's purchase confirmation sheet before you confirm are always the amounts Apple charges.
> - **Plans and what is included:** All 40 units (253 lessons), spaced reviews, and assessments are available in the free version with 5 regenerating Hearts. `RadTech Daily Unlimited` is an optional Monthly or Annual auto-renewable subscription that unlocks **Unlimited Hearts** and **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`). For the Annual plan, the screen also displays an approximate monthly equivalent alongside the full annual price billed once per year.
> - **Taxes and regional pricing:** Pricing is set per App Store country/region and may differ from other storefronts. Applicable New Zealand GST and billing receipts are handled by Apple under Apple's Media Services Terms.
> - **30-Minute Preview:** If you try the one-time **30-Minute Preview** of Unlimited Hearts, it requires no payment method and **never** converts into a paid subscription.
>
> If you changed your Apple Account country/region recently and see an outdated currency, closing and reopening the subscription screen refreshes the storefront prices automatically.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179` (`displayPrice`, `price`, `currencyCode`, `Storefront.updates`); `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335` (`monthlyEquivalent`, `watchStorefront`, `displayPrice`, `subscriptionRenewalDisclosure`); `radiant-app/src/features/conversion/ConversionService.ts:12,158-177` (`SAMPLE_MINUTES = 30`, sem método de pagamento nem cobrança); `docs/legal/eua/publicacao/support-page-en-US.md:40-44`; `docs/store/ROTEIRO_ABERTURA_PAISES.md` (`NZD 49.99` mensal / `NZD 249.99` anual em vigor desde `2026-12-21`).

---

### 3.5 Pedido de dados e exclusão (`NZL`)

**Suggested subject:** `Re: Your Privacy Request and Deleting Your Data — RadTech Daily`

> Hi there,
>
> Thank you for your privacy request. Here is exactly what data exists and how to access or delete it:
>
> - **No app account or developer server:** `RadTech Daily` is local-first and works without creating an account or signing in. We **do not collect** your study progress, usage data, location, or personal profile on any server operated by us, and we do not run ads or third-party marketing trackers.
> - **Local data on your iPhone:** Your study progress and preferences are stored only on your device. To erase all local app data, **delete `RadTech Daily`** from your iPhone.
> - **Optional iCloud Backup:** In **Settings → iCloud Backup**, you can turn on optional backup (it starts turned off). If you turned it on, a copy of your progress is saved in the **private database of your own Apple iCloud account** (Apple CloudKit), which **we cannot read, access, or delete**. Turning the switch off in the app stops future backups but does not erase the copy already stored in iCloud. To delete it, open **iOS Settings → [Your Name] → iCloud**, manage your iCloud storage, and remove `RadTech Daily`'s data. (Separately, if you use Apple's device-wide iCloud Backup, iOS manages that backup under Apple's settings and terms.)
> - **Support emails:** The only personal information we directly hold is any email you voluntarily sent to `anderson.smelo94@gmail.com`. Please reply to confirm if you would like a copy, correction, or complete deletion of your email thread from our inbox, and we will complete it promptly.
>
> You can review our full Privacy Policy at `https://saudediagnostica.com/radtech-daily/en/privacy/`. If you are not satisfied with our response, you also have the right to contact New Zealand's **Office of the Privacy Commissioner** (`https://www.privacy.org.nz/`).
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/eas.json:78-94` e `radiant-app/src/config.ts:17-24` (`REMOTE_SYNC=false`, sem `API_BASE_URL`, sem `SENTRY_DSN`); `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54` (`0` adapters de product analytics registrados); `radiant-app/app.json:17-22,27` (CloudKit `iCloud.com.ascendcreative.radiant`, `RCTAsyncStorageExcludeFromBackup: false`); `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51` (`container.privateCloudDatabase`); `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188` (`enabled: false` inicial; `setEnabled(false)` para novos backups e marca `backupEnabled: false` sem apagar o registro remoto); `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101` (campos incluídos no backup); `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:12,26-36,41-49,96-107`; `docs/legal/eua/publicacao/support-page-en-US.md:29-36`.

---

### 3.6 Menor de idade (`NZL`)

**Suggested subject:** `Re: Age Rating, Minors, and Privacy in RadTech Daily`

> Hi there,
>
> Thank you for reaching out with your question about minors using `RadTech Daily`.
>
> - **Intended audience & rating:** `RadTech Daily` is an educational study app designed for adult students and learners of radiology and medical imaging, rated **13+** on the App Store, and is **not directed to children**. It has no user-generated content, no chat, no ads, and no marketing trackers.
> - **No personal data collection:** The app works without an account or login and does not collect personal information on our servers. Where Apple enables its **Declared Age Range** feature under local law (iOS 26.2 or later), the app receives only an age range from Apple if you choose to share it, keeps it in memory only for the current session, never stores or transmits it, and never restricts access to lessons.
> - **Purchases by minors:** Any subscription purchase is processed through Apple and follows Apple's Family Sharing and **Ask to Buy** parental approval controls. If an Ask to Buy request is pending, the app shows a waiting notice and does not charge anything until a parent or guardian approves it. For any purchase refund request, please contact Apple at `https://reportaproblem.apple.com` (nothing here limits statutory consumer rights).
> - **Deleting a minor's support email:** If you are a parent or guardian and believe a child or minor has emailed us at `anderson.smelo94@gmail.com`, please reply and we will promptly delete the message and any email details from our inbox.
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/app.json:23` (`com.apple.developer.declared-age-range: true`); `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48` (`isEligibleForAgeFeatures`, `ageGates: 13, 18`, sem gravação nem envio); `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36` (apenas em memória; nunca bloqueia); `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250` (`ASK_TO_BUY_WINDOW_MS = 24h`, estado `pending`); `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:204-211`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:86-90`; Apple Support `105055` (`https://support.apple.com/en-us/105055`, Ask to Buy, lido em `2026-12-22`).

---

## 4. Canadá (`CAN`) — Respostas prontas em inglês

### 4.1 Reembolso e desistência (`CAN`)

**Suggested subject:** `Re: Refund Request for RadTech Daily Unlimited (Canada)`

> Hi there,
>
> Thank you for contacting us.
>
> All billing, payments, cancellations, and refund or statutory withdrawal requests for `RadTech Daily Unlimited` are handled directly by Apple through the App Store. As the app developer, we do not have access to your payment details and cannot process App Store refunds directly.
>
> To request a refund from Apple:
> 1. Visit `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Choose the reason, select your `RadTech Daily` subscription, and submit.
>
> If you also want to prevent future renewals, please cancel the subscription under **iOS Settings → [Your Name] → Subscriptions**.
>
> Nothing in this reply or on our support pages limits any mandatory consumer protection rights applicable in your Canadian province or territory (including Quebec), and Apple's Canadian Media Services Terms apply to App Store purchases. If you ran into a technical problem, please share your iPhone model, iOS version, and app version so we can investigate.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,181-191`; `radiant-app/src/features/subscription/SubscriptionService.ts:103,168-175`; `docs/legal/eua/publicacao/support-page-en-US.md:52-53`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:44,60-61`; Apple Support `118223` (`https://support.apple.com/en-us/118223`, lido em `2026-12-22`); Apple Media Services CA (`https://www.apple.com/legal/internet-services/itunes/ca/terms.html` e FR `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html`, lidos em `2026-12-22`).

---

### 4.2 Cancelamento (`CAN`)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription (Canada)`

> Hi there,
>
> You can cancel or switch your `RadTech Daily Unlimited` plan at any time directly through Apple:
>
> - **Inside the app:** open **Profile → Settings → RadTech Daily Unlimited → Manage Subscription**; or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → RadTech Daily → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** to avoid being charged for the next billing period. After canceling, you keep Unlimited Hearts and the 3 exclusive profile decorations until the end of the period you already paid for. When that period ends, the app returns to the free tier with **5 regenerating Hearts** (1 Heart refills every 30 minutes; mistakes during Review never cost a Heart), and all of your study progress across all 40 units (253 lessons) remains saved on your iPhone.
>
> Nothing here limits any mandatory cancellation or renewal rights under applicable Canadian federal or provincial consumer laws (including Quebec).
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168`; `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,204-209,291-298`; `radiant-app/src/features/hearts/HeartsService.ts:3-5`; `radiant-app/src/localization/subscriptionCopy.ts:2-6,80,93-95,105-108,118,142`; `docs/legal/eua/publicacao/support-page-en-US.md:40-48`.

---

### 4.3 Restauração de compra (`CAN`)

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Purchase`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Make sure your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and navigate to **Profile → Settings → RadTech Daily Unlimited**.
> 3. Tap **Restore Purchases** and wait a moment for the App Store to confirm your entitlement (an internet connection and Apple Account authentication may be required).
>
> If the subscription is not recognized right away, please check **iOS Settings → [Your Name] → Subscriptions** to confirm it is still active on that Apple Account, and let us know your iPhone model, iOS version, and app version if the issue persists.
>
> *(Note: restoring purchases restores subscription access; to transfer study progress between iPhones, enable optional **iCloud Backup** in **Settings → iCloud Backup** on the old iPhone or restore from an Apple device backup.)*
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139,167`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144`; `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `docs/legal/eua/publicacao/support-page-en-US.md:32-33,49-50`.

---

### 4.4 Preço e moeda (`CAN`)

**Suggested subject:** `Re: RadTech Daily Unlimited Pricing and Currency (CAD)`

> Hi there,
>
> Thank you for asking about pricing for `RadTech Daily Unlimited` in Canada.
>
> - **Local currency (CAD):** On the Canadian App Store, subscription prices are displayed and billed in **Canadian Dollars (CAD)** directly through Apple's StoreKit. The exact price and billing cycle shown on the in-app subscription screen and on Apple's confirmation sheet before purchase are always the final terms charged by Apple.
> - **Plans and what is included:** All 40 units (253 lessons), spaced reviews, and assessments are available in the free version with 5 regenerating Hearts. `RadTech Daily Unlimited` is an optional Monthly or Annual auto-renewable subscription that unlocks **Unlimited Hearts** and **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`). On the Annual plan, the screen shows an approximate monthly equivalent alongside the full annual price billed once per year.
> - **Taxes and regional pricing:** Pricing is configured per App Store country/region and can differ from other storefronts (such as the U.S.). Applicable Canadian taxes (such as GST/HST/QST/PST) and receipts are handled directly by Apple under Apple's Canadian Media Services Terms.
> - **30-Minute Preview:** The one-time **30-Minute Preview** of Unlimited Hearts does not ask for payment details and never converts into a paid subscription.
>
> If you recently switched your Apple Account country/region, reopening the subscription screen automatically updates prices to your current storefront currency.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335`; `radiant-app/src/features/conversion/ConversionService.ts:12,158-177`; `docs/legal/eua/publicacao/support-page-en-US.md:40-44`; `docs/store/ROTEIRO_ABERTURA_PAISES.md` (`CAD 39.99` mensal / `CAD 199.99` anual agendados para `2026-12-23`, território ainda fechado em `2026-12-22`).

---

### 4.5 Pedido de dados e exclusão (`CAN`)

**Suggested subject:** `Re: Your Privacy / Data Access & Deletion Request — RadTech Daily (Canada)`

> Hi there,
>
> Thank you for contacting me as the **Person Responsible for the Protection of Personal Information (Privacy Officer)** for `RadTech Daily`. Here is a clear summary of how your data is handled and how you can access or delete it:
>
> - **No app account or developer server:** `RadTech Daily` is **local-first** — there is no sign-up or login, and we **do not collect** your study progress, personal profile, location, or health data on our servers. We do not run ads, third-party marketing trackers, or automated profiling.
> - **Local data on your iPhone:** Study progress and preferences live solely in the app's local sandbox on your iPhone. To delete all local app data, **delete `RadTech Daily`** from your iPhone.
> - **Optional iCloud Backup:** Optional **iCloud Backup** (**Settings → iCloud Backup**) starts turned off. If you turn it on, a copy of your study progress is stored in the **private database of your own Apple iCloud account** (Apple CloudKit), which **we cannot read, access, or delete**. Turning the switch off stops future backups but does not erase the existing copy in iCloud. To delete that copy, open **iOS Settings → [Your Name] → iCloud**, manage your iCloud storage, and remove `RadTech Daily`'s data. (Apple's device-wide iCloud Backup is managed separately under Apple's settings and privacy policy.)
> - **Support emails & international processing:** The only personal information we directly receive is an email you voluntarily send to `anderson.smelo94@gmail.com`. Because I am an individual developer based in Brazil (and infrastructure providers such as Apple and Expo operate servers in the United States and other jurisdictions), support emails and technical connection metadata (such as Expo update checks) are processed outside Canada and outside Quebec. Please reply if you want a copy, correction, or complete deletion of your support email thread from our inbox, and I will handle it promptly.
>
> Full details are in our Privacy Policy at `https://saudediagnostica.com/radtech-daily/en/privacy/`. If you remain unsatisfied with our response, you may also contact the **Office of the Privacy Commissioner of Canada** (`https://www.priv.gc.ca/`) or, in Quebec, the **Commission d'accès à l'information (CAI)** (`https://www.cai.gouv.qc.ca/`).
>
> Best regards,  
> Anderson Melo  
> Person Responsible for the Protection of Personal Information — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/eas.json:78-94`; `radiant-app/src/config.ts:17-24`; `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54`; `radiant-app/app.json:17-22,27,94-96`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188`; `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:5-6,12,20,26-36,41-58,96-112,126-127`; `docs/legal/eua/publicacao/support-page-en-US.md:29-36`.

---

### 4.6 Menor de idade (`CAN`)

**Suggested subject:** `Re: Minors, Age of Consent, and Privacy in RadTech Daily (Canada)`

> Hi there,
>
> Thank you for writing to us about minors using `RadTech Daily`.
>
> - **Intended audience & rating:** `RadTech Daily` is an educational study tool designed for adult students and learners of radiology and medical imaging, rated **13+** on the App Store, and is **not directed to children**. It contains no ads, no chat or user-generated content, and no behavioral tracking.
> - **No personal data collected from minors:** The app requires no account or login and does not collect personal information on our servers. We do not knowingly collect personal information from children under 13 or below the applicable regional age of consent (including **under 14 in Quebec**). Where local law requires Apple's **Declared Age Range** feature (iOS 26.2 or later), the app receives only an age range if you choose to share it, keeps it in memory only for that session, never stores or sends it, and never restricts lessons.
> - **Purchases by minors:** All subscription billing goes through Apple and respects Apple's Family Sharing and **Ask to Buy** parental approval. For refund requests on purchases made by a minor, please submit a request directly to Apple at `https://reportaproblem.apple.com` (nothing here limits applicable statutory consumer rights).
> - **Deleting a minor's support email:** If you are a parent or guardian and believe a minor has sent personal information to `anderson.smelo94@gmail.com`, please reply and we will promptly delete the message from our inbox.
>
> Best regards,  
> Anderson Melo  
> Person Responsible for the Protection of Personal Information — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/app.json:23`; `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36`; `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:204-211`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:86-90`; Apple Support `105055` (`https://support.apple.com/en-us/105055`, lido em `2026-12-22`).

---

### 4.7 Por que o app está em inglês e não em francês (`CAN`)

**Suggested subject:** `Re: Language Availability in RadTech Daily (English / French in Canada)`

> Hi there,
>
> Thank you for reaching out and sharing your feedback about French language support in Canada.
>
> Currently, `RadTech Daily` is available only in **English (`en-US`)** and **Portuguese (`pt-BR`)** — there is no French version of the app anywhere at this time. The app follows your iPhone's language settings automatically (there is no separate in-app language toggle): devices set to English open in English, devices set to Portuguese open in Portuguese, and devices set to any other language (including **French — Canada**) open in **English** as the app's fallback language.
>
> All 40 study units (253 lessons) are available in English in the app, and Apple provides the Canadian App Store Media Services Terms in French at `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html`.
>
> We do not have a release date to promise for a French translation right now, as translating and reviewing 253 technical radiology lessons requires dedicated work, but I have noted your request for French support.
>
> If you subscribed and would like to cancel or request a refund because French is not available, you can cancel anytime in **iOS Settings → [Your Name] → Subscriptions** and request a refund directly from Apple at `https://reportaproblem.apple.com`. Nothing here limits your mandatory rights under Canadian or Quebec consumer law.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

*(Nota operacional interna — **não colar no e-mail** salvo se o usuário relatar o problema do widget na versão `1.8.0`: na `1.8.0` atualmente no ar, um iPhone configurado exclusivamente em `fr-CA` sem inglês na lista exibe o app em inglês, mas o widget da tela inicial cai em português; a correção em `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift:8-12` já está na `main` para a `1.9.0`. Se o usuário relatar isso na `1.8.0`, informe que adicionar English como segundo idioma preferido no iOS contorna o widget até a atualização.)*

**Sustentação no código e fontes:** `radiant-app/app.json:47-53` (`locales` e `supportedLocales: ["pt-BR", "en-US"]`); `radiant-app/src/localization/catalog.ts:22,85-94` (`resolveLocale`: `pt` → `pt-BR`, `en` → `en-US`, fallback `en-US`); `radiant-app/src/localization/localization.tsx:7-14`; `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift:8-12` (correção na `main` para `1.9.0`); `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` unidades, `253` lições); `docs/plans/2026-12-19-abertura-internacional.md:58,337` (decisão I8: Canadá abre em inglês; francês fora deste plano); Apple Media Services CA FR (`https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html`, HTTP 200 em `2026-12-22`).

---

## 5. Reino Unido (`GBR`) — Respostas prontas em inglês

### 5.1 Reembolso e desistência (`GBR`)

**Suggested subject:** `Re: Refund or Cancellation Right Request — RadTech Daily Unlimited (UK)`

> Hi there,
>
> Thank you for contacting us.
>
> All billing, payments, cancellations, and refund or statutory right-to-cancel (14-day withdrawal) requests for `RadTech Daily Unlimited` are processed directly by Apple through the App Store. As an independent developer, we do not have access to your payment details and cannot issue App Store refunds directly.
>
> To request a refund or exercise your right to cancel with Apple:
> 1. Visit `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Select the reason, choose your `RadTech Daily` subscription, and submit.
>
> If you also want to stop future renewals, please make sure to cancel the subscription in **iOS Settings → [Your Name] → Subscriptions**.
>
> Nothing in this message or on our support pages limits your statutory rights under UK consumer law (including the Consumer Rights Act 2015, the Consumer Contracts Regulations 2013, and UK subscription rules), and Apple's UK Media Services Terms apply to App Store purchases. If you encountered a technical fault in the app, please let us know your iPhone model, iOS version, and app version so we can investigate.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,181-191`; `radiant-app/src/features/subscription/SubscriptionService.ts:103,168-175`; `docs/legal/eua/publicacao/support-page-en-US.md:52-53`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:44,60-61`; Apple Support `118223` (`https://support.apple.com/en-us/118223`, lido em `2026-12-22`); Apple Media Services UK (`https://www.apple.com/legal/internet-services/itunes/uk/terms.html`, lido em `2026-12-22` — contém expressamente *right of cancellation* / 14 dias e `reportaproblem`).

---

### 5.2 Cancelamento (`GBR`)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription (UK)`

> Hi there,
>
> You can cancel or change your `RadTech Daily Unlimited` subscription at any time directly through Apple:
>
> - **Inside the app:** open **Profile → Settings → RadTech Daily Unlimited → Manage Subscription**; or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → RadTech Daily → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** so you are not charged for the next billing period. After canceling, you retain Unlimited Hearts and the 3 exclusive profile decorations until the end of the billing period you have already paid for. When that period ends, your app returns to the free tier with **5 regenerating Hearts** (1 Heart refills every 30 minutes, and mistakes during Review never cost a Heart), with all of your study progress across all 40 units (253 lessons) preserved.
>
> Nothing here limits your statutory cancellation or refund rights under UK consumer law (for refunds, please visit `https://reportaproblem.apple.com`).
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168`; `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,204-209,291-298`; `radiant-app/src/features/hearts/HeartsService.ts:3-5`; `radiant-app/src/localization/subscriptionCopy.ts:2-6,80,93-95,105-108,118,142`; `docs/legal/eua/publicacao/support-page-en-US.md:40-48`.

---

### 5.3 Restauração de compra (`GBR`)

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Purchase`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Check that your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and go to **Profile → Settings → RadTech Daily Unlimited**.
> 3. Tap **Restore Purchases** and wait a moment while Apple verifies your active subscription (this requires an internet connection and may prompt for your Apple Account password).
>
> If your subscription is still not restored, please check **iOS Settings → [Your Name] → Subscriptions** to confirm it is active under that Apple Account, and reply with your iPhone model, iOS version, and app version so we can investigate.
>
> *(Note: restoring purchases restores your subscription access; to move study progress to a new iPhone, turn on optional **iCloud Backup** in **Settings → iCloud Backup** on your old iPhone or restore from an Apple device backup.)*
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139,167`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144`; `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `docs/legal/eua/publicacao/support-page-en-US.md:32-33,49-50`.

---

### 5.4 Preço e moeda (`GBR`)

**Suggested subject:** `Re: RadTech Daily Unlimited Pricing and Currency (GBP)`

> Hi there,
>
> Thank you for asking about pricing for `RadTech Daily Unlimited` in the United Kingdom.
>
> - **Local currency (GBP):** On the UK App Store, prices are displayed and billed in **British Pounds (GBP)** directly via Apple's StoreKit. The exact price and billing cycle displayed on the in-app subscription screen and on Apple's confirmation sheet before you confirm are always the amounts Apple charges.
> - **Plans and what is included:** All 40 units (253 lessons), spaced reviews, and assessments are available in the free tier with 5 regenerating Hearts. `RadTech Daily Unlimited` is an optional Monthly or Annual auto-renewable subscription that unlocks **Unlimited Hearts** and **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`). For the Annual plan, the screen shows an approximate monthly equivalent alongside the full annual price billed once per year.
> - **VAT and regional pricing:** Pricing is set per App Store country/region and may differ from other storefronts. Applicable UK VAT and billing receipts are handled by Apple under Apple's UK Media Services Terms.
> - **30-Minute Preview:** The one-time **30-Minute Preview** of Unlimited Hearts does not ask for payment details and never converts into a paid subscription.
>
> If you recently changed your Apple Account country/region, reopening the subscription screen refreshes the storefront currency automatically.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

*(Nota operacional interna — **não colar no e-mail** salvo se o usuário perguntar sobre formato de data na `1.8.0`: na versão `1.8.0` no ar, a data de renovação em inglês usa `MM/DD/YYYY`; a correção para mês abreviado por extenso em `radiant-app/src/localization/catalog.ts:104-112` já está na `main` para a `1.9.0`.)*

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335`; `radiant-app/src/features/conversion/ConversionService.ts:12,158-177`; `docs/legal/eua/publicacao/support-page-en-US.md:40-44`; `docs/store/ROTEIRO_ABERTURA_PAISES.md` (`GBP 29.99` mensal / `GBP 149.99` anual agendados para `2026-12-23`, território ainda fechado em `2026-12-22`).

---

### 5.5 Pedido de dados e exclusão (`GBR`)

**Suggested subject:** `Re: Your UK GDPR Privacy / Data Deletion Request — RadTech Daily`

> Hi there,
>
> Thank you for your data protection request. Here is how `RadTech Daily` handles data and how we can fulfil your request under the UK GDPR:
>
> - **No app account or developer server:** `RadTech Daily` is **local-first** — there is no sign-up or login, and we **do not collect** your study progress, profile, location, or health data on our servers. We do not run ads, third-party marketing trackers, or automated profiling/decision-making.
> - **Local data on your iPhone:** Your study progress and preferences are stored only in the app's local iOS sandbox. To erase all local app data, **delete `RadTech Daily`** from your iPhone.
> - **Optional iCloud Backup:** Optional **iCloud Backup** (**Settings → iCloud Backup**) starts turned off. If turned on, it saves a copy of your progress to the **private database of your own Apple iCloud account** (Apple CloudKit), which **we cannot read, access, or delete**. Turning the switch off stops future backups but does not erase the copy already in iCloud. To delete it, open **iOS Settings → [Your Name] → iCloud**, manage your iCloud storage, and remove `RadTech Daily`'s data. (Apple's device-wide iCloud Backup is separate and managed in iOS Settings under Apple's privacy policy.)
> - **Support emails (the only personal data we directly hold):** When you email `anderson.smelo94@gmail.com`, we process your message only to answer your inquiry, provide technical support, or resolve complaints (UK GDPR Art. 6(1)(b) and (f), or Art. 6(1)(c) for legal obligations). Please reply to confirm whether you would like access to, rectification of, or erasure of your email thread from our inbox, and we will act promptly within statutory timeframes.
>
> You can read our full Privacy Policy at `https://saudediagnostica.com/radtech-daily/en/privacy/`. If you are not satisfied with our response to your privacy request or complaint, you also have the right to lodge a complaint with the UK **Information Commissioner's Office (ICO)** at `https://ico.org.uk/`.
>
> Best regards,  
> Anderson Melo  
> Data Controller — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/eas.json:78-94`; `radiant-app/src/config.ts:17-24`; `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54`; `radiant-app/app.json:17-22,27`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188`; `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:12,26-36,41-49,94-105`; `docs/legal/eua/publicacao/support-page-en-US.md:29-36`.

---

### 5.6 Menor de idade (`GBR`)

**Suggested subject:** `Re: Age Rating, Under-18 Users, and Privacy in RadTech Daily (UK)`

> Hi there,
>
> Thank you for asking about younger users and privacy in `RadTech Daily`.
>
> - **Intended audience & rating:** `RadTech Daily` is an educational study app built for adult students and learners of radiology and medical imaging, rated **13+** on the App Store, and is **not directed to children**. It has no ads, no cross-app tracking, no profiling, no geolocation, and no user-generated content or chat.
> - **High privacy by default:** The app works without an account or sign-in and stores study progress locally on the device (optional iCloud Backup and optional Game Center Weekly League start off / require explicit user action). Where Apple enables its **Declared Age Range** feature under applicable law (iOS 26.2 or later), the app receives only an age range if shared, keeps it strictly in memory for that session, never stores or sends it, and never restricts lessons.
> - **Purchases by minors:** Any subscription purchase is handled by Apple and follows Apple's Family Sharing and **Ask to Buy** parental approval controls. Refund requests are handled by Apple at `https://reportaproblem.apple.com` (nothing here limits UK statutory consumer rights).
> - **Deleting a minor's support email:** If you are a parent or guardian and believe a child or minor has emailed `anderson.smelo94@gmail.com`, please reply and we will promptly delete the message from our inbox. You also have the right to contact the UK **ICO** (`https://ico.org.uk/`) if you are not satisfied with our privacy response.
>
> Best regards,  
> Anderson Melo  
> Data Controller — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/app.json:23,25-29`; `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36`; `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27` (`enabled: false`); `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:86-90,103-104`; `docs/legal/internacional/questionarios-e-classificacao-por-regiao.md` (nota interna UK Children's Code); Apple Support `105055` (`https://support.apple.com/en-us/105055`, lido em `2026-12-22`).

---

## 6. Austrália (`AUS`) — Respostas prontas em inglês

### 6.1 Reembolso e desistência (`AUS`)

**Suggested subject:** `Re: Refund Request for RadTech Daily Unlimited (Australia)`

> Hi there,
>
> Thank you for contacting us.
>
> All billing, payments, cancellations, and refund requests for `RadTech Daily Unlimited` are processed directly by Apple through the App Store. As the app developer, we do not have access to your payment details and cannot issue App Store refunds directly.
>
> To request a refund from Apple:
> 1. Go to `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Select the reason, choose your `RadTech Daily` subscription, and submit.
>
> If you also want to stop future renewals, please make sure to cancel the subscription under **iOS Settings → [Your Name] → Subscriptions**.
>
> Nothing in this message or on our support pages excludes, restricts, or modifies any mandatory consumer guarantees or remedies you have under the **Australian Consumer Law (ACL)**, and Apple's Australian Media Services Terms apply to App Store purchases. If you experienced a technical fault in the app, please let us know your iPhone model, iOS version, and app version so we can investigate.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,181-191`; `radiant-app/src/features/subscription/SubscriptionService.ts:103,168-175`; `docs/legal/eua/publicacao/support-page-en-US.md:52-53`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:44,60-61`; Apple Support `118223` (`https://support.apple.com/en-us/118223`, lido em `2026-12-22`); Apple Media Services AU (`https://www.apple.com/legal/internet-services/itunes/au/terms.html`, lido em `2026-12-22` — cita expressamente *Australian Consumer Law* e `reportaproblem`).

---

### 6.2 Cancelamento (`AUS`)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription (Australia)`

> Hi there,
>
> You can cancel or switch your `RadTech Daily Unlimited` subscription at any time directly through Apple:
>
> - **Inside the app:** open **Profile → Settings → RadTech Daily Unlimited → Manage Subscription**; or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → RadTech Daily → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** so you are not charged for the next billing period. After canceling, you keep Unlimited Hearts and the 3 exclusive profile decorations through the end of the period you already paid for. When it expires, the app returns to the free tier with **5 regenerating Hearts** (1 Heart refills every 30 minutes, and mistakes during Review never cost a Heart), and all of your study progress across all 40 units (253 lessons) stays intact.
>
> Nothing here limits any mandatory consumer rights under the Australian Consumer Law.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168`; `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,204-209,291-298`; `radiant-app/src/features/hearts/HeartsService.ts:3-5`; `radiant-app/src/localization/subscriptionCopy.ts:2-6,80,93-95,105-108,118,142`; `docs/legal/eua/publicacao/support-page-en-US.md:40-48`.

---

### 6.3 Restauração de compra (`AUS`)

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Purchase`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Make sure your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and go to **Profile → Settings → RadTech Daily Unlimited**.
> 3. Tap **Restore Purchases** and wait a moment while Apple verifies your active subscription (this requires an internet connection and may prompt for your Apple Account password).
>
> If the restore does not recognize your subscription right away, please check **iOS Settings → [Your Name] → Subscriptions** to confirm it is still active under that Apple Account, and let us know your iPhone model, iOS version, and app version if the issue continues.
>
> *(Note: restoring purchases restores your subscription access; to transfer study progress to a new iPhone, turn on optional **iCloud Backup** in **Settings → iCloud Backup** on your old iPhone or restore from an Apple device backup.)*
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139,167`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144`; `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `docs/legal/eua/publicacao/support-page-en-US.md:32-33,49-50`.

---

### 6.4 Preço e moeda (`AUS`)

**Suggested subject:** `Re: RadTech Daily Unlimited Pricing and Currency (AUD)`

> Hi there,
>
> Thank you for asking about pricing for `RadTech Daily Unlimited` in Australia.
>
> - **Local currency (AUD):** On the Australian App Store, subscription prices are displayed and billed in **Australian Dollars (AUD)** directly through Apple's StoreKit. The exact price and billing cycle displayed on the in-app subscription screen and on Apple's purchase confirmation sheet before you confirm are always the amounts Apple charges.
> - **Plans and what is included:** All 40 units (253 lessons), spaced reviews, and assessments are included in the free version with 5 regenerating Hearts. `RadTech Daily Unlimited` is an optional Monthly or Annual auto-renewable subscription that unlocks **Unlimited Hearts** and **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`). For the Annual plan, the screen displays an approximate monthly equivalent alongside the full annual price billed once per year.
> - **GST and regional pricing:** Pricing is configured per App Store country/region and may differ from other storefronts. Applicable Australian GST and receipts are handled directly by Apple under Apple's Australian Media Services Terms.
> - **30-Minute Preview:** The one-time **30-Minute Preview** of Unlimited Hearts does not ask for payment details and never converts into a paid subscription.
>
> If you recently switched your Apple Account country/region, reopening the subscription screen refreshes your storefront currency automatically.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

*(Nota operacional interna — **não colar no e-mail** salvo se o usuário perguntar sobre formato de data na `1.8.0`: na versão `1.8.0` no ar, a data de renovação em inglês usa `MM/DD/YYYY`; a correção para mês abreviado por extenso em `radiant-app/src/localization/catalog.ts:104-112` entra na `1.9.0`.)*

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335`; `radiant-app/src/features/conversion/ConversionService.ts:12,158-177`; `docs/legal/eua/publicacao/support-page-en-US.md:40-44`; `docs/store/ROTEIRO_ABERTURA_PAISES.md` (`AUD 49.99` mensal / `AUD 249.99` anual agendados para `2026-12-23`, território ainda fechado em `2026-12-22`).

---

### 6.5 Pedido de dados e exclusão (`AUS`)

**Suggested subject:** `Re: Your Privacy Request and Deleting Your Data — RadTech Daily (Australia)`

> Hi there,
>
> Thank you for your privacy request. Here is how `RadTech Daily` handles data and how to access or delete it:
>
> - **Educational app, no developer server, no health data:** `RadTech Daily` is strictly a **local-first educational study app** (it is not a health service provider and does not collect personal health data, medical records, or patient information). You do not create an account or sign in, we **do not collect** personal information in the app, and we do not sell or trade personal information or run ads.
> - **Local data on your iPhone:** Study progress and preferences are stored solely on your iPhone. To delete all local app data, **delete `RadTech Daily`** from your iPhone.
> - **Optional iCloud Backup:** Optional **iCloud Backup** (**Settings → iCloud Backup**) starts turned off. If you turn it on, a copy of your progress is saved to the **private database of your own Apple iCloud account** (Apple CloudKit), which **we cannot read, access, or delete**. Turning the switch off stops future backups but does not delete the copy already stored in iCloud. To erase it, open **iOS Settings → [Your Name] → iCloud**, manage your iCloud storage, and remove `RadTech Daily`'s data. (Apple's device-wide iCloud Backup is managed separately under Apple's settings and privacy policy.)
> - **Support emails:** The only personal information we directly receive is any email you voluntarily send to `anderson.smelo94@gmail.com`. Please reply to confirm if you would like a copy, correction, or complete deletion of your email thread from our inbox, and we will complete it promptly.
>
> Full details are in our Privacy Policy at `https://saudediagnostica.com/radtech-daily/en/privacy/`. If you have a privacy concern you feel is unresolved, you may also review guidance from Australia's **Office of the Australian Information Commissioner (OAIC)** (`https://www.oaic.gov.au/`).
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/eas.json:78-94`; `radiant-app/src/config.ts:17-24`; `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54`; `radiant-app/app.json:17-22,27`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188`; `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:12,26-36,41-49,96-107,131-133`; `docs/legal/eua/publicacao/support-page-en-US.md:29-36,80-82`.

---

### 6.6 Menor de idade (`AUS`)

**Suggested subject:** `Re: Age Rating, Minors, and Privacy in RadTech Daily (Australia)`

> Hi there,
>
> Thank you for asking about minors using `RadTech Daily`.
>
> - **Educational app (not social media) & rating:** `RadTech Daily` is strictly an educational study app designed for adult students and learners of radiology and medical imaging, rated **13+** on the App Store, and is **not directed to children**. It is not a social media platform and has no user accounts, no feed, no chat, no user-generated content, and no ads.
> - **No personal data collection:** Progress stays locally on the iPhone, and we do not collect personal information on our servers. Where Apple enables its **Declared Age Range** feature under applicable law (iOS 26.2 or later), the app receives only an age range if shared, keeps it strictly in memory for that session, never stores or sends it, and never restricts lessons.
> - **Purchases by minors:** Subscription purchases are handled by Apple and respect Apple's Family Sharing and **Ask to Buy** parental approval. For refund requests, please contact Apple at `https://reportaproblem.apple.com` (nothing here limits mandatory rights under the Australian Consumer Law).
> - **Deleting a minor's support email:** If you are a parent or guardian and believe a child or minor has emailed `anderson.smelo94@gmail.com`, please reply and we will promptly delete the message from our inbox.
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/app.json:23,25-29`; `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36`; `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:86-90`; Apple Support `105055` (`https://support.apple.com/en-us/105055`, lido em `2026-12-22`).

---

## 7. Filipinas (`PHL`) — Respostas prontas em inglês

### 7.1 Reembolso e desistência (`PHL`)

**Suggested subject:** `Re: Refund Request for RadTech Daily Unlimited (Philippines)`

> Hi there,
>
> Thank you for contacting us.
>
> All billing, payments, cancellations, and refund requests for `RadTech Daily Unlimited` are processed directly by Apple through the App Store. As an independent developer, we do not have access to your payment details and cannot issue App Store refunds directly.
>
> To request a refund from Apple:
> 1. Visit `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Select the reason, choose your `RadTech Daily` subscription, and submit.
>
> If you also want to stop future renewals, please make sure to cancel the subscription in **iOS Settings → [Your Name] → Subscriptions**.
>
> Nothing in this message or on our support pages limits any mandatory consumer rights under Philippine law (including the Consumer Act of the Philippines and the Internet Transactions Act), and Apple's Philippines Media Services Terms apply to App Store purchases. If you ran into a technical issue in the app, please reply with your iPhone model, iOS version, and app version so we can investigate.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:15-16,181-191`; `radiant-app/src/features/subscription/SubscriptionService.ts:103,168-175`; `docs/legal/eua/publicacao/support-page-en-US.md:52-53`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:44,60-61`; Apple Support `118223` (`https://support.apple.com/en-us/118223`, lido em `2026-12-22`); Apple Media Services PH (`https://www.apple.com/legal/internet-services/itunes/ph/terms.html`, lido em `2026-12-22`).

---

### 7.2 Cancelamento (`PHL`)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription (Philippines)`

> Hi there,
>
> You can cancel or change your `RadTech Daily Unlimited` plan at any time directly through Apple:
>
> - **Inside the app:** open **Profile → Settings → RadTech Daily Unlimited → Manage Subscription**; or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → RadTech Daily → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** so you are not charged for the next billing period. After canceling, you keep Unlimited Hearts and the 3 exclusive profile decorations through the end of the period you already paid for. When that period ends, the app returns to the free tier with **5 regenerating Hearts** (1 Heart refills every 30 minutes, and mistakes during Review never cost a Heart), and all of your study progress across all 40 units (253 lessons) stays saved on your iPhone.
>
> Nothing here limits any mandatory consumer rights under Philippine law.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168`; `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,204-209,291-298`; `radiant-app/src/features/hearts/HeartsService.ts:3-5`; `radiant-app/src/localization/subscriptionCopy.ts:2-6,80,93-95,105-108,118,142`; `docs/legal/eua/publicacao/support-page-en-US.md:40-48`.

---

### 7.3 Restauração de compra (`PHL`)

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Purchase`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Make sure your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and go to **Profile → Settings → RadTech Daily Unlimited**.
> 3. Tap **Restore Purchases** and wait a moment while Apple verifies your active subscription (this requires an internet connection and may prompt for your Apple Account password).
>
> If the subscription does not appear right away, please check **iOS Settings → [Your Name] → Subscriptions** to confirm it is still active under that Apple Account, and reply with your iPhone model, iOS version, and app version if the issue persists.
>
> *(Note: restoring purchases restores your subscription entitlement; to move study progress to a new iPhone, turn on optional **iCloud Backup** in **Settings → iCloud Backup** on your old iPhone or restore from an Apple device backup.)*
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139,167`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144`; `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `docs/legal/eua/publicacao/support-page-en-US.md:32-33,49-50`.

---

### 7.4 Preço e moeda (`PHL`)

**Suggested subject:** `Re: RadTech Daily Unlimited Pricing and Currency (PHP)`

> Hi there,
>
> Thank you for asking about pricing for `RadTech Daily Unlimited` in the Philippines.
>
> - **Local currency (PHP):** On the Philippines App Store, subscription prices are displayed and billed in **Philippine Pesos (PHP)** directly through Apple's StoreKit. The exact price and billing cycle displayed on the in-app subscription screen and on Apple's confirmation sheet before you confirm are always the amounts Apple charges.
> - **Plans and what is included:** All 40 units (253 lessons), spaced reviews, and assessments are available in the free version with 5 regenerating Hearts. `RadTech Daily Unlimited` is an optional Monthly or Annual auto-renewable subscription that unlocks **Unlimited Hearts** and **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`). For the Annual plan, the screen shows an approximate monthly equivalent alongside the full annual price billed once per year.
> - **VAT and regional pricing:** Pricing is configured per App Store country/region and may differ from other storefronts. Applicable Philippine digital VAT and billing receipts are handled directly by Apple under Apple's Philippines Media Services Terms.
> - **30-Minute Preview:** The one-time **30-Minute Preview** of Unlimited Hearts does not ask for payment details and never converts into a paid subscription.
>
> If you recently changed your Apple Account country/region, reopening the subscription screen refreshes the storefront currency automatically.
>
> Best regards,  
> Anderson Melo  
> RadTech Daily Support (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335`; `radiant-app/src/features/conversion/ConversionService.ts:12,158-177`; `docs/legal/eua/publicacao/support-page-en-US.md:40-44`; `docs/store/ROTEIRO_ABERTURA_PAISES.md` (`PHP 1,490` mensal / `PHP 7,490` anual agendados para `2026-12-23`, território ainda fechado em `2026-12-22`).

---

### 7.5 Pedido de dados e exclusão (`PHL`)

**Suggested subject:** `Re: Your Privacy Request and Deleting Your Data — RadTech Daily (Philippines)`

> Hi there,
>
> Thank you for your privacy request. Here is how `RadTech Daily` handles data and how you can access or delete it:
>
> - **No app account or developer server:** `RadTech Daily` is **local-first** and works without creating an account or signing in. We **do not collect** your study progress, personal profile, location, or personal health data on our servers, and we do not run ads, third-party marketing trackers, or automated profiling.
> - **Local data on your iPhone:** Your study progress and preferences are stored solely on your iPhone. To erase all local app data, **delete `RadTech Daily`** from your iPhone.
> - **Optional iCloud Backup:** Optional **iCloud Backup** (**Settings → iCloud Backup**) starts turned off. If you turn it on, a copy of your progress is saved in the **private database of your own Apple iCloud account** (Apple CloudKit), which **we cannot read, access, or delete**. Turning the switch off stops future backups but does not erase the copy already stored in iCloud. To delete that copy, open **iOS Settings → [Your Name] → iCloud**, manage your iCloud storage, and remove `RadTech Daily`'s data. (Apple's device-wide iCloud Backup is managed separately under Apple's settings and privacy policy.)
> - **Support emails:** The only personal information we directly hold is any email you voluntarily send to `anderson.smelo94@gmail.com`. Please reply to confirm if you would like a copy, correction, or complete deletion of your email thread from our inbox, and we will complete it promptly.
>
> Full details are available in our Privacy Policy at `https://saudediagnostica.com/radtech-daily/en/privacy/`. If you are not satisfied with our response, you may also contact the Philippines' **National Privacy Commission (NPC)** (`https://privacy.gov.ph/`).
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/eas.json:78-94`; `radiant-app/src/config.ts:17-24`; `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54`; `radiant-app/app.json:17-22,27`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188`; `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:12,26-36,41-49,96-107`; `docs/legal/eua/publicacao/support-page-en-US.md:29-36`.

---

### 7.6 Menor de idade (`PHL`)

**Suggested subject:** `Re: Age Rating, Minors, and Privacy in RadTech Daily (Philippines)`

> Hi there,
>
> Thank you for asking about minors using `RadTech Daily`.
>
> - **Intended audience & rating:** `RadTech Daily` is an educational study app designed for adult students and learners of radiology and medical imaging, rated **13+** on the App Store, and is **not directed to children**. It has no ads, no chat or user-generated content, and no behavioral tracking.
> - **No personal data collection:** The app requires no account or login and does not collect personal information on our servers. Where Apple enables its **Declared Age Range** feature under applicable law (iOS 26.2 or later), the app receives only an age range if shared, keeps it strictly in memory for that session, never stores or sends it, and never restricts lessons.
> - **Purchases by minors:** All subscription billing is processed by Apple and follows Apple's Family Sharing and **Ask to Buy** parental approval controls. For refund requests, please contact Apple at `https://reportaproblem.apple.com` (nothing here limits mandatory consumer rights under Philippine law).
> - **Deleting a minor's support email:** If you are a parent or guardian and believe a child or minor has emailed `anderson.smelo94@gmail.com`, please reply and we will promptly delete the message from our inbox.
>
> Best regards,  
> Anderson Melo  
> Data Controller / Privacy Contact — RadTech Daily (`anderson.smelo94@gmail.com`)

**Sustentação no código e fontes:** `radiant-app/app.json:23,25-29`; `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36`; `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250`; `docs/legal/eua/publicacao/privacy-policy-en-US.md:86-90`; Apple Support `105055` (`https://support.apple.com/en-us/105055`, lido em `2026-12-22`).

---

## 8. Tabela consolidada de sustentação no código (`origin/main`, commit `fc6eef9d`, `2026-12-22`)

Cada afirmação factual sobre o comportamento do aplicativo feita nas respostas acima foi conferida diretamente no repositório em `2026-12-22`:

| # | Afirmação sobre o app nas respostas | Arquivo e linha verificados |
| ---: | --- | --- |
| 1 | 40 unidades e 253 lições gratuitas no catálogo em inglês (mesmas lições para todos) | `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` arquivos / `253` lições); `radiant-app/src/localization/subscriptionCopy.ts:102-103` |
| 2 | Plano gratuito: 5 vidas, recarga de 1 vida a cada 30 min, revisão não custa vida e concede +1 vida | `radiant-app/src/features/hearts/HeartsService.ts:3-5,33-53,66-78`; `radiant-app/src/localization/subscriptionCopy.ts:142` |
| 3 | Assinatura `RadTech Daily Unlimited` (Mensal e Anual) libera vidas ilimitadas e 3 decorações exclusivas (`Gold Frame`, `Comet Badge`, `Gold Card`) | `radiant-app/src/features/subscription/subscriptionProducts.ts:12-15`; `radiant-app/src/localization/subscriptionCopy.ts:2-6,79,81-82,105-108`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:218-228` |
| 4 | Amostra única de 30 minutos (`30-Minute Preview`) não exige pagamento e nunca se converte em assinatura paga | `radiant-app/src/features/conversion/ConversionService.ts:12,158-177` (altera apenas `hearts.setUnlimited` local por 30 min e contador local `CONVERSION`; zero chamada StoreKit) |
| 5 | Cancelamento pelo app (`Profile → Settings → RadTech Daily Unlimited → Manage Subscription`) abre a folha nativa da Apple e relê o direito ao fechar | `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:184-194,257-267`; `radiant-app/src/features/subscription/SubscriptionService.ts:204-209`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:139-146`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:149-168` |
| 6 | Ao expirar ou ser reembolsada/revogada, a assinatura devolve o usuário ao plano gratuito com 5 vidas cheias preservando o progresso | `radiant-app/src/features/subscription/SubscriptionService.ts:96-106,168-175,291-298`; `radiant-app/src/features/hearts/HeartsService.ts:80-89`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:181-191` |
| 7 | Restauração de compra (`Restore Purchases`) sincroniza com a App Store (`AppStore.sync()`) e lê `Transaction.currentEntitlements` | `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:165-179,350`; `radiant-app/src/features/subscription/SubscriptionService.ts:259-272`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124-132`; `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97,138-144` |
| 8 | Preço e moeda vêm diretamente do StoreKit 2 (`displayPrice`, `price`, `currencyCode`), atualizam na troca de loja (`Storefront.updates`), e o plano anual exibe equivalente mensal | `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:74-89,173-179`; `radiant-app/src/features/subscription/StoreKit2Adapter.ts:74-94,148-151`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:40-51,122-134,305-335` |
| 9 | App local-first, sem servidor de conta/sync em produção, sem SDK de analytics remoto, sem Sentry em produção | `radiant-app/eas.json:78-94`; `radiant-app/src/config.ts:17-24`; `radiant-app/src/features/telemetry/TelemetryService.ts:18,21,48-54`; `radiant-app/src/features/telemetry/bootstrap.ts:9-11,57-79,88-90` |
| 10 | Backup no iCloud opcional (`Settings → iCloud Backup`), começa desligado, grava no banco privado CloudKit do usuário (`iCloud.com.ascendcreative.radiant`), desligar para novos backups sem apagar a cópia no iCloud; backup geral do iOS separado | `radiant-app/app.json:17-22,27`; `radiant-app/modules/radiant-cloudkit/ios/RadiantCloudKitModule.swift:21,50-51`; `radiant-app/src/features/progress-sync/ProgressSyncService.ts:27,159-188`; `radiant-app/src/features/progress-sync/LocalProgressAdapter.ts:75-101`; `radiant-app/src/features/settings/screens/SettingsScreen.tsx:167`; `radiant-app/src/localization/settingsCopy.ts:134,139` |
| 11 | Faixa etária declarada (`DeclaredAgeRange`, iOS 26.2+): só pergunta quando `isEligibleForAgeFeatures == true`, guarda só em memória, não grava, não envia e não bloqueia conteúdo; Ask to Buy tratado como `pending` (janela 24 h) | `radiant-app/app.json:23`; `radiant-app/modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48`; `radiant-app/src/features/age-assurance/AgeAssuranceService.ts:15-36`; `radiant-app/src/app/_layout.tsx:169-171`; `radiant-app/src/features/subscription/SubscriptionService.ts:83-90,100-101,247-250`; `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:204-211` |
| 12 | Idiomas suportados: apenas `pt-BR` e `en-US`, seguindo o idioma do iOS (`pt` → `pt-BR`, `en` → `en-US`, demais idiomas — incl. `fr-CA` e `fil-PH` — caem em `en-US`); sem seletor interno de idioma | `radiant-app/app.json:47-53`; `radiant-app/src/localization/catalog.ts:22,85-94`; `radiant-app/src/localization/localization.tsx:7-14`; `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift:8-12` (widget alinhado na `main` para `1.9.0`) |
| 13 | Links legais no app abrem `/radtech-daily/en/privacy/`, `/radtech-daily/en/support/` e o Apple Standard EULA em inglês | `radiant-app/src/config/legal.ts:3-17` |
