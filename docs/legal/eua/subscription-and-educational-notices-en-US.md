# Subscription Disclosure, Educational Notice & Legal Routes Spec (`en-US`)

> **Draft Notice (Not Legal Advice):** This document provides (1) the exact `en-US` subscription disclosure copy for the in-app Plans screen, (2) the exact `en-US` educational ("not medical advice") notices for in-app and App Store placement, and (3) the **non-code specification of per-language routes and URLs** for Faixa A to implement in `radiant-app/src/config/legal.ts` (without modifying code in EUA-B3). **Must be reviewed by a licensed U.S. attorney (Decision D4 / Gate P3)** before publication. Placeholders `RadTech Daily`, `[SELLER NAME]`, `[CONTACT EMAIL]`, and `[EFFECTIVE DATE]` must be resolved only after owner decisions **D2** and **D9**.

---

## 1. Subscription Disclosure Copy for the Plans Screen (`SubscriptionScreen.tsx` / `subscriptionCopy.ts`)
*(Matriz: § 2.3 — ROSCA `15 U.S.C. §§ 8401–8405`; Califórnia ARL `Cal. Bus. & Prof. Code §§ 17600–17606` / AB 2863; Apple Diretriz 3.1.2; § 2.2 — FTC Seção 5)*

> **Note on terminology alignment with `glossario-pt-en.md` and Round 2 finding:** Per `docs/plans/2026-11-29-lancamento-eua.md` § 5 (Achados da rodada 2), the provisional EUA-A2 English string `"lives"` is being updated by Faixa A (EUA-A3) to **`Hearts`** per the glossary (`Unlimited Hearts`). The copy below uses **`Hearts`** and **`Apple Account`** consistently.

### 1.1 Pre-Purchase Benefit Summary (Displayed Above the Plan Cards)
*(Matriz: § 2.2 — FTC Seção 5; § 2.3 — Apple Diretriz 3.1.2(c) — corrigindo a omissão das 3 decorações exclusivas)*

- **Header:** `RadTech Daily Unlimited`
- **Headline:** `Mistakes won't cost you a Heart.`
- **Subhead (free-tier clarity):** `All lessons, reviews, and assessments stay free.`
- **What's included (bullet list):**
  - `Unlimited Hearts — practice without waiting for Hearts to refill`
  - `3 exclusive profile decorations: Gold Frame, Comet Badge, and Gold Card`

### 1.2 Plan Price Presentation Rules (Visual Hierarchy — CA AB 2863 / Apple 3.1.2)
*(Matriz: § 2.3 — Califórnia ARL AB 2863; Apple Diretriz 3.1.2)*

- **Annual Plan Card:** Display StoreKit `displayPrice` + `per year` in the **largest, highest-emphasis typography** (e.g., `$XX.XX / year`), with any monthly equivalent (`$X.XX per month`) strictly **secondary and smaller** underneath.
- **Monthly Plan Card:** Display StoreKit `displayPrice` + `per month` in primary typography.
- **CTA Button (explicit affirmative consent):** `Subscribe Annually` / `Subscribe Monthly` (or `Subscribe for {displayPrice}/year` / `Subscribe for {displayPrice}/month` — counsel to confirm if repeating total price inside the CTA is preferred under CA AB 2863).

### 1.3 Auto-Renewal, Billing & Cancellation Disclosure (Placed Immediately Adjacent to the Purchase CTA)
*(Matriz: § 2.3 — ROSCA `15 U.S.C. § 8403`; Califórnia ARL AB 2863; Apple Diretriz 3.1.2(c); § 2.9 — US Sales Tax)*

**Primary disclosure block (visible without scrolling past the legal card, directly below the purchase button):**
> Your `RadTech Daily Unlimited` subscription **automatically renews** at the same price and for the same period (Monthly or Annual) until you cancel. Payment is charged to your **Apple Account** when you confirm your purchase, and your Apple Account is charged for renewal within **24 hours before the end of the current period**. Applicable sales tax may be added by Apple depending on your location.
>
> **To manage or cancel:** Open **iOS Settings → [Your Name] → Subscriptions** (or tap **Manage Subscription** inside the app) at least 24 hours before your renewal date.

**Required adjacent interactive controls (Apple 3.1.2):**
- Button: `Restore Purchases`
- Functional links (opened in-app browser, localized to `en-US`): `Terms of Use` · `Privacy Policy`

