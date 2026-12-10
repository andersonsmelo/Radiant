# EUA-A8 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — as 40 unidades estão no catálogo em inglês, os dois prazos estão em 300 s e o relatório de revisão das 20 unidades da faixa B está pronto; as correções cabem a quem traduziu, na rodada seguinte.
- **Branch e PR:** `eua/a8-juncao-e-revisao`, criada de `origin/eua/a7-especialidades-e-figuras` (`3b5af28b`); [PR #116](https://github.com/andersonsmelo/Radiant/pull/116), em rascunho, contra `eua/a7-especialidades-e-figuras`.
- **Run do Loop:** `run-1796313811911-d94d9976` (57 arquivos declarados); `closed` depois de `VALIDATION_PASSED` 15/15, `STEP_SUCCEEDED` e `RUN_CLOSED`. Sessão do cérebro `brain-session-1796313811662-23a513fc`, fechada.

## Feito

1. **Mescla da EUA-B7a** (`596bdf50`). O único conflito foi `locales/en-US/index.ts`, resolvido com `build-rtg-batches.mjs`. O catálogo tem as 40 unidades em inglês.
2. **Prazo dos dois gates** (`e33d35d6`): `timeoutMs` de `app-quality` e de `app-test` passou de 180000 para 300000 em `.loop/project.yaml`. Nenhuma outra linha do arquivo mudou.
3. **Teste de catálogo** ampliado para `s-rm`, `s-rt`, `s-tc` (8 aulas cada) e `s-us` (6 aulas).
4. **Busca por português** nos 40 lotes gerados: zero.
5. **Tabela de títulos e resumos** das 40 unidades (abaixo). Nada foi corrigido.
6. **Revisão cruzada** das 20 unidades da faixa B, sem editar tradução: `docs/handoff/lancamento-eua/revisao/EUA-A8-revisao-faixa-B.md`. São 96 defeitos em 126 aulas: 36 de fato ou sentido, 4 de resposta ou pista, 14 de termo, 42 de inglês. Nenhum de gravidade alta, 22 de média e 74 de baixa. Em nenhum item o gabarito mudou. Nenhuma unidade saiu sem defeito.

## Arquivos alterados

- Da mescla, sem edição minha: `aulas/en-US/s-rm.json`, `s-rt.json`, `s-tc.json`, `s-us.json`; os 4 lotes correspondentes em `locales/en-US/`; `localization/creditsMetadata.ts`; `ImageCreditsScreen.tsx` e seu teste; `docs/content/eua/glossario-pt-en.md`; `docs/handoff/lancamento-eua/EUA-B7a-retorno.md`.
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/index.ts` (regenerado).
- `.loop/project.yaml` (dois valores).
- `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts`.
- `docs/handoff/lancamento-eua/revisao/EUA-A8-revisao-faixa-B.md` (novo) e este retorno.

## Documentação atualizada

- O relatório de revisão e este retorno. `docs/STATUS.md`, `docs/FILA.md`, `docs/store`, `docs/legal`, `docs/content/eua` e `aulas/en-US` não foram editados por mim.

## Verificação (comando e resultado, com números)

Conteúdo e app em Node 20.20.2; `loop` em Node 24.

- **Mescla:** `git merge-tree --write-tree --name-only` antes da mescla listou só `locales/en-US/index.ts`. Depois, `node scripts/content/build-rtg-batches.mjs --check` → `ok: true`, 40 unidades em `en-US`.
- **Prazos:** `git diff -U0` do commit `e33d35d6` mostra só as linhas 225 e 231 de `.loop/project.yaml`, de `180000` para `300000`. O arquivo está em `writePolicy.allowedRoots` e foi declarado no run.
- **Testes do app, parciais:** catálogo, lotes, tela de créditos e `src/localization` → 132/132 em 10 suítes. Os 4 casos novos do catálogo passaram de primeira, porque os lotes já vieram na mescla; não houve passo vermelho.
- **Português nos 40 lotes gerados** (`locales/en-US/`, todas as strings de valor, `imageAlt` incluído; mesma busca da EUA-A7, que acha 7 no lote antigo de `m28` e 582 num lote em português):

| Unidades | Strings por lote | Com português | `imageAlt` |
| --- | :---: | :---: | :---: |
| `m01` a `m07`, `m09` a `m27`, `m30` a `m32` (29 lotes) | 682 a 754 | 0 em cada um | 0 |
| `m08` | 697 | 0 | 2, em inglês |
| `m28` | 706 | 0 | 7, em inglês |
| `m29` | 722 | 0 | 5, em inglês |
| `s-ir` | 945 | 0 | 0 |
| `s-md` | 938 | 0 | 0 |
| `s-mn` | 931 | 0 | 0 |
| `s-od` | 833 | 0 | 0 |
| `s-rm` | 942 | 0 | 0 |
| `s-rt` | 937 | 0 | 0 |
| `s-tc` | 941 | 0 | 0 |
| `s-us` | 705 | 0 | 0 |
| **Total: 40 lotes** | | **0** | **14** |

- **Revisão:** 20 relatórios de unidade, um por subagente, cada um declarando todas as aulas lidas (126 no total). Conferi por script que os trechos citados existem nos arquivos para os 22 achados de gravidade média, e à mão os das dez correções mais graves. `git status --porcelain` depois dos 20 revisores: nenhum arquivo do repositório tocado por eles.
- **Contrato de documentação:** `node scripts/qa/docs-contract.mjs` → `PASS`.

- **`caffeinate -i loop validate --run run-1796313811911-d94d9976`**, em 2026-12-03, com 50 GiB livres e carga de 1 minuto em 3,76 na largada → `VALIDATION_PASSED`, 15/15, no primeiro ciclo. Depois, `loop step finish` → `STEP_SUCCEEDED` e `loop run close` → `RUN_CLOSED`. A validação cobriu a árvore de `38edb7e2` mais este retorno, ainda sem os tempos abaixo e sem o número da PR.

| Validador | Tempo | Prazo |
| --- | ---: | ---: |
| `docs-contract` | 0,10 s | 120 s |
| `content-foundation` | 0,09 s | 120 s |
| `content-wave1` | 0,05 s | 120 s |
| `content-production` | 5,29 s | 120 s |
| `content-anchoring` | 0,08 s | 120 s |
| `content-anchoring-data` | 0,03 s | 120 s |
| `content-no-verbatim` | 3,33 s | 120 s |
| `content-source-rights` | 0,08 s | 120 s |
| `content-python` | 1,33 s | 120 s |
| `app-quality` | 140,56 s | 300 s |
| `app-test` | 140,04 s | 300 s |
| `api-lint` | 0,59 s | 120 s |
| `api-typecheck` | 0,96 s | 120 s |
| `api-test` | 0,99 s | 120 s |
| `brain-links` | 0,14 s | 120 s |

## Títulos e resumos: mapa da trilha contra a aula

Comparação entre `content-manifest/rtg-2026/unidades-en-US.json` e o `unit.title` e `unit.summary` de cada `aulas/en-US/<unidade>.json`. **Das 40 unidades, 9 têm título diferente e 18 têm resumo diferente; 22 têm os dois iguais.** Nada foi corrigido.

| Unidade | Título no mapa (`unidades-en-US.json`) | Título na aula (`unit.title`) | Título igual? | Resumo igual? |
| --- | --- | --- | :---: | :---: |
| `m01` | Entering the Profession and Patient Care | Entering the Profession and Patient Care | sim | sim |
| `m02` | Body Orientation and Imaging Language | Body Orientation and Imaging Language | sim | não |
| `m03` | Quantitative and Physics Foundations | Quantitative and Physics Foundations | sim | sim |
| `m04` | Radiation, Interaction, and Protection | Radiation, Interactions, and Protection | não | não |
| `m05` | Digital Image Formation | Digital Image Formation | sim | não |
| `m06` | Geometry, Technique, and Image Quality | Geometry, Technique, and Image Quality | sim | não |
| `m07` | Musculoskeletal Positioning | Musculoskeletal Positioning | sim | não |
| `m08` | Chest, Abdomen, and Head | Chest, Abdomen, and Head | sim | não |
| `m09` | Exam Prep, Contrast Media, and Extended Care | Exam Prep, Contrast, and Patient Support | não | não |
| `m10` | Cross-Sectional Anatomy and CT Basics | Cross-Sectional Anatomy and CT Basics | sim | não |
| `m11` | MRI Foundations | MRI Foundations | sim | não |
| `m12` | Mammography and Bone Densitometry | Mammography and Bone Densitometry | sim | não |
| `m13` | Overview of NM, RT, and Interventional | Nuclear Medicine, Radiation Therapy, and IR | não | não |
| `m14` | Quality, Management, and Integration | Quality, Operations, and Applied Practice | não | não |
| `m15` | Cells, Tissues, and Body Functions | Cells, Tissues, and Their Functions | não | não |
| `m16` | Patient Condition During Acquisition | The Patient's Condition During Image Acquisition | não | não |
| `m17` | Patient Safety in the Exam Room | Patient Safety in the Exam Room | sim | sim |
| `m18` | Skeleton, Joints, and Surface Landmarks | Skeleton, Joints, and Surface Landmarks | sim | sim |
| `m19` | Electricity, X-Ray Tube, and Generator | Electricity, X-Ray Tube, and Generator | sim | sim |
| `m20` | Body Systems at Work | Body Systems at Work | sim | sim |
| `m21` | Radiobiology and Dosimetry | Radiobiology and Dosimetry | sim | sim |
| `m22` | Image Processing, Display, and Informatics | Image Processing, Display, and Informatics | sim | sim |
| `m23` | Critical Image Reading and Repeat Analysis | Critical Image Reading and Repeat Analysis | sim | sim |
| `m24` | Lower Extremity, Pelvis, and Spine | Lower Extremity, Pelvis, and Spine | sim | sim |
| `m25` | Skull, Facial Bones, Portable, and Trauma | Skull, Facial Bones, Portable, and Trauma | sim | sim |
| `m26` | Contrast Studies and Fluoroscopy | Contrast Studies and Fluoroscopy | sim | sim |
| `m27` | Pediatric, Older Adult, and Pregnant Patients | Pediatric, Older Adult, and Pregnant Patients | sim | sim |
| `m28` | Cross-Sectional Anatomy II: Body and Spine | Cross-Sectional Anatomy II: Body and Spine | sim | sim |
| `m29` | MRI Sequences, Contrast, and Basic Artifacts | MRI Sequences, Contrast, and Basic Artifacts | sim | sim |
| `m30` | Bone Densitometry and Body Composition | Bone Densitometry and Body Composition | sim | sim |
| `m31` | Other Fields: Veterinary, Forensic, Research | Other Fields: Veterinary, Forensic, Research | sim | sim |
| `m32` | Equipment Quality Control and DRLs | Equipment Quality Control and DRLs | sim | sim |
| `s-ir` | Interventional Radiology Deep Dive | Interventional Radiology in Depth | não | não |
| `s-md` | Mammography and Densitometry Deep Dive | Advanced Mammography and Bone Densitometry | não | não |
| `s-mn` | Nuclear Medicine Deep Dive | Nuclear Medicine in Depth | não | não |
| `s-od` | Dental Radiography | Dental Radiography | sim | não |
| `s-rm` | MRI Deep Dive | MRI Deep Dive | sim | sim |
| `s-rt` | Radiation Therapy Deep Dive | Radiation Therapy Deep Dive | sim | sim |
| `s-tc` | Computed Tomography Deep Dive | Computed Tomography Deep Dive | sim | sim |
| `s-us` | Ultrasound for the Technologist | Ultrasound for the Technologist | sim | sim |

Resumos que diferem (18):

| Unidade | Resumo no mapa | Resumo na aula |
| --- | --- | --- |
| `m02` | Build spatial body language: anatomic position, laterality, side markers, planes, cavities, and regions, until you can orient a new image on your own. | Learn to use anatomic position, laterality, side markers, body planes, cavities, and regions so you can orient an unfamiliar image on your own. |
| `m04` | From x-ray production to the detector: matter interactions, biological effects, radiation protection principles, and when to pause and call the team. | Follow x-rays from the tube to the detector. Learn how radiation interacts with matter and affects the body, then practice applying radiation protection principles and deciding when to pause and call the team. |
| `m05` | From detector signal to traceable archive: how digital images are acquired, sampled, processed, displayed, and stored without confusing display brightness with dose. | Follow a digital image from the detector to an archive where it can be traced. Learn how images are acquired, sampled, processed, displayed, and stored, and why brightness on the screen doesn't reveal the dose. |
| `m06` | From source, object, and detector geometry to image evaluation: how distance, alignment, exposure, field size, and motion change quality and when to call the team. | Follow the image from setup to review. See how distance, alignment, exposure, field size, and motion affect image quality and when to pause and call the team. |
| `m07` | Connect bony landmarks of the limbs, girdles, and spine to introductory projections, alignment and coverage criteria, and safe adaptations for patient limitations. | Connect bony landmarks of the limbs, shoulder and pelvic girdles, and spine to basic projections. Check alignment and coverage, and adapt safely to patient limitations. |
| `m08` | Connect chest, abdomen, and skull structures to introductory projections, inspiration, rotation, and coverage criteria, and safe adaptations from order to evaluation. | Connect anatomy to basic chest, abdominal, and skull projections. Check breathing, rotation, and coverage, and learn to adapt safely from the order through image review. |
| `m09` | Read the protocol, verify exam prep, report risk factors to the team, and recognize a contrast reaction—always without prescribing, choosing, or administering. | Check exam prep against the facility protocol, report risks, and recognize a possible contrast reaction. Prescribing, selecting, and administering contrast stay with the team. |
| `m10` | Read the body in slices and follow CT from scout to reconstructed series: orientation, windowing, slice thickness, and dose indicators as scanner output. | Orient an axial slice and follow CT from the scout image to the reconstructed series. Learn how windowing and slice thickness affect the image and how dose indicators describe scanner output. |
| `m11` | Build MRI safety before entering the room along with magnetic field, RF, signal, relaxation, weighting, coils, and artifacts—always pausing to call the team. | Learn MRI safety before entering the scanner room. Explore magnetic fields, radiofrequency, signal, relaxation, weighting, coils, and artifacts. Pause and ask the team for help when needed. |
| `m12` | From patient care to technical checks: breast anatomy, mammography chain, CC and MLO coverage, documentation, DXA basics, and when to pause, without interpreting. | Explore breast anatomy, patient communication, mammography equipment, CC and MLO coverage, documentation, and bone densitometry basics. Learn when to call the team and leave diagnosis to the physician. |
| `m13` | Overview of nuclear medicine, radiation therapy, and interventional radiology: radiation sources, workflow, team roles, protection, and when to ask for support. | Explore nuclear medicine, radiation therapy, and interventional radiology. Learn where radiation comes from, how each service works, who does what, and when to pause and ask for help. |
| `m14` | Close the core with what sustains a reliable service: quality control tests and logs, protected data, fair workflow, critical reading, waste handling, and new cases. | Practice the skills that make an imaging department reliable: quality testing and documentation, data protection, fair scheduling, critical reading, waste handling, and making decisions in new cases. |
| `m15` | From cell to system: cell parts, cell cycle, four tissue types, organization levels, and the conceptual basis of tissue radiosensitivity without individual prognosis. | Explore cell parts, cell division, the four basic tissues, levels of organization, and why tissues differ in radiation sensitivity. The focus is on general concepts. |
| `m16` | Pain, shortness of breath, pregnancy, isolation, and nonstandard images: adapt what the protocol allows and, when in doubt, pause and call the team. | Practice responding to pain, shortness of breath, pregnancy, isolation, and images that depart from the standard. Adapt within the protocol and pause to get help when you're unsure. |
| `s-ir` | Deepen interventional radiology in supervised simulation: vessels, imaging, room setup, protection, prep, records, and quality. Does not teach invasive procedures. | Go deeper into interventional radiology through supervised simulation: vessels, imaging, the suite, protection, prep, documentation, and quality. Performing invasive procedures is not taught. |
| `s-md` | Deepen breast anatomy, physics, positioning, criteria, technologies, and DXA in supervised simulation. Trains coverage and records without interpreting. | Builds on breast anatomy, physics, positioning, image criteria, technologies, and bone densitometry in supervised simulation. Trains coverage and documentation, without interpretation, and doesn't certify real operation. |
| `s-mn` | Physics, radiopharmaceutical pathway, detection, protection, prep, quality, hybrid imaging, and traceability in supervised simulation. Not for handling radiotracers. | Physics, the radiopharmaceutical's path, detection, protection, patient prep, quality, hybrid imaging, and traceability, in supervised simulation. It does not qualify you to handle or administer radiopharmaceuticals. |
| `s-od` | Teeth and arches, equipment, intraoral radiography, panoramic imaging, cone-beam CT, and radiation protection within the scope of a trainee. | Teeth and dental arches, equipment, intraoral radiography, panoramic imaging, cone-beam CT, and protection, always within what a trainee is allowed to do. |

## Problemas encontrados

- **Limite semanal da conta.** Na largada da revisão a conta estava em 79% do limite semanal de todos os modelos. Lancei os revisores em lotes e medi depois do primeiro: os quatro primeiros custaram cerca de 1 ponto. Não medi o total no fim.
- **Disco:** 51 GiB livres na largada, contra 75 GiB no fim da EUA-A7. Não apaguei nada.
- **Quatro achados da revisão são defeitos do texto em português**, que a tradução só repetiu (`m22-05`, `m22-01`, `m23-02`, `m32-03`). Estão descritos no topo do relatório.

## Desvios do pedido e por quê

- **Nenhuma unidade diz "sem defeito".** O pedido previa que algumas saíssem limpas; todas as 20 tiveram ao menos 2 achados. As menores são `m21` e `m25`, com 2 de gravidade baixa cada.
- **Gravidade acrescentada.** Pedi aos revisores uma coluna de gravidade (alta, média, baixa) além das quatro classes, para ordenar as dez mais graves.
- **Tabela de títulos dentro deste retorno**, e não em arquivo próprio: o pedido não dava caminho.

## Não feito ou não verificado

- Os 74 achados de gravidade baixa não foram conferidos um a um contra os arquivos.
- A revisão é de modelo. Não substitui o tecnólogo dos EUA (D5), sobretudo na classe (d).
- Três revisores leram as seções 5.9 e 5.10 do glossário só por busca; termo que só exista nelas pode ter escapado.
- Não rodei a suíte inteira do app à mão; ela roda dentro do `loop validate`.
- Nada foi visto no simulador.

## Decisões que esperam o dono

- Os quatro defeitos que estão no português: corrigir no original ou só no inglês.
- Padronizar ou não as falas sem contração e o "That is it:" (24 ocorrências em 7 unidades).
- Qual dos dois textos vale em cada uma das 9 unidades com título diferente entre o mapa e a aula.
- O merge da PR.

## O que a próxima task precisa saber

- A faixa B corrige o que o relatório aponta nas 20 unidades dela. Depois de qualquer edição em `aulas/en-US/`, regenerar os lotes e conferir `--check`; o lote e o `index.ts` são da faixa A.
- A correção nº 1 (`midfoot`) repete em 6 campos de `m24`; a nº 4 (`woven links`) repete em 4 campos de `m23-02`.
- Os prazos de 300 s valem a partir desta branch. Branches anteriores da pilha continuam com 180 s.
- Antes de `loop validate`: `ls -d radiant-app/node_modules radiant-api/node_modules`.
