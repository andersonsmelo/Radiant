# Support Reply Templates — `RadTech Daily` (`en-US`)

> **EUA-B11p · Drafted and verified against code and legal documents on 2026-12-05.**
>
> **Placeholders:** replace `RadTech Daily`, `Anderson Melo`, and `anderson.smelo94@gmail.com` only after decisions **D2**, **D4**, and **D9** close. Never send a reply containing raw brackets.
>
> **Scope:** iOS first wave (D7). Each template below cites the exact code file or legal document that backs every factual statement.

---

## 1. Subscription (`RadTech Daily Unlimited` — what is included and the 30-Minute Preview)

**Suggested subject:** `Re: RadTech Daily Unlimited Subscription`

> Hi there,
>
> Thanks for reaching out!
>
> Every lesson, review, and assessment across all 40 units (253 lessons) is available in the free version of `RadTech Daily`. In the free tier, you start with **5 Hearts**, and each Heart refills automatically every **30 minutes** (you can also earn a Heart by completing a review).
>
> `RadTech Daily Unlimited` is an optional auto-renewable subscription (available Monthly or Annually through the Apple App Store) that unlocks:
> - **Unlimited Hearts** — mistakes during lessons or assessments do not cost Hearts; and
> - **3 exclusive profile decorations** (`Gold Frame`, `Comet Badge`, and `Gold Card`).
>
> If you see the one-time **30-Minute Preview** of Unlimited Hearts, it requires no payment method, ends automatically after 30 minutes, and **never** converts into a paid subscription.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `radiant-app/src/features/hearts/HeartsService.ts:3-4` (`MAX_HEARTS = 5`, `REFILL_MIN = 30`, `REVIEW_REWARD`), `content-manifest/rtg-2026/aulas/en-US/*.json` (40 units / 253 lessons), `docs/legal/eua/publicacao/terms-of-use-en-US.md` §4.1–4.2, `docs/legal/eua/publicacao/subscription-and-educational-notices-en-US.md` §1.1 & §1.5.  
*(Internal note for operator: before sending, confirm whether `Golden` in `profileCopy.ts:221` was unified to `Gold Card` in `EUA-A10p`.)*

---

## 2. Cancellation (how to cancel or switch plans)

**Suggested subject:** `Re: How to Cancel Your RadTech Daily Unlimited Subscription`

> Hi there,
>
> You can cancel or switch your `RadTech Daily Unlimited` plan at any time directly through Apple:
>
> - **Inside the app:** open **Profile → Settings → `RadTech Daily Unlimited` → Manage Subscription**; or
> - **On your iPhone:** open **iOS Settings → [Your Name] → Subscriptions → `RadTech Daily` → Cancel Subscription**.
>
> Please cancel at least **24 hours before your renewal date** so you are not charged for the next billing period. After canceling, you keep Unlimited access through the end of the period you already paid for; once it expires, your account returns to the standard free tier with 5 regenerating Hearts and all of your study progress intact.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `radiant-app/src/features/settings/screens/SettingsScreen.tsx:139` (subscription card in Settings), `radiant-app/src/features/subscription/StoreKit2Adapter.ts` (`showManageSubscriptions`), `docs/legal/eua/publicacao/terms-of-use-en-US.md` §4.2–4.3, `docs/legal/eua/publicacao/support-page-en-US.md` §2 (*Subscriptions & Hearts*).

---

## 3. Refunds via Apple

**Suggested subject:** `Re: Refund Request for RadTech Daily Unlimited`