### 1.4 Active / Canceled / Expired / Pending Subscriber Copy
*(Matriz: § 2.3 — Califórnia ARL AB 2863; Apple 3.1.2)*

- **Active & Renewing:** `Renews on {date}. You have Unlimited Hearts and all 3 exclusive decorations as long as your subscription stays active.`
- **Active & Canceled:** `Canceled — access ends on {date}. After that, your Hearts return to 5 and keep refilling.`
- **Expired:** `Your subscription expired on {date}. Your Hearts returned to 5 and keep refilling.`
- **Pending (Ask to Buy):** `Request sent for approval. Once approved, your Hearts will become unlimited. Until then, everything works as usual.`
- **Manage Button:** `Manage Subscription` *(hint: "Opens Apple's subscription sheet to switch plans or cancel.")*

### 1.5 One-Time 30-Minute Preview Disclosure (Non-Converting)
*(Matriz: § 2.3 — Califórnia ARL AB 2863 / ROSCA — evitar caracterização de "free-to-pay conversion")*

- **Label:** `30-Minute Preview` *(never call it "Free Trial")*
- **Copy:** `Try Unlimited Hearts free for 30 minutes. No payment method required — it ends automatically and never charges you.`

### 1.6 App Store Description Subscription Block (Reference for EUA-B4)
*(Matriz: § 2.3 — Apple Diretriz 3.1.2(c) — obrigatório na descrição da App Store para evitar nova reprovação como na 1.4.0)*

> **`RadTech Daily Unlimited` Subscription**  
> Unlock Unlimited Hearts and 3 exclusive profile decorations (`Gold Frame`, `Comet Badge`, and `Gold Card`) with a Monthly or Annual auto-renewable subscription. Payment is charged to your Apple Account at confirmation of purchase. Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period. Manage or cancel anytime in iOS Settings → [Your Name] → Subscriptions.  
> Privacy Policy: `[EN-US PRIVACY URL]`  
> Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ (Apple Standard EULA)

---

## 2. Educational Notice ("Not Medical Advice")
*(Matriz: § 2.4 — FDA Non-Device Software Functions, `21 U.S.C. § 360j(o)`; § 2.5 — FTC § 5; Decisão D1)*

### 2.1 Short Version (First-Run / Onboarding Screen & Settings Footer)
*(Já prevista no piloto EUA-A2 `firstRunCopy.ts`, alinhada abaixo)*
> `RadTech Daily` is an educational study app. It does not provide medical advice, clinical diagnosis, or patient-care decision support.

### 2.2 Expanded Version (App Store Description, Support Page & Terms of Use)
> **Educational Use Only:** `RadTech Daily` is an independent educational study app for learning radiologic technology concepts, anatomy, positioning, physics, and radiation safety. It is not a medical device, does not provide medical advice, clinical diagnosis, or treatment recommendations, and is not affiliated with or endorsed by any certification or licensing organization.

---

## 3. Per-Language Routes & URLs Specification for `radiant-app/src/config/legal.ts` (Handoff to Faixa A — No Code Edited Here)
*(Matriz: § 2.2 — CalOPPA; § 2.3 — Apple Diretriz 3.1.2; § 2.6 — ADA; Decisões D2, D7)*

### 3.1 Current State of `radiant-app/src/config/legal.ts` (Audited 2026-11-29)
Today `LEGAL_LINKS` is a flat, pt-BR-only constant with 3 keys (`privacy`, `support`, `terms`), where:
- `privacy.href` = `https://saudediagnostica.com/radiant/privacidade/`
- `support.href` = `https://saudediagnostica.com/radiant/suporte/`
- `terms.href` = `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`

### 3.2 Target Structure for Faixa A (Aligned with `AppLocale = 'pt-BR' | 'en-US'` from EUA-A2)

Faixa A should expose a locale-aware selector — e.g. `getLegalLinks(locale: AppLocale)` (keeping `LEGAL_LINKS = getLegalLinks('pt-BR')` only as a backwards-compatible alias until all callers pass `locale`, if helpful) — returning `privacy`, `support`, and `terms` with localized `label`, `description`, `accessibilityHint`, and `href`:

