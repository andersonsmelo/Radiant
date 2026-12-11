# U.S. Radiologic Technologist Review Guide & Open Questions (Decisions D5 & D8)

**Prepared for:** U.S.-Registered Radiologic Technologist Reviewer (`R.T.(R)`)  
**Product:** `RadTech Daily` — Educational mobile app for radiologic technology students (40 units / 253 short lessons covering positioning, radiation physics, radiation protection, equipment, anatomy, and imaging modalities).  
**Contact:** `[CONTACT EMAIL]`  
**Date:** `2026-11-29`

> **Editorial & Legal Boundary (Decision D1):** This app is an independent educational study tool. It does **not** promise exam pass rates or registry exam prep, and **never** uses `ARRT`, `ASRT`, `ACR`, or `RSNA` trademarks in user-facing app or store copy. Your clinical review ensures that our American English terminology, units, positioning descriptions, and exam-room tone are accurate and natural for U.S. radiologic technology students.

---

## 1. Review Scope & Pilot Status (`m01` Placeholder)

- **Pilot unit (`m01` — English translation):** **`[ATTACH m01 SIDE-BY-SIDE PACKET HERE ONCE EUA-A4b COMPLETES]`**  
  *(Unit `m01` is the first pilot unit being finalized for Gate P2. Once approved, we will follow with a 10% sample across the remaining 39 units.)*
- **Reference docs attached alongside `m01`:**
  - `docs/content/eua/glossario-pt-en.md` (PT-BR → en-US terminology contract)
  - `docs/content/eua/guia-de-estilo-en-US.md` (American English style & cast voice guide)
  - `docs/store/textos-loja-en-US.md` (U.S. App Store / Google Play listing draft)

---

## 2. Five Review Criteria

Please evaluate every lesson, question, explanation, and store string against these **5 criteria**:

1. **Factual / Clinical Error (`Factual`):** Any inaccurate physics, radiation protection, positioning, anatomy, contrast safety, or clinical scope statement (including anything implying a technologist diagnoses or interprets exams).
2. **Non-U.S. Terminology (`Terminology`):** British spellings (`paediatric`, `oesophagus`, `tumour`, `artefact`, `grey`) or Portuguese calques (`profile` instead of `lateral`, `orthostatic` instead of `upright`, `dorsal decubitus` when no horizontal beam is used, `x-ray technician` instead of `radiologic technologist`, `chassis` instead of `cassette`/`image receptor`).
3. **Units & Conventions (`Units`):** Consistency with our U.S. unit rules (Section 4.2 below), decimal points (`.`), thousand commas (`,`), spacing (`70 kVp`, `10 mAs`, `1.5 T`), and dual SID notation (`40 in (100 cm)` / `72 in (180 cm)`).
4. **Answer Drift (`Answer Drift`):** Any quiz item where translation accidentally altered the intended correct option, created two defensible answers, broke a distractor, or leaked the answer in the image `alt` text or character dialogue.
5. **Tone & Cast Voice (`Tone`):** Natural American clinical-student voice — friendly, concise, respectful, gender-neutral, never calling the learner `"doctor"`, never scolding, and matching each character's role (`Pixel` = study guide; `Prof. Lia` = clinical instructor; `Caio` = staff technologist; `Duda` = fellow student; `Ms. Marta` / `Mr. Jorge` = lay patients who never use medical jargon).

---

## 3. Review Log Template (Spreadsheet / Markdown)

Please log every finding in a copy of the table below (or CSV/Google Sheet with identical columns):

| Unit | Lesson / Item ID | Criterion (`Factual` / `Terminology` / `Units` / `Answer Drift` / `Tone`) | Current `en-US` Text | Issue Description | Suggested `en-US` Fix | Severity (`Blocker` / `Major` / `Minor`) | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `m01` | *(e.g. `m01-l01-q2`)* | | | | | | `Open` |
| `store` | *(e.g. App Store Desc)* | | | | | | `Open` |

---

## 4. Open Questions Ready for Your Input Now (Even Before `m01` Arrives)

### 4.1 Store Copy Question — Could `"exam room"` Be Misread as a Testing/Exam Room?
In our U.S. App Store draft (`docs/store/textos-loja-en-US.md`) and onboarding pilot, we wrote phrases such as:
- *"Short exam-room lessons for radiologic technology students."*
- *"Everyday scenarios from the exam room — verifying an order, adjusting technical factors, checking patient positioning..."*

**Question:** Because the app does **not** promise registry exam prep (Decision D1), could U.S. students scanning the App Store misread `"exam room"` as a **certification testing room** rather than a **radiography / imaging room**? Would you recommend keeping `"exam room"` or switching to **`imaging room`**, **`x-ray room`**, or **`clinical room`**?

### 4.2 Units & Conventions Recommendation (Feeds Decision D8)
Please confirm or adjust our proposed conventions from `docs/content/eua/glossario-pt-en.md` § 2:

