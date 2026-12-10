# EUA-B9c — destino dos 96 achados da faixa B e dos 6 achados de imagem

Consolidação completa dos **96 achados** de [`EUA-A8-revisao-faixa-B.md`](EUA-A8-revisao-faixa-B.md) (20 unidades traduzidas pela faixa B: `m17`–`m32`, `s-rm`, `s-rt`, `s-tc`, `s-us`) e dos **6 achados** de texto alternativo de imagem de `EUA-B8r-revisao-faixa-A.md` (`radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts`).

## Resumo numérico

| Origem | Total | Aplicado | Aplicado com outra redação | Recusado |
| --- | :---: | :---: | :---: | :---: |
| Achados nas 20 unidades (`EUA-A8`) | 96 | 81 | 14 | 1 |
| Textos alternativos de imagem (`EUA-B8r`) | 6 | 3 | 3 | 0 |
| **Total** | **102** | **84** | **17** | **1** |

- **Recusado (1):** `m23 #2` (`m23-02`, `interactions[0].help`) — o texto em inglês já aponta corretamente para a posição de artefatos nos cinco passos; o defeito está apenas no texto em português (`Lembre qual passo fecha a rotina.`), que não pode ser alterado nesta rodada e foi listado para a fila do dono.
- **Defeito de origem em português resolvido só em inglês (1):** `m22 #1` (`m22-05`, `interactions[1].distractors[0]`) — trocado de `irreversible` para `manual` em `en-US` sem mudar gabarito, ID nem contagem; o distrator `"irreversível"` em `pt-BR` foi listado para a fila do dono.
- **Divergências entre faixas (23):** nenhuma aplicada, conforme regra da rodada (aguardam tecnólogo).

---

## Textos alternativos de imagem (`rtgImageAlt.ts`) — 6 achados

| # | Aula / Imagem | Classe | Destino | Redação aplicada / Motivo |
| :---: | --- | :---: | --- | --- |
| 1 | `m28-05` (`i5`) · `image:rtg-2026:m28:tc-coronal-abdome-01` | `(b)` | aplicado com outra redação | `Grayscale CT image on a black background, in portrait format. A bright vertical column runs down the center of the torso between softer gray structures. There are no text markers.` (remove "seen from the front", que entregava o plano coronal no VoiceOver). |
| 2 | `m29-05` (`i2`) · `image:rtg-2026:m29:rm-artefato-metal-ombro-01` | `(b)` | aplicado com outra redação | `Grayscale sagittal MRI slice of a shoulder showing bone, soft tissues, and localized regions of high contrast near the joint.` (descreve a imagem sem ecoar "dark area / very bright areas around it" do enunciado). |
| 3 | `m29-06` (`i2`) · `image:rtg-2026:m29:rm-movimento-sagital-referencia-01` e `...artefato-01` | `(b)` | aplicado com outra redação | Referência: `Grayscale sagittal MRI slice of the brain showing cortical folds and internal structures across the cerebral hemisphere.` · Artefato: `Grayscale sagittal MRI slice of the brain at the same midline level, showing cortical folds and internal structures.` (remove o contraste "stand out" vs. "blend into" que entregava o gabarito). |
| 4 | `m28-05` / `m28-06` · `image:rtg-2026:m28:tc-axial-torax-01` | `(a)` | aplicado | Trocado `Two large dark fields flank a bright central mass` por `Two large dark areas flank a bright central region` (evita `mass` patológico em TC normal). |
| 5 | `m30-02` / `m30-06` · `image:rtg-2026:m30:dxa-quadril-coluna-01` | `(c)` | aplicado | Trocado `shows the upper part of a thigh bone` por `shows the upper femur` (alinhado ao glossário § 5.5). |
| 6 | `m29-03` · `image:rtg-2026:m29:rm-ponderacoes-encefalo-01` | `(d)` | aplicado | Trocado `with different brightness among the three.` por `with different brightness levels across the three panels.` |

