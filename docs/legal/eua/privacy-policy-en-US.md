# Privacy Policy — RadTech Daily (`en-US`)

> **Draft Notice (Not Legal Advice):** This document is a pre-publication draft prepared from verified application behavior (`docs/legal/eua/matriz-de-conformidade.md`, audited `2026-11-29`) and **must be reviewed by a licensed U.S. attorney (Decision D4 / Gate P3)** before publication. Do not publish while bracketed placeholders (`RadTech Daily`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`) remain unreplaced. Every section cites the governing row of [`matriz-de-conformidade.md`](./matriz-de-conformidade.md).

**Effective Date:** `[EFFECTIVE DATE]` *(Matriz: § 2.2 — CalOPPA)*  
**Application:** `RadTech Daily` — Educational Radiology Study App (iOS) *(Matriz: § 2.4 — FDA; Decisões D2, D7)*  
**Controller / Operator:** `[SELLER NAME]` (individual developer based in Brazil) *(Decisão D3)*  
**Privacy Contact:** `[CONTACT EMAIL]` *(Matriz: § 2.2 — CalOPPA / § 2.1 — COPPA; Decisão D9)*

---

## 1. Plain-Language Summary
*(Matriz: § 2.2 — Seção 5 da Lei da FTC; Fichas de privacidade App Store)*

`RadTech Daily` is a **local-first** educational app for studying radiologic technology concepts. You do not create an account or sign in to use it. Your study progress, preferences, and local usage counters stay on your iOS device (and, only if you turn it on, in your own private Apple iCloud account). We **do not sell or share** your personal information, we **do not run ads or third-party marketing trackers**, and we **do not collect user health data**.

---

## 2. Scope and Who We Are
*(Matriz: § 2.2 — CalOPPA; Seção 5 da Lei da FTC; Decisão D3)*

This Privacy Policy describes how `[SELLER NAME]` ("we," "us," or "our") handles information in connection with the `RadTech Daily` iOS mobile application and its associated support and legal web pages (collectively, the "Service"). This Policy applies to users in the United States.

---

## 3. Information Stored Locally on Your Device
*(Matriz: § 2.2 — Seção 5 da Lei da FTC; Fichas de privacidade; § 3 — Auditoria de código)*

The following information is stored **only locally** inside the app's private iOS sandbox and is **not transmitted to any server operated by us**:

- **Study Progress:** completed units, lessons, quizzes, spaced reviews, checkpoints, and mistakes log across the radiologic technology curriculum (40 units covering foundational modules and imaging specialties).
- **Study Mechanics & Preferences:** XP, daily study streaks, Hearts (lives), achievements, profile decorations, daily study goal, and audio/haptic preferences.
- **Local App Diagnostics & Funnel Counters:** on-device navigation events and local invitation/subscription prompt counters (such as when a subscription prompt or one-time 30-Minute Preview is shown). No remote product analytics SDK is active, and these counters never leave your device.
- **Local Study Reminders:** reminder schedule and local notification preferences. Reminders are scheduled and triggered solely on your iPhone; the app does **not** register push tokens or send server-based push notifications.

**Optional iCloud Backup (Apple CloudKit):** In Settings, you can turn on **iCloud Backup**. It is optional. While it is on, the app saves a copy of your study progress to the **private database of your own Apple iCloud account**, using Apple CloudKit, so that you can restore it. You can turn it off at any time, and your progress stays on your device. Apple stores that copy under Apple's privacy policy and terms. **We cannot read or access the data in your private iCloud database**, and no copy is sent to any server operated by us. To delete the backup, open iOS Settings, tap your name, then iCloud, then manage your iCloud storage, and remove the app's data.

**Apple device backup:** Separately, if you use Apple's device-wide iCloud Backup, iOS may include the app's local storage in it, under Apple's privacy policy and terms. We cannot read or access those backups either.

---

## 4. Information We Do Not Collect (Including Health Data & Tracking)
*(Matriz: § 2.2 — WA MHMDA `RCW 19.373` & NV SB 370 `NRS Ch. 603A`; CCPA/CPRA; Seção 5 da Lei da FTC)*

In the current iOS release, `RadTech Daily` **does not collect**:

- Your name, email address, phone number, mailing address, or account credentials (unless you voluntarily email `[CONTACT EMAIL]` for support);
- Payment card numbers or billing details (all subscriptions are processed exclusively by Apple via the App Store);
- Precise or approximate geolocation;
- Contacts, photos, microphone, or camera data;
- Advertising identifiers (IDFA) or cross-app/cross-site tracking data;
- **Consumer Health Data:** Although `RadTech Daily` teaches radiology concepts using de-identified educational material, the app **does not collect, infer, or process any personal health data, medical records, symptoms, diagnoses, or healthcare-seeking behavior** about you, and does not perform geofencing around healthcare facilities.

---

## 5. Third-Party Platform & Infrastructure Services
*(Matriz: § 2.2 — CalOPPA; Seção 5 da Lei da FTC; Fichas de privacidade; § 3 — Auditoria de código)*

Because we do not operate a backend user database for this release, limited technical or platform-managed data may be processed only by the following third-party providers:

### 5.1 Over-the-Air Software Updates (Expo Updates) — Active
To deliver bug fixes and stability updates without requiring a full App Store reinstall, the app checks for updates via **Expo** (`u.expo.dev`). During that check, Expo may receive standard technical connection metadata (such as your IP address, iOS version, and app version). No study progress or personal profile data is sent.

### 5.2 Apple App Store & Subscriptions (StoreKit) — Active when You Subscribe
If you purchase `RadTech Daily Unlimited`, the transaction is processed directly by **Apple** under Apple's Media Services Terms and Privacy Policy. We do not receive your payment details, Apple Account email, or billing address; the app reads only anonymous local entitlement status from StoreKit on your device.

### 5.3 Apple Game Center Weekly League — Optional
If you choose to sign in to **Apple Game Center** to participate in the optional weekly XP leaderboard:
- The app submits your weekly XP total to Apple Game Center using Apple's scoped `gamePlayerID`.
- Other participants see only your Game Center nickname, rank, and weekly XP score.
- If you grant iOS permission to view the "Friends" tab, the app displays your Game Center friends' nicknames and weekly scores on screen only.
- We do **not** receive your name, email address, or Apple Account, and we do **not** store Game Center data on any server of our own. Participation is completely optional and handled under Apple's Privacy Policy.

### 5.4 Crash Reporting (Sentry) — Disabled in Current Production Release
The app includes code support for crash reporting via **Sentry**, configured with `sendDefaultPii: false`, zero performance tracing (`tracesSampleRate: 0`), and automatic scrubbing of user, device name, and free-text fields. **Crash reporting is disabled in the current production iOS build.** If we enable crash reporting in a future release, this Policy and our App Store Privacy Details will be updated to reflect crash diagnostics before or at that release.

### 5.5 App Store Reviews (Native Apple Prompt)
*(Matriz: § 2.5 — FTC Consumer Reviews Rule `16 CFR Part 465`)*  
The app occasionally displays Apple's native in-app rating prompt without asking you to pre-rate your experience and without offering rewards or incentives for ratings. Ratings and reviews are managed by Apple.

---

## 6. No Sale or Sharing of Personal Information & "Do Not Track" (CalOPPA / State Privacy)
*(Matriz: § 2.2 — CalOPPA `Cal. Bus. & Prof. Code §§ 22575–22579`; CCPA/CPRA; Outras leis estaduais como Texas TDPSA)*

- **No Sale or Sharing:** We **do not sell** personal information and **do not share** personal information for cross-context behavioral advertising or targeted advertising.
- **Do Not Track (DNT) Disclosure (CalOPPA):** `RadTech Daily` and its static legal/support pages do **not** track users over time and across third-party websites or mobile apps to provide targeted advertising, and therefore do not alter behavior in response to browser "Do Not Track" (DNT) signals. Third parties do not collect personally identifiable information about your online activities over time and across different websites or services through our app.
- **U.S. State Privacy Thresholds:** Based on our current small-scale, local-first operations, we do not meet the statutory business thresholds of the California Consumer Privacy Act / California Privacy Rights Act (CCPA/CPRA) or similar comprehensive state privacy laws, and we do not sell sensitive data under the Texas Data Privacy and Security Act (TDPSA). Regardless of your state of residence, you may exercise the rights described in Section 8 below.

---

## 7. Children's Privacy (COPPA & State Age Laws)
*(Matriz: § 2.1 — COPPA `16 CFR Part 312`; Leis estaduais TX SB 2420 / CA AB 1043 / UT SB 142 / LA HB 570)*

`RadTech Daily` is an educational study tool designed for adult students and learners of radiologic technology and is **not directed to children under 13 years of age** (and is rated `13+` or higher on the App Store). We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe a child under 13 has sent us personal information (for example, by emailing support), please contact `[CONTACT EMAIL]` and we will promptly delete it.

**Age range from Apple (where the law requires it):** In places where the law requires apps to check a user's age category, such as Texas, the app asks Apple for your **declared age range** through Apple's own system screen (Apple's Declared Age Range feature, on iOS 26.2 or later). You choose whether to share it. The app receives only an age range, not your birth date, and uses it only for the current session: we do not store it, send it to any server, or use it for advertising. `RadTech Daily` has no age-restricted content, and purchases by minors go through Apple's own parental approval.

---

## 8. Data Retention, Deletion, and Your Privacy Rights
*(Matriz: § 2.2 — CalOPPA; Outras leis estaduais; § 2.1 — COPPA)*

- **On-Device Data:** Local study progress and settings remain on your device until you delete the app. To erase all local app data, delete `RadTech Daily` from your iPhone (and, if you turned on iCloud Backup, remove the app's data from your iCloud storage in iOS Settings, as described in Section 3).
- **Support Emails:** If you email `[CONTACT EMAIL]`, we retain your message only as long as reasonably needed to answer your request, resolve technical issues, or comply with legal obligations, and you may request deletion at any time.
- **How to Exercise Rights:** You may request access to, correction of, or deletion of any personal information you have sent us (such as support emails) by writing to `[CONTACT EMAIL]`. We will not discriminate against you for making a privacy request.

---

## 9. Data Security and International Processing
*(Matriz: § 2.2 — Seção 5 da Lei da FTC; § 2.9 — Criptografia HTTPS/TLS)*

Local app data is protected by iOS sandbox isolation. Technical network requests made by platform services (Section 5) use standard encrypted connections (HTTPS/TLS). Because the individual operator (`[SELLER NAME]`) is located in Brazil and infrastructure providers (Apple, Expo) operate servers in the United States and other jurisdictions, support emails or technical connection metadata may be processed outside your state or country.

---

## 10. Changes to This Privacy Policy
*(Matriz: § 2.2 — CalOPPA)*

We may update this Privacy Policy to reflect changes in the app, platform requirements, or applicable laws. We will update the **Effective Date** at the top of this page whenever we make changes. If we make material changes that introduce new categories of data collection (such as optional user accounts, remote sync, or crash reporting), we will publish the updated Policy **before** those changes take effect and provide notice within the app or App Store release notes as appropriate.

---

## 11. Contact Us
*(Matriz: § 2.2 — CalOPPA; § 2.1 — COPPA; Decisão D9)*

For privacy questions, deletion requests, or children's privacy notices, contact:

- **Operator:** `[SELLER NAME]`
- **Email:** `[CONTACT EMAIL]`

---

## 12. Educational Disclaimer (Non-Medical Notice)
*(Matriz: § 2.4 — FDA Non-Device Software Functions)*

`RadTech Daily` is provided strictly for educational study and self-review. It does **not** provide medical advice, clinical diagnosis, treatment recommendations, or patient-care decision support.

---

## Checklist for U.S. Counsel Review (Decision D4 — Do Not Publish Before Completing)

1. **Texas SB 2420 & California AB 1043 (Decision D11):** Confirm whether this Policy requires an explicit `DeclaredAgeRange` / `PermissionKit` disclosure clause if those APIs are integrated for iOS users in TX (`2026-06-04`) or CA (`2027-01-01`).
2. **Washington MHMDA (`RCW 19.373`) & Nevada SB 370 (`NRS Ch. 603A`):** Confirm that an educational radiology study app collecting zero user health data and zero PII does **not** require a separate standalone "Consumer Health Data Privacy Policy" link.
3. **CCPA/CPRA & Multi-State Framing:** Confirm whether Section 6's phrasing regarding statutory thresholds and voluntary deletion/access requests is appropriate and avoids unintentionally opting into CCPA statutory obligations.
4. **Apple Game Center & App Privacy Details Parity:** Confirm alignment between Section 5.3 and the live App Store Connect questionnaire (whether Apple requires declaring `Gameplay Content` unlinked to identity for the optional Game Center leaderboard).
5. **Individual Controller Address / International Transfer Notice:** Confirm whether any state privacy or consumer law requires a physical mailing address (or registered agent / PO Box) in addition to `[CONTACT EMAIL]` for an individual developer based in Brazil (Decision D3).
6. **Future Sentry Activation Notice:** Confirm whether describing Sentry as "disabled in current production release" (Section 5.4) is clear and non-misleading under FTC Section 5.
