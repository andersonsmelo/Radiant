# Legal Review Brief — U.S. Privacy, Consumer, App Store & Healthcare Compliance (Decisions D4 & D11)

**Prepared for:** U.S. Legal Counsel  
**Client / Operator:** `[SELLER NAME]` (individual developer residing in Brazil; seller and data controller for initial launch)  
**Product:** `RadTech Daily` (working title; final U.S. name pending separate trademark clearance under Decision D2)  
**Initial U.S. Distribution:** Apple iOS App Store only (U.S. storefront, Category: **Education**, rated `13+` or `16+`). Android / Google Play is deferred to a future wave.  
**Contact:** `[CONTACT EMAIL]`  
**Date:** `2026-11-29`

> **Attachments included in this review package (`docs/legal/eua/publicacao/`):**
> 1. `privacy-policy-en-US.md` (clean draft)
> 2. `terms-of-use-en-US.md` (clean draft)
> 3. `support-page-en-US.md` (clean draft)
> 4. `subscription-and-educational-notices-en-US.md` (in-app Plans screen disclosures and educational notices)
>
> **Internal reference:** All factual statements below are verified against our codebase and internal compliance matrix (`docs/legal/eua/matriz-de-conformidade.md`, sources accessed `2026-11-29`). This brief is not a legal opinion; it frames factual behavior and open questions requiring counsel's advice.

---

## 1. Product & Data Architecture Summary (Verified in Production Build)

- **What the app is:** `RadTech Daily` is an interactive, mobile-first educational study app for radiologic technology students and learners covering 40 curriculum units (253 short lessons) on radiographic positioning, radiation physics, radiation protection, equipment, anatomy, and imaging modalities. It is strictly educational — no diagnosis, no treatment advice, no clinical decision support, no exam-pass promise, and **no use of `ARRT` or `ASRT` trademarks**.
- **Local-first, zero backend user database:** No account creation, no login, and no remote cloud sync (`EXPO_PUBLIC_API_BASE_URL` unset; remote sync disabled). Study progress, preferences, achievements, and local subscription-prompt counters (`ConversionService`) stay in on-device iOS `AsyncStorage` (and in the user's private Apple iCloud Backup if enabled on iOS; the operator cannot read iCloud backups).
- **Zero remote analytics / zero ads / zero UGC:** No third-party product analytics SDK is registered in production (enforced by AST unit tests). No advertising SDKs, no IDFA, no geolocation, no user-generated content (UGC), and no user health data collected.
- **Active platform/infrastructure services in iOS production:**
  1. **Apple StoreKit 2:** Optional auto-renewable subscription (`RadTech Daily Unlimited`, Monthly and Annual) unlocking Unlimited Hearts and 3 exclusive profile decorations (`Gold Frame`, `Comet Badge`, `Gold Card`). All 40 units remain accessible in the free tier (5 regenerating Hearts). Eligible new users may activate a one-time **30-Minute Preview** of Unlimited Hearts without payment credentials; it expires automatically and never converts to a paid plan.
  2. **Apple Game Center (optional):** Weekly XP leaderboard (`radiant.liga.semanal.xp`) using Apple's scoped `GKLocalPlayer.local.gamePlayerID` (never legacy `playerID`), displaying only nickname, rank, and weekly XP (and friends' nicknames only if iOS permission is granted). No data is copied to any developer server.
  3. **Expo Updates (`u.expo.dev`):** Standard OTA update checks transmitting technical connection metadata (IP address, platform, app version).
  4. **Local Notifications:** 100% on-device local study reminders; zero push tokens registered.
  5. **Crash Reporting (Sentry):** Code exists with `sendDefaultPii: false`, `tracesSampleRate: 0`, and field scrubbing, but is **disabled in the current production build**.
  6. **App Store Reviews:** Native `StoreReview.requestReview()` prompt only; no sentiment pre-screening (*review gating*) and no incentives.