> Hi there,
>
> All billing and payments for `RadTech Daily Unlimited` are processed directly by Apple through the App Store. As the app developer, we do not have access to your payment details or the ability to issue App Store refunds directly.
>
> To request a refund from Apple:
> 1. Go to `https://reportaproblem.apple.com` and sign in with the Apple Account used for the purchase.
> 2. Tap or click **"I'd like to"** and choose **"Request a refund."**
> 3. Select the reason and choose your `RadTech Daily` subscription, then submit.
>
> If you also want to stop future renewals, please make sure to cancel the subscription under **iOS Settings → [Your Name] → Subscriptions**.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/legal/eua/publicacao/terms-of-use-en-US.md` §4.3 & §9.3, `docs/legal/eua/publicacao/privacy-policy-en-US.md` §5.2, `docs/legal/eua/publicacao/support-page-en-US.md` §2 (*How do I request a refund?*).

---

## 4. Restoring a Purchase on a New or Reinstalled iPhone

**Suggested subject:** `Re: Restoring Your RadTech Daily Unlimited Subscription`

> Hi there,
>
> To restore an active `RadTech Daily Unlimited` subscription on a new or reinstalled iPhone:
> 1. Make sure your iPhone is signed in to the **same Apple Account** used to purchase the subscription.
> 2. Open `RadTech Daily` and go to **Profile → Settings → `RadTech Daily Unlimited`**.
> 3. Tap **Restore Purchases** and wait a moment for the App Store to verify your active entitlement.
>
> If the restore does not recognize your subscription right away, please check **iOS Settings → [Your Name] → Subscriptions** to confirm the subscription is still active under that Apple Account, and let us know your iOS version and app version if the issue persists.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `radiant-app/src/features/subscription/StoreKit2Adapter.ts:124` (`restore()`), `radiant-app/src/features/subscription/SubscriptionService.ts` (`restore`), `docs/legal/eua/publicacao/terms-of-use-en-US.md` §4.3, `docs/legal/eua/publicacao/support-page-en-US.md` §2 (*How do I restore a purchase on another iPhone?*).

---

## 5. Data & Privacy (how the app stores data and what it does not collect)

**Suggested subject:** `Re: Privacy and Your Study Data in RadTech Daily`

> Hi there,
>
> `RadTech Daily` is **local-first** and works without creating an account or signing in:
> - Your study progress, XP, streaks, Hearts, achievements, and preferences are stored **only on your iPhone** (and in your private Apple iCloud Backup if you have iCloud Backup turned on in iOS). We cannot read or access your iCloud backup.
> - We **do not** run ads, **do not** use third-party marketing trackers, **do not** sell or share your personal information, and **do not** collect personal health or medical data about you.
> - Limited technical processing occurs only through Apple/Expo infrastructure: software update checks via Expo (`u.expo.dev`), App Store billing if you subscribe, and the **optional** Apple Game Center Weekly League (which sends only your weekly XP total to Apple using Apple's scoped `gamePlayerID` if you choose to sign in to Game Center). Crash reporting (Sentry) is disabled in the current production release.
>
> You can read the full details in our Privacy Policy inside the app under **Profile → Settings → Privacy**.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/legal/CONTRATO_TELEMETRIA.md` §1 & §5, `docs/legal/eua/publicacao/privacy-policy-en-US.md` §1, §3, §4 & §5, `radiant-app/eas.json` (`production` env: `EXPO_PUBLIC_ENABLE_REMOTE_SYNC: "false"`, no `SENTRY_DSN`).

---

## 6. Deleting Data or Resetting Study Progress

**Suggested subject:** `Re: Deleting Your Data or Resetting Progress in RadTech Daily`

> Hi there,
>
> Because `RadTech Daily` stores your study data locally on your iPhone and does not keep a user account on our servers, you can erase all app data directly on your device:
> 1. **Delete `RadTech Daily`** from your iPhone (this removes all local study progress, preferences, and counters).
> 2. If you want to make sure iOS does not restore an older backup later, go to **iOS Settings → [Your Name] → iCloud → iCloud Backup**, select your device, and turn off backup for `RadTech Daily`.
> 3. If you want to start fresh, simply reinstall the app from the App Store.
>
> If you would also like us to delete this support email thread from our inbox, just reply and let us know — we will delete it promptly.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/legal/eua/publicacao/privacy-policy-en-US.md` §8 (*Data Retention, Deletion, and Your Privacy Rights*), `docs/legal/eua/publicacao/support-page-en-US.md` §2 (*How do I reset or delete my data?*).

---

## 7. Exam Prep / Certification & Educational Disclaimer

**Suggested subject:** `Re: Certification Exam Prep and Scope of RadTech Daily`

> Hi there,
>
> Thanks for asking — we want to be completely clear about what `RadTech Daily` is and is not:
> - `RadTech Daily` is an **independent educational study and self-review app** for practicing core radiologic technology concepts (anatomy, positioning, physics, radiation protection, image critique, and imaging modalities).
> - It is **not** an official exam prep course and is **not affiliated with, endorsed by, sponsored by, or approved by** any certification registry, licensing board, hospital system, or professional society. We make no guarantee of exam scores, licensure, or certification outcomes.
> - The app is strictly for educational study and **does not provide medical advice, clinical diagnosis, or patient-care decision support**. Always follow your institution's approved protocols when caring for real patients.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/plans/2026-11-29-lancamento-eua.md` §2 (decision D1 — no ARRT/ASRT marks or exam prep promise), `docs/legal/eua/publicacao/terms-of-use-en-US.md` §1 & §5, `docs/legal/eua/publicacao/support-page-en-US.md` §4.