---

## m17 — Patient Safety in the Exam Room (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m17-03` | `objective`; `closing.body` | aplicado | Trocado `order a team transfer` por `put the steps of a team transfer in order` e `sequence a team transfer`. |
| 2 | `m17-04` | `checkpoint[0].options[3].feedback` | aplicado | Trocado `rarely visible` por `not always visible`. |
| 3 | `m17-03` | `concept.body`; `interactions[1]`; `recovery.guided` | aplicado | Padronizado `count` em toda a aula (`agree on the count`, `slide together on the count`, `agreed count`), eliminando alternância com `cue`. |
| 4 | `m17-05`, `m17-06` | `interactions[4].feedbackIncorrect`; `concept.body`; `keyPoints[1]`; `closing.body` | aplicado | Padronizado o lema `recognize, stop, and call` em `m17-05` e `m17-06`. |
| 5 | `m17-01` | `interactions[1].points[2].label` | aplicado | Trocado `Screen record` por `On-screen record`. |

## m18 — Skeleton, Joints, and Surface Landmarks (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m18-03` | `recovery.guided.item.options[2].feedback` | aplicado | Trocado para `Curves toward the patient's left are not among the four normal curves seen from the side.` |
| 2 | `m18-04` | `concept.keyPoints[0]` | aplicado | Trocado para `Fibrous and cartilaginous joints move little or not at all; synovial joints move freely.` |
| 3 | `m18-04` | `interactions[4].statements[1].text` | aplicado | Trocado `thigh and leg` por `the thigh and lower leg`. |
| 4 | `m18-06` | `interactions[4].options[2].label` | aplicado | Trocado para `Keep pushing until he agrees, so you can finish the task`. |
| 5 | `m18-06` | `interactions[2].turns[1].options[1].label` | aplicado | Removido `here` redundante ao fim da frase. |

## m19 — Electricity, X-Ray Tube, and Generator (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m19-05` | `interactions[1].points[3].label` | aplicado | Trocado `Filtered portion` por `Portion removed by filtration`. |
| 2 | `m19-03` | `checkpoint[1].options[1].feedback` | aplicado | Trocado `separate circuit fed by` por `separate current, supplied by`. |
| 3 | `m19-06` | `concept.body` | aplicado | Trocado `often gives warning signs` por `can give unusual warning signs`. |
| 4 | `m19-01`, `m19-05` | `concept.title`; `recovery.transfer`; `interactions[0].options[2]` | aplicado | Substituído `wall line` por `line power` nas 3 ocorrências (glossário § 5.8.4). |
| 5 | `m19-05` | `scene.lines[2].text` | aplicado | Trocado `Let's read... ?` por `Shall we read the shape before worrying about numbers?` |

## m20 — Body Systems at Work (4 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m20-04` | `interactions[1].points[0].where` | aplicado com outra redação | Reduzido para `viewer's left, whole bean-shaped organ (outside view)` (53 caracteres; a sugestão tinha 68 e excedia o teto de 60 do lint). |
| 2 | `m20-06` | `interactions[2]` (`turns[0]`, `turns[1]`) | aplicado | Adicionadas contrações naturais nas 4 falas citadas da paciente (`I'll`, `didn't`, `Don't`, `I'm`). |
| 3 | `m20-06` | `objective` | aplicado | Trocado `without choosing clinical care` por `without making clinical decisions`. |
| 4 | `m20-05` | `interactions[3].statements[2].text` | aplicado | Trocado para `Motor nerves carry the command for a muscle to contract.` |

## m21 — Radiobiology and Dosimetry (2 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m21-01` | `recovery.guided.item.options[2].label` | aplicado | Trocado `From the x-ray tube housing` por `From the x-ray tube`. |
| 2 | `m21-03` | `interactions[1].points[0].where` | aplicado | Trocado `front of the blue apron` por `in front of the blue apron`. |