| Dimension | Proposed `en-US` Standard | Reviewer Verdict (`Approve` / `Change`) |
| --- | --- | --- |
| **Radiation dose & activity** | **SI primary** (`mGy`, `Gy`, `mSv`, `Sv`, `MBq`), citing conventional equivalents (`rem`, `rad`, `mCi`) in parentheses **only** when teaching unit conversions or historical U.S. limits (e.g., `50 mSv (5 rem)`). | |
| **SID / positioning distances** | **Dual notation:** inches first, cm in parentheses — **`40 in (100 cm)`** and **`72 in (180 cm)`** (following Bontrager & Merrill's). | |
| **Slice thickness, anatomy, shielding** | **Metric only** (`mm`, `cm`, `m`, `T`). | |
| **Tube voltage** | **`kVp`** in radiography/fluoroscopy; **`kV`** in CT (or `kVp` when emphasizing peak). | |
| **Decimals & formatting** | Decimal point (`.`), thousand comma (`,`), 1 space before units (`70 kVp`, `1.5 T`), no space before `%` or `°` (`15°`, `90%`). | |

### 4.3 Fifteen Divergent U.S. Reference Terms (`glossario-pt-en.md` § 3)
Where U.S. textbooks, practice standards, and clinical slang diverge, please confirm or override our recommended primary term:

| # | Concept (PT-BR origin) | Option A (U.S.) | Option B (U.S.) | Our Recommendation | Reviewer Verdict (`Approve` / `Prefer Other`) |
| :---: | --- | --- | --- | --- | --- |
| 1 | Distância foco-receptor | `SID` | `FFD` | **`SID`** | |
| 2 | Receptor de imagem / chassi | `image receptor (IR)` | `cassette` / `film` | **`image receptor (IR)`** (`cassette` only for CR) | |
| 3 | Posição ortostática | `upright` | `erect` | **`upright`** (`erect` as synonym on 1st mention if helpful) | |
| 4 | Perfil (radiografia) | `lateral projection` / `lateral` | `profile view` | **`lateral projection` / `lateral`** (never *"profile"* for projection) | |
| 5 | Incidência vs posição | `projection` (CR path) | `position` (body posture) / `view` | Distinguish **`projection`** vs **`position`**; avoid `view` except established uses (`MLO view`, `Y view`) | |
| 6 | Decúbito dorsal / ventral | `supine` / `prone` | `dorsal` / `ventral decubitus` | **`supine` / `prone`** (reserve `decubitus` strictly for horizontal beam) | |
| 7 | Técnico / tecnólogo | `radiologic technologist` | `radiographer` / `x-ray tech` | **`radiologic technologist`** (or `radiographer` in general radiography; never *"technician"*) | |
| 8 | Raios X (capitalização) | `x-ray` / `x-rays` (mid-sentence) | `X-ray` / `X-rays` | **`x-ray` / `x-rays`** mid-sentence (`X-ray` at sentence start/titles) | |
| 9 | Radiação espalhada | `scatter radiation` | `scattered radiation` | **`scatter radiation`** | |
| 10 | Escala de cinza | `grayscale` | `gray scale` | **`grayscale`** | |
| 11 | Densitometria óssea | `DXA` | `DEXA` | **`DXA`** (note *"also called DEXA"* on 1st mention) | |
| 12 | Produto dose-área | `kerma-area product (KAP)` | `dose-area product (DAP)` | **`dose-area product (DAP)`** with `KAP` equivalence note | |
| 13 | Radiação não ionizante | `nonionizing radiation` | `non-ionizing radiation` | **`nonionizing radiation`** | |
| 14 | Grade antidifusora | `antiscatter grid` / `grid` | `Bucky` | **`grid`** (`antiscatter grid`); reserve **`Bucky`** for moving table/wall mechanism | |
| 15 | Ultrassonografia | `ultrasound` | `sonography` | **`ultrasound`** for exam/modality; **`sonography` / `sonographer`** for technique/profession | |

### 4.4 Six Early Terminology Questions Surfaced During Pilot `m01` Translation (EUA-A4)
Please also confirm whether these 6 choices made during `m01` translation sound completely natural to U.S. students:
1. **`radiologic technologist` / `technologist`** (instead of `radiographer` as default short term).
2. **`radiology report`** / **`interpret the image`** for *laudo médico / laudar* (distinguished from `diagnosis`).
3. **`exam order`** (or would **`imaging order`** be clearer and avoid the `"exam"` ambiguity noted in § 4.1?).
4. **`medical record`** (or **`patient chart`** in casual exam-room dialogue).
5. **`companion`** / **`family member`** for *acompanhante* in waiting-room/exam-room scenarios (is `escort` or `family member / visitor` more idiomatic in U.S. hospitals?).
6. **`Prof. Lia`** (for clinical instructor) and **`Dr. Carlos`** (for physician) — natural in U.S. clinical training dialogue?
