# Subscription Disclosure & Educational Notice (`en-US`)

---

## 1. Subscription Disclosure Copy for the Plans Screen (`SubscriptionScreen.tsx` / `subscriptionCopy.ts`)

### 1.1 Pre-Purchase Benefit Summary (Displayed Above the Plan Cards)

- **Header:** `RadTech Daily Unlimited`
- **Headline:** `Mistakes won't cost you a Heart.`
- **Subhead (free-tier clarity):** `All lessons, reviews, and assessments stay free.`
- **What's included (bullet list):**
  - `Unlimited Hearts — practice without waiting for Hearts to refill`
  - `3 exclusive profile decorations: Gold Frame, Comet Badge, and Gold Card`

### 1.2 Plan Price Presentation Rules (Visual Hierarchy — CA AB 2863 / Apple 3.1.2)

- **Annual Plan Card:** Display StoreKit `displayPrice` + `per year` in the **largest, highest-emphasis typography** (e.g., `$XX.XX / year`), with any monthly equivalent (`$X.XX per month`) strictly **secondary and smaller** underneath.
- **Monthly Plan Card:** Display StoreKit `displayPrice` + `per month` in primary typography.
- **CTA Button (explicit affirmative consent):** `Subscribe Annually` / `Subscribe Monthly` (or `Subscribe for {displayPrice}/year` / `Subscribe for {displayPrice}/month` — counsel to confirm if repeating total price inside the CTA is preferred under CA AB 2863).

### 1.3 Auto-Renewal, Billing & Cancellation Disclosure (Placed Immediately Adjacent to the Purchase CTA)

**Primary disclosure block (visible without scrolling past the legal card, directly below the purchase button):**
> Your `RadTech Daily Unlimited` subscription **automatically renews** at the same price and for the same period (Monthly or Annual) until you cancel. Payment is charged to your **Apple Account** when you confirm your purchase, and your Apple Account is charged for renewal within **24 hours before the end of the current period**. Applicable sales tax may be added by Apple depending on your location.
>
> **To manage or cancel:** Open **iOS Settings → [Your Name] → Subscriptions** (or tap **Manage Subscription** inside the app) at least 24 hours before your renewal date.

**Required adjacent interactive controls (Apple 3.1.2):**
- Button: `Restore Purchases`
- Functional links (opened in-app browser, localized to `en-US`): `Terms of Use` · `Privacy Policy`

### 1.4 Active / Canceled / Expired / Pending Subscriber Copy

- **Active & Renewing:** `Renews on {date}. You have Unlimited Hearts and all 3 exclusive decorations as long as your subscription stays active.`
- **Active & Canceled:** `Canceled — access ends on {date}. After that, your Hearts return to 5 and keep refilling.`
- **Expired:** `Your subscription expired on {date}. Your Hearts returned to 5 and keep refilling.`
- **Pending (Ask to Buy):** `Request sent for approval. Once approved, your Hearts will become unlimited. Until then, everything works as usual.`
- **Manage Button:** `Manage Subscription` *(hint: "Opens Apple's subscription sheet to switch plans or cancel.")*

### 1.5 One-Time 30-Minute Preview Disclosure (Non-Converting)

- **Label:** `30-Minute Preview` *(never call it "Free Trial")*
- **Copy:** `Try Unlimited Hearts free for 30 minutes. No payment method required — it ends automatically and never charges you.`

### 1.6 App Store Description Subscription Block

> **`RadTech Daily Unlimited` Subscription**  
> Unlock Unlimited Hearts and 3 exclusive profile decorations (`Gold Frame`, `Comet Badge`, and `Gold Card`) with a Monthly or Annual auto-renewable subscription. Payment is charged to your Apple Account at confirmation of purchase. Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period. Manage or cancel anytime in iOS Settings → [Your Name] → Subscriptions.  
> Privacy Policy: `https://saudediagnostica.com/radtech-daily/en/privacy/`  
> Terms of Use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ (Apple Standard EULA)

---

## 2. Educational Notice ("Not Medical Advice")

### 2.1 Short Version (First-Run / Onboarding Screen & Settings Footer)
> `RadTech Daily` is an educational study app. It does not provide medical advice, clinical diagnosis, or patient-care decision support.

### 2.2 Expanded Version (App Store Description, Support Page & Terms of Use)
> **Educational Use Only:** `RadTech Daily` is an independent educational study app for learning radiologic technology concepts, anatomy, positioning, physics, and radiation safety. It is not a medical device, does not provide medical advice, clinical diagnosis, or treatment recommendations, and is not affiliated with or endorsed by any certification or licensing organization.