## m22 — Image Processing, Display, and Informatics (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m22-05` | `interactions[1].distractors[0]` | aplicado | Trocado `irreversible` por `manual` em `en-US` (sem mudar gabarito, ID nem contagem); o mesmo defeito em `pt-BR` (`"irreversível"`) vai para a fila do dono. |
| 2 | `m22` (unidade) | `unit.summary` | aplicado com outra redação | Reescrito para `What the system does before showing an image, how the monitor displays it, and how exams travel—including copies and downtime—within student limits: look, report, and follow procedure.` (185 caracteres, dentro do teto de 220 do lint; a sugestão tinha 224). |
| 3 | `m22-06` | `interactions[2].turns[1].options[2].label` | aplicado com outra redação | Trocado para `The system is down, and I'll update her when I know more.` (57 caracteres; a sugestão tinha 64 e quebrava a regra de comprimento do turno no lint). |
| 4 | `m22-06` | `interactions[2].turns[1].options[0].reply` | aplicado | Trocado para `That'll worry her, but it's what I know right now.` |
| 5 | `m22-03` | `interactions[3].turns[0].options[1].label` | aplicado | Trocado `alert the display lead` por `call the person responsible for the monitor`. |

## m23 — Critical Image Reading and Repeat Analysis (4 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m23-02` | `checkpoint[0].prompt` e feedbacks das opções 0, 1 e 2 | aplicado com outra redação | Removido `woven` do enunciado (`a row of bright links`) e dos feedbacks das opções 0, 1 e 2 (opção 3 já dizia `links`). |
| 2 | `m23-02` | `interactions[0].help` | recusado | O inglês (`Think back to where artifacts sit in the five-step sequence.`) já está correto; o erro está só no português (`Lembre qual passo fecha a rotina.`), listado para a fila do dono. |
| 3 | `m23-04` | `interactions[1].controls[0].label` | aplicado | Trocado `Tube current-time` por `Tube current-time product` (glossário § 5.2). |
| 4 | `m23-06` | `interactions[2].turns[0].options[2].label` | aplicado | Trocado `classmate from last shift` por `coworker on the last shift`. |

## m24 — Lower Extremity, Pelvis, and Spine (6 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m24-01` | `interactions[2].items[1].label`; `items[4].label` | aplicado | Removido `midfoot` dos metatarsais (`Long shaft in the middle of the foot...` / `Long bone in the middle of the foot...`). |
| 2 | `m24-01` | `interactions[2].feedbackCorrect` | aplicado | Trocado para `You separated the bones at the back, in the middle, and at the tips of the foot.` |
| 3 | `m24-01` | `interactions[2].help` | aplicado | Trocado para `The metatarsals are numbered; the phalanges are the toe bones.` |
| 4 | `m24-01` | `checkpoint[1].options[1].feedback` | aplicado | Trocado para `The first metatarsal is one of the five bones in the middle of the foot, not a tarsal.` |
| 5 | `m24-01` | `recovery.guided.item.options[2].feedback` | aplicado | Trocado para `The three cuneiforms are tarsals, not the five numbered bones in the middle of the foot.` |
| 6 | `m24-06` | `recovery.transfer.item.options[3].feedback` | aplicado | Trocado para `Those bones sit in the middle and at the tips of the foot and do not form the ankle.` |

## m25 — Skull, Facial Bones, Portable, and Trauma (2 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m25-05` | `interactions[4].turns[0].options[1].label` | aplicado com outra redação | Trocado para `I'll get the team: we'll aim the beam away and keep you at a distance.` (70 caracteres; a sugestão tinha 78 e ficava mais longa que o distrator de 75 no lint). |
| 2 | `m25-06` | `concept.body` | aplicado | Trocado `clears when the patient may be moved` por `decides when the patient may be moved`. |

