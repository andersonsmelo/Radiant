# Terms of Use & EULA Decision — RadTech Daily (`en-US`)

> **NOT IN USE — do not publish.** Owner decision of 2026-12-17: in the United States the app uses **Apple's Standard End User License Agreement**, the same as in Brazil (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/). Custom terms would require publishing the developer's name, address, telephone number and e-mail (Apple's minimum terms for a custom EULA) and choosing governing law and venue. This draft is kept only as a record.

> **Draft Notice (Not Legal Advice):** This document contains (Part I) an operational comparison and recommendation between Apple's Standard EULA and Custom Terms of Use, and (Part II) a ready-to-review draft of Custom Terms of Use (`en-US`) mapped to [`docs/legal/eua/matriz-de-conformidade.md`](./matriz-de-conformidade.md). **Must be reviewed by a licensed U.S. attorney (Decision D4 / Gate P3)** before publication. Do not publish while placeholders (`RadTech Daily`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`) remain unreplaced.

---

## Part I — Decision Analysis: Apple Standard EULA vs. Custom Terms of Use
*(Matriz: § 2.3 — Apple Diretriz 3.1.2, ROSCA, Califórnia ARL AB 2863; § 2.4 — FDA; § 2.5 — Marcas de terceiros; § 2.7 — Licenças / DMCA)*

In the Brazilian release, `radiant-app/src/config/legal.ts` currently links to Apple's Standard EULA (`https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`) because no custom Terms of Use existed yet. For the U.S. launch, Apple App Store Review Guideline 3.1.2(c) (`https://developer.apple.com/app-store/review/guidelines/`, accessed `2026-11-29`) accepts either Apple's Standard EULA or a Custom EULA / Terms of Use URL.

### Comparison (Pros & Cons)

| Option | Pros | Cons |
| --- | --- | --- |
| **Option A — Apple Standard EULA only** (`apple.com/.../stdeula/`) | 1. Zero drafting/hosting work and immediately accepted by App Store Review for Guideline 3.1.2.<br>2. Already includes Apple's mandatory minimum license terms (third-party beneficiary clause for Apple, maintenance/warranty allocation, product claims, IP indemnity). | 1. **No FDA educational disclaimer:** does not state that the app is strictly for educational study and not medical advice, diagnosis, or clinical care.<br>2. **No U.S. subscription specifics:** does not explain `RadTech Daily Unlimited` benefits (Unlimited Hearts + 3 exclusive decorations), auto-renewal summary, or that the one-time **30-Minute Preview** does not auto-convert to a paid plan (relevant to ROSCA / CA AB 2863).<br>3. **No radiology/trademark boundary:** lacks non-affiliation disclaimer regarding third-party certification/professional bodies and educational-image de-identification notice.<br>4. **No copyright / DMCA contact channel** and no reference to open-source / font licenses (`SIL OFL 1.1`, `CC BY 4.0`, `ISC`).<br>5. Does not carry over cleanly if Android / Google Play launches in a future wave. |
| **Option B — Custom Terms of Use (incorporating Apple's mandatory EULA minimum terms)** | 1. Directly covers **FDA educational-only boundary**, **U.S. subscription/preview disclosures**, **IP/open licenses/de-identified images**, **copyright contact channel**, **non-affiliation disclaimer**, and **governing law / liability limits** in one durable URL.<br>2. Reusable across iOS (wave 1) and Android (future wave) with minimal adjustment.<br>3. Keeps a single consistent link in both the App Store description (Guideline 3.1.2) and `radiant-app/src/config/legal.ts`. | 1. Requires U.S. counsel review (Decision D4 — already planned for Gate P3 alongside Privacy Policy).<br>2. Must include Apple's mandatory *Instructions for Minimum Terms of Developer's End-User License Agreement* (Schedule 2 / Apple Developer Agreement) so App Store Review accepts it without rejection. |

### Recommendation (Without Deciding — Owner Confirms at Gate P3)

**Recommend Option B (Custom Terms of Use incorporating Apple's mandatory minimum EULA terms)**, reviewed together with the Privacy Policy in the same U.S. counsel engagement (Decision D4). Because `RadTech Daily` teaches healthcare/radiology topics with clinical images and sells an auto-renewing subscription in the U.S., relying solely on Apple's generic software EULA leaves critical domain-specific disclaimers (FDA educational boundary, non-converting 30-Minute Preview, copyright/open-license notices) outside the contract.

*Fallback path if counsel review is delayed:* Keep Apple's Standard EULA temporarily for App Store Guideline 3.1.2 **only** if counsel approves hosting a separate standalone Educational & Legal Notice page — but Option B is cleaner and safer.

---

## Part II — Draft Terms of Use (`en-US`)

**Effective Date:** `[EFFECTIVE DATE]` *(Matriz: § 2.3 — Apple 3.1.2 / ROSCA)*  
**Application:** `RadTech Daily` (iOS) *(Decisões D2, D7)*  
**Provider:** `[SELLER NAME]` (individual developer based in Brazil) *(Decisão D3)*  
**Contact:** `[CONTACT EMAIL]` *(Decisão D9)*

By downloading, installing, or using `RadTech Daily` (the "App"), you agree to these Terms of Use ("Terms"). If you do not agree, do not use the App.

---

### 1. Educational Purpose Only — Not Medical Advice
*(Matriz: § 2.4 — FDA Non-Device Software Functions, `21 U.S.C. § 360j(o)`)*

`RadTech Daily` is an **educational study and self-review application** designed to help learners practice radiologic technology concepts, anatomy, positioning, physics, and radiation safety.

- The App is **not** a medical device and is **not** intended for clinical diagnosis, treatment, patient care, or bedside decision support.
- Nothing in the App constitutes medical advice, clinical protocol authorization, or a substitute for formal accredited education, institutional procedures, or licensed professional judgment.
- Always follow your institution's approved clinical protocols and applicable laws when caring for real patients.

---

### 2. Eligibility and Age Requirements
*(Matriz: § 2.1 — COPPA `16 CFR Part 312`; Classificação etária App Store `13+`/`16+`; Leis estaduais TX SB 2420 / CA AB 1043)*

The App is intended for adult learners and students and is **not directed to children under 13 years of age**. You represent that you meet the minimum age rating displayed on the Apple App Store in your jurisdiction and, if you are a minor under applicable state law (such as under 18 in certain states), that you have the consent of a parent or legal guardian to use the App and make any in-app purchases.

---

### 3. License Grant and Permitted Use
*(Matriz: § 2.7 — Copyright Act `17 U.S.C. § 102`; Apple Minimum EULA Terms)*

Subject to your compliance with these Terms, `[SELLER NAME]` grants you a limited, non-exclusive, non-transferable, non-sublicensable, revocable license to download and use the App on Apple-branded iOS devices that you own or control, solely for your personal, non-commercial educational study, and solely as permitted by the Apple Media Services Usage Rules.

You agree **not** to:
- Copy, reproduce, scrape, redistribute, sell, or publicly republish lessons, quizzes, original illustrations, or audio assets from the App, except as expressly permitted by the third-party open licenses credited inside the App;
- Reverse engineer, decompile, disassemble, or attempt to extract source code except where prohibited by applicable law;
- Circumvent subscription entitlements, Hearts limits, or platform protections.

---

### 4. Auto-Renewable Subscriptions, Billing, and Cancellation (`RadTech Daily Unlimited`)
*(Matriz: § 2.3 — ROSCA `15 U.S.C. §§ 8401–8405`; Califórnia ARL `Cal. Bus. & Prof. Code §§ 17600–17606` / AB 2863; Apple Diretriz 3.1.2)*

#### 4.1 Included Benefits
All 40 curriculum units, lessons, reviews, and assessments are accessible in the free tier (with regenerating Hearts). `RadTech Daily Unlimited` is an optional auto-renewable subscription (available on a **Monthly** or **Annual** billing cycle) that unlocks:
1. **Unlimited Hearts** (mistakes during lessons or assessments do not consume Hearts); and
2. **Three (3) exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`).

#### 4.2 Billing and Auto-Renewal
- **Price & Currency:** The exact total price for your selected plan (Monthly or Annual) is displayed inside the App from the Apple App Store before you confirm purchase. Applicable U.S. state or local sales taxes are calculated and collected by Apple. *(Matriz: § 2.9 — US Sales Tax / Marketplace Facilitator)*
- **Payment & Renewal:** Payment is charged to your **Apple Account** upon purchase confirmation. Your subscription **automatically renews** for the same duration and at the same price unless you cancel at least **24 hours before the end of the current billing period**. Your Apple Account will be charged for renewal within 24 hours prior to the end of the current period.
- **No Auto-Converting Trial:** The App may offer eligible new users a one-time **30-Minute Preview** of Unlimited Hearts. This preview is strictly temporary, requires no payment information, and **never converts automatically into a paid subscription**.

#### 4.3 How to Manage, Restore, or Cancel
- You can manage or cancel your subscription at any time directly inside the App via **Manage Subscription** or on your device at **iOS Settings → [Your Name] → Subscriptions**.
- Canceling stops future renewals; you keep Unlimited access through the end of the billing period already paid, after which your Hearts return to the standard free tier (5 regenerating Hearts).
- You can restore an active subscription on another iOS device signed in to the same Apple Account using **Restore Purchases** on the subscription screen.
- **Refunds:** Because Apple processes all App Store billing, refund requests are handled exclusively by Apple at `https://reportaproblem.apple.com` under Apple's refund policies.

---

### 5. No Exam Pass Guarantee & Third-Party Independence
*(Matriz: § 2.5 — Lanham Act; FTC § 5 / `16 CFR Part 465`; Decisão D1)*

`RadTech Daily` is an independent study tool. It is **not affiliated with, endorsed by, sponsored by, or approved by** any certification registry, licensing board, hospital system, or professional society. We make **no guarantee** of academic grades, exam scores, licensure, certification, or employment outcomes.

---

### 6. Intellectual Property, Clinical Images, and Open-Source Licenses
*(Matriz: § 2.4 — HIPAA `45 CFR § 164.514`; § 2.7 — Licenças de figuras, imagens, sons, fontes SIL OFL 1.1 e DMCA `17 U.S.C. § 512`)*

- **App Content:** Except for third-party licensed works, the App's software, curriculum wording, original diagrams, synthesized audio, and branding are owned by `[SELLER NAME]` and protected by copyright and applicable IP laws.
- **Educational Clinical Images:** Real radiological images displayed in the App are used strictly for educational illustration and have been de-identified prior to inclusion (with third-party public/open-access sources credited individually inside the App's **Image Credits** screen).
- **Open Licenses & Fonts:** Third-party illustrations, clinical images, sounds (`CC0 1.0`, `CC BY 2.0/2.5/3.0/4.0`, `ISC`, `MIT`), and typography (`Sora`, licensed under the **SIL Open Font License 1.1**) remain subject to their respective licenses, which are disclosed inside the App under **Image Credits** and **Open-Source & Font Licenses**.
- **Copyright Notices (DMCA / IP):** The App does not host user-generated content. If you believe any material in the App infringes your copyright or intellectual property rights, please send a written notice to `[CONTACT EMAIL]` identifying the copyrighted work, the specific location in the App, and your contact information so we can promptly review and respond.

---

### 7. Optional Apple Game Center Leaderboard
*(Matriz: § 2.2 — Game Center; § 2.1 — Classificação etária)*

The optional weekly XP leaderboard operates through Apple Game Center and is subject to Apple's Game Center Terms and Conditions. We are not responsible for Apple Game Center availability or outages.

---

### 8. Disclaimers of Warranties and Limitation of Liability
*(Matriz: § 2.4 — FDA; Apple Minimum EULA Terms)*

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE APP IS PROVIDED **"AS IS"** AND **"AS AVAILABLE,"** WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR NON-INFRINGEMENT.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, `[SELLER NAME]` SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY CLINICAL, ACADEMIC, OR DATA-LOSS OUTCOMES ARISING FROM YOUR USE OF THE APP. SOME STATES DO NOT ALLOW CERTAIN WARRANTY DISCLAIMERS OR LIABILITY LIMITATIONS, SO PARTS OF THIS SECTION MAY NOT APPLY TO YOU.

---

### 9. Apple-Specific Mandatory Terms (iOS App Store)
*(Matriz: § 2.3 — Apple App Store Review Guidelines / Minimum EULA Terms)*

Because you downloaded the App from the Apple App Store, you and `[SELLER NAME]` acknowledge and agree that:
1. **Acknowledgment:** These Terms are concluded between you and `[SELLER NAME]` only, and **not with Apple Inc. ("Apple")**. `[SELLER NAME]`, not Apple, is solely responsible for the App and its content.
2. **Maintenance & Support:** `[SELLER NAME]` is solely responsible for providing any maintenance and support services for the App as required by law. Apple has no obligation whatsoever to furnish maintenance or support services for the App.
3. **Warranty:** To the extent any warranty is not effectively disclaimed, `[SELLER NAME]` is solely responsible for it. In the event of any failure of the App to conform to an applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any) for the App; to the maximum extent permitted by law, Apple has no other warranty obligation with respect to the App.
4. **Product Claims:** `[SELLER NAME]`, not Apple, is responsible for addressing any claims relating to the App or your possession/use of the App, including product liability claims, consumer protection or privacy claims, and regulatory compliance claims.
5. **Intellectual Property Claims:** In the event of any third-party claim that the App or your use of the App infringes a third party's intellectual property rights, `[SELLER NAME]`, not Apple, is solely responsible for the investigation, defense, settlement, and discharge of such claim.
6. **Legal Compliance:** You represent and warrant that (i) you are not located in a country subject to a U.S. Government embargo or designated as a "terrorist supporting" country, and (ii) you are not listed on any U.S. Government list of prohibited or restricted parties.
7. **Third-Party Beneficiary:** Apple and Apple's subsidiaries are third-party beneficiaries of these Terms, and upon your acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary thereof.

---

### 10. Privacy, Changes, and Governing Law
*(Matriz: § 2.2 — CalOPPA; § 2.3 — ROSCA / CA ARL)*

- **Privacy:** Your use of the App is also governed by our Privacy Policy (available inside the App and at our Privacy Policy URL).
- **Changes to Terms:** We may update these Terms from time to time by updating the **Effective Date**. Material changes will not retroactively alter active paid subscription pricing without notice and Apple's renewal consent process.
- **Governing Law & Disputes:** `[TO BE FINALIZED BY U.S. COUNSEL — see Checklist below]`

---

### 11. Contact Information
*(Matriz: § 2.7 — DMCA/IP; § 2.6 — ADA; Decisão D9)*

Questions, support requests, accessibility feedback, or copyright notices:

- **Provider:** `[SELLER NAME]`
- **Email:** `[CONTACT EMAIL]`

---

## Checklist for U.S. Counsel Review (Decision D4 — Do Not Publish Before Completing)

1. **Choice of Option B vs. Option A (Apple Standard EULA):** Confirm Option B (Custom Terms incorporating Section 9 Apple minimum terms) satisfies Apple's *Instructions for Minimum Terms of Developer's End-User License Agreement* (Schedule 2) verbatim.
2. **Governing Law, Venue, and Dispute Resolution (Section 10):** Draft the appropriate governing law clause for an individual developer residing in Brazil selling to U.S. consumers (and advise whether an arbitration/class-action waiver clause is beneficial or undesirable for a solo developer).
3. **California ARL (AB 2863) & ROSCA (Section 4):** Verify that Section 4.2 accurately characterizes the non-converting **30-Minute Preview** so it is not treated as a regulated free-to-pay conversion, and confirm that StoreKit renewal/cancellation terms align with California `Cal. Bus. & Prof. Code §§ 17600–17606`.
4. **Limitation of Liability Cap (Section 8):** Insert a standard U.S. aggregate liability cap (e.g., greater of amounts paid in the preceding 12 months or a fixed dollar amount) compliant with state consumer laws (such as NJ TCCWNA / CA Civil Code § 1542 carve-outs).
5. **Individual Developer Identity & Mailing Address (Section 11 / Decision D3):** Confirm whether Apple's Schedule 2 minimum terms or state consumer laws require listing a mailing address or PO Box in addition to `[SELLER NAME]` and `[CONTACT EMAIL]`.
6. **Clinical Images & Open Licenses (Section 6):** Cross-check wording with the separate review of the 5 owner-sourced de-identified CT/MRI images (`CC BY 4.0`) and 5 Public Domain works flagged in `matriz-de-conformidade.md` § 5.