---

## 8. Language (how the app chooses English vs. Portuguese)

**Suggested subject:** `Re: Changing the Language in RadTech Daily`

> Hi there,
>
> `RadTech Daily` currently supports **English (U.S.)** and **Portuguese (Brazil)** and automatically follows your iPhone's language setting (there is no separate language toggle inside the app):
> - To set the app's language individually on iOS without changing your entire iPhone, open **iOS Settings → Apps → `RadTech Daily` → Preferred Language** and select **English** (or **Português (Brasil)**).
> - Your study progress, completed lessons, XP, and streaks use the same internal identifiers in both languages, so switching languages preserves all of your progress.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `radiant-app/src/localization/catalog.ts:75-82` (`resolveLocale`: `pt` → `'pt-BR'`, `en` → `'en-US'`, fallback `'pt-BR'`), `radiant-app/src/localization/localization.tsx:9-15`, `docs/evidence/2026-11-29-lancamento-eua/a9/README.md` (*Troca de idioma com progresso*).

---

## 9. Accessibility (VoiceOver, Dynamic Type, Reduce Motion)

**Suggested subject:** `Re: Accessibility Support in RadTech Daily`

> Hi there,
>
> Thank you for reaching out about accessibility. `RadTech Daily` is built with **WCAG 2.1 Level AA** goals in mind, including:
> - **VoiceOver** labels, image alternative text for clinical images, and text descriptions for interactive diagrams;
> - **Dynamic Type** scaling for larger text sizes; and
> - **Reduce Motion** support that respects your iOS motion preference.
>
> If you ran into a screen, button, or lesson that did not read clearly with VoiceOver, cut off at larger text sizes, or was hard to interact with, please reply with the **unit/lesson name** (or screen), your **iPhone model**, and your **iOS version**. We prioritize accessibility fixes and appreciate you flagging this.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/legal/eua/publicacao/support-page-en-US.md` §2 (*Accessibility Support*), `radiant-app/src/ui/accessibility/useReducedMotionPreference.ts`, `radiant-app/src/components/ui/AppButton.tsx:106,222`, `radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts`, `radiant-app/src/localization/diagramCopy.ts`, `docs/evidence/2026-11-29-lancamento-eua/a9/a11y-*.txt`.

---

## 10. Contact, Bug Reports, and Copyright Notices

**Suggested subject:** `Re: Contacting RadTech Daily Support`

> Hi there,
>
> Thanks for contacting `RadTech Daily` Support (`anderson.smelo94@gmail.com`).
>
> To help us investigate a technical issue or content question quickly, please share:
> - Your **iPhone model** and **iOS version**;
> - Your **`RadTech Daily` version** (found in **Profile → Settings** or the App Store);
> - Which **unit, lesson, or screen** you were on, what you tapped, and what happened (a screenshot is welcome if helpful).
>
> Please **do not** send personal medical records or identifiable patient information in support emails.
>
> If you are writing regarding a **copyright or intellectual property notice**, please include `"Copyright Notice"` in the subject line along with the specific material and screen location in the app so we can review and respond promptly.
>
> Best regards,  
> `Anderson Melo`  
> `RadTech Daily` Support (`anderson.smelo94@gmail.com`)

**Verified against:** `docs/legal/eua/publicacao/support-page-en-US.md` §1 & §2 (*Copyright & Intellectual Property Notices*), `docs/legal/eua/publicacao/terms-of-use-en-US.md` §6 & §11.