## m26 — Contrast Studies and Fluoroscopy (4 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m26` (unidade) | `unit.summary` | aplicado | Incluído `learn where to stand in the room` (205 caracteres, dentro do teto de 220). |
| 2 | `m26-05` | `interactions[4].feedbackCorrect`; `checkpoint[0].options[1].feedback` | aplicado | Trocado `upper GI study` por `upper GI series` (glossário § 5.9.2). |
| 3 | `m26-02` | `interactions[0].options[2].feedback` | aplicado | Trocado para `The collimator limits the field but does not record the image. Review the imaging chain.` |
| 4 | `m26-06` | `interactions[3].turns[0].options[0].label` | aplicado | Trocado para `I'll let the team know, and they'll tell you the right time to go.` |

## m27 — Pediatric, Older Adult, and Pregnant Patients (10 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m27-02` | `checkpoint[1].options[0].label` | aplicado | Trocado `A snug, gentle strap...` por `A loose strap across the legs that does not squeeze`. |
| 2 | `m27-06` | `interactions[3].feedbackCorrect` | aplicado com outra redação | Trocado para `You brought the order of patients and the companion's dizziness to the team instead of deciding alone.` (alinhado ao português `quem acompanha` e ao termo `companion` da unidade). |
| 3 | `m27-04` | `recovery.transfer.item.options[3].feedback` | aplicado | Trocado para `Skipping the position change is not the student's decision; describe what you see and ask the team for support.` |
| 4 | `m27` (unidade) | `unit.summary` | aplicado com outra redação | Reescrito para `How the room adapts for three groups: children (clear talk, gentle support, tight collimation), older adults (careful speech, skin, and floor safety), and pregnant patients whose exam the team approved.` (203 caracteres; a sugestão tinha 242 e excedia o teto de 220 do lint). |
| 5 | `m27-01` a `m27-03` | todas as ocorrências de `responsável` | aplicado | Substituído `caregiver` por `parent or guardian` em todas as ocorrências de `responsável` em `m27-01`, `m27-02` e `m27-03` (glossário § 5.9). |
| 6 | `m27-01`, `m27-02` | `m27-01.title`, `interactions[2].regions[0].label`; `m27-02.interactions[1].regions[0].label` | aplicado | Padronizado `companion` (`Talking with Children and Companions`, `Companion at the head of the table`, `Companion's hand`). |
| 7 | `m27-03` | `interactions[1].regions[0..3].label` | aplicado | Trocado para `Child on the left: legs`, `Child on the left: head`, `Child on the right: chest`, `Child on the right: abdomen and pelvis`. |
| 8 | `m27-03` | `checkpoint[1].options[3].label` | aplicado | Trocado `where it feels sore` por `where they feel sore`. |
| 9 | `m27-03` | `scene.lines[1].text` | aplicado | Trocado para `Anything in the field beyond what the order calls for gets unnecessary radiation.` |
| 10 | `m27-06` | `interactions[3].turns[0].options[1].reply` | aplicado | Trocado para `So you check in with the team before starting.` |

## m28 — Cross-Sectional Anatomy II: Body and Spine (3 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m28-03` | `concept.body` | aplicado | Restaurado `the spinal cord`: `Posteriorly sit the vertebra and, inside its spinal canal, the spinal cord.` |
| 2 | `m28` (unidade) | `unit.summary` | aplicado com outra redação | Reescrito para `Completes the axial map with upper abdomen, pelvis, and neck on real CT scans and a spine diagram, teaching you to recognize planes and slice level without interpreting.` (169 caracteres; remove o imperativo e respeita o teto de 220 do lint, que a sugestão de 225 estourava). |
| 3 | `m28-04` | `interactions[1].feedbackCorrect` | aplicado | Trocado `side slice` por `sagittal slice`. |