| Key | `pt-BR` (`label` / `href`) | `en-US` (`label` / `href`) | Where used in app |
| --- | --- | --- | --- |
| `privacy` | `Política de Privacidade`<br>`https://saudediagnostica.com/radiant/privacidade/` | `Privacy Policy`<br>**Option 1 (new US domain after D2):** `https://[us-app-domain].com/privacy/`<br>**Option 2 (subpath on existing host):** `https://saudediagnostica.com/[us-app-slug]/en/privacy/` | Settings (`LegalLinksCard`), `SubscriptionScreen`, App Store Connect (`en-US` Privacy Policy URL) |
| `support` | `Central de Suporte`<br>`https://saudediagnostica.com/radiant/suporte/` | `Support`<br>**Option 1:** `https://[us-app-domain].com/support/`<br>**Option 2:** `https://saudediagnostica.com/[us-app-slug]/en/support/` | Settings (`LegalLinksCard`), App Store Connect (`en-US` Support URL) |
| `terms` | `Termos de uso`<br>`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` *(manter em pt-BR até eventual versão pt-BR de Termos próprios)* | `Terms of Use`<br>**If Option B (Custom Terms — recommended):**<br>Option 1: `https://[us-app-domain].com/terms/`<br>Option 2: `https://saudediagnostica.com/[us-app-slug]/en/terms/`<br>**Fallback (Option A — Apple Standard EULA):**<br>`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` | `SubscriptionScreen`, Settings (`LegalLinksCard` — recommended to expose Terms alongside Privacy & Support in en-US), App Store Connect (`en-US` description & EULA field) |

### 3.3 Localized `accessibilityHint` & `description` Values for `en-US`
*(Matriz: § 2.6 — ADA / WCAG 2.1 AA / VoiceOver en-US)*

- `privacy`:
  - `label`: `'Privacy Policy'`
  - `description`: `'Learn how your data is handled.'`
  - `accessibilityHint`: `'Opens the privacy policy in the in-app browser.'`
- `support`:
  - `label`: `'Support'`
  - `description`: `'Get help, accessibility support, and contact info.'`
  - `accessibilityHint`: `'Opens the support page in the in-app browser.'`
- `terms`:
  - `label`: `'Terms of Use'`
  - `description`: `'App license, subscription, and educational terms.'`
  - `accessibilityHint`: `'Opens the terms of use in the in-app browser.'`

### 3.4 Additional In-App Legal/License Route Note for Faixa A (EUA-A3)
*(Matriz: § 2.7 — SIL OFL 1.1 para fonte `Sora` e licenças `ISC`/`MIT`)*

- **In-app route (not external URL):** existing **Image Credits** screen (`ImageCreditsScreen.tsx`) + new or expanded **Open-Source & Font Licenses** section in Settings displaying the copyright notice and full text of **SIL Open Font License 1.1** (`Sora`), **ISC** (Lucide), and **MIT** (if applicable).
- **Important guardrail before submitting `1.8.0`:** every `en-US` external URL configured in `radiant-app/src/config/legal.ts` **must return HTTP 200 live** before App Store submission (EUA-B10), otherwise App Store Review rejects under Guideline 3.1.2 / 5.1.1. Do not ship placeholder URLs in production.

---

## Checklist for U.S. Counsel Review (Decision D4 — Do Not Publish Before Completing)

1. **California ARL (AB 2863) Proximity & CTA Wording (§ 1.2–1.3):** Confirm whether placing the renewal disclosure directly under the `Subscribe` button satisfies "clear and conspicuous" visual proximity under `Cal. Bus. & Prof. Code § 17602`, or if a compact one-line summary should also appear directly **above** the button.
2. **Non-Converting `30-Minute Preview` (§ 1.5):** Confirm that the wording cleanly distinguishes the one-time preview from a regulated *free-to-pay conversion* under CA AB 2863 and ROSCA.
3. **Educational Notice (§ 2):** Confirm that both the short and expanded notices adequately keep `RadTech Daily` within FDA's *Non-Device Software Functions* Appendix A boundary.
4. **Domain Strategy (§ 3.2 — Owner Decision D2 + D9):** Once the owner selects the US app name (D2), confirm whether to host the `en-US` legal/support pages on the dedicated US `.com` domain (recommended for brand separation from `saudediagnostica.com`) or as a subpath.
