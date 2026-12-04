# Cross-Border Tax & Pricing Brief — Brazil Individual Developer Selling on U.S. Apple App Store (Decisions D3 & D6)

**Prepared for:** Brazil–U.S. Tax Accountant / Cross-Border Tax Advisor  
**Client / Seller:** `[SELLER NAME]` (individual tax resident in Brazil — **Decision D3: launching as an individual now; company conversion deferred until after initial U.S. launch**)  
**Product:** `[US APP NAME]` — Educational iOS app sold on the **U.S. Apple App Store** (initial wave is iOS-only under Decision D7; auto-renewable Monthly and Annual subscriptions processed via Apple StoreKit 2, Apple Schedule 2).  
**Contact:** `[CONTACT EMAIL]`  
**Date:** `2026-11-29`

> **Verified baseline facts (`docs/legal/eua/matriz-de-conformidade.md` § 2.9, sources accessed `2026-11-29`):**
> - **No Brazil–U.S. income tax treaty:** Confirmed on IRS *U.S. Income Tax Treaties A to Z* (`https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z`). Therefore, Part II of **IRS Form W-8BEN** (claim of treaty benefits) must remain blank.
> - **U.S. Sales Tax:** Apple acts as Marketplace Facilitator under Schedule 2 and calculates, charges, and remits applicable U.S. state/local sales tax on in-app subscriptions.
> - **Current Brazil App Store prices (`RadiantIlimitado.storekit`):** `R$ 19.90/month` (~`US$ 3.62` at ECB `2026-11-27` rate `1 BRL = 0.18187 USD`) and `R$ 149.90/year` (~`US$ 27.26`).
> - **Unverified critical input (`não verificado`):** The exact **U.S. federal withholding rate (`0%` vs. `30%`)** Apple applies under Schedule 2 to U.S. App Store subscription payouts to a Brazilian **individual** with a valid `W-8BEN` (no treaty) has **not** been confirmed from a primary source and directly impacts our U.S. pricing decision (**Decision D6**).

---

## 1. Three U.S. Pricing Scenarios Under Evaluation (from EUA-B4 Market Research)

For reference, U.S. radiography exam-prep competitors on the U.S. App Store charge `$8.99`–`$49.99/month` and `$39.99`–`$199.99/year`, but lock content behind paywalls. Because `[US APP NAME]` keeps **all 40 units (253 lessons) open in the free tier** and monetizes only Unlimited Hearts + 3 exclusive profile decorations, we are evaluating three USD price pairs (Apple Small Business Program commission = `15%`; standard commission = `30%`):

| Scenario | Plan | Gross USD Price (ex-sales tax) | After `15%` Apple Fee (if `0%` U.S. WHT) | After `15%` Apple Fee **and** `30%` U.S. WHT *(illustrative — please verify base)* | After `30%` Apple Fee **and** `30%` U.S. WHT *(worst-case illustrative)* |
| --- | --- | :---: | :---: | :---: | :---: |
| **A — Recommended** | Monthly | **`$4.99`** | `$4.24` | `$2.97` *(or `$2.74` if WHT on gross)* | `$2.45` *(or `$1.99`)* |
| **A — Recommended** | Annual | **`$39.99`** | `$33.99` | `$23.79` *(or `$21.99`)* | `$19.60` *(or `$15.99`)* |
| **B — FX Parity (Conservative)** | Monthly | `$3.99` | `$3.39` | `$2.37` *(or `$2.19`)* | `$1.96` *(or `$1.59`)* |
| **B — FX Parity (Conservative)** | Annual | `$29.99` | `$25.49` | `$17.84` *(or `$16.49`)* | `$14.70` *(or `$11.99`)* |
| **C — Margin Buffer (if 30% WHT applies)** | Monthly | `$6.99` | `$5.94` | `$4.16` *(or `$3.84`)* | `$3.43` *(or `$2.79`)* |
| **C — Margin Buffer (if 30% WHT applies)** | Annual | `$49.99` | `$42.49` | `$29.74` *(or `$27.49`)* | `$24.50` *(or `$19.99`)* |

*(Note: Table above is purely arithmetic illustration to show the spread between `0%` and `30%` U.S. withholding and whether withholding is computed on gross vs. post-commission proceeds — please confirm Apple's actual calculation basis.)*

---

## 2. Specific Questions for the Accountant

### A. U.S. Withholding Tax & IRS Form W-8BEN (Blocks Decision D6)
1. **Effective U.S. withholding rate (`0%` vs. `30%`):** Under Apple's Schedule 2 agency/reseller structure for the **U.S. App Store storefront**, does Apple withhold `0%` (non-U.S.-source services / software sales performed outside the U.S.) or `30%` (U.S.-source royalties without treaty) on U.S. subscription proceeds paid to a **Brazilian individual** with a valid `W-8BEN`? If `30%` applies, is it calculated on the **gross consumer price** or on the **net amount after Apple's commission**?
2. **Existing `W-8BEN` verification in App Store Connect:** The owner already completed a `W-8BEN` in App Store Connect in September 2026 for the Brazilian storefront. What exact fields should be checked before enabling the U.S. storefront (beneficial owner country = Brazil, foreign TIN = Brazilian CPF, **Part II treaty claim left blank**, expiration/3-year validity window)?
3. **U.S. IRS filing obligations:** Does earning U.S. App Store subscription revenue solely through Apple as a non-resident alien living in Brazil with no U.S. presence trigger any U.S. Form `1040-NR` filing requirement, or is any withholding (if applicable) final via Apple's Form `1042-S`?

### B. Brazilian Taxation on USD App Store Payouts (Individual — IRPF / Carnê-Leão)
4. **Income tax & Carnê-Leão in Brazil:** How should monthly USD payouts remitted by Apple to a Brazilian individual bank account be reported under **Carnê-Leão / IRPF** (effective marginal rate, exchange-rate conversion rule, IOF / FX spread)?
5. **Foreign tax credit (Reciprocity):** If Apple withholds `30%` U.S. tax (documented on Form `1042-S`), can that U.S. tax be offset against Brazilian IRPF under Brazil–U.S. tax-credit reciprocity rules (`IN RFB` / reciprocity), and what documentation must be retained?
6. **Pricing impact (Decision D6):** Combining Apple commission (`15%` Small Business Program vs. `30%`), U.S. withholding (`0%` vs. `30%`), FX spread, and Brazilian IRPF, what is the **estimated net take-home in BRL per subscriber** under **Scenario A (`$4.99 / $39.99`)**, **Scenario B (`$3.99 / $29.99`)**, and **Scenario C (`$6.99 / $49.99`)**?

### C. Future Conversion to a Brazilian Company (`Ltda.` / `SLU`)
7. **Break-even revenue threshold:** At what monthly USD revenue level does converting from individual (`IRPF / Carnê-Leão`) to a Brazilian legal entity (`Simples Nacional` — Anexo III vs. Anexo V / Fator R — or `Lucro Presumido`, with export-of-services PIS/COFINS/ISS treatment) become clearly advantageous?
8. **`W-8BEN` → `W-8BEN-E` transition:** When the owner later converts the Apple Developer account to a Brazilian company, what exact `W-8BEN-E` classification (e.g., Active NFFE, FATCA status, Part III blank) and timing steps avoid payout holds or backup withholding during the App Store Connect transfer?
9. **U.S. Sales Tax confirmation:** Confirm that while sales occur exclusively inside the Apple App Store (and later Google Play), the developer has **no** separate U.S. state sales-tax registration obligation (and flag the trigger if web subscriptions are ever added later).