## m29 — MRI Sequences, Contrast, and Basic Artifacts (6 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m29-06` | `recovery.transfer.item.options[1].label` | aplicado | Trocado `stay quiet` por `hold still`. |
| 2 | `m29-04` | `checkpoint[1].options[2].label` | aplicado | Removido `slightly`: `When TE is lengthened too much`. |
| 3 | `m29-05` | `interactions[4].options[1].label` | aplicado com outra redação | Trocado `tech` por `technologist` e `location` por `site` (`Stop and describe the mark and site to the technologist`, 55 caracteres, para respeitar o teto 1,2× do lint no multi-select). |
| 4 | `m29-06` | `recovery.transfer.item.options[3].label` | aplicado com outra redação | Trocado `tech` por `technologist` (`Share what you know and ask the technologist the rest`, 53 caracteres, para respeitar o teto 1,2× do lint). |
| 5 | `m29-06` | `interactions[2]` (`turns[0..2]`) | aplicado com outra redação | Adicionadas contrações naturais nas 5 falas citadas (`I'm`, `I'll`, `I'd`, `can't`, `there's`). |
| 6 | `m29-03` | `concept.body` | aplicado | Trocado `covered next lesson` por `covered in the next lesson`. |

## m30 — Bone Densitometry and Body Composition (4 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m30-05` | `interactions[1].points[2].where` e `points[3].where` | aplicado | Trocado `long upper limb` / `long lower limb` por `long shape left of the chest, left panel` e `long shape at the bottom, below the V, left panel`. |
| 2 | `m30-03` | `concept.body` | aplicado | Trocado `lie the patient supine` por `have the patient lie supine`. |
| 3 | `m30-01` | `interactions[1].points[0].where` | aplicado com outra redação | Trocado para `below, blue block under the padded surface, at the center` (57 caracteres; a sugestão `tabletop` violava o lint por conter o rótulo `Table` de outro ponto e por ter 63 caracteres > 60). |
| 4 | `m30-04` | `checkpoint[1].options[0].feedback` | aplicado | Trocado para `Excluding a vertebra is the team's decision, not the decision of whoever positions the patient.` |

## m31 — Other Fields: Veterinary, Forensic, Research (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m31-04` | `concept.body`; `concept.keyPoints[1]` | aplicado | Trocado `ownership` por `who was responsible` em ambos os campos. |
| 2 | `m31-02` | `title` | aplicado | Trocado `Protecting Anyone Who Holds` por `Protecting Whoever Holds the Animal`. |
| 3 | `m31-01` | `scene.lines[2].text` | aplicado | Trocado `what belongs to each person` por `whose job is each part`. |
| 4 | `m31-01` | `interactions[2].prompt` | aplicado | Trocado `what belongs to the team` por `anything that is the team's call`. |
| 5 | `m31-03` | `interactions[1].points[1].where` | aplicado | Trocado `the two shaking hands` por `the two hands in a handshake`. |

## m32 — Equipment Quality Control and DRLs (3 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `m32-03` | `interactions[4].turns[0].options[1].reply` | aplicado | Trocado para `Hmm, but it didn't get bigger. The whole rectangle shifted to one side.` |
| 2 | `m32-06` | `interactions[3].turns[0].options[1].reply` | aplicado | Trocado para `Makes sense: there must be someone designated. I'll check the shift roster.` |
| 3 | `m32-03` a `m32-06` | `interactions[4]` (`m32-03`, `m32-05`); `interactions[3]` (`m32-04`, `m32-06`) | aplicado | Adicionadas contrações naturais nas 4 falas citadas (`don't`, `it's`, `I'm`, `I'll`, `we'll`). |