- **Clinical images & open licenses:** The curriculum displays 21 real radiological images (16 from public/open-access sources under `CC0 1.0`, Public Domain, or `CC BY 2.0/3.0/4.0`; 5 CT/MRI axial slices from the owner's own clinical archive, stripped of DICOM headers/UIDs/EXIF with zero burned-in pixel text, licensed `CC BY 4.0`) and 48 illustrations, plus the `Sora` typeface (`SIL Open Font License 1.1`, disclosed in-app).
- **Encryption:** Standard OS HTTPS/TLS only (`ITSAppUsesNonExemptEncryption: false`).

---

## 2. Unified Questions for U.S. Counsel (Ordered by Launch Criticality)

### Priority 1 — Blockers Before iOS App Store Submission (`1.8.0` / Gate P3)

1. **Texas SB 2420, California AB 1043 & Apple Age-Assurance APIs (Decision D11 — `matriz` § 2.1):**
   - Texas SB 2420 is currently enforceable following the 5th Circuit's stay on `2026-06-04` (*Students Engaged in Advancing Texas v. Paxton*, No. `25-51073`) and the U.S. Supreme Court's denial on `2026-07-06` (No. `25A1389`); California AB 1043 takes effect `2027-01-01`.
   - Apple provides `DeclaredAgeRange` (`com.apple.developer.declared-age-range` entitlement / `AgeRangeService`), `PermissionKit` (`AskCenter` / Significant Change), `StoreKit` age properties, and `App Store Server Notifications` (parental consent revocation), and activated Texas account flows on `2026-06-04`.
   - **Question:** For an educational app rated `13+` (or `16+`), with **no user accounts**, no UGC, no developer server, and StoreKit-only purchases (where Apple handles Ask to Buy), must `1.8.0` integrate `DeclaredAgeRange` and/or `PermissionKit` before U.S. launch in Texas and California — or does accurate App Store age rating + Significant Change declaration in App Store Connect suffice? If API integration is required, what clause must be added to Section 7 of `privacy-policy-en-US.md`?
2. **Custom Terms of Use vs. Apple Standard EULA (`matriz` § 2.3, § 2.4, § 2.7):**
   - We currently recommend adopting our **Custom Terms of Use** (`terms-of-use-en-US.md`, incorporating Apple's Schedule 2 minimum EULA terms in Section 9) rather than relying solely on Apple's Standard EULA, because Apple's Standard EULA lacks FDA educational disclaimers, U.S. subscription/preview disclosures, non-affiliation language, and copyright/open-license notices.
   - **Question:** Do you concur with Custom Terms of Use? Please verify Section 9 satisfies Apple's *Instructions for Minimum Terms of Developer's End-User License Agreement* verbatim.
3. **Governing Law, Venue, Dispute Resolution & Liability Cap (`terms-of-use-en-US.md` § 8 & § 10):**
   - **Question:** Please draft Section 10 (governing law, venue, and whether an arbitration/class-action waiver is advisable or counterproductive for an individual developer residing in Brazil selling to U.S. consumers) and confirm an enforceable aggregate limitation-of-liability cap in Section 8 (accounting for state consumer carve-outs such as NJ TCCWNA / CA Civil Code § 1542).
4. **ROSCA & California Automatic Renewal Law (`Cal. Bus. & Prof. Code §§ 17600–17606`, as amended by AB 2863) (`matriz` § 2.3):**
   - **Questions:**
     - (a) Does our Plans screen copy (`subscription-and-educational-notices-en-US.md` § 1) satisfy clear-and-conspicuous proximity and affirmative consent under AB 2863, or should a one-line auto-renewal summary also sit **above** the purchase CTA (and/or repeat total price inside the CTA)?
     - (b) Please confirm that our one-time **30-Minute Preview** (no payment credentials, never auto-converts to paid) is cleanly outside *free-to-pay conversion* rules under ROSCA and AB 2863.
     - (c) Confirm cancellation steps and Apple refund link (`reportaproblem.apple.com`) in `terms-of-use-en-US.md` § 4 and `support-page-en-US.md` § 2.
5. **Washington MHMDA (`RCW 19.373`) & Nevada SB 370 (`NRS Ch. 603A`) (`matriz` § 2.2):**
   - **Question:** Because `RadTech Daily` teaches radiology concepts but collects **zero** user health data, zero PII, and zero geolocation, can we rely on the explicit negative disclosure in `privacy-policy-en-US.md` § 4 without publishing a separate standalone "Consumer Health Data Privacy Policy" link?
6. **CalOPPA, CCPA/CPRA, Multi-State Framing & FTC Section 5 (`matriz` § 2.2):**
   - **Questions:**
     - (a) Does `privacy-policy-en-US.md` satisfy CalOPPA (Effective Date, Do Not Track, third parties, material-change notice) and avoid inadvertently opting into CCPA statutory obligations while below thresholds?
     - (b) Is describing Sentry as "disabled in current production release" (§ 5.4) non-misleading under FTC Section 5?
     - (c) Does Section 5.3 align cleanly with Apple's *App Privacy Details* ("Data Not Collected" vs. `Gameplay Content` unlinked to identity for optional Game Center)?
7. **FDA Non-Device Educational Boundary (`21 U.S.C. § 360j(o)`) (`matriz` § 2.4):**
   - **Question:** Confirm that the short and expanded educational notices (`subscription-and-educational-notices-en-US.md` § 2, `terms-of-use-en-US.md` § 1) keep the app safely within FDA's Appendix A *Non-Device Software Functions* scope.
8. **5 Owner-Sourced Clinical Images & 5 Public Domain Works (`matriz` § 2.4, § 2.7):**
   - **Question:** For the 5 axial CT/MRI slices from the owner's own clinical archive (stripped of DICOM metadata/UIDs/EXIF, 0 burned-in text, no 3D facial reconstruction, licensed `CC BY 4.0`), what documentation is needed to satisfy the HIPAA Safe Harbor benchmark ("no actual knowledge" of re-identification) alongside Brazilian origin-consent considerations for U.S. commercial distribution? Also confirm on a spot-check basis whether the 5 items marked Public Domain qualify as public domain under U.S. copyright law.
9. **Individual Operator Contact / Physical Mailing Address Requirement (Decision D3 — `privacy-policy-en-US.md` § 11, `terms-of-use-en-US.md` § 11):**
   - **Question:** Does Apple's Schedule 2 minimum EULA or any U.S. state privacy/consumer law require publishing a physical mailing address (or PO Box / commercial mail receiving agency) in addition to `[SELLER NAME]` and `[CONTACT EMAIL]`?
10. **ADA Title III Accessibility Statement & DMCA Channel (`matriz` § 2.6, § 2.7):**
    - **Questions:** (a) Is the accessibility support statement in `support-page-en-US.md` sufficient under ADA Title III / WCAG 2.1 AA risk practice, or should it specify a response timeframe? (b) Confirm that listing `[CONTACT EMAIL]` for copyright/IP notices without registering a DMCA agent with the U.S. Copyright Office is sufficient while the app has zero UGC.

### Priority 2 — Can Follow After Initial iOS Launch (Future Waves / Roadmap)

11. **Utah SB 142 / HB 498 (`2027-05-06`) & Louisiana HB 570 / HB 977 (`2027-07-01`) (`matriz` § 2.1):** Confirm compliance roadmap before their 2027 effective dates (and monitor 5th Circuit merits ruling in Texas SB 2420).
12. **Future Android / Google Play U.S. Wave (Decision D7 — `matriz` § 2.1, § 2.3):** When Google Play production access opens, confirm whether `Play Age Signals API` and Google Play Billing subscription disclosures require a separate Terms/Privacy update.
13. **Future Entity Conversion (`Ltda.` / `SLU`) & Future Account/Sync or Sentry Activation:** Confirm notice steps required when transferring controller/seller identity from individual to company or enabling crash reporting / user accounts in a future version.