## s-rm — MRI Deep Dive (5 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `s-rm-02` | `interactions[1].pairs[3].left` | aplicado | Trocado `Helium escaping outside the vent pipe` por `Helium leaking into the room instead of the vent pipe`. |
| 2 | `s-rm-02` | `concept.keyPoints[2]` | aplicado | Trocado para `The magnet room door stays closed and, when unmonitored, preferably locked, but it must open from the inside.` |
| 3 | `s-rm-07` | toda a aula (`title`, `objective`, `concept`, `interactions`, `closing`, `checkpoint`, `recovery`) | aplicado | Padronizado `mark` / `marks` no lugar de `sign` / `signs` em toda a aula `s-rm-07`. |
| 4 | `s-rm-04` | `concept.keyPoints[0]` | aplicado | Trocado `acquisition sequence` por `order of acquisition`. |
| 5 | `s-rm-05` | `interactions[3].options[3].label` | aplicado com outra redação | Trocado para `Take her request to the technologist; do not change the series` (62 caracteres; a sugestão de 65 caracteres excedia o teto 1,2× do lint). |

## s-rt — Radiation Therapy Deep Dive (8 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `s-rt-02` | `concept.body` | aplicado | Trocado `the beam exits shaped to the target` por `the beam is shaped as it exits the machine`. |
| 2 | `s-rt-06` | `scene.lines[2].text` | aplicado | Trocado para `So today's question is a different one: what is each name for?` |
| 3 | `s-rt-01` | `interactions[4].options[0].label` | aplicado | Trocado `refer her to` por `take her question to`. |
| 4 | `s-rt-02` | `interactions[4].help` | aplicado | Trocado para `Think about what the unit's shielding does when there is no beam.` |
| 5 | `s-rt-04` | `interactions[0].options[2].label` | aplicado | Removido `daily`: `To acquire the reference image`. |
| 6 | `s-rt-07` | `interactions[0].options[3].label` | aplicado | Removido `daily`: `It is replaced by the reference scan`. |
| 7 | `s-rt-03` | `interactions[0].options[1].label` | aplicado | Trocado para `The collimator, when its leaves open`. |
| 8 | `s-rt-07` | `interactions[0].options[1].label` | aplicado | Trocado `before each day` por `every day`. |

## s-tc — Computed Tomography Deep Dive (6 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `s-tc-06` | `closing.line.text` | aplicado | Trocado para `Protocols aren't a crutch for people who forget. They're how a team works together.` |
| 2 | `s-tc-05` | `concept.body` | aplicado | Acrescentado `, among other things,` em `screening covers, among other things, prior reactions...`. |
| 3 | `s-tc-01` | `checkpoint[0].options[2].feedback` | aplicado | Trocado para `The team decides whether a willing adult can stay or whether another approach works.` |
| 4 | `s-tc-04` | `scene.lines[2].text` | aplicado | Trocado para `If there was only one acquisition, what kind of difference is there between them?` |
| 5 | `s-tc-06` | `interactions[3].options[2].label` | aplicado com outra redação | Trocado para `Before scanning, tell the team the range exceeds the region` (59 caracteres; a sugestão de 65 caracteres excedia o teto 1,2× do lint). |
| 6 | `s-tc-04` | `title` | aplicado | Trocado `Deepening Reconstruction and Display` por `Reconstruction and Display in Depth`. |

## s-us — Ultrasound for the Technologist (4 achados)

| # | Aula | Campo | Destino | Resumo / Motivo |
| :---: | --- | --- | --- | --- |
| 1 | `s-us-06` | `concept.body` | aplicado | Trocado `In many countries` por `In most countries`. |
| 2 | `s-us-03` | `concept.body` | aplicado | Trocado `the transducer depends on the target` por `transducer choice depends on the target`. |
| 3 | `s-us-01`, `s-us-02`, `s-us-03`, `s-us-04`, `s-us-06` | toda a unidade | aplicado | Padronizado `unit` (glossário § 5) no lugar de `machine` e `system` em todas as ocorrências de `aparelho` na unidade. |
| 4 | `s-us-03` | `interactions[0].prompt` | aplicado | Trocado para `From the previous lesson: the active element of a transducer converts electric fields into sound and back. What is it made of?` |
