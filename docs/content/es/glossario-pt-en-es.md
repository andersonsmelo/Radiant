# Glossário Técnico e de Interface (pt-BR → en-US → es) — Espanhol Neutro

> **Escopo e extensão:** este documento estende integralmente [`docs/content/eua/glossario-pt-en.md`](../eua/glossario-pt-en.md) (**555 linhas** nas seções 5.1 a 5.11) com a coluna de **espanhol neutro pan-hispânico (`es`)**, aceito na Espanha e na América Latina, seguindo as decisões do dono em `2026-12-19` ([ADR I3 — termo genérico de profissão](../../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)) e `2026-12-23` ([ADR — trilha +15%, espanhol neutro e sem regionalização](../../adr/ADR-2026-12-23-trilha-mais-15.md)).
>
> **Regra de rastreabilidade:** todo termo técnico traz sua fonte em espanhol e data de acesso (`2026-12-23` para URLs verificadas com HTTP 200; `Referência editorial` para livros-texto impressos em espanhol). Todo termo sem fonte em espanhol (especialmente rótulos de interface/gamificação próprios do app ou expressões didáticas sem padronização internacional) está marcado explicitamente como **`não verificado`** e consolidado na [Seção 6](#6-lista-consolidada-de-termos-marcados-como-não-verificado).

---

## 1. Referências primárias em espanhol (verificadas em `2026-12-23`)

Todas as URLs abaixo responderam **HTTP 200** em `2026-12-23` (testadas via `curl -sL`). O texto integral do PDF oficial em espanhol do **OIEA SSG-46** (`P1775S_web.pdf`, 378 páginas) foi inspecionado diretamente para confirmar grafias e escolhas lexicais.

| Código | Referência / Instituição | URL primária ou edição | Data de acesso |
| --- | --- | --- | --- |
| **OIEA-SSG46** | Organismo Internacional de Energía Atómica (OIEA) — *Protección y seguridad radiológicas en los usos médicos de la radiación ionizante* (Guía de Seguridad Específica Nº SSG-46) | `https://www-pub.iaea.org/MTCD/Publications/PDF/P1775S_web.pdf` | 2026-12-23 |
| **OIEA-GSR3** | OIEA — *Protección radiológica y seguridad de las fuentes de radiación: Normas básicas internacionales de seguridad* (GSR Part 3, STI/PUB/1578) | `https://www-pub.iaea.org/MTCD/Publications/PDF/p1578_S_web.pdf` | 2026-12-23 |
| **OMS-Rad** | Organización Mundial de la Salud (OMS) — *Radiaciones ionizantes y efectos en la salud* | `https://www.who.int/es/news-room/fact-sheets/detail/ionizing-radiation-and-health-effects` | 2026-12-23 |
| **OMS-SegPac** | OMS — *Seguridad del paciente* (e iniciativa *Cinco momentos para la higiene de las manos*, catálogo IRIS `10665/102537`) | `https://www.who.int/es/news-room/fact-sheets/detail/patient-safety` e `https://iris.who.int/handle/10665/102537` | 2026-12-23 |
| **AMM-Lisboa** | Asociación Médica Mundial (AMM / WMA) — *Declaración de Lisboa de la AMM sobre los Derechos del Paciente* | `https://www.wma.net/es/policies-post/declaracion-de-lisboa-de-la-amm-sobre-los-derechos-del-paciente/` | 2026-12-23 |
| **SEFM-PECCRD** | Sociedad Española de Física Médica (SEFM), SEPR y SERAM — *Protocolo Español de Control de Calidad en Radiodiagnóstico* | `https://sefm.es/` e `https://seram.es/doc-desc-seram/protocolo-espanol-de-control-de-calidad-en-radiodiagnostico-2011-elaborado-por-la-sefm-sepr-y-seram/` | 2026-12-23 |
| **DPTM** | Real Academia Nacional de Medicina de España (RANME) y Asociación Latinoamericana de Academias Nacionales de Medicina (ALANAM) — *Diccionario panhispánico de términos médicos* | `https://dptm.es/` | 2026-12-23 |
| **RadInfo-ES** | RadiologyInfo.org en español (RSNA & ACR — páginas de segurança em radiação, RM, TC, mamografia, medicina nuclear, ecografia, DXA, intervencionista, radioterapia e glossário) | `https://www.radiologyinfo.org/es` (`/es/glossary`, `/es/info/safety-radiation`, `/es/info/safety-mr`, `/es/info/bodyct`, `/es/info/genus`, `/es/info/mammo`, `/es/info/dexa`, `/es/info/gennuclear`, `/es/info/interventional`, `/es/info/intro_onco`) | 2026-12-23 |
| **BIPM-SI** | Oficina Internacional de Pesas y Medidas (BIPM) — *Sistema Internacional de Unidades (SI)* | `https://www.bipm.org/en/measurement-units` | 2026-12-23 |
| **Bontrager-ES** | Lampignano & Kendrick, *Bontrager. Manual de posiciones y técnicas radiológicas*, 10.ª ed. (Elsevier España, 2022) | Livro-texto impresso (padrão curricular Espanha e América Latina) | Referência editorial |
| **Merrill-ES** | Long, Rollins & Smith, *Merrill. Atlas de posiciones radiográficas y procedimientos radiológicos* (Elsevier España) | Livro-texto impresso (padrão curricular Espanha e América Latina) | Referência editorial |
| **Bushong-ES** | Stewart C. Bushong, *Manual de radiología para técnicos: física, biología y protección radiológica*, 11.ª/12.ª ed. (Elsevier España) | Livro-texto impresso (padrão curricular Espanha e América Latina) | Referência editorial |

---

## 2. Unidades e convenções no SI em espanhol

Diferente do inglês dos EUA (que mantém notação dupla em polegadas para SID), o espanhol segue **100 % o Sistema Internacional de Unidades (SI)** (Decisão 4 do ADR `2026-12-23`).

| Dimensão | Padrão `es` (espanhol neutro) | Fonte e data | Observação |
| --- | --- | --- | --- |
| **Dose e atividade** | `Gy`, `mGy`, `Sv`, `mSv`, `Bq`, `MBq`, `mGy·cm`, `Gy·cm²`. | **OIEA-SSG46** (`2026-12-23`), **BIPM-SI** (`2026-12-23`) | Nunca usar `rad`, `rem`, `R` ou `mCi` como unidade principal. |
| **Distâncias e DFRI** | `mm`, `cm`, `m` (`100 cm`, `180 cm`). | **Bontrager-ES** (Referência editorial), **BIPM-SI** (`2026-12-23`) | Sem polegadas (`in`) em `es`. |
| **Separador decimal e de milhar** | Vírgula decimal (`,`) recomendada (`0,3 mSv`, `1,5 T`), espaço nos milhares ≥ 5 dígitos (`10 000`), quatro dígitos juntos (`1540 m/s`). | **OIEA-SSG46** (`2026-12-23`), **BIPM-SI** (`2026-12-23`) | Divergência ES/Sudamérica (vírgula) vs. México/Centroamérica (ponto) registrada em [`guia-de-estilo-es.md`](./guia-de-estilo-es.md) § 4. |
| **Espaço antes de unidade e `%`** | Um espaço antes de toda unidade e de `%` (`70 kVp`, `5 mm`, `90 %`); sem espaço antes de `°` (`15°`). | **BIPM-SI** (`2026-12-23`), *Ortografía* RAE/ASALE (2010) | Símbolos sem ponto abreviativo e sem plural. |

---

## 3. Divergências entre Espanha e América Latina (forma escolhida e motivo)

| Termo (pt-BR) | Forma na Espanha | Forma na América Latina | Forma escolhida (`es` neutro) | Motivo e fonte |
| --- | --- | --- | --- | --- |
| Profissional de imagem | `técnico superior en imagen para el diagnóstico (TSID)` | `tecnólogo médico` (CL/PE), `licenciado en producción de bioimágenes` (AR), `técnico radiólogo` (MX) | **`profesional de imagen diagnóstica`** (curta: **`profesional de imagen`**); na `s-rt`: **`profesional de radioterapia`** | Cumpre a Decisão I3 (`2026-12-19`) e a Decisão 4 (`2026-12-23`): nenhum título regulado de um país. Compreendido em todo o mundo hispanofalante. |
| Ultrassonografia / Ultrassom (exame) | `ecografía` | `ultrasonido` (MX/CA/CO) / `ecografía` (AR/CL/PE/UY) | **`ecografía`** (e `ultrasonido` para a onda acústica; glosa na 1.ª menção da `s-us`) | **DPTM** (`2026-12-23`) recomenda `ecografía` para a técnica diagnóstica e reserva `ultrasonido` à física acústica; **OIEA-SSG46** (`2026-12-23`) usa `ecografía` (7 ocorrências vs. 0 de `ultrasonido`). |
| Tomografia computadorizada | `tomografía computarizada (TC)` (popular: `TAC`) | `tomografía computada (TC)` (Cone Sul) / `tomografía computarizada` (MX/CO/PE) | **`tomografía computarizada (TC)`** | **OIEA-SSG46** (`2026-12-23`, 9 vs. 0), **DPTM** (`2026-12-23`) e **RadInfo-ES** (`2026-12-23`). |
| Fluoroscopia | `fluoroscopia` / `radioscopia` / `escopia` | `fluoroscopia` | **`fluoroscopia`** | **OIEA-SSG46** (`2026-12-23`, 45 vs. 0 de `radioscopia`), **DPTM** (`2026-12-23`) e **RadInfo-ES** (`2026-12-23`). |
| Avental plumbífero | `delantal plomado` | `delantal plomado` (Cone Sul/CO/CL) / `mandil plomado` (MX/PE/CA) | **`delantal plomado`** | **OIEA-SSG46** (`2026-12-23`, 6 ocorrências vs. 0 de `mandil`) e **DPTM** (`2026-12-23`). |
| Prontuário / Registro clínico | `historia clínica` | `historia clínica` (Sul/CO/PE) / `expediente clínico` (MX/CA) | **`historia clínica`** (ou **`registro del paciente`** em contexto geral de sistema) | **DPTM** (`2026-12-23`) e **OIEA-SSG46** (`2026-12-23`, 4 vs. 0 de `expediente clínico`). |
| Pedido de exame | `petición` / `volante` / `solicitud` | `orden médica` / `orden de examen` / `solicitud` | **`solicitud de examen`** (curta: **`solicitud`**) | **OIEA-SSG46** (`2026-12-23`, 25 ocorrências de `solicitud`); natural na Espanha e em toda a América Latina sem ambiguidade. |
| Laudo radiológico | `informe radiológico` (`informe`) | `informe radiológico` / `reporte` (MX/CA) | **`informe radiológico`** (curta: **`informe`**) | **DPTM** (`2026-12-23`) e **OIEA-SSG46** (`2026-12-23`, 58 ocorrências); evita anglicismo `reporte`. |
| Pulseira de identificação | `pulsera de identificación` (`pulsera`) | `brazalete de identificación` (MX/CO/CA) / `pulsera` (AR/CL/PE) | **`pulsera de identificación`** (curta: **`pulsera`**) | **OMS-SegPac** (`2026-12-23`) e **DPTM** (`2026-12-23`); `brazalete` pode confundir com o manguito de pressão arterial. |
| Fantoma (objeto de teste) | `maniquí` (em CQ/OIEA/SEFM) | `fantoma` / `maniquí` | **`maniquí`** (para objeto de teste de CQ; glosa `(fantoma)` na 1.ª menção da `m32` se útil; `maniquí de posicionamiento` para boneco didático) | **OIEA-SSG46** (`2026-12-23`, 11 ocorrências de `maniquí` vs. 0 de `fantoma`) e **SEFM-PECCRD** (`2026-12-23`). |
| Câmara gama | `gammacámara` | `cámara gamma` / `gammacámara` | **`gammacámara`** | **OIEA-SSG46** (`2026-12-23`, 9 ocorrências vs. 0 de `cámara gamma`) e **DPTM** (`2026-12-23`). |
| Grade antidifusora | `rejilla antidifusora` (`rejilla`) | `rejilla antidifusora` / `grilla` / `parrilla` | **`rejilla antidifusora`** (curta: **`rejilla`**) | **OIEA-SSG46** (`2026-12-23`), **SEFM-PECCRD** (`2026-12-23`) e **Bushong-ES** (Referência editorial). |
| Óculos plumbíferos | `gafas plomadas` | `lentes plomados` / `anteojos plomados` | **`gafas plomadas`** | **OIEA-SSG46** (`2026-12-23`, 8 ocorrências de `gafas` vs. 0 de `anteojos`) e **DPTM** (`2026-12-23`). |
| Área controlada / supervisionada | `zona controlada` / `zona supervisada` | `zona controlada` / `área controlada` | **`zona controlada`** / **`zona supervisada`** | **OIEA-SSG46** (`2026-12-23`, 16 e 4 ocorrências vs. 0 de `área controlada`) e **OIEA-GSR3** (`2026-12-23`). |
| Rejeitos radioativos | `residuos radiactivos` / `desechos radiactivos` | `desechos radiactivos` | **`desechos radiactivos`** | **OIEA-SSG46** (`2026-12-23`, 26 ocorrências vs. 0 de `residuos radiactivos`) e **OIEA-GSR3** (`2026-12-23`). |
| EPI (equipamento de proteção individual) | `EPI` (*equipo de protección individual*) | `EPP` (*equipo de protección personal*) | **`equipo de protección`** (sem sigla regional) | Evita o choque entre `EPI` (ES) e `EPP` (AL); no texto, nomear a barreira concreta quando possível (`guantes`, `mascarilla`, `bata`). |
| Computador / Estação | `ordenador` | `computadora` / `computador` | **`equipo`** / **`estación de visualización`** | Elimina divisor ES/AL com precisão técnica (**SEFM-PECCRD**, `2026-12-23`). |
| Pronto atendimento | `servicio de urgencias` (`urgencias`) | `emergencias` / `guardia` / `urgencias` | **`servicio de urgencias`** | Forma pan-hispânica usada pela **OMS** (`2026-12-23`) e pelo **DPTM** (`2026-12-23`). |
| Fíbula | `peroné` | `peroné` / `fíbula` | **`peroné`** (com `fíbula` aceito como sinônimo anatômico) | **DPTM** (`2026-12-23`) e **Bontrager-ES** (Referência editorial): `peroné` é amplamente majoritário em radiologia clínica nos dois continentes. |
| Avental (paciente / isolamento) | `bata` | `bata` (hospitalar) | **`bata`** (`bata del paciente`, `bata de aislamiento`) | **OMS-SegPac** (`2026-12-23`) e **DPTM** (`2026-12-23`): pan-hispânico no contexto hospitalar. |
| Produto dose-área / kerma-área | `producto kerma en aire-área` (`PKA`) / `producto dosis-área` (`DAP`) | `producto dosis-área` (`DAP`) / `producto kerma-área` (`KAP`) | **`producto dosis-área (DAP)`** com equivalência **`producto kerma en aire-área`** | **OIEA-SSG46** (`2026-12-23`) emprega ambos (`producto kerma en aire-área` 17×, `DAP` 14×); **SEFM-PECCRD** (`2026-12-23`) usa `PKA`/`DAP`. |
| Cassete / Chassi (CR) | `chasis` | `chasis` / `casete` | **`chasis`** (em CR) e **`receptor de imagen`** (genérico CR/DR) | **OIEA-SSG46** (`2026-12-23`, 3 vs. 0 de `casete`) e **Bontrager-ES** (Referência editorial). |

---

## 4. Cobertura da extensão sobre `docs/content/eua/glossario-pt-en.md`

Este glossário estende **100 % das 555 linhas** da Seção 5 de `docs/content/eua/glossario-pt-en.md` (seções 5.1 a 5.11), preservando a mesma estrutura de domínios para permitir conferência cruzada linha a linha entre `pt-BR`, `en-US` e `es`, além de incorporar a Decisão I3 (`profesional de imagen diagnóstica` / `profesional de radioterapia`) e a unificação da Seção 5.11.

---

## 5. Glossário por domínio (`pt-BR` → `en-US` → `es`)

### 5.1 Posicionamento, planos e incidências

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Posicionamento | Positioning / Radiographic positioning | `posicionamiento` / `posicionamiento radiográfico` | **Bontrager-ES** (Referência editorial); **Merrill-ES** (Referência editorial) | Aceito na Espanha e na AL. |
| Incidência | Projection | `proyección` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Em espanhol radiológico, `proyección` define o trajeto do feixe (entrada → saída). |
| Projeção | Projection | `proyección` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Unifica "incidência" e "projeção" em `proyección`. |
| Posição | Position / Body position | `posición` / `posición corporal` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Descreve a postura do paciente (ex.: `decúbito supino`, `bipedestación`). |
| AP (anteroposterior) | AP (anteroposterior) projection | `proyección AP (anteroposterior)` | **Bontrager-ES** (Referência editorial); **RadInfo-ES** (`2026-12-23`) | Manter sigla `AP`. |
| PA (posteroanterior) | PA (posteroanterior) projection | `proyección PA (posteroanterior)` | **Bontrager-ES** (Referência editorial); **RadInfo-ES** (`2026-12-23`) | Manter sigla `PA`. |
| Perfil / Lateral | Lateral projection (left/right lateral) | `proyección lateral` (`lateral izquierda`/`derecha`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Evitar calque *"perfil"* para a projeção; usar `proyección lateral`. |
| Oblíqua (OAD / OAE / OPD / OPE) | Oblique (`RAO` / `LAO` / `RPO` / `LPO`) | `oblicua` (`OAD` / `OAI` / `OPD` / `OPI`) | **Bontrager-ES** (Referência editorial); **Merrill-ES** (Referência editorial) | Converter siglas: `OAE` → `OAI` (*izquierda*), `OPE` → `OPI`. |
| Axial | Axial projection / Axial plane | `proyección axial` / `plano axial` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Mesmo termo técnico em ES e AL. |
| Decúbito / Decúbito dorsal | Supine (ou Dorsal decubitus se raio horizontal) | `decúbito supino` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Especificar `con rayo horizontal` quando aplicável. |
| Decúbito ventral | Prone | `decúbito prono` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Preferir `decúbito prono` (mais preciso que `boca abajo`, usado só em fala leiga). |
| Decúbito lateral | Lateral recumbent / Lateral decubitus | `decúbito lateral` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Especificar `con rayo horizontal` quando avaliar níveis hidroaéreos. |
| Ortostática / Em pé | Upright (sinônimo: erect) | `bipedestación` (fala com paciente: `de pie`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Usar `de pie` em orientações leigas ao paciente; evitar `parado` (ambíguo ES/AL). |
| Raio central (RC) | Central ray (CR) | `rayo central (RC)` | **Bontrager-ES** (Referência editorial); **Bushong-ES** (Referência editorial) | Mantém a sigla `RC` em espanhol. |
| Plano sagital / Plano sagital mediano | Sagittal plane / Midsagittal plane (MSP) | `plano sagital` / `plano sagital medio` (`PSM`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Plano coronal | Coronal plane (ou frontal plane) | `plano coronal` (`plano frontal`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Preferir `plano coronal` em TC/RM e posicionamento. |
| Corte / Corte axial | Slice / Axial slice (ou cross-section) | `corte` / `corte axial` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Usar `espesor de corte` / `grosor de corte` para *slice thickness*. |
| Anterior / Posterior | Anterior / Posterior | `anterior` / `posterior` | **DPTM** (`2026-12-23`) | Idêntico em ES e AL. |
| Superior / Inferior | Superior / Inferior | `superior` / `inferior` | **DPTM** (`2026-12-23`) | Idêntico em ES e AL. |
| Rotação / Alinhamento | Rotation / Alignment | `rotación` / `alineación` | **Bontrager-ES** (Referência editorial) | Critérios de avaliação técnica de imagem. |
| Inspiração / Apneia inspiratória | Inspiration / Full inspiration (suspended respiration) | `inspiración` / `apnea inspiratoria` (`inspiración profunda sostenida`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Na fala leiga: `"respire hondo y contenga el aire"`. |
| Marcador de lado (D/E) | Anatomical side marker (`R` / `L` marker) | `marcador de lado` (`D` / `I`) | **Bontrager-ES** (Referência editorial) | Converter letras em `es`: `D` (*derecha*) e `I` (*izquierda*). |
| MLO (médiolateral oblíqua) | MLO (mediolateral oblique) view | `proyección MLO (mediolateral oblicua)` | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Manter sigla `MLO`. |
| CC (craniocaudal) | CC (craniocaudal) view | `proyección CC (craneocaudal)` | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Atenção à grafia `craneocaudal` (com `e`); manter sigla `CC`. |
| Leito / Radiografia no leito | Bedside / Portable (mobile) radiography | `radiografía portátil` (`en la cama`) | **OIEA-SSG46** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em espanhol clínico, `portátil` ou `equipo móvil` na cama do paciente. |
| Repetição (de exame/imagem) | Repeat / Repeat exposure | `repetición` / `repetición de exposición` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Em CQ: `análisis de imágenes rechazadas y repetidas`. |
| Frente / Vista | Frontal projection (`AP`/`PA`) / View | `proyección frontal` (`AP`/`PA`) / `vista` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Preferir `proyección` (`AP`/`PA`) em contexto técnico. |
| Direita / Esquerda (`lado direito` / `lado esquerdo` / `direita esquerda`) | Right (`R`) / Left (`L`) / Laterality (`right and left`) | `derecha` (`D`) / `izquierda` (`I`) / `lateralidad` (`lado derecho` / `lado izquierdo`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Conferência obrigatória de lateralidade antes da aquisição. |
| Linha média / Centro | Midline (median plane) / Center (centering) | `línea media` / `centro` (`centraje`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Borda / Cobertura / Estrutura | Border (margin) / Anatomical coverage / Anatomical structure | `borde` (`margen`) / `cobertura anatómica` / `estructura anatómica` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Critérios de avaliação técnica. |
| Movimento | Motion (`patient motion` / `respiratory motion`) | `movimiento` (`movimiento del paciente` / `movimiento respiratorio`) | **Bushong-ES** (Referência editorial); **Bontrager-ES** (Referência editorial) | Causa principal de borrosidade (`borrosidad por movimiento`). |
| Região / Corpo / Corpo inteiro | Anatomical region (body part) / Body / Whole-body | `región anatómica` / `cuerpo` / `cuerpo completo` (`cuerpo entero`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Preferir `cuerpo completo` em DXA/MN/dosimetria. |
| Campo aberto | Open field (uncollimated / wide field) | `campo abierto` (`sin colimar`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Eleva dose e radiação dispersa. |
| Critério (de avaliação) | Evaluation criterion (pl. evaluation criteria) | `criterio de evaluación` (pl. `criterios de evaluación`) | **Bontrager-ES** (Referência editorial) | Critérios técnicos objetivos de imagem. |

### 5.2 Física das radiações e qualidade de imagem

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Feixe / Feixe primário | Beam / Primary x-ray beam | `haz` / `haz primario` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (`haz primario`, 10×). |
| Feixe cônico | Cone beam | `haz cónico` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `tomografía computarizada de haz cónico (CBCT)`. |
| Raios X | x-ray / x-rays | `rayos X` | **OIEA-SSG46** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Sempre `X` maiúsculo em espanhol (`rayos X`). |
| Radiação / Radiação ionizante | Radiation / Ionizing radiation | `radiación` / `radiación ionizante` | **OIEA-SSG46** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Distinguir de `radiación no ionizante`. |
| Radiação espalhada | Scatter radiation | `radiación dispersa` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (14×) e **Bushong-ES**. |
| Fóton | Photon | `fotón` (pl. `fotones`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | `fotón de rayos X` / `fotón gamma`. |
| Energia | Energy | `energía` | **OIEA-SSG46** (`2026-12-23`); **BIPM-SI** (`2026-12-23`) | Em `keV` ou `MeV`. |
| Tensão / Quilovoltagem (`kVp` / `kV`) | Tube voltage / Kilovoltage peak (`kVp`) | `tensión del tubo` / `kilovoltaje pico (kVp)` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `kVp` em radiografia/fluoroscopia; `kV` em TC. |
| Corrente / Miliamperagem (`mA` / `mAs`) | Tube current (`mA`) / Milliampere-seconds (`mAs`) | `corriente del tubo (mA)` / `miliamperios-segundo (mAs)` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (`corriente del tubo`, 5×). |
| Exposição / Fator de exposição | Exposure / Exposure factors (technical factors) | `exposición` / `factores de exposición` (`factores técnicos`) | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Atenuação | Attenuation | `atenuación` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Redução da intensidade do feixe ao atravessar a matéria. |
| Efeito fotoelétrico | Photoelectric effect (photoelectric absorption) | `efecto fotoeléctrico` (`absorción fotoeléctrica`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Base do contraste diferencial em radiografia. |
| Efeito Compton | Compton scattering (Compton effect) | `efecto Compton` (`dispersión Compton`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Principal origem da radiação dispersa. |
| Filtração | Filtration (inherent / added / total filtration) | `filtración` (`inherente`, `añadida`, `total`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (10×). |
| Camada semirredutora (CSR) | Half-value layer (HVL) | `capa hemirreductora (CHR)` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Converter sigla: `CSR`/`HVL` → `CHR`. |
| Ponto focal | Focal spot (`effective focal spot`) | `punto focal` (`punto focal efectivo`) | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (2×). |
| Colimação | Collimation | `colimación` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (10×). |
| Distância (SID / OID / SOD) | Distance (`SID`, `OID`, `SOD`) | `distancia` (`DFRI`, `DORI`, `DFO`) | **Bontrager-ES** (Referência editorial); **Bushong-ES** (Referência editorial) | `DFRI` (*distancia foco-receptor de imagen*), `DORI` (*distancia objeto-receptor de imagen*), `DFO` (*distancia foco-objeto*); citar `SID`/`OID` entre parênteses apenas na 1.ª menção se útil. |
| Ampliação | Magnification | `magnificación` (`ampliación`) | **Bontrager-ES** (Referência editorial); **Bushong-ES** (Referência editorial) | `magnificación` é a forma técnica dominante em espanhol radiológico. |
| Distorção | Distortion (`size distortion` / `shape distortion`) | `distorsión` (`de tamaño` / `de forma`) | **Bontrager-ES** (Referência editorial); **Bushong-ES** (Referência editorial) | Inclui `elongación` e `acortamiento`. |
| Borramento | Blur / Unsharpness (`motion blur`) | `borrosidad` (`borrosidad por movimiento`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Contraste / Resolução de contraste | Contrast / Contrast resolution | `contraste` / `resolución de contraste` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Brilho | Brightness | `brillo` | **Bushong-ES** (Referência editorial) | Usar `brillo` em imagem digital (não `densidad óptica`, restrita a filme). |
| Densidade óptica | Optical density (OD) | `densidad óptica (DO)` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Restrita a filme radiográfico ou contexto histórico. |
| Ruído | Noise (`quantum mottle` / `image noise`) | `ruido` (`ruido cuántico` / `ruido de la imagen`) | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (7×). |
| Relação sinal-ruído (SNR) | Signal-to-noise ratio (SNR) | `relación señal-ruido (SNR)` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Manter sigla internacional `SNR` (ou `RSR` apenas se citada na fonte). |
| Resolução espacial | Spatial resolution | `resolución espacial` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (3×). |
| Janela (largura / nível) | Window (`window width` / `window level`) | `ventana` (`ancho de ventana` / `nivel de ventana`) | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Em TC e radiografia digital. |
| Artefato | Artifact | `artefacto` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (4×) e **Bushong-ES**. |
| Índice de exposição (`EI` / `DI`) | Exposure index (`EI`) / Deviation index (`DI`) | `índice de exposición (EI)` / `índice de desviación (DI)` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (`índice de exposición`). |
| Frequência | Frequency | `frecuencia` | **BIPM-SI** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Em `MHz` / `kHz`. |
| Pulso / Sequência de pulso | Pulse / Pulse sequence | `pulso` / `secuencia de pulsos` | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Em RM (`pulso de RF`, `espín-eco`) e ecografia. |
| Ponderação (T1 / T2) | Weighting (`T1-weighted`, `T2-weighted`) | `ponderación` (`ponderada en T1`, `ponderada en T2`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | `potenciada en T1/T2` também ocorre na Espanha; `ponderada en T1/T2` é amplamente aceita na Espanha e na AL. |
| Tempo de eco (`TE`) / Tempo de repetição (`TR`) | Echo time (`TE`) / Repetition time (`TR`) | `tiempo de eco (TE)` / `tiempo de repetición (TR)` | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Manter siglas `TE` e `TR` (em `ms`). |
| Spin-eco | Spin-echo (SE) | `espín-eco (SE)` | **DPTM** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Forma adaptada pan-hispânica do DPTM (`espín-eco`). |
| Supressão de gordura | Fat suppression (fat saturation / STIR) | `supresión grasa` (`saturación grasa` / `STIR`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Manter sigla `STIR`. |
| Reconstrução | Reconstruction (`iterative reconstruction`, `MPR`) | `reconstrucción` (`reconstrucción iterativa`, `MPR`) | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Em TC, RM e PET. |
| Aquisição | Acquisition (`image acquisition`) | `adquisición` (`adquisición de imágenes`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Pitch | Pitch | `factor de paso (pitch)` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | `pitch` é amplamente usado nos consoles; acompanhar de `factor de paso` na 1.ª menção. |
| Escala Hounsfield (`HU`) | Hounsfield units (`HU`) | `unidades Hounsfield (UH)` ou `(HU)` | **DPTM** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Preferir **`HU`** (símbolo técnico nos consoles e normas) com a forma por extenso `unidades Hounsfield`. |
| Ecogenicidade (hipoecoico / hiperecoico / anecoico) | Echogenicity (`hypoechoic` / `hyperechoic` / `anechoic`) | `ecogenicidad` (`hipoecoico` / `hiperecoico` / `anecoico`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Formas pan-hispânicas no DPTM (sem acento em `-coico`). |
| Sombra acústica / Reforço acústico | Acoustic shadowing / Posterior acoustic enhancement | `sombra acústica` / `refuerzo acústico posterior` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico em ecografia. |
| Impedância acústica / Piezoelétrico | Acoustic impedance / Piezoelectric | `impedancia acústica` / `piezoeléctrico` | **DPTM** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Doppler | Doppler (`color Doppler`, `spectral Doppler`) | `Doppler` (`Doppler color`, `Doppler espectral`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Sempre com `D` maiúsculo. |
| Meia-vida | Half-life (`physical` / `biological` / `effective half-life`) | `periodo de semidesintegración` (`semivida física`, `biológica`, `efectiva`) | **OIEA-GSR3** (`2026-12-23`); **DPTM** (`2026-12-23`) | `semivida` é aceito em didática e física médica; `periodo de semidesintegración` é a forma estrita do OIEA para física nuclear. |
| Elétron (`elétrons`) / Alvo | Electron (`electrons`) / Target (`anode target`) | `electrón` (`electrones`) / `blanco` (`blanco del ánodo`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | `blanco` é o termo físico-radiológico padrão em espanhol para *target*. |
| Espalhamento / Divergência (do feixe) | Scatter (scattering) / Beam divergence | `dispersión` / `divergencia del haz` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Em fluxo clínico, `divergência` (de pedido/identidade) traduz-se como **`discrepancia`**. |
| Energia máxima | Maximum photon energy (`peak energy`) | `energía máxima` (`energía pico`) | **Bushong-ES** (Referência editorial) | Determinada pelo valor de `kVp`. |
| Corrente-tempo (`corrente tempo`, `mAs`) | Tube current-time product (`mAs`) | `producto corriente-tiempo (mAs)` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Produto de `mA` por `s`. |
| Tensão alternada | Alternating current (`AC`) / Alternating voltage | `corriente alterna (CA)` / `tensión alterna` | **Bushong-ES** (Referência editorial) | Alimentação elétrica antes da retificação. |
| Luz / Luz visível | Light (`collimator light`) / Visible light | `luz` (`luz del colimador`) / `luz visible` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Campo luminoso e espectro eletromagnético. |
| Número atômico (`Z`) | Atomic number (`Z`) | `número atómico (Z)` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Determina fortemente o efeito fotoelétrico. |
| Magnetização longitudinal (`Mz`) | Longitudinal magnetization (`Mz`) | `magnetización longitudinal (Mz)` | **Bushong-ES** (Referência editorial); **RadInfo-ES** (`2026-12-23`) | Recuperação `T1` ao longo de `B0`. |
| Imagem digital / Série / Faixa | Digital image / Image series / Range (`dynamic range`, `kVp range`) | `imagen digital` / `serie de imágenes` / `rango` (`rango dinámico`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `intervalo` ou `rango` conforme contexto; `rango dinámico` é padrão em imagem digital. |
| Técnica (radiográfica) | Radiographic technique (`technical factors`) | `técnica radiográfica` (`factores técnicos`) | **Bontrager-ES** (Referência editorial); **Bushong-ES** (Referência editorial) | Conjunto de parâmetros (`kVp`, `mAs`, `DFRI`, rejilla). |
| Fonte (de radiação) | Radiation source (`x-ray source` / `radioactive source`) | `fuente de radiación` (`fuente de rayos X` / `fuente radiactiva`) | **OIEA-GSR3** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | `fuente sellada` / `fuente no sellada`. |
| Líquido / Metal / Material | Fluid (liquid) / Metal (`metallic object`) / Material | `líquido` / `metal` (`objeto metálico`) / `material` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Em RM/TC: `artefacto metálico`. |
| Física médica | Medical physics | `física médica` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Disciplina de dosimetria, blindagem e controle de qualidade. |

### 5.3 Proteção radiológica, radiobiologia e dosimetria

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Proteção radiológica | Radiation protection (radiation safety) | `protección radiológica` (`seguridad radiológica`) | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Termo oficial do OIEA, OMS e SEFM. |
| ALARA | ALARA (*As Low As Reasonably Achievable*) | `ALARA` (*tan bajo como sea razonablemente alcanzable*) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Manter sigla `ALARA`. |
| Dose / Dose absorvida | Dose / Absorbed dose | `dosis` / `dosis absorbida` | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Unidade SI: `Gy` / `mGy`. |
| Dose equivalente / Dose efetiva | Equivalent dose / Effective dose | `dosis equivalente` / `dosis efectiva` | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Unidade SI: `Sv` / `mSv`. |
| Kerma no ar | Air kerma (`Ka,r` / `cumulative air kerma`) | `kerma en aire` (`kerma en aire acumulado`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (`kerma en aire`, 54×). |
| `CTDIvol` / `DLP` | `CTDIvol` (*volume CT dose index*) / `DLP` (*dose-length product*) | `CTDIvol` (`índice de dosis en TC volumétrico`) / `DLP` (`producto dosis-longitud`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Manter siglas `CTDIvol` (`mGy`) e `DLP` (`mGy·cm`). |
| `DAP` / `KAP` | `DAP` (*dose-area product*) / `KAP` (*kerma-area product*) | `DAP` (`producto dosis-área`) / `producto kerma en aire-área` (`PKA`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Ver § 3: `OIEA-SSG46` usa `producto kerma en aire-área` (17×) e `DAP` (14×). |
| Dosímetro | Dosimeter (personal radiation monitor / badge) | `dosímetro` (`dosímetro personal`) | **OIEA-SSG46** (`2026-12-23`, 134×); **OIEA-GSR3** (`2026-12-23`) | Pan-hispânico. |
| Limite de dose | Dose limit (`occupational dose limit`) | `límite de dosis` (`límite de dosis ocupacional`) | **OIEA-GSR3** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Explicar princípio internacional (ICRP/OIEA) sem citar lei nacional. |
| Blindagem | Shielding (`structural shielding`, `patient shielding`) | `blindaje` (`blindaje estructural`, `blindaje del paciente`) | **OIEA-SSG46** (`2026-12-23`, 137×) | Pan-hispânico. |
| Avental plumbífero | Lead apron (protective apron) | `delantal plomado` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | Ver § 3: escolhido em vez de `mandil plomado` (regional MX/PE). |
| Protetor de tireoide / Protetor gonadal | Thyroid shield (thyroid collar) / Gonadal shield | `protector de tiroides` (`collarín protector de tiroides`) / `protector gonadal` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46`. |
| Biombo (plumbífero) | Protective barrier (control booth / lead-glass window) | `mampara plomada` (`barrera de protección` / `cabina de control`) | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `barrera de protección` é neutro em toda a região (ES usa também `mampara`, AL também `biombo`). |
| Área controlada / Área supervisionada | Controlled area / Uncontrolled (or supervised) area | `zona controlada` / `zona supervisada` | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Ver § 3: `zona controlada` (16×) e `zona supervisada` (4×) no OIEA. |
| Contaminação | Contamination (`radioactive contamination`) | `contaminación` (`contaminación radiactiva`) | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Diferenciar de `irradiación externa`. |
| Efeito estocástico | Stochastic effect | `efecto estocástico` | **OIEA-SSG46** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Probabilidade cresce com a dose. |
| Efeito determinístico (reação tecidual) | Deterministic effect (tissue reaction) | `efecto determinista` (`reacción tisular` / `efecto tisular`) | **OIEA-SSG46** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Em espanhol é `determinista` (não *"determinístico"*). |
| Célula / DNA | Cell / DNA | `célula` / `ADN` | **DPTM** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Converter sigla: `DNA` → **`ADN`**. |
| Gravidez / Gestante | Pregnancy / Pregnant patient | `embarazo` / `paciente embarazada` | **OIEA-SSG46** (`2026-12-23`, 31×); **RadInfo-ES** (`2026-12-23`) | Linguagem centrada na pessoa (`paciente embarazada`). |
| Pediátrico / Criança | Pediatric / Child (pediatric patient) | `pediátrico` / `niño` (`paciente pediátrico`) | **OIEA-SSG46** (`2026-12-23`, 13×); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Quench (RM) | Quench (magnet quench) | `quench` (`pérdida súbita de superconductividad`) | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Manter `quench` acompanhado da explicação na 1.ª menção. |
| Taxa de absorção específica (`SAR`) | Specific absorption rate (`SAR`) | `tasa de absorción específica (SAR)` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Unidade SI: `W/kg`. |
| Controle de qualidade (CQ) | Quality control (QC) / Quality assurance (QA) | `control de calidad` / `garantía de calidad` | **OIEA-SSG46** (`2026-12-23`, 40× e 102×); **SEFM-PECCRD** (`2026-12-23`) | Preferir por extenso (`control de calidad`) para evitar ambiguidade de sigla. |
| Fantoma | Phantom | `maniquí` | **OIEA-SSG46** (`2026-12-23`, 11×); **SEFM-PECCRD** (`2026-12-23`) | Ver § 3 (`maniquí` vs. `fantoma`). |
| Produto dose-área (`dose área` / `DAP`) | Dose-area product (`DAP`) / Kerma-area product (`KAP`) | `producto dosis-área (DAP)` / `producto kerma en aire-área` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Forma por extenso de `DAP`; ver § 3. |
| Material radioativo | Radioactive material | `material radiactivo` | **OIEA-GSR3** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Atenção à grafia `radiactivo` (sem `o` após `i`, padrão RAE/OIEA). |
| Área isolada | Restricted area / Isolation area | `zona restringida` / `zona de aislamiento` | **OIEA-GSR3** (`2026-12-23`) | Controle de acesso em radioterapia e medicina nuclear. |
| Feixe ligado | Beam-on (`beam-on time` / `x-ray beam on`) | `haz activo` (`emisión del haz`) | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Indica emissão ativa de radiação na sala. |
| Risco / Possível gravidez | Risk (`radiation risk`) / Possible pregnancy (`pregnancy screening`) | `riesgo` (`riesgo radiológico`) / `posible embarazo` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Confirmar sempre antes de exames com radiação ionizante. |
| Ação corretiva | Corrective action | `acción correctiva` (`medida correctiva`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Procedimento de CQ fora da tolerância. |
| Pele | Skin (`skin dose` / `entrance skin exposure`) | `piel` (`dosis en piel` / `dosis en la superficie de entrada`) | **OIEA-SSG46** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Órgão crítico em fluoroscopia prolongada. |

### 5.4 Equipamentos, modalidades e informática em imagem

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Tubo (de raios X) | X-ray tube | `tubo de rayos X` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Ânodo / Cátodo | Anode / Cathode | `ánodo` / `cátodo` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | `ánodo giratorio` / `ánodo fijo`. |
| Filamento | Filament | `filamento` | **Bushong-ES** (Referência editorial) | Fonte de elétrons no cátodo. |
| Gerador / Transformador | Generator (`high-voltage generator`) / Transformer | `generador` (`generador de alta tensión`) / `transformador` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | `transformador elevador`, `autotransformador`. |
| Colimador | Collimator | `colimador` | **OIEA-SSG46** (`2026-12-23`, 10×); **Bushong-ES** (Referência editorial) | Em radioterapia: `colimador multiláminas (MLC)`. |
| Grade / Grade antidifusora | Grid / Antiscatter grid | `rejilla` / `rejilla antidifusora` | **OIEA-SSG46** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Ver § 3 (`rejilla` em vez de `grilla`/`parrilla`). |
| Bucky | Bucky (`table Bucky` / `upright Bucky`) | `Bucky` (`Bucky de mesa` / `Bucky mural`) | **OIEA-SSG46** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Sempre com `B` maiúsculo. |
| Detector / Receptor de imagem | Detector / Image receptor (IR) | `detector` / `receptor de imagen` | **OIEA-SSG46** (`2026-12-23`, 34× e 12×); **SEFM-PECCRD** (`2026-12-23`) | `detector de panel plano` em DR. |
| Cassete / Chassi | Cassette | `chasis` | **OIEA-SSG46** (`2026-12-23`, 3×); **Bontrager-ES** (Referência editorial) | Ver § 3: usado em CR; preferir `receptor de imagen` no genérico. |
| Mesa (de exame) | Examination table (x-ray table / CT couch) | `mesa de examen` (`camilla` de TC/RM) | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `mesa` para o equipamento; reservar `camilla` para maca de transporte na `m17`. |
| Gantry | Gantry | `gantry` (`estativo` / `pórtico`) | **RadInfo-ES** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | `gantry` é reconhecido em toda a Espanha e América Latina. |
| Controle automático de exposição (`CAE`) | Automatic exposure control (`AEC`) | `control automático de exposición (CAE)` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Mantém a sigla `CAE` em espanhol. |
| Radiografia (`CR` / `DR`) | Radiography (`CR` — computed radiography / `DR` — digital radiography) | `radiografía` (`CR` — radiografía computarizada / `DR` — radiografía digital) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Manter siglas `CR` e `DR`. |
| Fluoroscopia | Fluoroscopy | `fluoroscopia` | **OIEA-SSG46** (`2026-12-23`, 45×); **DPTM** (`2026-12-23`) | Ver § 3 (`fluoroscopia` em vez de `radioscopia`/`escopia`). |
| Mamografia / Tomossíntese | Mammography / Digital breast tomosynthesis (DBT) | `mamografía` / `tomosíntesis digital de mama` | **OIEA-SSG46** (`2026-12-23`, 28×); **RadInfo-ES** (`2026-12-23`) | `BI-RADS` permanece inalterado. |
| Tomografia computadorizada (`TC`) | Computed tomography (`CT`) | `tomografía computarizada (TC)` | **OIEA-SSG46** (`2026-12-23`, 9×); **DPTM** (`2026-12-23`) | Ver § 3 (`computarizada` em vez de `computada`/`TAC`). |
| Ressonância magnética (`RM`) | Magnetic resonance imaging (`MRI` ou `MR`) | `resonancia magnética (RM)` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Mantém sigla `RM`. |
| Ímã principal / Campo magnético | Main magnet (`B0`) / Magnetic field | `imán principal (B0)` / `campo magnético` | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Sempre ativo em sistemas supercondutores. |
| Bobina / Gradiente / Radiofrequência (`RF`) | Coil (`RF coil`, `surface coil`) / Gradient / Radiofrequency (`RF`) | `bobina` (`bobina de RF`, `bobina de superficie`) / `gradiente` / `radiofrecuencia (RF)` | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Manter `RF`, `FLAIR`, `STIR`, `DWI`. |
| Ultrassom / Transdutor | Ultrasound / Transducer (probe) | `ecografía` (`ultrasonido` para a onda) / `transductor` (`sonda`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Ver § 3 (`ecografía` vs. `ultrasonido`). |
| Medicina nuclear (`MN`) / Radiofármaco | Nuclear medicine (`NM`) / Radiopharmaceutical (radiotracer) | `medicina nuclear (MN)` / `radiofármaco` (`radiotrazador`) | **OIEA-SSG46** (`2026-12-23`, 242× e 109×); **RadInfo-ES** (`2026-12-23`) | Mantém sigla `MN`. |
| Câmara gama / `SPECT` / `PET` / `PET-CT` / `SPECT-CT` | Gamma camera / `SPECT` / `PET` / `PET/CT` / `SPECT/CT` | `gammacámara` / `SPECT` / `PET` / `PET/TC` / `SPECT/TC` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Ver § 3 (`gammacámara`, 9× no OIEA). |
| Densitometria (óssea) (`DXA` / `DEXA`) | Bone densitometry (`DXA` — dual-energy x-ray absorptiometry) | `densitometría ósea` (`DXA` — absorciometría de rayos X de energía dual) | **OIEA-SSG46** (`2026-12-23`, 9× `DXA`); **RadInfo-ES** (`2026-12-23`) | Preferir `DXA`. |
| Radioterapia (`RT`) / Acelerador linear (`LINAC`) | Radiation therapy (`RT`) / Linear accelerator (`LINAC`) | `radioterapia (RT)` / `acelerador lineal (LINAC)` | **OIEA-SSG46** (`2026-12-23`, 341× e 7×); **RadInfo-ES** (`2026-12-23`) | `teleterapia`, `braquiterapia`, `IMRT`, `VMAT`, `GTV`, `CTV`, `PTV`, `OAR`, `isocentro`, `fraccionamiento`, `planificación del tratamiento`. |
| Radiologia intervencionista (`IR`) / Angiografia | Interventional radiology (`IR`) / Angiography | `radiología intervencionista` / `angiografía` | **OIEA-SSG46** (`2026-12-23`, 127×); **RadInfo-ES** (`2026-12-23`) | `catéter`, `stent` (`endoprótesis`), `biopsia`, `drenaje`, `angiotomografía`. |
| Radiologia odontológica (`CBCT`) | Dental radiography / Cone-beam CT (`CBCT`) | `radiología dental` (`odontológica`) / `TC de haz cónico (CBCT)` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `panorámica`, `periapical`, `aleta de mordida` (`interproximal`), `oclusal`, `cefalometría`. |
| `PACS` / `DICOM` | `PACS` (*Picture Archiving and Communication System*) / `DICOM` | `PACS` / `DICOM` | **OIEA-SSG46** (`2026-12-23`, 6× e 11×) | Siglas universais; não traduzir. |
| Equipamento / Aparelho | Imaging equipment / Unit (`x-ray unit`, `scanner`, `machine`) | `equipo` (`equipo de rayos X`, `tomógrafo`, `equipo de RM`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | `equipo` é o termo mais neutro e universal em espanhol. |
| Painel / Monitor | Control panel (`flat-panel detector`) / Monitor (`display monitor`) | `panel de control` (`detector de panel plano`) / `monitor` (`monitor de visualización`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Distinguir `panel de control` (console) de `detector de panel plano`. |
| Simulação | Simulation (`CT simulation` / `clinical simulation`) | `simulación` (`simulación por TC` / `simulación clínica`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Usado em radioterapia e no laboratório didático. |
| Arquivo / Registro | Archive (`PACS archive`, `image file`) / Record (`medical record`, `chart`) | `archivo` (`archivo PACS`) / `registro` (`historia clínica`) | **DPTM** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Ver § 3 (`historia clínica` vs. `expediente clínico`). |

### 5.5 Anatomia e marcos anatômicos

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Osso / Esqueleto / Articulação | Bone / Skeleton / Joint | `hueso` / `esqueleto` / `articulación` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Tecido / Tecido mole / Gordura | Tissue / Soft tissue / Fat (adipose tissue) | `tejido` / `tejido blando` (`partes blandas`) / `grasa` (`tejido adiposo`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Preferir `tejido blando` (pan-hispânico; `partes blandas` é sinônimo clínico). |
| Crânio / Face / Mandíbula | Skull (cranium) / Facial bones / Mandible | `cráneo` / `huesos faciales` (`cara`) / `mandíbula` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Seios da face / Seios paranasais | Paranasal sinuses (sinuses) | `senos paranasales` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `senos maxilares`, `frontales`, `etmoidales`, `esfenoidales`. |
| Encéfalo / Cérebro / Cerebelo / Tronco encefálico | Brain / Cerebrum / Cerebellum / Brainstem | `encéfalo` / `cerebro` / `cerebelo` / `tronco encefálico` (`tronco del encéfalo`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Em pedidos de TC: `TC de cráneo`; em RM: `RM de encéfalo` / `RM cerebral`. |
| Medula espinhal | Spinal cord | `médula espinal` | **DPTM** (`2026-12-23`) | Não confundir com `columna vertebral`. |
| Coluna (cervical / torácica / lombar) | Spine (`cervical`, `thoracic`, `lumbar spine`) | `columna vertebral` (`columna cervical`, `torácica`, `lumbar`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Preferir `torácica` (ou `dorsal`, comum na Espanha; `torácica` segue a Terminologia Anatomica e o DPTM). |
| Vértebra / Processo espinhoso / Sacro | Vertebra (pl. vertebrae) / Spinous process / Sacrum | `vértebra` / `apófisis espinosa` (`proceso espinoso`) / `sacro` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `apófisis espinosa` é amplamente tradicional na Espanha e na AL; `proceso espinoso` segue a Terminologia Anatomica. Padronizar em **`apófisis espinosa`**. |
| Tórax / Caixa torácica / Esterno / Costela | Chest (thorax) / Rib cage (thoracic cage) / Sternum / Rib | `tórax` / `caja torácica` / `esternón` / `costilla` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em radiografia: **`radiografía de tórax`**. |
| Pulmões / Traqueia / Brônquio / Alvéolo / Pleura | Lungs / Trachea / Bronchus (pl. bronchi) / Alveolus (pl. alveoli) / Pleura | `pulmones` / `tráquea` / `bronquio` / `alvéolo` (`alveolo`) / `pleura` | **DPTM** (`2026-12-23`) | Preferir `alvéolo` (com tilde, forma preferida pela RAE/DPTM). |
| Coração / Aorta / Mediastino / Diafragma | Heart / Aorta / Mediastinum / Diaphragm | `corazón` / `aorta` / `mediastino` / `diafragma` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `hemidiafragma` para cúpula unilateral. |
| Mama / Seio | Breast | `mama` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Usar `mama` em contexto técnico (evita ambiguidade com `seno` paranasal). |
| Tireoide | Thyroid (thyroid gland) | `tiroides` (`glándula tiroides`) | **DPTM** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Invariável com `-s` (`la tiroides`). |
| Abdome | Abdomen | `abdomen` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `radiografía simple de abdomen`. |
| Esôfago / Estômago / Intestino delgado / Cólon / Reto | Esophagus / Stomach / Small intestine / Colon / Rectum | `esófago` / `estómago` / `intestino delgado` / `colon` / `recto` | **DPTM** (`2026-12-23`) | `colon` sem tilde em espanhol. |
| Fígado / Vesícula biliar / Pâncreas / Baço | Liver / Gallbladder / Pancreas / Spleen | `hígado` / `vesícula biliar` / `páncreas` / `bazo` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Rins / Bexiga | Kidneys / Urinary bladder (bladder) | `riñones` / `vejiga` (`vejiga urinaria`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Pelve / Crista ilíaca / Púbis / Sínfise púbica | Pelvis / Iliac crest / Pubis / Pubic symphysis | `pelvis` / `cresta ilíaca` / `pubis` / `sínfisis púbica` (`sínfisis del pubis`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Útero / Ovário / Próstata | Uterus / Ovary / Prostate | `útero` / `ovario` / `próstata` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Membro superior / Ombro / Clavícula / Escápula | Upper extremity (upper limb) / Shoulder / Clavicle / Scapula | `miembro superior` (`extremidad superior`) / `hombro` / `clavícula` / `escápula` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Preferir `escápula` (em vez de `omóplato`). |
| Braço / Úmero / Cotovelo / Antebraço / Rádio / Ulna | Arm (humerus) / Humerus / Elbow / Forearm / Radius / Ulna | `brazo` / `húmero` / `codo` / `antebrazo` / `radio` / `cúbito` (`ulna`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `cúbito` é largamente majoritário em radiologia na Espanha e na AL (DPTM). |
| Punho / Carpo / Mão / Metacarpo / Falange | Wrist / Carpus (carpal bones) / Hand / Metacarpal / Phalanx (pl. phalanges) | `muñeca` / `carpo` (`huesos del carpo`) / `mano` / `metacarpiano` / `falange` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em `m01`: `radiografía de muñeca derecha`. |
| Membro inferior / Quadril / Coxa / Fêmur | Lower extremity (lower limb) / Hip / Thigh / Femur | `miembro inferior` (`extremidad inferior`) / `cadera` / `muslo` / `fémur` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Joelho / Patela / Perna / Tíbia / Fíbula | Knee / Patella / Lower leg (tibia-fibula) / Tibia / Fibula | `rodilla` / `rótula` (`patela`) / `pierna` / `tibia` / `peroné` (`fíbula`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Ver § 3: `rótula` e `peroné` são os termos clínicos predominantes em ES e AL segundo o DPTM. |
| Tornozelo / Pé / Calcâneo / Tarso / Metatarso | Ankle / Foot / Calcaneus / Tarsus (tarsal bones) / Metatarsal | `tobillo` / `pie` / `calcáneo` / `tarso` (`huesos del tarso`) / `metatarsiano` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Cabeça / Caixa craniana | Head / Cranium (cranial vault) | `cabeza` / `bóveda craneal` (`cráneo`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Esqueleto axial | Axial skeleton | `esqueleto axial` | **DPTM** (`2026-12-23`) | Crânio, coluna vertebral e caixa torácica. |
| Medula espinal / Sistema nervoso | Spinal cord / Nervous system (`central nervous system, CNS`) | `médula espinal` / `sistema nervioso` (`sistema nervioso central, SNC`) | **DPTM** (`2026-12-23`) | Sigla: `SNC`. |
| Coluna lombar | Lumbar spine (`L-spine`) | `columna lumbar` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Incisura jugular / Processo xifoide | Jugular notch (`suprasternal notch`) / Xiphoid process | `escotadura yugular` (`escotadura supraesternal`) / `apófisis xifoides` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos anatômicos de tórax e abdome superior. |
| Veia cava / Sangue | Vena cava (`SVC` / `IVC`) / Blood | `vena cava` (`VCS` / `VCI`) / `sangre` | **DPTM** (`2026-12-23`) | `vena cava superior` / `vena cava inferior`. |
| Sulco inframamário | Inframammary fold (`IMF`) | `pliegue inframamario` (`surco submamario`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Critério de posicionamento em mamografia (`MLO`). |
| Abdome superior | Upper abdomen | `abdomen superior` | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Tubo digestivo / Tubo digestório | Digestive tract / Gastrointestinal (`GI`) tract | `tubo digestivo` (`tracto gastrointestinal`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Fêmur proximal | Proximal femur | `fémur proximal` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Chave em quadril e DXA. |

### 5.6 Fluxo clínico, meios de contraste, patologias e papéis da equipe

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Meio de contraste / Contraste | Contrast media / Contrast agent (contrast) | `medio de contraste` / `contraste` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Contraste iodado / Iodo / Gadolínio / Bário | Iodinated contrast / Iodine / Gadolinium / Barium (barium sulfate) | `contraste yodado` / `yodo` / `gadolinio` / `bario` (`sulfato de bario`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Em espanhol grafa-se `yodo` / `yodado` (com `y`). |
| Reação adversa / Triagem | Adverse reaction (contrast reaction) / Screening (safety screening) | `reacción adversa` / `cribado de seguridad` (`tamizaje` / `cuestionario de seguridad`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Divergência ES (`cribado`) vs. AL (`tamizaje`). Em sala de RM/contraste, usar **`evaluación previa de seguridad`** ou **`verificación previa`** para neutralidade total. |
| Implante | Implant (`medical implant`, `metallic implant`) | `implante` (`implante médico`, `implante metálico`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Trauma / Fratura / Luxação | Trauma / Fracture / Dislocation | `traumatismo` (`trauma`) / `fractura` / `luxación` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `luxación` é o termo médico padrão em espanhol. |
| Derrame pleural / Pneumotórax / Atelectasia | Pleural effusion / Pneumothorax / Atelectasis | `derrame pleural` / `neumotórax` / `atelectasia` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Nódulo / Massa / Calcificação / Tumor / Metástase | Nodule / Mass / Calcification / Tumor / Metastasis (pl. metastases) | `nódulo` / `masa` / `calcificación` / `tumor` / `metástasis` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `metástasis` é invariável no plural. |
| Osteoporose / Isquemia / Hemorragia | Osteoporosis / Ischemia / Hemorrhage | `osteoporosis` / `isquemia` / `hemorragia` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Idoso | Older adult / Elderly patient | `adulto mayor` (`persona mayor`) | **OMS-SegPac** (`2026-12-23`); **DPTM** (`2026-12-23`) | Evitar `anciano` em texto clínico; `persona mayor` / `adulto mayor` são neutros e respeitosos. |
| Técnico / Tecnólogo em radiologia *(atualizado pela Decisão I3)* | Imaging professional (`diagnostic imaging professional`) | `profesional de imagen` (`profesional de imagen diagnóstica`) | Decisão I3 ([ADR 2026-12-19](../../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)); **não verificado** em norma única por opção deliberada de neutralidade | Ver § 3: evita títulos nacionais (`TSID`, `tecnólogo médico`, `técnico radiólogo`). Na `s-rt`, usar **`profesional de radioterapia`**. |
| Radiologista / Médico solicitante | Radiologist / Ordering physician (referring provider) | `radiólogo` (`médico radiólogo`) / `médico solicitante` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | `médico prescriptor` também ocorre no OIEA; `médico solicitante` é claro em toda a região. |
| Físico médico | Medical physicist | `físico médico` | **OIEA-SSG46** (`2026-12-23`, 80×); **SEFM-PECCRD** (`2026-12-23`) | Na Espanha também existe `radiofísico hospitalario`; `físico médico` é a forma internacional do OIEA. |
| Serviço-escola / Laboratório didático | Clinical training site / Teaching lab (simulation lab) | `servicio docente` / `laboratorio didáctico` (`laboratorio de simulación`) | **não verificado** | Cenário pedagógico próprio do currículo Radiant; forma neutra proposta sem órgão local. |
| Paciente / Sala (de exame) | Patient / Imaging room *(atualizado em 2026-12-17)* | `paciente` / `sala de imagen` (`sala de examen`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Na `m01`, usar **`sala de imagen`** (ou **`sala`** quando o contexto já é a sala de aquisição). |
| Pedido (de exame) / Protocolo | Imaging order (`exam order`) / Protocol (`imaging protocol`) | `solicitud de examen` (`solicitud`) / `protocolo` (`protocolo de imagen`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Ver § 3 (`solicitud` vs. `petición`/`orden`). |
| Identificação / Conferência | Patient identification (`two patient identifiers`) / Verification (`safety check`) | `identificación del paciente` (`dos identificadores`) / `verificación` (`verificación de seguridad`) | **OMS-SegPac** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Padronizar `verificación` (nunca `chequeo`). |
| Preparo / Exame anterior | Patient preparation (`exam prep`) / Prior exam (`prior study`) | `preparación` (`preparación del paciente`) / `examen previo` (`estudio anterior`) | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Pan-hispânico. |
| Leitura / Decisão clínica / Dor | Reading (`interpretation`, `dosimeter reading`) / Clinical decision / Pain | `lectura` (`interpretación`, `lectura del dosímetro`) / `decisión clínica` / `dolor` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | Na `m01`, usar `interpretación` para laudo da imagem e `decisión clínica` para indicação/laudo. |
| Supervisão / Radio-oncologista (`radio oncologista`) / Equipe forense | Supervision (`direct supervision`) / Radiation oncologist / Forensic team (`forensic radiology team`) | `supervisión` / `oncólogo radioterápico` (`radiooncólogo`) / `equipo forense` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | `oncólogo radioterápico` (ES/DPTM) e `radiooncólogo` (AL); adotar **`oncólogo radioterápico`**. |

### 5.7 Termos de interface, navegação e gamificação (`radiant-app/src/`)

> **Nota de verificação:** termos específicos de interface, navegação e gamificação do Radiant não possuem padronização em OIEA, OMS, SEFM ou livros-texto de radiologia; ficam marcados honestamente como **`não verificado`** (com recomendação provisória de espanhol neutro para aplicativos móveis, sujeita à validação do dono na Porta P1 / Rodada 2).

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- |
| Estude (aba principal) | Study | `Estudiar` | **não verificado** | Convenção de UI móvel em espanhol neutro (verbo no infinitivo, curto). |
| Perfil (aba secundária) | Profile | `Perfil` | **não verificado** | Idêntico em ES e AL. |
| Trilha | Path (ou Study Path) | `Ruta` (`Ruta de estudio`) | **não verificado** | Curto e neutro em ES e AL (evita `sendero` ou `camino` longos). |
| Unidade | Unit | `Unidad` | **não verificado** | 40 unidades (`Unidad 1` a `Unidad 40`). |
| Lição / Aula | Lesson | `Lección` | **não verificado** | Unifica "lição" e "aula" em `Lección` na UI e nas aulas. |
| Checkpoint / Ponto de verificação | Checkpoint | `Evaluación` (`Verificación de unidad`) | **não verificado** | Evita anglicismo *"checkpoint"* na interface do aluno. |
| Marco | Milestone | `Hito` | **não verificado** | Marcos de conclusão da rota. |
| Vidas | Hearts | `Vidas` (ou `Corazones`) | **não verificado** | A confirmar na P1: `Vidas` (espelhando pt-BR) vs. `Corazones` (espelhando en-US `Hearts`). Recomendado: **`Vidas`**. |
| Sequência | Streak | `Racha` | **não verificado** | Padrão consolidado em apps de estudo em espanhol (`Racha diaria`, `Protector de racha`). |
| Liga (semanal) | Weekly League (ou League) | `Liga semanal` (`Liga`) / `Clasificación` | **não verificado** | `Clasificación` para o placar do Game Center. |
| Revisão | Review | `Repaso` (`Repaso espaciado` / `Repasar errores`) | **não verificado** | `Repaso` é o termo educativo pan-hispânico para revisão de estudo (distingue-se de `revisión` técnica). |
| Praticar / Prática | Practice | `Practicar` / `Práctica` | **não verificado** | Pan-hispânico. |
| Meta diária | Daily Goal | `Meta diaria` | **não verificado** | Curto e neutro. |
| XP | XP | `XP` | **não verificado** | Inalterado (`+20 XP`). |
| Conquistas / Medalhas | Achievements / Badges | `Logros` / `Insignias` (`Medallas`) | **não verificado** | `Logros` é padrão iOS/Android em espanhol. |
| Decorações (do Pixel) | Decorations | `Decoraciones` | **não verificado** | Manter menção às **3 decoraciones exclusivas** na tela de assinatura. |
| Assinatura Ilimitada (`Radiant Ilimitado`) | `<US App Name> Unlimited` | `<Nombre de la app> Ilimitado` | **não verificado** (decisão em aberto) | Depende da decisão do dono sobre o nome do app em espanhol (`guia-de-estilo-es.md` § 1.2). |
| Amostra (30 min de vidas ilimitadas) | 30-Minute Preview | `Muestra de 30 minutos` (`Prueba de 30 min` — evitar `"Prueba gratuita"` com renovação automática) | **não verificado** | Usar **`Muestra de 30 minutos`** para deixar claro que não converte em cobrança automática. |
| Restaurar compras / Gerenciar assinatura | Restore Purchases / Manage Subscription | `Restaurar compras` / `Gestionar suscripción` (`Administrar suscripción`) | **não verificado** | `Gestionar` (ES/AL) e `Administrar` (AL); `Gestionar suscripción` segue a UI oficial da Apple em espanhol. |
| Ajustes | Settings | `Ajustes` | **não verificado** | Padrão iOS em espanhol (evita `Configuración` longa em abas). |
| Lembrete / Notificações | Study Reminder / Notifications | `Recordatorio de estudio` / `Notificaciones` | **não verificado** | Lembretes locais de estudo. |
| Backup (iCloud) | iCloud Backup | `Copia de seguridad en iCloud` | **não verificado** | Manter `iCloud` na grafia da Apple. |
| Efeitos sonoros / Vibração | Sound Effects / Haptics | `Efectos de sonido` / `Vibración` (`Respuesta háptica`) | **não verificado** | `Vibración` é mais claro que `háptica` para o público geral. |
| Créditos de imagens | Image Credits | `Créditos de imágenes` | **não verificado** | Mantém link visível nos Ajustes. |
| Dica / Explicação | Hint / Explanation | `Pista` / `Explicación` | **não verificado** | Neutro em ES e AL. |
| Continuar / Pular / Avançar | Continue / Skip / Next | `Continuar` / `Omitir` (`Saltar`) / `Siguiente` | **não verificado** | Preferir `Omitir` (padrão iOS/Android em espanhol). |
| Recuperação de vidas (`volta a cada X min`) | Refill (`refills every {minutes} min`) | `Se recarga cada {minutes} min` (`Recarga`) | **não verificado** | Verbo natural em apps de estudo em espanhol. |
| Sala de exame (`situações de sala`) | Imaging room (`scenarios from the imaging room`) | `Sala de imagen` (`situaciones de sala`) | **não verificado** | Alinhado à decisão `2026-12-17` (`imaging room`). |
| Avaliação / Avaliações | Assessment / Assessments | `Evaluación` / `Evaluaciones` | **não verificado** | Pan-hispânico. |
| Moldura Ouro (`moldura-ouro`) | Gold Frame | `Marco Dorado` | **não verificado** | Decoração exclusiva de assinatura. |
| Selo Cometa (`selo-cometa`) | Comet Badge | `Insignia Cometa` | **não verificado** | Decoração exclusiva de assinatura. |
| Cartão Dourado (`cartao-dourado`) | Gold Card | `Tarjeta Dorada` | **não verificado** | Decoração exclusiva de assinatura. |
| Lembretes de estudo (canal de notificação) | Study reminders | `Recordatorios de estudio` | **não verificado** | Nome do canal local de notificações. |
| Conta da Apple | Apple Account | `Cuenta de Apple` | **não verificado** | Terminologia atual da Apple em espanhol (substituiu "Apple ID"). |

---

### 5.8 Adendo `m01` e `m17`–`m24`

#### 5.8.1 Seis dúvidas da `m01`

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Técnico em radiologia / tecnólogo *(atualizado pela Decisão I3)* | `imaging professional` (`diagnostic imaging professional`) | `profesional de imagen` (`profesional de imagen diagnóstica`) | `m01` | Decisão I3 ([ADR 2026-12-19](../../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)); **não verificado** em norma única | Substitui títulos regionais (`TSID`, `tecnólogo médico`, `técnico radiólogo`). |
| Laudo médico / laudar | `radiology report` / `interpret the image` | `informe` (`informe radiológico`) / `emitir el informe` (`interpretar la imagen`) | `m01` | **OIEA-SSG46** (`2026-12-23`, 58×); **DPTM** (`2026-12-23`) | Evitar `reporte` (regional/anglicismo) e `laudo` (calque do português). |
| Pedido médico / solicitação de exame | `imaging order` (`exam order`) | `solicitud de examen` (`solicitud`) | `m01` | **OIEA-SSG46** (`2026-12-23`, 25×) | Ver § 3: neutro entre ES (`petición`/`solicitud`) e AL (`orden`/`solicitud`). |
| Prontuário | `medical record` (`patient chart`) | `historia clínica` (`registro`) | `m01` | **DPTM** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`, 4×) | Ver § 3: evita `expediente clínico` (regional MX). |
| Acompanhante | `companion` / `family member` | `acompañante` / `familiar` | `m01` | **OIEA-SSG46** (`2026-12-23`, 3×) | Pan-hispânico (`cuidador` em contexto de proteção radiológica do OIEA). |
| Unidade e nomes do elenco (`Profa. Lia`, `Caio`, `Duda`) | `unit`; `Pixel`, `Prof. Lia`, `Caio`, `Duda` | `unidad`; `Pixel`, `Profa. Lia` (`la profesora Lia`), `Caio`, `Duda`, `Sra. Marta`, `Sr. Jorge` | `m01` | **não verificado** | Convenção editorial do projeto (`guia-de-estilo-es.md` § 5). |

#### 5.8.2 Termos novos de `m17` — Segurança do paciente na sala

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Pulseira (de identificação) | `ID wristband` / `wristband` | `pulsera de identificación` (`pulsera`) | `m17` | **OMS-SegPac** (`2026-12-23`); **DPTM** (`2026-12-23`) | Ver § 3 (`pulsera` vs. `brazalete`). |
| Maca | `stretcher` | `camilla` | `m17` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Prancha de transferência | `transfer board` | `tabla de transferencia` | `m17` | **não verificado** | Expressão descritiva clara na Espanha e na AL (também `tabla deslizante`). |
| Grade lateral (da maca) | `side rail` / `stretcher rail` | `barandilla lateral` (`baranda lateral`) | `m17` | **DPTM** (`2026-12-23`) | `barandilla` (ES) / `baranda` (AL); adotar **`barandilla lateral`**. |
| Soro / Linha de soro / Acesso | `IV line` / `IV tubing` / `IV access` | `vía intravenosa (IV)` / `línea de infusión` / `acceso venoso` | `m17` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Manter sigla `IV`. |
| Sonda / Bolsa de sonda | `catheter` / `catheter bag` | `sonda` / `bolsa de drenaje` (`bolsa colectora`) | `m17` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Dreno | `drain` / `surgical drain` | `drenaje` (`drenaje quirúrgico`) | `m17` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Cadeira de rodas | `wheelchair` | `silla de ruedas` | `m17` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Apoio de queixo | `chin rest` | `apoyo para el mentón` (`mentonera`) | `m17` | **Bontrager-ES** (Referência editorial) | `apoyo para el mentón` é transparente em toda a região. |
| Suporte de tórax / Apoio do receptor vertical | `upright chest board` / `upright receptor handgrip` | `soporte de tórax` (`estativo vertical`) / `soporte del receptor vertical` | `m17` | **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Manopla do tubo | `x-ray tube handle` | `asa del tubo de rayos X` (`empuñadura del tubo`) | `m17` | **não verificado** | Superfície de alto contato do operador. |
| Teclado do comando | `control console keyboard` | `teclado de la consola de control` | `m17` | **não verificado** | Superfície de alto contato do operador. |
| Tempo de ação (desinfetante) | `contact time` | `tiempo de contacto` | `m17` | **OMS-SegPac** (`2026-12-23`) | Tempo úmido mínimo de ação do desinfetante. |
| Desinfecção | `disinfection` | `desinfección` | `m17` | **OMS-SegPac** (`2026-12-23`); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Sala de comando / Interfone | `control room` / `intercom` | `sala de control` / `intercomunicador` | `m17` | **OIEA-SSG46** (`2026-12-23`) | Pan-hispânico. |
| Carrinho de emergência | `crash cart` | `carro de emergencias` (`carro de paro`) | `m17` | **DPTM** (`2026-12-23`) | `carro de paradas` (ES) / `carro de paro` (AL); **`carro de emergencias`** é neutro em ambos. |
| Saída de oxigênio | `oxygen outlet` | `toma de oxígeno` | `m17` | **não verificado** | Ponto de parede de gás medicinal na sala. |
| Botão de chamada | `call button` | `botón de llamada` (`timbre de llamada`) | `m17` | **não verificado** | Acionador de emergência na sala ou na RM. |
| Convulsão / Palidez / Falta de ar | `seizure` / `pallor` / `shortness of breath` | `convulsión` / `palidez` / `falta de aire` (`disnea`) | `m17` | **DPTM** (`2026-12-23`) | `falta de aire` em linguagem acessível; `disnea` em contexto técnico. |

#### 5.8.3 Termos novos de `m18` e `m24` — Esqueleto, articulações, marcos e membro inferior/pelve/coluna

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Esqueleto apendicular | `appendicular skeleton` | `esqueleto apendicular` | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Par de `esqueleto axial`. |
| Cintura escapular / Cintura pélvica | `pectoral girdle` / `pelvic girdle` | `cintura escapular` / `cintura pélvica` | `m18` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Osso do quadril | `hip bone` (`coxal bone`) | `hueso coxal` (`hueso de la cadera`) | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Fusão de ilion, isquion e pubis. |
| Cóccix | `coccyx` | `cóccix` (`coxis`) | `m18`, `m24` | **DPTM** (`2026-12-23`) | Preferir `cóccix` (forma anatômica principal no DPTM). |
| Medial / Distal | `medial` / `distal` | `medial` / `distal` | `m18` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Termos direcionais padrão. |
| Osso longo / curto / plano / irregular / sesamoide | `long` / `short` / `flat` / `irregular` / `sesamoid bone` | `hueso largo` / `corto` / `plano` / `irregular` / `sesamoideo` | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `hueso sesamoideo` em espanhol. |
| Diáfise / Epífise (proximal / distal) | `diaphysis` (`shaft`) / `epiphysis` (`proximal` / `distal`) | `diáfisis` / `epífisis` (`proximal` / `distal`) | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Cavidade medular / Osso esponjoso | `medullary cavity` / `spongy bone` | `cavidad medular` / `hueso esponjoso` | `m18` | **DPTM** (`2026-12-23`) | Sinônimo: `hueso trabecular`. |
| Cartilagem articular | `articular cartilage` | `cartílago articular` | `m18` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Placa de crescimento / Linha epifisial | `growth plate` (`epiphyseal plate`) / `epiphyseal line` | `placa de crecimiento` (`placa epifisaria`) / `línea epifisaria` | `m18` | **DPTM** (`2026-12-23`) | Adjetivo em espanhol: `epifisaria`. |
| Curva sacrococcígea | `sacrococcygeal curve` | `curvatura sacrococcígea` | `m18` | **DPTM** (`2026-12-23`) | Curvatura primária da coluna. |
| Articulação fibrosa / cartilagínea / sinovial | `fibrous` / `cartilaginous` / `synovial joint` | `articulación fibrosa` / `cartilaginosa` / `sinovial` | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Articulação bola e soquete / em dobradiça | `ball-and-socket joint` / `hinge joint` | `articulación esferoidea` (`enartrosis`) / `articulación en bisagra` (`gínglimo`) | `m24` | **DPTM** (`2026-12-23`) | Usar `en bisagra` / `esferoidea` (com explicação didática se necessário). |
| Sutura (do crânio) | `skull suture` (`cranial suture`) | `sutura craneal` (`sutura del cráneo`) | `m18` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Disco intervertebral | `intervertebral disc` | `disco intervertebral` | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Cápsula articular / Cavidade articular | `articular capsule` / `joint cavity` | `cápsula articular` / `cavidad articular` | `m18` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Membrana sinovial / Líquido sinovial | `synovial membrane` / `synovial fluid` | `membrana sinovial` / `líquido sinovial` | `m18` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Ligamento / Tendão | `ligament` / `tendon` | `ligamento` / `tendón` | `m18`, `m24` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Flexão / Extensão / Abdução / Adução | `flexion` / `extension` / `abduction` / `adduction` | `flexión` / `extensión` / `abducción` / `aducción` | `m18` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Marcos de superfície | `surface landmarks` (`topographic landmarks`) | `referencias anatómicas de superficie` (`reparos anatómicos`) | `m18` | **Bontrager-ES** (Referência editorial) | `reparos anatómicos` é muito usado na AL; `referencias anatómicas de superficie` é claro em ES e AL. |
| Margem costal (inferior) | `costal margin` (`inferior costal margin`) | `borde costal` (`margen costal inferior`) | `m18` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Espinha ilíaca ântero-superior | `anterior superior iliac spine` | `espina ilíaca anterosuperior` | `m18` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Grafada junta sem hífen em espanhol (RAE/DPTM). |
| Trocânter maior / Trocânter menor | `greater trochanter` / `lesser trochanter` | `trocánter mayor` / `trocánter menor` | `m18`, `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Tálus / Navicular / Cuboide / Cuneiformes | `talus` / `navicular` / `cuboid` / `cuneiforms` | `astrágalo` (`talus`) / `navicular` (`escafoides del pie`) / `cuboides` / `cuneiformes` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em espanhol clínico, `astrágalo` e `cuboides` (com `-s`) são padrão no DPTM. |
| Hálux | `great toe` (`hallux`) | `primer dedo del pie` (`hallux` / `dedo gordo`) | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Usar `primer dedo del pie` (claro e técnico). |
| Maléolo (`maléolo medial` / `lateral`) | `malleolus` (`medial` / `lateral malleolus`) | `maléolo` (`maléolo medial` / `lateral`) | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Côndilo (`medial` / `lateral`) / Sulco patelar | `condyle` / `patellar groove` | `cóndilo` (`medial` / `lateral`) / `surco troclear` (`surco rotuliano`) | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Eminência intercondilar / Fossa intercondilar | `intercondylar eminence` / `intercondylar fossa` | `eminencia intercondílea` / `fosa intercondílea` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em espanhol: `intercondílea`. |
| Tuberosidade da tíbia / Cabeça da fíbula | `tibial tuberosity` / `fibular head` | `tuberosidad tibial` / `cabeza del peroné` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado a `peroné` (§ 3). |
| Cabeça do fêmur / Colo do fêmur / Acetábulo | `femoral head` / `femoral neck` / `acetabulum` | `cabeza femoral` / `cuello femoral` / `acetábulo` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Ílio / Ísquio / Forame obturado | `ilium` / `ischium` / `obturator foramen` | `ilion` / `isquion` / `agujero obturador` (`foramen obturador`) | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `ilion` e `isquion` sem tilde (RAE/DPTM). |
| Articulação sacroilíaca | `sacroiliac joint` (`SI joint`) | `articulación sacroilíaca` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Corpo vertebral / Arco vertebral / Pedículo / Lâmina | `vertebral body` / `vertebral arch` / `pedicle` / `lamina` | `cuerpo vertebral` / `arco vertebral` / `pedículo` / `lámina` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Forame vertebral / Forame transverso / Processo transverso / Faceta costal | `vertebral foramen` / `transverse foramen` / `transverse process` / `rib facet` | `agujero vertebral` (`foramen vertebral`) / `agujero transverso` / `apófisis transversa` / `carilla costal` | `m24` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado a `apófisis` (§ 5.5). |

#### 5.8.4 Termos novos de `m19` — Eletricidade, tubo de raios X e gerador

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Retificador / Retificação (de onda completa) | `rectifier` / `full-wave rectification` | `rectificador` / `rectificación de onda completa` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Ponte de diodos | `diode bridge` | `puente de diodos` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Ondulação (da tensão) | `voltage ripple` | `rizado de tensión` (`ondulación de tensión`) | `m19` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | `rizado` é o termo físico-técnico padrão em espanhol para *ripple*. |
| Gerador de alta frequência | `high-frequency generator` | `generador de alta frecuencia` | `m19` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Transformador de alta tensão / do filamento | `high-voltage transformer` / `filament transformer` | `transformador de alta tensión` / `transformador del filamento` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Espira / Razão de espiras | `turns` / `turns ratio` | `espira` (`espiras`) / `relación de transformación` (`relación de espiras`) | `m19` | **Bushong-ES** (Referência editorial) | `espiras` para voltas; `devanados` para enrolamentos. |
| Rede elétrica | `line power` | `red eléctrica` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Emissão termiônica / Tungstênio | `thermionic emission` / `tungsten` | `emisión termoiónica` / `tungsteno` (`wolframio`) | `m19` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | `tungsteno` é entendido na Espanha e na AL (na Espanha usa-se também `wolframio`; adotar **`tungsteno`** por neutralidade pan-hispânica). |
| Ampola de vidro / Janela de saída | `glass envelope` / `exit window` | `ampolla de vidrio` (`envoltura de vidrio`) / `ventana de salida` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Ânodo giratório / Pista (do ânodo) | `rotating anode` / `focal track` | `ánodo giratorio` / `pista focal` (`pista del ánodo`) | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Espectro (de raios X) / Energia média | `x-ray spectrum` / `average energy` | `espectro de rayos X` / `energía media` | `m19` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Radiação de freamento / Radiação característica | `bremsstrahlung (braking radiation)` / `characteristic radiation` | `radiación de frenado` (`bremsstrahlung`) / `radiación característica` | `m19` | **OIEA-SSG46** (`2026-12-23`, 4×); **Bushong-ES** (Referência editorial) | Confirmado em `OIEA-SSG46` (`radiación de frenado`). |
| Arco (aviso de arco) / Aquecimento do tubo | `arcing` / `tube warm-up` | `arco eléctrico` (`alerta de arco`) / `calentamiento del tubo` | `m19` | **Bushong-ES** (Referência editorial) | Pan-hispânico. |

#### 5.8.5 Termos novos de `m20` — Sistemas do corpo em funcionamento

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Expiração / Expiração tranquila | `expiration` / `quiet expiration` | `espiración` / `espiración tranquila` | `m20` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em espanhol médico, exalar ar é **`espiración`** (com `s`, diferente de `expiración`). |
| Comando de respiração | `breathing instructions` | `instrucciones de respiración` (`indicación respiratoria`) | `m20` | **Bontrager-ES** (Referência editorial) | Alinhado à decisão 5.11 (`breathing instructions`). |
| Oxigênio / Dióxido de carbono | `oxygen` / `carbon dioxide` | `oxígeno` / `dióxido de carbono` | `m20` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Sistema respiratório / cardiovascular / digestório / urinário / esquelético | `respiratory` / `cardiovascular` / `digestive` / `urinary` / `skeletal system` | `sistema respiratorio` / `cardiovascular` / `digestivo` / `urinario` / `esquelético` | `m20` | **DPTM** (`2026-12-23`) | `sistema digestivo` (ou `aparato digestivo`; `sistema` uniformiza os cinco). |
| Átrio / Ventrículo / Artéria pulmonar | `atrium` / `ventricle` / `pulmonary artery` | `aurícula` (`atrio`) / `ventrículo` / `arteria pulmonar` | `m20` | **DPTM** (`2026-12-23`) | `aurícula` é o termo predominante em espanhol clínico (DPTM). |
| Circulação pulmonar / Circulação sistêmica | `pulmonary circulation` / `systemic circulation` | `circulación pulmonar` / `circulación sistémica` | `m20` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Peristaltismo / Alças do intestino | `peristalsis` / `bowel loops` | `peristaltismo` / `asas intestinales` | `m20` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Intestino grosso / Ânus / Fezes / Bile / Enzimas digestivas | `large intestine` / `anus` / `stool` / `bile` / `digestive enzymes` | `intestino grueso` / `ano` / `heces` / `bilis` / `enzimas digestivas` | `m20` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Ureter / Uretra / Urina | `ureter` / `urethra` / `urine` | `uréter` / `uretra` / `orina` | `m20` | **DPTM** (`2026-12-23`) | `uréter` com tilde no `e` (RAE/DPTM). |
| Sistema nervoso central / periférico | `central nervous system` / `peripheral nervous system` | `sistema nervioso central` / `sistema nervioso periférico` | `m20` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Nervo sensorial / Nervo motor / Sinal nervoso | `sensory nerve` / `motor nerve` / `nerve signal` | `nervio sensitivo` (`sensorial`) / `nervio motor` / `señal nerviosa` | `m20` | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Hormônio / Glândula / Célula-alvo | `hormone` / `gland` / `target cell` | `hormona` / `glándula` / `célula diana` | `m20` | **DPTM** (`2026-12-23`) | `célula diana` (ou `célula blanco`; `célula diana` é a forma principal do DPTM). |
| Jejum | `fasting` | `ayuno` | `m20` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Pan-hispânico. |

#### 5.8.6 Termos novos de `m21` — Radiobiologia e dosimetria

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Ação direta / Ação indireta | `direct action` / `indirect action` | `acción directa` / `acción indirecta` | `m21` | **Bushong-ES** (Referência editorial) | Vias de dano ao ADN. |
| Radical livre | `free radical` | `radical libre` | `m21` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Quebra simples / Quebra dupla (do DNA) / Reparo celular | `single-strand break` / `double-strand break` / `DNA repair` | `rotura de cadena simple` / `rotura de doble cadena` / `reparación del ADN` | `m21` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Efeito hereditário / Dose limiar | `hereditary effect` / `threshold dose` | `efecto hereditario` / `dosis umbral` | `m21` | **OIEA-GSR3** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Gray (`Gy`) / Sievert (`Sv`) / Becquerel (`Bq`) | `gray (Gy)` / `sievert (Sv)` / `becquerel (Bq)` | `gray (Gy)` / `sievert (Sv)` / `becquerel (Bq)` (`becquerelio`) | `m21` | **BIPM-SI** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Símbolos SI inalterados (`Gy`, `Sv`, `Bq`). |
| Fator de ponderação da radiação / do tecido | `radiation weighting factor` / `tissue weighting factor` | `factor de ponderación de la radiación` / `factor de ponderación tisular` | `m21` | **OIEA-GSR3** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Pan-hispânico. |
| Partícula alfa / Atividade (da fonte) | `alpha particle` / `source activity` | `partícula alfa` / `actividad de la fuente` | `m21` | **OIEA-GSR3** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Unidade SI: `Bq`. |
| Dosímetro de tronco / de anel / junto ao olho / de referência | `torso dosimeter` / `ring dosimeter` / `eye dosimeter` / `control dosimeter` | `dosímetro de cuerpo entero` (`de tórax`) / `dosímetro de anillo` / `dosímetro de cristalino` / `dosímetro de control` | `m21` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Cristalino | `eye lens` | `cristalino` | `m21` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (`dosis equivalentes en el cristalino`). |
| Radiação de fundo | `background radiation` | `radiación de fondo` | `m21` | **OIEA-GSR3** (`2026-12-23`); **OMS-Rad** (`2026-12-23`) | Pan-hispânico. |
| Lei do inverso do quadrado / Fonte pontual | `inverse-square law` / `point source` | `ley del inverso del cuadrado` / `fuente puntual` | `m21` | **Bushong-ES** (Referência editorial) | Exceção física permitida na guarda de neutralidade. |
| Responsável pela proteção radiológica | `radiation safety officer (RSO)` | `responsable de protección radiológica` (`oficial de protección radiológica`) | `m21` | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | `responsable de protección radiológica` evita siglas locais. |
| Registro de dose ocupacional | `occupational dose log` (`dose report`) | `registro de dosis ocupacional` | `m21` | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Pan-hispânico. |

#### 5.8.7 Termos novos de `m22` e `m23` — Processamento, exibição, informática e leitura crítica/rejeitadas

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Histograma / Valores de interesse (`VOI`) | `histogram` / `values of interest (VOI)` | `histograma` / `valores de interés (VOI)` | `m22` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Tabela de conversão (`LUT`) / Curva de conversão | `lookup table (LUT)` / `conversion curve` | `tabla de consulta (LUT)` / `curva de conversión` | `m22` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Manter sigla `LUT`. |
| Radiação direta / Área colimada / Placa de imagem | `direct radiation` / `collimated area` / `imaging plate (IP)` | `radiación directa` / `zona colimada` / `placa de imagen` (`placa de fósforo fotoestimulable`) | `m22` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Em radiografia computarizada (CR). |
| Realce de borda / Suavização / Nitidez | `edge enhancement` / `smoothing` / `sharpness` | `realce de bordes` / `suavizado` / `nitidez` | `m22`, `m23` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico. |
| Matriz / Campo de visão (`FOV`) / Profundidade de bits | `matrix` / `field of view (FOV)` / `bit depth` | `matriz` / `campo de visión (FOV)` / `profundidad de bits` | `m22` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Manter sigla `FOV`. |
| Padrão de teste / Degraus de cinza / Luz ambiente / Reflexo / Calibração | `test pattern` / `grayscale steps` / `ambient light` / `glare` / `display calibration` | `patrón de prueba` / `escala de grises` (`escalones de gris`) / `luz ambiental` / `reflejo` / `calibración del monitor` | `m22` | **SEFM-PECCRD** (`2026-12-23`) | Avaliação visual de monitores diagnósticos. |
| Lista de trabalho (`Modality Worklist`) / Cabeçalho DICOM / Número de acesso | `Modality Worklist` (`worklist`) / `DICOM header` / `accession number` | `lista de trabajo (Modality Worklist)` / `encabezado DICOM` / `número de acceso` | `m22` | **SEFM-PECCRD** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Integração RIS–modalidade–PACS. |
| `RIS` / Estação de visualização | `RIS` / `viewing workstation` | `RIS` (`sistema de información radiológica`) / `estación de visualización` | `m22` | **SEFM-PECCRD** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Ver § 3: evita `ordenador`/`computadora`. |
| Compressão sem perda / com perda / Taxa de compressão | `lossless compression` / `lossy compression` / `compression ratio` | `compresión sin pérdida` / `compresión con pérdida` / `tasa de compresión` | `m22` | **Bushong-ES** (Referência editorial) | Armazenamento e transmissão em PACS. |
| Texto gravado na imagem | `burned-in text` | `texto incrustado en la imagen` | `m22` | **não verificado** | Equivalente descritivo claro para `burned-in annotation` (DICOM PS3.15). |
| Parada do sistema / Rotina de contingência | `system downtime` / `written downtime procedure` | `caída del sistema` (`indisponibilidad del sistema`) / `procedimiento escrito de contingencia` | `m22` | **não verificado** | Procedimento local quando RIS/PACS ficam indisponíveis. |
| Acertar registros / Unir estudos | `reconcile records` / `merge studies` | `conciliar registros` / `fusionar estudios` | `m22` | **não verificado** | Ações administrativas de PACS/RIS. |
| Linha morta / Corte de grade / Imagem residual | `dead pixel line` / `grid cutoff` / `ghost image` | `línea de píxeles muertos` / `corte de rejilla` / `imagen fantasma` (`imagen residual`) | `m23` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Alinhado a `rejilla` (§ 3). |
| Granulado | `graininess` (`quantum noise`) | `aspecto granulado` (`ruido cuántico`) | `m23` | **Bushong-ES** (Referência editorial) | Sinal visual de subexposição. |
| Campo pulmonar / Ápice pulmonar / Cúpula do diafragma | `lung field` / `lung apex` / `dome of the diaphragm` | `campo pulmonar` / `vértice pulmonar` (`ápice pulmonar`) / `cúpula diafragmática` | `m23` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Margem clara (da colimação) / Recorte eletrônico | `bright collimation margin` / `electronic cropping` | `borde claro de colimación` / `recorte electrónico` (`colimación electrónica`) | `m23` | **Bushong-ES** (Referência editorial); **Bontrager-ES** (Referência editorial) | Diferencia colimação física de mascaramento pós-aquisição. |
| Análise de rejeitadas / Lista de rejeitadas | `reject analysis` / `reject log` | `análisis de imágenes rechazadas` / `registro de imágenes rechazadas` | `m23` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Melhoria contínua em radiografia digital. |
| Objeto externo / Eletrodo | `external object` / `electrode` | `objeto externo` / `electrodo` | `m23` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Objetos removíveis vs. dispositivos médicos aderidos ao paciente. |

---

### 5.9 Adendo `m02`–`m09` e `m25`–`m32`

#### 5.9.1 Termos de `m02`–`m09`

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Posição de referência | `anatomical position` | `posición anatómica` | `m02` (`m02-01`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado à forma unificada `anatomical` (§ 5.11). |
| Vista de frente, de costas | `view from the front`, `view from behind` | `vista frontal` (`de frente`), `vista posterior` (`de espaldas`) | `m02` (`m02-01`, `m02-06`) | **Bontrager-ES** (Referência editorial) | Orientação em diagramas. |
| Plano mediano | `midsagittal plane` | `plano sagital medio` (`plano mediano`) | `m02` (`m02-03`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Equivalente a `plano sagital mediano` (§ 5.1). |
| Cavidade craniana, torácica, abdominopélvica | `cranial cavity`, `thoracic cavity`, `abdominopelvic cavity` | `cavidad craneal`, `cavidad torácica`, `cavidad abdominopélvica` | `m02` (`m02-04`) | **DPTM** (`2026-12-23`) | Grandes cavidades corporais. |
| Quadrantes do abdome | `right upper`, `left upper`, `right lower`, `left lower quadrant` | `cuadrante superior derecho`, `superior izquierdo`, `inferior derecho`, `inferior izquierdo` | `m02` (`m02-05`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Divisão abdominal em quatro quadrantes. |
| Grandeza, ordem de grandeza, inclinação | `physical quantity`, `order of magnitude`, `slope` | `magnitud física`, `orden de magnitud`, `pendiente` | `m03` (`m03-01`, `m03-02`) | **BIPM-SI** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `magnitud física` é o termo oficial do SI em espanhol. |
| Inverso do quadrado | `inverse-square law` | `ley del inverso del cuadrado` | `m03` (`m03-02`, `m03-06`) | **Bushong-ES** (Referência editorial) | Convergente com `m21` (§ 5.8.6). |
| Número de massa, nível fundamental, elétron-volt | `mass number`, `ground state`, `electronvolt` | `número másico`, `estado fundamental`, `electronvoltio` (`eV`) | `m03` (`m03-03`) | **Bushong-ES** (Referência editorial); **BIPM-SI** (`2026-12-23`) | Símbolo SI: `eV`, `keV`, `MeV`. |
| Onda mecânica, comprimento de onda, crista | `mechanical wave`, `wavelength`, `crest` | `onda mecánica`, `longitud de onda`, `cresta` | `m03` (`m03-04`) | **Bushong-ES** (Referência editorial) | Fundamentos de ondas. |
| Espiras, enrolamento primário e secundário | `turns`, `primary and secondary windings` | `espiras`, `devanado primario y secundario` | `m03` (`m03-05`) | **Bushong-ES** (Referência editorial) | Alinhado a `m19` (§ 5.8.4) e § 5.11. |
| Tensão no painel radiográfico, tensão em exemplos de potencial | `kVp` no painel, `kV` nos exemplos físicos | `kVp` (ajuste em radiografia), `kV` (TC e potencial físico) | `m03` (`m03-05`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Alinhado à § 5.11. |
| Malha de leitura | `readout array` | `matriz de lectura` | `m04` (`m04-01`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Detector digital. |
| Radiação de freamento | `bremsstrahlung (braking radiation)` | `radiación de frenado` (`bremsstrahlung`) | `m04` (`m04-02`) | **OIEA-SSG46** (`2026-12-23`, 4×); **Bushong-ES** (Referência editorial) | Alinhado a `m19` (§ 5.8.4). |
| Dosímetro padrão, responsável pela proteção radiológica | `control dosimeter`, `radiation safety officer` | `dosímetro de control`, `responsable de protección radiológica` | `m04` (`m04-05`) | **OIEA-SSG46** (`2026-12-23`) | Convergente com `m21` (§ 5.8.6). |
| Justificação, limitação de dose | `justification`, `dose limitation` | `justificación`, `limitación de dosis` | `m04` (`m04-05`) | **OIEA-GSR3** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Princípios fundamentais da proteção radiológica. |
| Placa de fósforo da CR, sinal residual | `imaging plate (IP)` / `photostimulable phosphor plate`, `residual signal` | `placa de fósforo fotoestimulable` (`placa de imagen`), `señal residual` | `m05` (`m05-01`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Alinhado à § 5.11 (`imagen fantasma` vs. `señal residual`). |
| Profundidade de bits | `bit depth` | `profundidad de bits` | `m05` (`m05-02`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Convergente com `m22`. |
| Tabela de conversão, imagem para processamento, imagem para apresentação | `lookup table`, `image for processing`, `image for presentation` | `tabla de consulta (LUT)`, `imagen para procesamiento`, `imagen para presentación` | `m05` (`m05-04`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Termos DICOM/SEFM para imagem digital. |
| Número de acesso, lista de trabalho, identificador único da instância | `accession number`, `Modality Worklist`, `unique instance identifier` | `número de acceso`, `lista de trabajo (Modality Worklist)`, `identificador único de instancia` | `m05` (`m05-05`) | **SEFM-PECCRD** (`2026-12-23`) | Alinhado à § 5.11 (`lista de trabajo`). |
| Moiré, região útil da imagem | `moire interference pattern`, `relevant image region` | `patrón de interferencia moiré`, `región útil de la imagen` | `m05` (`m05-06`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Artefato de grade em radiografia digital. |
| Distância foco-detector | `source-to-image-receptor distance (SID)` | `distancia foco-receptor de imagen (DFRI)` | `m06` (`m06-01`) | **Bontrager-ES** (Referência editorial) | Alinhado à § 5.2 (`DFRI`). |
| Feixe reto, ficha | `beam perpendicular to the detector`, `positioning guide` | `haz perpendicular al detector`, `guía de posicionamiento` | `m06` (`m06-02`) | **Bontrager-ES** (Referência editorial) | Linguagem didática de alinhamento. |
| Tabela de técnica | `technique chart` | `tabla de técnicas` (`tabla de factores técnicos`) | `m06` (`m06-03`) | **Bushong-ES** (Referência editorial); **Bontrager-ES** (Referência editorial) | Fatores técnicos por espessura/região. |
| Análise de rejeição | `reject analysis` | `análisis de imágenes rechazadas` | `m06` (`m06-05`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Alinhado a `m23` (§ 5.8.7). |
| Aceitar com ressalva | `accept with limitations` | `aceptar con reservas` (`aceptar con limitaciones`) | `m06` (`m06-06`) | **não verificado** | Critério didático próprio do currículo. |
| Olécrano, estiloide do rádio, epicôndilo medial, tubérculo maior, escafoide | `olecranon`, `radial styloid process`, `medial epicondyle`, `greater tubercle`, `scaphoid` | `olécranon`, `apófisis estiloides del radio`, `epicóndilo medial`, `tubérculo mayor`, `escafoides` | `m07` (`m07-01`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos ósseos do membro superior. |
| Incidência em Y, manúbrio, acrômio, processo coracoide, cavidade glenoidal | `scapular Y projection`, `manubrium`, `acromion`, `coracoid process`, `glenoid cavity` | `proyección en Y escapular`, `manubrio`, `acromion`, `apófisis coracoides`, `cavidad glenoidea` | `m07` (`m07-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Ombro e cintura escapular. |
| Articulações esternoclavicular, acromioclavicular e glenoumeral | `sternoclavicular`, `acromioclavicular`, and `glenohumeral joint` | `articulación esternoclavicular`, `acromioclavicular` y `glenohumeral` | `m07` (`m07-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Articulações do ombro. |
| Encaixe do tornozelo, maléolos, tálus, tuberosidade da tíbia, côndilos e trocanter maior | `AP ankle mortise`, `malleoli`, `talus`, `tibial tuberosity`, `femoral condyles`, `greater trochanter` | `mortaja del tobillo` (`proyección AP de mortaja`), `maléolos`, `astrágalo`, `tuberosidad tibial`, `cóndilos femorales`, `trocánter mayor` | `m07` (`m07-03`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Convergente com `m18`/`m24`. |
| Acetábulo, forames obturados, asas dos ílios, espinha ilíaca anterossuperior | `acetabulum`, `obturator foramina`, `iliac wings`, `anterior superior iliac spine` | `acetábulo`, `agujeros obturadores`, `alas ilíacas`, `espina ilíaca anterosuperior` | `m07` (`m07-04`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Convergente com `m18`/`m24`. |
| Dente do áxis, túberes isquiáticos, transição C7-T1 | `dens of the axis`, `ischial tuberosities`, `C7-T1 junction` | `apófisis odontoides` (`diente del axis`), `tuberosidades isquiáticas`, `unión C7-T1` (`transición cervicotorácica`) | `m07` (`m07-05`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos de coluna cervical e pelve. |
| Perfil com raio horizontal, pronto atendimento | `horizontal-beam lateral`, `emergency department` | `proyección lateral con rayo horizontal`, `servicio de urgencias` | `m07` (`m07-06`) | **Bontrager-ES** (Referência editorial); **OMS-SegPac** (`2026-12-23`) | Ver § 3 (`servicio de urgencias`). |
| Campos pulmonares, ápices, seios costofrênicos | `lung fields`, `lung apices`, `costophrenic angles` | `campos pulmonares`, `vértices pulmonares`, `ángulos costofrénicos` (`senos costofrénicos`) | `m08` (`m08-01`, `m08-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Critérios de radiografia de tórax. |
| Extremidades mediais das clavículas, costelas posteriores | `medial ends of the clavicles`, `posterior ribs` | `extremos mediales de las clavículas`, `costillas posteriores` | `m08` (`m08-02`) | **Bontrager-ES** (Referência editorial) | Critérios de rotação e inspiração. |
| Sombra do coração, sombra do mediastino | `heart shadow`, `mediastinal shadow` | `silueta cardíaca`, `silueta mediastínica` | `m08` (`m08-02`, `m08-05`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `silueta cardíaca` é a forma radiológica padrão em espanhol. |
| Ramos inferiores do púbis, cavidade abdominopélvica | `inferior pubic rami`, `abdominopelvic cavity` | `ramas inferiores del pubis`, `cavidad abdominopélvica` | `m08` (`m08-03`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Limites de cobertura abdominal/pélvica. |
| Násio, meato acústico externo | `nasion`, `external acoustic meatus` | `nasión`, `conducto auditivo externo` (`meato acústico externo`) | `m08` (`m08-04`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos cranianos. |
| Articulações temporomandibulares, canto externo do olho | `temporomandibular joints`, `outer canthus` | `articulaciones temporomandibulares`, `canto externo del ojo` | `m08` (`m08-04`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Convergente com `m25`. |
| Comando de respiração | `breathing instructions` | `instrucciones de respiración` | `m08` (`m08-01`, `m08-05`) | **Bontrager-ES** (Referência editorial) | Unificado com `m20` (§ 5.8.5). |
| Jejum, via de administração, questionário de triagem | `fasting`, `route`, `screening questionnaire` | `ayuno`, `vía de administración`, `cuestionario de seguridad` (`cuestionario previo`) | `m09` (`m09-01`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Evita divisor ES (`cribado`) vs. AL (`tamizaje`). |
| Justificar o exame, médico responsável, médico do serviço de radiologia | `justify the exam`, `responsible physician`, `radiology physician` | `justificar el examen`, `médico responsable`, `médico radiólogo` | `m09` (`m09-02`) | **OIEA-SSG46** (`2026-12-23`) | Papéis clínicos em contraste e justificação. |
| Microbolhas, via oral, retal ou pela veia, aspirar o contraste na seringa, acesso | `microbubbles`, `by mouth, rectally, or IV`, `draw up the contrast`, `IV access` | `microburbujas`, `por vía oral, rectal o intravenosa`, `cargar el contraste en la jeringa`, `acceso venoso` | `m09` (`m09-02`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Unificado com `m17` (§ 5.8.2). |
| Reação anterior ao mesmo tipo de contraste, hemodiálise, bombinha, chiado, alergia a frutos do mar | `prior reaction to the same class of contrast`, `hemodialysis`, `inhaler`, `wheezing`, `seafood allergy` | `reacción previa al mismo tipo de contraste`, `hemodiálisis`, `inhalador`, `sibilancias`, `alergia a los mariscos` | `m09` (`m09-03`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Triagem de fatores de risco de contraste. |
| Local do acesso, gosto metálico, tempo de observação, orientações de saída, reações com risco de vida | `IV site`, `metallic taste`, `observation period`, `discharge instructions`, `life-threatening reactions` | `sitio de punción` (`lugar del acceso venoso`), `sabor metálico`, `periodo de observación`, `indicaciones al alta`, `reacciones potencialmente mortales` | `m09` (`m09-04`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Monitorização pós-contraste. |
| Intercorrência, placas, rouquidão, aperto na garganta | `possible contrast reaction`, `raised skin patches`, `hoarseness`, `throat tightness` | `posible reacción al contraste`, `ronchas` (`habones`), `ronquera`, `opresión en la garganta` | `m09` (`m09-05`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `ronchas` é entendido na Espanha e na AL em linguagem acessível. |
| Choque alérgico grave, fluxo de segurança do paciente | `anaphylactic shock`, `patient safety reporting process` | `choque anafiláctico` (`shock anafiláctico`), `proceso de notificación de seguridad del paciente` | `m09` (`m09-05`) | **DPTM** (`2026-12-23`); **OMS-SegPac** (`2026-12-23`) | `choque anafiláctico` é a forma vernácula preferida pelo DPTM. |
| Extravasamento, alarme de pressão, consentimento livre e esclarecido, termo de consentimento | `extravasation`, `pressure alarm`, `freely given informed consent`, `consent form` | `extravasación`, `alarma de presión`, `consentimiento libre e informado`, `formulario de consentimiento` | `m09` (`m09-06`) | **DPTM** (`2026-12-23`); **AMM-Lisboa** (`2026-12-23`) | Injetora de contraste e consentimento. |
| Baixa visão, texto ampliado, intérprete de língua de sinais | `low vision`, `large print`, `sign language interpreter` | `baja visión`, `letra grande` (`texto ampliado`), `intérprete de lengua de señas` (`lengua de signos`) | `m09` (`m09-06`) | **OMS-SegPac** (`2026-12-23`) | `lengua de signos` (ES) / `lengua de señas` (AL); adotar **`lengua de señas`** (maioria hispanofalante, compreendida na Espanha). |

#### 5.9.2 Termos novos de `m25` a `m32`

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Frontal / Parietal / Temporal / Occipital / Esfenoide / Etmoide | `frontal` / `parietal` / `temporal` / `occipital` / `sphenoid` / `ethmoid bone` | `hueso frontal` / `parietal` / `temporal` / `occipital` / `esfenoides` / `etmoides` | `m25` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Em espanhol: `esfenoides` e `etmoides` com `-s`. |
| Asa maior (do esfenoide) / Maxila / Zigomático / Ramo da mandíbula | `greater wing` / `maxilla` / `zygomatic bone` / `mandibular ramus` | `ala mayor del esfenoides` / `maxilar` / `hueso cigomático` / `rama mandibular` | `m25` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | `cigomático` com `c` em espanhol. |
| Órbita / Teto da órbita / Margem inferior da órbita | `orbit` / `orbital roof` / `inferior orbital margin` | `órbita` / `techo de la órbita` / `borde orbitario inferior` | `m25` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos cranianos. |
| Linha orbitomeatal (`OML`) / Linha infraorbitomeatal (`IOML`) / Linha interpupilar (`IPL`) | `orbitomeatal line (OML)` / `infraorbitomeatal line (IOML)` / `interpupillary line (IPL)` | `línea orbitomeatal (LOM)` / `línea infraorbitomeatal (LIOM)` / `línea interpupilar (LIP)` | `m25` | **Bontrager-ES** (Referência editorial); **Merrill-ES** (Referência editorial) | Converter siglas: `OML` → `LOM`, `IOML` → `LIOM`, `IPL` → `LIP`. |
| Canto externo do olho (termo técnico craniano) | `outer canthus` | `canto externo del ojo` | `m25` | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Unificado com `m08-04`. |
| Inclinação (da cabeça) / Sobreposição | `tilt` / `superimposition` | `inclinación` (`inclinación de la cabeza`) / `superposición` | `m25` | **Bontrager-ES** (Referência editorial) | Critérios de alinhamento em perfil de crânio. |
| Seio frontal / etmoidal / maxilar / esfenoidal | `frontal` / `ethmoid` / `maxillary` / `sphenoid sinus` | `seno frontal` / `etmoidal` / `maxilar` / `esfenoidal` | `m25` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Grupos dos seios paranasais. |
| Aparelho móvel (de raios X) / Feixe horizontal / Detector em pé | `portable x-ray unit` / `horizontal beam` / `upright detector` | `equipo portátil de rayos X` (`equipo móvil`) / `haz horizontal` / `detector vertical` | `m25` | **OIEA-SSG46** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Pan-hispânico. |
| Colar cervical / Prancha (de trauma) | `cervical collar` / `backboard` | `collarín cervical` / `tabla espinal` (`tabla rígida`) | `m25` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Distinto de `tabla de transferencia` (`m17`). |
| Sala de trauma / Enfermaria / Manequim (de posicionamento) | `trauma bay` / `inpatient unit` / `manikin` | `sala de trauma` / `unidad de hospitalización` / `maniquí de posicionamiento` | `m25` | **não verificado** | Ambientes didáticos (`unidad de hospitalización` evita divergência `planta` ES vs. `sala de internación` AL). |
| Enema / Duodeno / Angiograma | `enema` / `duodenum` / `angiogram` | `enema` / `duodeno` / `angiografía` (`angiograma`) | `m26` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Exames contrastados. |
| Pedal (de fluoroscopia) / Fluoroscopia contínua / Fluoroscopia pulsada / Última imagem retida | `foot pedal` / `continuous fluoroscopy` / `pulsed fluoroscopy` / `last-image hold` | `pedal de fluoroscopia` / `fluoroscopia continua` / `fluoroscopia pulsada` / `retención de la última imagen` | `m26` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Modos de otimização de dose em fluoroscopia. |
| Estudo de deglutição / Estudo do trato digestivo alto / Estudo do cólon / Limpeza do intestino | `swallow study` / `upper GI series` / `colon study` / `bowel cleansing` | `estudio de deglución` / `estudio del tracto digestivo superior` / `estudio de colon` / `preparación intestinal` | `m26` | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Exames contrastados do trato GI. |
| Saiote (preso à lateral da mesa) / Sonda no reto (enema) | `table-side lead drape` / `rectal tube` | `cortina plomada lateral de la mesa` (`faldón plomado`) / `sonda rectal` | `m26` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | Proteção lateral de fluoroscopia e acesso de enema. |
| Urografia / Cistouretrografia / Micção | `urography` / `voiding cystourethrogram` / `voiding` | `urografía` / `cistouretrografía miccional` / `micción` (`fases de llenado y micción`, `imagen posmiccional`) | `m26` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Exames do trato urinário. |
| Proteção de contato / Imobilização / Região de interesse / Gesso / Tala | `contact shielding` / `immobilization` / `region of interest (ROI)` / `cast` / `splint` | `blindaje de contacto` / `inmovilización` / `región de interés (ROI)` / `yeso` / `férula` | `m27`, `m30` | **OIEA-SSG46** (`2026-12-23`); **DPTM** (`2026-12-23`) | `yeso` e `férula` são pan-hispânicos. |
| Campo de luz / Campo de radiação | `light field` / `radiation field` | `campo luminoso` (`campo de luz`) / `campo de radiación` | `m27`, `m32` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Teste de coincidência luz/radiação. |
| Bebê / Criança pequena / Pré-escolar / Adolescente | `infant` / `toddler` / `preschooler` / `adolescent` | `lactante` (`bebé`) / `niño pequeño` / `preescolar` / `adolescente` | `m27` | **OMS-SegPac** (`2026-12-23`); **DPTM** (`2026-12-23`) | Comunicação pediátrica por faixa etária. |
| Apoio de espuma / Faixa (de imobilização) / Responsável (pela criança) / Pele frágil / Audição reduzida / Risco de queda / Barra de apoio / Andador | `foam support` / `positioning strap` / `parent or guardian` / `fragile skin` / `reduced hearing` / `fall risk` / `grab bar` / `walker` | `soporte de espuma` / `banda de inmovilización` / `madre, padre o tutor` / `piel frágil` / `audición reducida` / `riesgo de caída` / `barra de apoyo` / `andador` (`caminador`) | `m27` | **não verificado** | `andador` (ES/Sul) vs. `caminador` (CO/CA); adotar **`andador`**. |
| Carótida / Jugular interna / Istmo da tireoide / Lobos da tireoide | `carotid artery` / `internal jugular vein` / `thyroid isthmus` / `thyroid lobes` | `arteria carótida` / `vena yugular interna` / `istmo de la tiroides` / `lóbulos tiroideos` | `m28` | **DPTM** (`2026-12-23`) | Anatomia seccional do pescoço. |
| Canal vertebral / Osso púbico / Cúpula do fígado / Divisão da aorta nas ilíacas / Gás dentro do intestino / Pescoço | `vertebral canal` / `pubic bone` / `dome of the liver` / `aortic bifurcation into the iliac arteries` / `bowel gas` / `neck` | `conducto vertebral` (`canal vertebral`) / `hueso púbico` / `cúpula hepática` / `bifurcación de la aorta en las arterias ilíacas` / `gas intestinal` / `cuello` | `m28` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos de TC axial. |
| Altura do corte / Corte sagital / Corte coronal / Vísceras / Núcleo mole (do disco) | `slice level` / `sagittal slice` / `coronal slice` / `organs` / `soft core` | `nivel del corte` / `corte sagital` / `corte coronal` / `vísceras` (`órganos abdominales`) / `núcleo blando` (del disco) | `m28` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | `núcleo blando` preserva linguagem acessível (vs. `núcleo pulposo`). |
| Recuperação de T1 / Decaimento de T2 / Magnetização transversal / Pulso de excitação / Centro do eco | `T1 recovery` / `T2 decay` / `transverse magnetization` / `excitation pulse` / `center of the echo` | `recuperación T1` / `decaimiento T2` / `magnetización transversal` / `pulso de excitación` / `centro del eco` | `m29` | **Bushong-ES** (Referência editorial); **RadInfo-ES** (`2026-12-23`) | Curvas de relaxamento em RM. |
| Bobina de RF / Bobina de recepção / Bobinas de gradiente / Ímã supercondutor / Hélio líquido | `RF coil` / `receiver coil` / `gradient coils` / `superconducting magnet` / `liquid helium` | `bobina de RF` / `bobina receptora` / `bobinas de gradiente` / `imán superconductor` / `helio líquido` | `m29` | **Bushong-ES** (Referência editorial); **RadInfo-ES** (`2026-12-23`) | Alinhado à § 5.11 (`bobina receptora`). |
| Substância branca / Substância cinzenta / Líquido suprimido (base T2) / Couro cabeludo / Ventrículos (cerebrais) | `white matter` / `gray matter` / `fluid-suppressed (T2-based)` / `scalp` / `ventricles` | `sustancia blanca` / `sustancia gris` / `supresión de líquido (base T2)` / `cuero cabelludo` / `ventrículos cerebrales` | `m29` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Contraste encefálico em RM (`FLAIR`). |
| Vazio de sinal / Acúmulo de sinal / Fantasma (artefato de movimento) / Dobra (dobramento) | `signal void` / `signal pile-up` / `ghosting` / `wraparound (aliasing)` | `vacío de señal` / `acumulación de señal` / `artefacto fantasma` / `artefacto de solapamiento` (`aliasing`) | `m29` | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Artefatos de RM; glosa `(aliasing)` na 1.ª menção. |
| Túnel (da RM) / Protetor auricular / Campainha (da RM) / Intercomunicador / Cartão do implante | `scanner bore` / `hearing protection` / `call button` / `intercom` / `implant card` | `túnel del equipo de RM` / `protección auditiva` (`tapones auditivos`) / `timbre de llamada` (`botón de llamada`) / `intercomunicador` / `tarjeta del implante` | `m29` | **RadInfo-ES** (`2026-12-23`) | Segurança e conforto do paciente em RM. |
| Densitômetro / Densitometria central / Braço do detector / Dois níveis de energia | `DXA scanner` / `central DXA` / `detector arm` / `two energy levels` | `densitómetro` (`equipo de DXA`) / `DXA central` / `brazo del detector` / `dos niveles de energía` | `m30` | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Densitometria óssea. |
| Quadril total / Cimento ósseo / Composição corporal / Massa magra / Massa de gordura / Linhas de corte / Tronco / Exame de acompanhamento | `total hip` / `bone cement` / `body composition` / `lean mass` / `fat mass` / `cut lines` / `trunk` / `follow-up exam` | `cadera total` / `cemento óseo` / `composición corporal` / `masa magra` / `masa grasa` / `líneas de corte` / `tronco` / `examen de seguimiento` | `m30` | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Regiões e seguimento em DXA. |
| Bloco acolchoado (sob as pernas) / Posicionador do pé | `padded positioning block` / `foot positioner` | `bloque acolchado de posicionamiento` / `posicionador de pie` | `m30` | **não verificado** | Acessórios de posicionamento em DXA. |
| Radiografia veterinária / Apoios / Contenção / Sedação / Veterinário / Tutor / Luvas plumbíferas | `veterinary radiography` / `positioning aids` / `restraint` / `sedation` / `veterinarian` / `pet owner` / `protective gloves` | `radiografía veterinaria` / `elementos de apoyo` (`cuña de espuma`, `saco de arena`) / `sujeción` (`manual`, `mecánica`) / `sedación` / `veterinario` / `tutor` (`propietario`) / `guantes plomados` | `m31` | **OIEA-SSG46** (`2026-12-23`, `guantes de protección`); **não verificado** para termos veterinários específicos | Radiologia veterinária. |
| Feixe útil | `useful beam` | `haz útil` | `m31` | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Sinônimo de `haz primario`. |
| Cadeia de custódia / Rastreabilidade / Evidência / Imagem forense / Invólucro lacrado / Lacre / Etiqueta / Entrega assinada / Livro de registro / Armário trancado | `chain of custody` / `traceability` / `evidence` / `forensic image` / `sealed package` / `seal` / `tag` / `signed handoff` / `logbook` / `locked cabinet` | `cadena de custodia` / `trazabilidad` / `evidencia` / `imagen forense` / `envase sellado` / `sello` (`precinto`) / `etiqueta` / `entrega firmada` / `libro de registro` / `armario cerrado con llave` | `m31` | **não verificado** | Terminologia de fluxo forense (SWGDE sem tradução oficial OIEA/OMS). |
| Comitê de ética (em pesquisa) / Consentimento voluntário / Participante / Dado sem nome / Radiografia de objetos / Ateliê de conservação / Cordão de isolamento / Sinal de aviso | `ethics committee` / `informed consent` / `participant` / `de-identified data` / `object radiography` / `conservation studio` / `barrier rope` / `warning sign` | `comité de ética en investigación` / `consentimiento informado` / `participante` / `datos anonimizados` / `radiografía de objetos` / `taller de conservación` / `cordón de aislamiento` / `señal de advertencia` | `m31` | **AMM-Lisboa** (`2026-12-23`, `consentimiento informado`); **não verificado** para termos de conservação de acervo | Mantém `comité de ética` (internacional, sem `IRB`). |
| Teste de aceitação / Teste de constância / Teste depois da manutenção / Valores de referência (CQ) | `acceptance test` / `constancy test` / `post-maintenance test` / `baseline values` | `prueba de aceptación` / `prueba de constancia` / `prueba tras mantenimiento` / `valores de referencia` (`línea de base`) | `m32` | **OIEA-SSG46** (`2026-12-23`, 24× e 8×); **SEFM-PECCRD** (`2026-12-23`) | Confirmado em `OIEA-SSG46` (`pruebas de aceptación`, `pruebas de constancia`). |
| Teste de tensão / tempo / rendimento / filtração / Teste de alinhamento / Teste de uniformidade / Não uniformidade | `voltage test` / `time test` / `output test` / `filtration test` / `alignment test` / `uniformity test` / `nonuniformity` | `prueba de tensión` / `de tiempo` / `de rendimiento` / `de filtración` / `prueba de alineación` / `prueba de uniformidad` / `no uniformidad` | `m32` | **SEFM-PECCRD** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Provas periódicas de controle de qualidade. |
| Lâminas de filtro / Medidor / Mostrador / Assistência técnica | `filter sheets` / `radiation meter` / `display` / `service team` | `láminas de filtro` / `medidor de radiación` / `pantalla` (`indicador`) / `servicio técnico` | `m32` | **SEFM-PECCRD** (`2026-12-23`) | Instrumentação de CQ e manutenção. |
| Nível de referência de diagnóstico (`NRD`) / Valor típico / Mediana / Nível de investigação | `diagnostic reference level (DRL)` / `typical value` / `median` / `investigation level` | `nivel de referencia para diagnóstico (NRD)` / `valor típico` / `mediana` / `nivel de investigación` | `m32` | **OIEA-SSG46** (`2026-12-23`, 6×); **SEFM-PECCRD** (`2026-12-23`) | Mantém sigla **`NRD`** (confirmada em `OIEA-SSG46`). |

---

### 5.10 Adendo `m10`–`m16` e especialidades (`s-rm`, `s-rt`, `s-tc`, `s-us`)

#### 5.10.1 Termos de `m10`–`m16`

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Bifurcação da aorta | `aortic bifurcation` | `bifurcación de la aorta` (`bifurcación aórtica`) | `m10` (`m10-01`) | **DPTM** (`2026-12-23`) | Convergente com `m28`. |
| Ponta do coração, veia cava inferior | `apex of the heart`, `inferior vena cava` | `vértice cardíaco` (`punta del corazón`), `vena cava inferior` | `m10` (`m10-02`) | **DPTM** (`2026-12-23`) | Marcos anatômicos em TC. |
| Localizador, topograma, faixa de varredura | `scout radiograph` (`localizer`, `topogram`), `scan range` | `radiografía localizadora` (`topograma`), `rango de exploración` (`longitud de barrido`) | `m10` (`m10-03`, `m10-06`) | **RadInfo-ES** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Pan-hispânico em TC. |
| Aquisição helicoidal, aquisição axial, voxel | `helical scanning`, `axial scanning`, `voxel` | `adquisición helicoidal`, `adquisición axial`, `vóxel` | `m10` (`m10-03`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | `vóxel` com tilde em espanhol (RAE/DPTM). |
| Mistura de tecidos no mesmo elemento | `mix less tissue within a voxel` | `mezcla de tejidos en un mismo vóxel` | `m10` (`m10-04`) | **Bushong-ES** (Referência editorial) | Explicação de volume parcial. |
| Comprimento varrido, relatório de dose da TC | `scan length`, `CT dose report` | `longitud de exploración`, `informe de dosis de TC` | `m10` (`m10-05`, `m10-06`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | `informe de dosis` (evitar `reporte`). |
| Reformatação coronal | `coronal reformat` | `reconstrucción coronal` (`reformateo coronal`) | `m10` (`m10-06`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Reconstrução multiplanar em TC. |
| Grampo de aneurisma, limalha no olho, maqueiro | `aneurysm clip`, `metal shaving in the eye`, `patient transporter` | `clip para aneurisma`, `esquirla metálica en el ojo`, `camillero` (`celador`) | `m11` (`m11-01`) | **RadInfo-ES** (`2026-12-23`, `clips para aneurismas`, `esquirlas metálicas`); **não verificado** para `camillero`/`celador` | `celador` (ES) vs. `camillero` (AL); usar **`personal de traslado`** para neutralidade total. |
| Tubo do ímã | `bore` | `túnel del imán` (`abertura del equipo de RM`) | `m11` (`m11-02`) | **RadInfo-ES** (`2026-12-23`) | Convergente com `m29` e `s-rm`. |
| Tempo característico, leitura do sinal, líquor | `characteristic time` / `time constant`, `signal readout`, `cerebrospinal fluid` | `tiempo característico` (`constante de tiempo`), `lectura de la señal`, `líquido cefalorraquídeo (LCR)` | `m11` (`m11-03`, `m11-04`) | **DPTM** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Sigla em espanhol: `LCR`. |
| Dobra, fantasmas, área sem sinal, bobina de recepção | `wraparound`, `ghosting`, `signal loss`, `receiver coil` | `solapamiento (aliasing)`, `artefacto fantasma`, `pérdida de señal`, `bobina receptora` | `m11` (`m11-05`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Unificado com § 5.11. |
| Pele com pele, aparelho ortodôntico fixo, almofadas isolantes | `skin-to-skin contact`, `fixed braces`, `dry, nonconductive pads` | `contacto piel con piel`, `aparato de ortodoncia fijo`, `almohadillas secas no conductoras` | `m11` (`m11-05`) | **RadInfo-ES** (`2026-12-23`) | Unificado com `s-rm-06` e § 5.11. |
| Campainha da RM, protetor auricular | `call button`, `hearing protection` | `timbre de llamada` (`botón de llamada`), `protección auditiva` | `m11` (`m11-06`) | **RadInfo-ES** (`2026-12-23`) | Convergente com `m29` e `s-rm`. |
| Acolhimento, peitoral maior, prolongamento em direção à axila | `patient communication`, `pectoralis major`, `extension of the breast toward the axilla` | `acogida` (`trato respetuoso`), `músculo pectoral mayor`, `prolongación axilar de la mama` | `m12` (`m12-01`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Anatomia mamária em mamografia. |
| Lobos, lóbulos, ductos, mamilo, aréola | `lobes`, `lobules`, `ducts`, `nipple`, `areola` | `lóbulos`, `lobulillos`, `conductos`, `pezón`, `areola` | `m12` (`m12-01`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Estruturas anatômicas da mama. |
| Bandeja de compressão, indicação de força, sala de laudos | `compression paddle`, `force indicator`, `reading room` | `paleta de compresión` (`pala de compresión`), `indicador de fuerza`, `sala de informes` | `m12` (`m12-02`) | **RadInfo-ES** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | `paleta de compresión` é clara na Espanha e na AL. |
| Profundidade de tecido medida do mamilo para trás | `tissue depth measured back from the nipple` | `profundidad de tejido medida desde el pezón hacia atrás` | `m12` (`m12-03`) | **Bontrager-ES** (Referência editorial) | Critério comparativo `CC` vs. `MLO`. |
| Talco, creme, dobra de pele | `powder`, `lotion`, `skin fold` | `talco`, `crema` (`loción`), `pliegue cutáneo` | `m12` (`m12-04`) | **RadInfo-ES** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Artefatos em mamografia. |
| Densidade mineral óssea, bloco acolchoado, prótese de metal no quadril, pé girado para dentro | `bone mineral density`, `padded positioning block`, `metal hip implant`, `foot turned inward` | `densidad mineral ósea (DMO)`, `bloque acolchado de posicionamiento`, `prótesis metálica de cadera`, `pie rotado hacia adentro` | `m12` (`m12-05`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Sigla em espanhol: `DMO`. |
| Tempo de espera após a administração | `uptake time` | `tiempo de captación` | `m13` (`m13-01`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Intervalo em medicina nuclear. |
| Monitor de contaminação, seringa no protetor blindado | `contamination survey meter`, `shielded syringe` | `monitor de contaminación`, `jeringa con protector blindado` | `m13` (`m13-02`, `m13-06`) | **OIEA-SSG46** (`2026-12-23`) | Proteção em medicina nuclear. |
| Técnico ou tecnólogo que opera RT, radioterapia externa, aplicador | `radiation therapist`, `external beam radiation therapy`, `applicator` | `profesional de radioterapia`, `radioterapia de haz externo`, `aplicador` | `m13` (`m13-03`) | **OIEA-SSG46** (`2026-12-23`); Decisão I3 (`2026-12-22`) | Alinhado à exceção `s-rt` da Decisão I3. |
| Imagem de localização em RT, imobilizador | `setup image`, `immobilization device` | `imagen de verificación de posicionamiento`, `dispositivo de inmovilización` | `m13` (`m13-04`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Convergente com `s-rt`. |
| Sala intervencionista, óculos plumbíferos, anteparo suspenso | `interventional radiology suite`, `lead glasses`, `ceiling-suspended shield` | `sala de radiología intervencionista`, `gafas plomadas`, `mampara suspendida del techo` | `m13` (`m13-05`) | **OIEA-SSG46** (`2026-12-23`) | Ver § 3 (`gafas plomadas`). |
| Sonda portátil sensível à radiação | `handheld radiation-sensitive probe` | `sonda portátil sensible a la radiación` | `m13` (`m13-06`) | **OIEA-SSG46** (`2026-12-23`) | Instrumento de detecção portátil. |
| Teste de constância, teste de aceitação, rotina escrita, planilha de conferência | `constancy test`, `acceptance test`, `written procedure`, `log sheet` | `prueba de constancia`, `prueba de aceptación`, `procedimiento escrito`, `hoja de registro` | `m14` (`m14-01`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Convergente com `m32`. |
| Canal do serviço, cadastro | `approved facility channel`, `medical record` | `canal autorizado del servicio`, `historia clínica` (`registro del paciente`) | `m14` (`m14-02`) | **DPTM** (`2026-12-23`); **não verificado** para `canal autorizado del servicio` | Unificado com § 5.11. |
| Humanização, fragilidade, ordem de chegada, acolher | `patient-centered care`, `frailty`, `order of arrival`, `acknowledge the patient's concern` | `atención centrada en la persona`, `fragilidad`, `orden de llegada`, `escuchar con respeto` | `m14` (`m14-03`) | **OMS-SegPac** (`2026-12-23`); **AMM-Lisboa** (`2026-12-23`) | Cuidado centrado na pessoa. |
| Interesse ou vínculo financeiro, revisão sistemática, centro único | `financial interest`, `systematic review`, `single site` | `interés económico` (`conflicto de interés`), `revisión sistemática`, `centro único` | `m14` (`m14-04`) | **DPTM** (`2026-12-23`) | Leitura crítica de evidência. |
| Plano de resíduos, resíduo comum, perfurocortante, fixador, revelador | `waste management plan`, `general waste`, `sharps`, `fixer`, `developer` | `plan de gestión de residuos`, `residuo común`, `material cortopunzante`, `fijador`, `revelador` | `m14` (`m14-05`) | **OMS-SegPac** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `cortopunzante` é o termo padrão da OMS/OPS em espanhol. |
| Guardar para decaimento, plano de proteção radiológica | `store for decay`, `radiation safety plan` | `almacenar para decaimiento`, `programa de protección radiológica` | `m14` (`m14-05`) | **OIEA-SSG46** (`2026-12-23`) | Rejeitos radioativos de meia-vida curta. |
| Liberar implante em RM, plantão simulado | `clear an implant`, `simulated shift` | `autorizar un implante en RM`, `turno simulado` | `m14` (`m14-06`) | **não verificado** | Expressões operacionais do currículo (`turno` é neutro entre `guardia` AL e `turno` ES). |
| Lâmina de microscopia, núcleo, membrana plasmática, citoplasma, organela | `microscope slide`, `nucleus`, `plasma membrane`, `cytoplasm`, `organelle` | `portaobjetos`, `núcleo`, `membrana plasmática`, `citoplasma`, `orgánulo` (`organelo`) | `m15` (`m15-01`) | **DPTM** (`2026-12-23`) | `orgánulo` (ES/DPTM) vs. `organelo` (AL); adotar **`orgánulo`** (forma principal no DPTM). |
| Mitocôndria, ribossomo, lisossomo, ATP | `mitochondrion` / `mitochondria`, `ribosome`, `lysosome`, `ATP` | `mitocondria`, `ribosoma`, `lisosoma`, `ATP` | `m15` (`m15-01`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Ciclo celular, célula-filha, interfase, mitose, citocinese | `cell cycle`, `daughter cell`, `interphase`, `mitosis`, `cytokinesis` | `ciclo celular`, `célula hija`, `interfase`, `mitosis`, `citocinesis` | `m15` (`m15-02`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Prófase, metáfase, anáfase, telófase, fase S | `prophase`, `metaphase`, `anaphase`, `telophase`, `S phase` | `profase`, `metafase`, `anafase`, `telofase`, `fase S` | `m15` (`m15-02`) | **DPTM** (`2026-12-23`) | Sem acento gráfico em espanhol (`profase`, `metafase`, `anafase`, `telofase`). |
| Replicação do DNA, cromátides-irmãs, neurônio | `DNA replication`, `sister chromatids`, `neuron` | `replicación del ADN`, `cromátidas hermanas`, `neurona` | `m15` (`m15-02`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Tecido epitelial, conjuntivo, muscular e nervoso | `epithelial`, `connective`, `muscle`, `nervous tissue` | `tejido epitelial`, `tejido conjuntivo` (`conectivo`), `tejido muscular`, `tejido nervioso` | `m15` (`m15-03`) | **DPTM** (`2026-12-23`) | `conjuntivo` é o termo preferido do DPTM. |
| Epiderme, revestimento do intestino, tendão, impulsos eletroquímicos | `epidermis`, `intestinal lining`, `tendon`, `electrochemical impulses` | `epidermis`, `revestimiento intestinal`, `tendón`, `impulsos electroquímicos` | `m15` (`m15-03`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Músculo esquelético, liso e cardíaco | `skeletal`, `smooth`, `cardiac muscle` | `músculo esquelético`, `músculo liso`, `músculo cardíaco` | `m15` (`m15-03`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Sistema como nível de organização, organismo | `organ system`, `organism` | `sistema de órganos`, `organismo` | `m15` (`m15-04`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Sensibilidade à radiação, regra de Bergonié e Tribondeau, primeira aproximação | `radiosensitivity`, `Bergonie and Tribondeau rule`, `rough guide` | `radiosensibilidad`, `ley de Bergonié y Tribondeau` (`regla de Bergonié y Tribondeau`), `primera aproximación` | `m15` (`m15-05`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Exceção científica permitida na guarda de neutralidade. |
| Medula óssea, células-tronco imaturas, camada basal, proliferação celular | `bone marrow`, `immature stem cells`, `basal layer`, `cell proliferation` | `médula ósea`, `células madre inmaduras`, `capa basal`, `proliferación celular` | `m15` (`m15-05`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Prognóstico individual | `prediction for an individual patient` | `pronóstico individual` | `m15` (`m15-06`) | **DPTM** (`2026-12-23`) | Limite entre princípio geral e caso individual. |
| Condição ou história clínica, queixa, anticoagulante | `clinical history`, `symptom`, `anticoagulant` | `historia clínica` (`antecedentes clínicos`), `síntoma` (`motivo de consulta`), `anticoagulante` | `m16` (`m16-01`) | **DPTM** (`2026-12-23`) | Pan-hispânico. |
| Médico que acompanha a pessoa, serviço-escola | `patient's doctor`, `clinical training site` | `médico tratante` (`médico que atiende a la persona`), `servicio docente` | `m16` (`m16-01`) | **DPTM** (`2026-12-23`, `médico tratante`); **não verificado** para `servicio docente` | Unificado com § 5.6 e § 5.11. |
| Mobilidade limitada, gesso, tala, imobilização, apoios do serviço, exposição de teste | `limited mobility`, `cast`, `splint`, `immobilization`, `positioning aids`, `test exposure` | `movilidad limitada`, `yeso`, `férula`, `inmovilización`, `elementos de apoyo`, `exposición de prueba` | `m16` (`m16-02`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Unificado com § 5.11. |
| Enfermaria, canal do serviço | `inpatient unit`, `facility's designated channel` | `unidad de hospitalización`, `canal indicado por el servicio` | `m16` (`m16-03`) | **não verificado** | Evita `planta` (ES) e `sala de internación` (AL). |
| Atraso menstrual, triagem de possível gestação, ficha, acompanhante, proteção acrescentada | `late period`, `screening for possible pregnancy`, `form`, `companion`, `shielding` | `retraso menstrual`, `verificación de posible embarazo`, `formulario`, `acompañante`, `blindaje` | `m16` (`m16-04`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Unificado com `m01` e § 5.11. |
| Precaução padrão, precauções por transmissão, contato, gotículas, aerossóis | `Standard Precautions`, `Transmission-Based Precautions`, `Contact`, `Droplet`, `Airborne Precautions` | `precauciones estándar`, `precauciones basadas en la transmisión`, `por contacto`, `por gotículas`, `por vía aérea` (`aerosoles`) | `m16` (`m16-05`) | **OMS-SegPac** (`2026-12-23`) | Terminologia oficial da OMS/OPS em espanhol. |
| Avental de isolamento, máscara comum, respirador N95 ou superior, quarto de isolamento, serviço de limpeza | `gown`, `regular mask`, `N95 or higher-level respirator`, `isolation room`, `environmental services team` | `bata de aislamiento`, `mascarilla quirúrgica` (`mascarilla común`), `respirador de alta eficiencia` (`FFP2/N95`), `habitación de aislamiento`, `equipo de limpieza` | `m16` (`m16-05`) | **OMS-SegPac** (`2026-12-23`) | Evita depender só do padrão americano `N95` citando `respirador de alta eficiencia` (ou `N95/FFP2` quando aplicável). |
| Imagem fora do padrão, pouca inspiração, mais disparo | `image that differs from the standard`, `insufficient inspiration`, `higher exposure` | `imagen fuera del estándar`, `inspiración insuficiente`, `mayor exposición` | `m16` (`m16-06`) | **Bontrager-ES** (Referência editorial) | Critérios de avaliação técnica. |

#### 5.10.2 Termos novos de `s-rm` — Ressonância magnética (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Frequência de Larmor / Precessar / Ângulo de inclinação / Plano transversal | `Larmor frequency` / `precess` / `flip angle` / `transverse plane` | `frecuencia de Larmor` / `precesar` (`precesión`) / `ángulo de inclinación` (`ángulo de giro`) / `plano transversal` | `s-rm` (`s-rm-01`, `s-rm-04`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | `42,6 MHz por tesla`. |
| Defasagem / `T2*` | `dephasing` / `T2*` | `desfase` / `T2*` | `s-rm` (`s-rm-01`, `s-rm-04`, `s-rm-07`) | **Bushong-ES** (Referência editorial) | Perda de coerência de fase. |
| Bobina de transmissão de RF / Estímulo de nervos periféricos / Projétil | `RF transmit coil` / `peripheral nerve stimulation` / `projectile` | `bobina transmisora de RF` / `estimulación nerviosa periférica` / `efecto proyectil` (`proyectil`) | `s-rm` (`s-rm-02`, `s-rm-03`, `s-rm-08`) | **RadInfo-ES** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Riscos físicos em RM. |
| Tubo de saída (quench) / Alívio de pressão / Exaustão de emergência / Diluição do oxigênio / Asfixia / Monitor de oxigênio / Botão de quench | `vent pipe` / `pressure relief` / `emergency exhaust` / `displaces oxygen` / `asphyxiation` / `oxygen monitor` / `quench button` | `conducto de evacuación` (`tubo de quench`) / `alivio de presión` / `extracción de emergencia` / `desplazamiento del oxígeno` / `asfixia` / `monitor de oxígeno` / `botón de quench` | `s-rm` (`s-rm-02`, `s-rm-08`) | **Bushong-ES** (Referência editorial); **não verificado** para `botón de quench` / `conducto de evacuación` | Segurança criogênica em RM. |
| Sala do ímã / Controle de acesso / Barreira de aviso / Sinalização na porta / Zonas I–IV | `magnet room` / `access control` / `warning barrier` / `door signage` / `Zone I`–`Zone IV` | `sala del imán` / `control de acceso` / `barrera de advertencia` / `señalización en la puerta` / `Zona I`–`Zona IV` | `s-rm` (`s-rm-02`, `s-rm-03`, `s-rm-08`) | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`, `control de acceso`) | Zoneamento de segurança em RM. |
| Detector ferromagnético / Condutores não ferrosos / Fibra de carbono / Curativo com prata / Profissional grávida | `ferromagnetic detector` / `nonferrous conductors` / `carbon fiber` / `silver-containing dressing` / `pregnant staff` | `detector ferromagnético` / `conductores no ferrosos` / `fibra de carbono` / `apósito con plata` / `personal embarazado` (`profesional embarazada`) | `s-rm` (`s-rm-03`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`, `apósito`) | Limite acústico `99 dB(A)`. |
| Gradiente de seleção de corte / Codificação de fase / Passos de fase / Direção de fase / Codificação de frequência / Leitura do eco | `slice-selection gradient` / `phase encoding` / `phase-encoding steps` / `phase-encoding direction` / `frequency encoding` / `echo readout` | `gradiente de selección de corte` / `codificación de fase` / `pasos de codificación de fase` / `dirección de fase` / `codificación de frecuencia` / `lectura del eco` | `s-rm` (`s-rm-04`, `s-rm-05`) | **Bushong-ES** (Referência editorial) | Codificação espacial em RM. |
| Espaço k / Transformada de Fourier / Spin-eco rápido / Trem de ecos / Eco de gradiente | `k-space` / `Fourier transform` / `fast spin-echo` / `echo train` / `gradient-echo` | `espacio k` / `transformada de Fourier` / `espín-eco rápido` / `tren de ecos` / `eco de gradiente` | `s-rm` (`s-rm-04`, `s-rm-07`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Sempre `k` minúsculo (`espacio k`). |
| Médias de sinal / Largura de banda | `signal averages` / `bandwidth` | `promedios de señal` / `ancho de banda` | `s-rm` (`s-rm-05`) | **Bushong-ES** (Referência editorial) | Evita siglas proprietárias (`NEX`/`NSA`). |
| Bobina em laço simples / Cabo de bobina / Parede do túnel / Almofadas secas e não condutoras / Caminho condutor / Laço condutor / Cabo de monitorização / Avental (do paciente) | `single-loop coil` / `coil cable` / `bore wall` / `dry, nonconductive pads` / `conductive path` / `conductive loop` / `monitoring cable` / `patient gown` | `bobina de bucle simple` / `cable de bobina` / `pared del túnel` / `almohadillas secas no conductoras` / `trayectoria conductora` / `bucle conductor` / `cable de monitorización` / `bata del paciente` | `s-rm` (`s-rm-06`, `s-rm-08`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Prevenção de queimaduras por RF. |
| Desvio químico / Interface gordura-água / Truncamento / Pico de ruído / Padrão quadriculado / Estática / Corpo estranho / Falha de bobina / Lesão | `chemical shift` / `fat-water interface` / `truncation` / `spike noise` / `checkerboard pattern` / `static` / `foreign body` / `coil failure` / `lesion` | `desplazamiento químico` / `interfaz grasa-agua` / `artefacto de truncamiento` / `pico de ruido` / `patrón cuadriculado` / `estática` / `cuerpo extraño` / `fallo de bobina` / `lesión` | `s-rm` (`s-rm-07`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Artefatos avançados de RM. |
| Local magneticamente seguro / Cilindro de oxigênio comum / Estimulador / Estágio supervisionado | `magnetically safe area` / `standard oxygen cylinder` / `stimulator` / `supervised clinical training` | `lugar magnéticamente seguro` / `cilindro de oxígeno común` (`bombona`/`balón` evitados) / `estimulador` / `práctica clínica supervisada` | `s-rm` (`s-rm-08`) | **RadInfo-ES** (`2026-12-23`); **não verificado** para `práctica clínica supervisada` | `cilindro de oxígeno` é neutro entre `bombona`/`botella` (ES) e `tubo`/`balón` (AL). |

#### 5.10.3 Termos novos de `s-rt` — Radioterapia (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Dosimetrista / Enfermagem (em RT) | `medical dosimetrist` / `nursing` | `dosimetrista` / `enfermería` | `s-rt` (`s-rt-01`, `s-rt-05`, `s-rt-06`, `s-rt-08`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Equipe multiprofissional de radioterapia. |
| Tratamento fracionado / Fração / Cinco Rs | `fractionated treatment` / `fraction` / `five Rs` | `tratamiento fraccionado` / `fracción` / `las cinco R` (`reparación`, `redistribución`, `repoblación`, `reoxigenación`, `radiosensibilidad`) | `s-rt` (`s-rt-01`, `s-rt-02`, `s-rt-06`, `s-rt-07`, `s-rt-08`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Radiobiologia da radioterapia. |
| Sala do acelerador (bunker) / Guia de onda / Alvo de metal pesado / Cabeçote | `linear accelerator vault` / `waveguide` / `heavy-metal target` / `treatment head` / `shielded head` | `sala de tratamiento` (`búnker del acelerador`) / `guía de ondas` / `blanco de metal pesado` / `cabezal de tratamiento` / `cabezal blindado` | `s-rt` (`s-rt-02`, `s-rt-03`, `s-rt-07`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Pan-hispânico. |
| Intertravamento da porta / Botão de emergência / Mesa de tratamento / Lasers de alinhamento | `door interlock` / `emergency stop button` / `treatment couch` / `alignment lasers` | `enclavamiento de la puerta` / `botón de parada de emergencia` / `mesa de tratamiento` / `láseres de alineación` | `s-rt` (`s-rt-01`–`s-rt-08`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `enclavamiento` é o termo oficial do OIEA para *interlock*. |
| Alta taxa de dose (`HDR`) / Aparelho de pós-carregamento remoto / Irídio-192 / Implante temporário / Cartão do tratamento | `high-dose-rate (HDR)` / `remote afterloader` / `iridium-192` / `temporary implant` / `treatment card` | `alta tasa de dosis (HDR)` / `equipo de carga diferida remota` / `iridio-192` / `implante temporal` / `tarjeta de tratamiento` | `s-rt` (`s-rt-03`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `carga diferida remota` é o termo OIEA para *remote afterloader*. |
| Máscara termoplástica / Molde / Tatuagem pequena / Marca de tinta / Foto da posição / Apoio sob os joelhos / Ficha do tratamento | `thermoplastic mask` / `mold` / `small tattoo` / `ink mark` / `setup photo` / `knee support` / `treatment chart` | `máscara termoplástica` / `molde` / `pequeño tatuaje` / `marca de tinta` / `fotografía de posicionamiento` / `soporte bajo las rodillas` / `ficha de tratamiento` | `s-rt` (`s-rt-01`, `s-rt-04`–`s-rt-08`) | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Imobilização e reprodutibilidade diária. |
| Semente marcadora / Imagem do dia / Prender a respiração (em RT) | `fiducial marker` / `daily setup image` / `breath-hold` | `marcador fiducial` (`semilla marcadora`) / `imagen diaria de verificación` / `contención de la respiración` (`apnea inspiratoria`) | `s-rt` (`s-rt-05`, `s-rt-06`) | **RadInfo-ES** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Verificação `IGRT`. |
| Contorno (volumes) / Sistema computadorizado de planejamento / Dupla conferência / Doença microscópica / Incertezas de planejamento e entrega / Radioterapia conformada tridimensional | `contouring` / `computerized treatment plan` / `independent double-check` / `microscopic disease` / `planning and delivery uncertainties` / `3D conformal` | `contorneo` (`delimitación de volúmenes`) / `sistema computarizado de planificación` / `doble verificación independiente` / `enfermedad microscópica` / `incertidumbres de planificación y administración` / `radioterapia conformada tridimensional (3D)` | `s-rt` (`s-rt-06`, `s-rt-07`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Planejamento dosimétrico em radioterapia. |
| Teste de segurança de toda fonte / Dose absorvida na água / Monitoração e integridade do cabeçote / Auditoria externa e independente / Evento significativo / Regulador | `source safety test` / `absorbed dose to water` / `sealed-source head monitoring` / `independent external audit` / `significant event` / `regulator` | `prueba de seguridad de la fuente` / `dosis absorbida en agua` / `vigilancia e integridad del cabezal de fuente sellada` / `auditoría externa independiente` / `evento significativo` / `autoridad reguladora` | `s-rt` (`s-rt-07`, `s-rt-08`) | **OIEA-SSG46** (`2026-12-23`); **OIEA-GSR3** (`2026-12-23`) | Garantia da qualidade em radioterapia (sem citar órgão nacional específico). |

#### 5.10.4 Termos novos de `s-tc` — Tomografia computadorizada (aprofundamento)

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Pé da mesa / Cabeceira da mesa / Vestimenta de proteção / Público / Série sem contraste / Janela de pulmão / Janela de osso | `foot of the table` / `head of the table` / `protective garment` / `member of the public` / `noncontrast series` / `lung window` / `bone window` | `extremo distal de la mesa` (`pies de la mesa`) / `cabecera de la mesa` / `prenda de protección` / `miembro del público` / `serie sin contraste` / `ventana de pulmón` / `ventana ósea` | `s-tc` (`s-tc-01`, `s-tc-06`) | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Convenção axial e janelamento em TC. |
| Caminho do feixe / Endurecimento do feixe / Modo helicoidal / Percurso da mesa por volta / Largura do feixe / Espessura da seção | `beam path` / `beam hardening` / `helical mode` / `table travel per rotation` / `beam width` / `slice thickness` | `trayectoria del haz` / `endurecimiento del haz` / `modo helicoidal` / `desplazamiento de la mesa por rotación` / `anchura del haz` / `espesor de corte` | `s-tc` (`s-tc-02`–`s-tc-08`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Parâmetros geométricos de TC. |
| `CTDIw` / Artefato de interpolação / Saída do equipamento | `CTDIw` / `interpolation artifact` / `scanner output` | `CTDIw` (`índice de dosis en TC ponderado`) / `artefacto de interpolación` / `rendimiento del equipo` (`salida del tomógrafo`) | `s-tc` (`s-tc-03`) | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Indicadores de saída em TC. |
| Retroprojeção filtrada / Reconstrução por aprendizado profundo / Filtro de reconstrução / Kernel / Campo de visão exibido | `filtered back projection` / `deep-learning reconstruction` / `reconstruction filter` / `kernel` (`smooth`/`sharp`) / `display field of view` | `retroproyección filtrada` / `reconstrucción por aprendizaje profundo` / `filtro de reconstrucción` / `kernel` (`filtro suave` / `filtro nítido`) / `campo de visión mostrado` | `s-tc` (`s-tc-04`, `s-tc-06`, `s-tc-08`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Algoritmos de reconstrução em TC. |
| Doença renal / Condições da tireoide / Urticária / Coceira / Náusea / Inchaço na garganta / Erupção na pele / Reação tardia / Fases de contraste | `kidney disease` / `thyroid conditions` / `hives` / `itching` / `nausea` / `throat swelling` / `skin rash` / `delayed reaction` / `contrast phases` | `enfermedad renal` / `afecciones tiroideas` / `urticaria` / `picor` (`prurito`) / `náuseas` / `hinchazón en la garganta` / `erupción cutánea` / `reacción tardía` / `fases de contraste` | `s-tc` (`s-tc-05`, `s-tc-06`, `s-tc-08`), `s-rm` (`s-rm-08`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | `picor` (ES) / `picazón` (AL); usar **`prurito`** (técnico) ou **`picazón`** / **`picor`** conforme contexto; preferir **`urticaria`** e **`prurito`** (DPTM). |
| Efeito de taça / Efeito de volume parcial / Anéis (artefato) / Elemento de detector / Riscos / Faixas escuras / Arco elétrico no tubo / Justificativa conferível | `cupping artifact` / `partial volume effect` / `ring artifacts` / `detector element` / `streaks` / `dark bands` / `tube arcing` / `verifiable justification` | `artefacto de copa` (`efecto copa`) / `efecto de volumen parcial` / `artefactos en anillo` / `elemento detector` / `estrías` (`artefacto en rayas`) / `bandas oscuras` / `arco eléctrico en el tubo` / `justificación verificable` | `s-tc` (`s-tc-07`, `s-tc-08`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Artefatos específicos de TC. |

#### 5.10.5 Termos novos de `s-us` — Ultrassom / Ecografia

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Divergência ES/AL e motivo / Observação |
| --- | --- | --- | --- | --- | --- |
| Velocidade do som em tecido mole / Tempo de retorno / Fronteira entre tecidos / Megahertz / Quilohertz / Gigahertz | `speed of sound in soft tissue (1540 m/s)` / `return time` / `tissue boundary` / `megahertz (MHz)` / `kilohertz (kHz)` / `gigahertz` | `velocidad del sonido en tejido blando (1540 m/s)` / `tiempo de retorno del eco` / `interfaz entre tejidos` / `megahercio (MHz)` / `kilohercio (kHz)` / `gigahercio (GHz)` | `s-us` (`s-us-01`, `s-us-02`, `s-us-03`) | **BIPM-SI** (`2026-12-23`); **DPTM** (`2026-12-23`) | Símbolos SI inalterados (`MHz`, `kHz`, `GHz`, `m/s`). |
| Cristal piezoelétrico / Cristal cerâmico piezoelétrico / Efeito piezoelétrico / Gel de ultrassom / Meio de acoplamento / Bolsas de ar | `piezoelectric crystal` / `piezoelectric ceramic crystal` / `piezoelectric effect` / `ultrasound gel` / `coupling medium` / `air pockets` | `cristal piezoeléctrico` / `cristal cerámico piezoeléctrico` / `efecto piezoeléctrico` / `gel ecográfico` (`gel de acoplamiento`) / `medio de acoplamiento` / `bolsas de aire` | `s-us` (`s-us-01`–`s-us-03`, `s-us-05`, `s-us-06`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Formação do pulso acústico e acoplamento. |
| Profundidade / Penetração / Transdutor linear / curvilíneo / phased array | `depth` / `penetration` / `linear` / `curvilinear` / `phased-array transducer` | `profundidad` / `penetración` / `transductor lineal` / `transductor curvilíneo` (`convexo`) / `transductor sectorial` (`phased array`) | `s-us` (`s-us-03`, `s-us-04`, `s-us-06`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Tipos de transdutores. |
| Modo B / Modo M / Elastografia / Rigidez relativa do tecido / Imagem 3D | `B-mode` / `M-mode` / `elastography` / `relative tissue stiffness` / `3D imaging` | `modo B` / `modo M` / `elastografía` / `rigidez relativa del tejido` / `imagen 3D` | `s-us` (`s-us-04`, `s-us-05`, `s-us-06`) | **RadInfo-ES** (`2026-12-23`); **DPTM** (`2026-12-23`) | Modos de exibição acústica. |
| Refletor forte / Cálculos / Cisto cheio de líquido / Reforço posterior | `strong reflector` / `stones` / `fluid-filled cyst` / `posterior enhancement` | `reflector intenso` / `cálculos` (`piedras` em fala leiga) / `quiste lleno de líquido` / `refuerzo posterior` | `s-us` (`s-us-05`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Semiologia ecográfica básica. |
| Cavitação / Aquecimento tecidual / Bioefeitos / Potência de saída / Vídeo de lembrança / Uso não médico | `cavitation` / `tissue heating` / `bioeffects` / `output power` / `keepsake video` / `nonmedical use` | `cavitación` / `calentamiento tisular` / `efectos biológicos` (`bioefectos`) / `potencia de salida` / `video de recuerdo` / `uso no médico` | `s-us` (`s-us-05`) | **DPTM** (`2026-12-23`); **não verificado** para `video de recuerdo` | Segurança acústica (`vídeo` ES vs. `video` AL; adotar `video` por frequência majoritária, ou evitar quando desnecessário). |
| Varredura (de ultrassom) / Ultrassonografista / Conduta clínica / Habilitar (profissionalmente) | `scan` / `sonographer or imaging professional` / `clinical management` / `credential` | `exploración ecográfica` (`barrido`) / `profesional de ecografía` (`ecografista`) / `conducta clínica` / `habilitación profesional` | `s-us` (`s-us-06`) | **DPTM** (`2026-12-23`); **não verificado** para `habilitación profesional` genérica | Alinhado à Decisão I3 (sem títulos locais). |

### 5.11 Formas uniformizadas entre faixas (espelho das 25 linhas decididas em `2026-12-17`)

Esta seção fixa a forma única em espanhol correspondente a cada uma das 25 uniformizações da Seção 5.11 de `glossario-pt-en.md`, prevalecendo sobre eventuais sinônimos citados nas notas das seções anteriores.

| # | Termo-fonte (pt-BR) | Forma decidida (en-US) | Forma única decidida (`es` neutro) | Fonte em espanhol e data de acesso | Observação de uso |
| ---: | --- | --- | --- | --- | --- |
| — | Sala (de exame) | `imaging room` | `sala de imagen` | **OIEA-SSG46** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Em contexto já estabelecido, pode-se usar `la sala`; `mesa de examen` e `solicitud de examen` mantêm `examen`. |
| — | Preparo (do paciente para o exame), em título | `Patient Prep` | `Preparación del paciente` | **RadInfo-ES** (`2026-12-23`) | Em títulos da `m09` e `s-tc-05`. |
| 1 | Comando de respiração | `breathing instructions` | `instrucciones de respiración` | **Bontrager-ES** (Referência editorial) | Usar sempre a mesma forma nas 40 unidades. |
| 2 | Espiras / enrolamento | `turns` / `primary and secondary windings` / `turns ratio` | `espiras` / `devanado primario y secundario` / `relación de transformación` | **Bushong-ES** (Referência editorial) | `espiras` para voltas; `devanados` para bobinas do transformador. |
| 3 | Radiação de freamento | `bremsstrahlung (braking radiation)` | `radiación de frenado (bremsstrahlung)` | **OIEA-SSG46** (`2026-12-23`, 4×); **Bushong-ES** (Referência editorial) | Glosa `(bremsstrahlung)` apenas na 1.ª menção (`m04-02`, `m19-05`). |
| 4 | Placa de imagem (CR) | `imaging plate (IP)` | `placa de imagen` (`placa de fósforo fotoestimulable` na 1.ª explicação) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Unifica `m05` e `m22`. |
| 5 | Imagem residual / sinal residual | `ghost image` / `residual signal` | `imagen fantasma` / `señal residual` | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `imagen fantasma` para o artefato visível; `señal residual` para a carga retida. |
| 6 | Lista de trabalho | `Modality Worklist`, depois `worklist` | `lista de trabajo (Modality Worklist)`, depois `lista de trabajo` | **SEFM-PECCRD** (`2026-12-23`) | Forma com o termo DICOM na 1.ª explicação da unidade. |
| 7 | Análise de rejeição | `reject analysis`; `reject log` | `análisis de imágenes rechazadas`; `registro de imágenes rechazadas` | **OIEA-SSG46** (`2026-12-23`); **SEFM-PECCRD** (`2026-12-23`) | Unifica `m06` e `m23`. |
| 8 | Acesso (venoso) | `IV access` / `IV line` / `IV tubing` / `IV site` | `acceso venoso` / `vía intravenosa` / `línea de infusión` / `sitio de punción` | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Conforme o contexto clínico. |
| 9 | Tensão | `kVp` (radiografia) / `kV` (TC e física) | `kVp` (ajuste em radiografia) / `kV` (TC e potencial físico) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | `tensión del tubo` continua como nome da grandeza. |
| 10 | Canto externo do olho | `outer canthus` | `canto externo del ojo` | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Unifica `m08-04` e `m25-02`. |
| 11 | Anatômico | `anatomical` | `anatómico` / `anatómica` | **DPTM** (`2026-12-23`) | Em todas as unidades (`posición anatómica`). |
| 12 | Dobra (artefato de RM) | `wraparound` | `solapamiento (aliasing)` | **Bushong-ES** (Referência editorial) | Glosa `(aliasing)` na 1.ª menção de cada unidade. |
| 13 | Bobina de recepção | `receiver coil` | `bobina receptora` | **Bushong-ES** (Referência editorial) | Unifica `m11`, `m29` e `s-rm`. |
| 14 | Almofadas isolantes | `dry, nonconductive pads` | `almohadillas secas no conductoras` | **RadInfo-ES** (`2026-12-23`) | Unifica `m11-05` e `s-rm-06`. |
| 15 | Vazio de sinal / perda de sinal | `signal void` / `signal loss` | `vacío de señal` / `pérdida de señal` | **Bushong-ES** (Referência editorial) | `vacío de señal` junto a metal; `pérdida de señal` em decaimento geral. |
| 16 | Bloco acolchoado (DXA) | `padded positioning block`, depois `padded block` | `bloque acolchado de posicionamiento`, depois `bloque acolchado` | **não verificado** | Unifica `m12-05` e `m30`. |
| 17 | Aquisição / modo helicoidal | `helical scanning` / `helical mode` | `adquisición helicoidal` / `modo helicoidal` | **SEFM-PECCRD** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Processo vs. modo de operação. |
| 18 | Serviço-escola | `clinical training site`; `teaching lab` / `simulation lab` | `servicio docente`; `laboratorio didáctico` / `laboratorio de simulación` | **não verificado** | Cenário didático das unidades. |
| 19 | Acompanhante | `companion`; `family member` | `acompañante`; `familiar` (quando o parentesco é dito) | **OIEA-SSG46** (`2026-12-23`) | Consistente na `m01` e demais unidades. |
| 20 | Apoios de posicionamento | `positioning aids`; `foam support` | `elementos de apoyo`; `soporte de espuma` | **não verificado** | Unifica `m16`, `m27`, `m30`, `m31`. |
| 21 | Enfermaria | `inpatient unit` | `unidad de hospitalización` | **não verificado** | Evita divergência ES (`planta`) vs. AL (`sala de internación`). |
| 22 | Cadastro / prontuário | `medical record`; `patient chart` | `historia clínica` (`registro del paciente` em contexto de sistema) | **DPTM** (`2026-12-23`); **OIEA-SSG46** (`2026-12-23`) | Ver § 3: evita `expediente clínico` (MX). |
| 23 | Manequim | `manikin` | `maniquí de posicionamiento` (boneco didático); `maniquí` (objeto de teste de CQ) | **OIEA-SSG46** (`2026-12-23`) | Diferenciar no texto quando ambos puderem se confundir. |

---

### 5.12 Adendo TRI-C2 — termos novos de `m02` a `m14` (`2026-12-23`)

Termos técnicos recorrentes encontrados na tradução em volume do lote 1 (`m02`–`m14`) que ainda não possuíam entrada própria nas seções 5.1 a 5.11. Cada entrada traz fonte em espanhol e data de acesso (`2026-12-23` ou referência editorial), ou **`não verificado`** quando sem fonte primária confirmada.

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Observação |
| --- | --- | --- | --- | --- | --- |
| Marcador radiopaco | `radiopaque marker` | `marcador radiopaco` | `m02` (`m02-02`) | **Bontrager-ES** (Referência editorial) | Marcador físico colocado antes da exposição (`D`/`I`). |
| Anotação digital | `digital annotation` | `anotación digital` | `m02` (`m02-02`) | **não verificado** | Rótulo inserido em pós-processamento (não substitui marcador físico). |
| Plano oblíquo | `oblique plane` | `plano oblicuo` | `m02` (`m02-03`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Plano inclinado entre os planos ortogonais. |
| Superficial / Profundo | `superficial` / `deep` | `superficial` / `profundo` | `m02` (`m02-03`, `m02-05`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Termos direcionais anatômicos. |
| Proporção direta / Proporção inversa | `direct proportion` / `inverse proportion` | `proporción directa` / `proporción inversa` | `m03` (`m03-02`) | **não verificado** | Relação matemática básica em fundamentos quantitativos. |
| Próton / Nêutron | `proton` / `neutron` | `protón` / `neutrón` | `m03` (`m03-03`) | **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Partículas do núcleo atômico. |
| Ionização / Isótopo | `ionization` / `isotope` | `ionización` / `isótopo` | `m03` (`m03-03`) | **OIEA-GSR3** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Física atômica e radiação ionizante. |
| Indução (tensão induzida) | `induction` (`induced voltage`) | `inducción` (`tensión inducida`) | `m03` (`m03-05`) | **Bushong-ES** (Referência editorial) | Princípio de funcionamento do transformador. |
| Cintilador | `scintillator` | `centelleador` | `m04` (`m04-01`), `m05` (`m05-01`) | **OIEA-SSG46** (`2026-12-23`, 1×); **Bushong-ES** (Referência editorial) | Converte raios X em luz em detectores indiretos. |
| Fotodiodo / Matriz de fotodiodos | `photodiode` / `photodiode array` | `fotodiodo` / `matriz de fotodiodos` | `m04` (`m04-01`), `m05` (`m05-01`) | **Bushong-ES** (Referência editorial) | Conversão de luz em carga elétrica em DR indireta. |
| Camada fotocondutora / Selênio amorfo | `photoconductive layer` / `amorphous selenium` | `capa fotoconductora` / `selenio amorfo` | `m04` (`m04-01`), `m05` (`m05-01`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Detector de conversão direta. |
| Iodeto de césio | `cesium iodide` | `yoduro de cesio` | `m05` (`m05-01`) | **Bushong-ES** (Referência editorial) | Cintilador estruturado em DR indireta. |
| Matriz de transistores | `transistor array` | `matriz de transistores` | `m05` (`m05-01`) | **Bushong-ES** (Referência editorial) | Leitura eletrônica (`TFT`) em painel plano. |
| Detector de painel plano indireto / direto (conversão indireta / direta) | `indirect` / `direct flat-panel detector` (`indirect` / `direct conversion`) | `detector de panel plano indirecto` / `directo` (`conversión indirecta` / `directa`) | `m04` (`m04-01`), `m05` (`m05-01`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Arquiteturas de radiografia digital. |
| Exposição médica / ocupacional / do público | `medical` / `occupational` / `public exposure` | `exposición médica` / `exposición ocupacional` / `exposición del público` | `m04` (`m04-05`) | **OIEA-SSG46** (`2026-12-23`, 103×, 75×, 25×); **OIEA-GSR3** (`2026-12-23`) | As três categorias de exposição do OIEA. |
| Monitoração individual | `individual monitoring` | `vigilancia individual` | `m04` (`m04-05`) | **OIEA-GSR3** (`2026-12-23`) | Uso de dosímetro pessoal ocupacional. |
| Área livre | `unrestricted area` | `zona de libre acceso` | `m04` (`m04-05`) | **não verificado** | Em contraste com `zona controlada` e `zona supervisada`. |
| Prevenção de acidentes | `accident prevention` | `prevención de accidentes` | `m04` (`m04-05`) | **OIEA-SSG46** (`2026-12-23`, 6×) | Segurança radiológica em instalações médicas. |
| Imobilizador mecânico | `mechanical immobilizer` | `inmovilizador mecánico` | `m04` (`m04-06`) | **não verificado** | Contenção sem exposição ocupacional manual. |
| Radiografia odontológica intraoral | `intraoral dental radiography` | `radiografía dental intraoral` | `m04` (`m04-06`) | **OIEA-SSG46** (`2026-12-23`, `radiografía dental`); **Bontrager-ES** (Referência editorial) | Modalidade odontológica. |
| Dupla exposição | `double exposure` | `doble exposición` | `m05` (`m05-01`) | **Bushong-ES** (Referência editorial) | Artefato em CR por reutilização sem apagamento. |
| Reescala | `rescaling` | `reescalado` | `m05` (`m05-03`, `m05-06`), `m06` (`m06-03`) | **não verificado** | Ajuste automático do brilho digital pelo histograma. |
| Borrão geométrico | `geometric blur` | `borrosidad geométrica` | `m06` (`m06-01`, `m06-05`) | **Bushong-ES** (Referência editorial) | Penumbra causada por ponto focal e `DORI`/`DFRI`. |
| Projeção ortogonal | `orthogonal projection` | `proyección ortogonal` | `m07` (`m07-02`, `m07-06`) | **Bontrager-ES** (Referência editorial) | Duas projeções a 90° entre si. |
| Processo estiloide da ulna / Epicôndilo lateral / Tubérculo menor | `ulnar styloid process` / `lateral epicondyle` / `lesser tubercle` | `apófisis estiloides del cúbito` / `epicóndilo lateral` / `tubérculo menor` | `m07` (`m07-01`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado a `apófisis` e `cúbito` (§ 5.5). |
| Articulação radioulnar distal / Extremidade esternal (da clavícula) | `distal radioulnar joint` / `sternal end` | `articulación radiocubital distal` / `extremo esternal` | `m07` (`m07-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado a `cúbito` (`radiocubital`). |
| Margem medial / Ângulo inferior / Espinha da escápula | `medial border` / `inferior angle` / `scapular spine` | `borde medial` / `ángulo inferior` / `espina de la escápula` | `m07` (`m07-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos escapulares. |
| Tendão do quadríceps / Linha intercristal | `quadriceps tendon` / `intercristal line` | `tendón del cuádriceps` / `línea intercrestal` | `m07` (`m07-03`, `m07-05`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos de joelho e coluna lombar (`L4`–`L5`). |
| Cavidades pleurais / Ossos nasais / Ângulo da mandíbula | `pleural cavities` / `nasal bones` / `angle of the mandible` | `cavidades pleurales` / `huesos nasales` / `ángulo de la mandíbula` | `m08` (`m08-03`, `m08-04`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Marcos de tórax e face. |
| Aparelho auditivo | `hearing aid` | `audífono` | `m08` (`m08-05`) | **DPTM** (`2026-12-23`) | Objeto removível antes de radiografia craniana ou RM. |
| Amamentação / Diabetes / Derrame (AVC) | `breastfeeding` / `diabetes` / `stroke` | `lactancia` / `diabetes` / `accidente cerebrovascular` | `m09` (`m09-03`, `m09-06`) | **OIEA-SSG46** (`2026-12-23`, `lactancia` 20×); **DPTM** (`2026-12-23`) | Condições clínicas em triagem e comunicação. |
| Injetor (de contraste) | `injector` | `inyector` | `m09` (`m09-05`, `m09-06`) | **OIEA-SSG46** (`2026-12-23`, 2×); **RadInfo-ES** (`2026-12-23`) | Bomba injetora de meio de contraste. |
| Inchaço no rosto / Congestão nasal / Tontura / Suor frio | `facial swelling` / `stuffy nose` / `dizziness` / `cold sweat` | `hinchazón facial` / `congestión nasal` / `mareo` / `sudor frío` | `m09` (`m09-05`) | **DPTM** (`2026-12-23`); **RadInfo-ES** (`2026-12-23`) | Sinais clínicos de reação adversa a contraste. |
| Braille | `braille` | `braille` | `m09` (`m09-06`) | **não verificado** | Recurso de acessibilidade na comunicação com o paciente. |
| Artérias ilíacas comuns / Aorta descendente / Cartilagens costais / Osso compacto | `common iliac arteries` / `descending aorta` / `costal cartilage` / `compact bone` | `arterias ilíacas comunes` / `aorta descendente` / `cartílagos costales` / `hueso compacto` | `m10` (`m10-01`, `m10-02`, `m10-04`) | **DPTM** (`2026-12-23`) | Anatomia seccional de tórax e abdome em TC. |
| Rótulos de segurança em RM (`MR Safe`, `MR Conditional`, `MR Unsafe`) | `MR Safe`, `MR Conditional`, `MR Unsafe` | `"MR Safe"`, `"MR Conditional"`, `"MR Unsafe"` | `m11` (`m11-01`, `m11-06`) | **RadInfo-ES** (`2026-12-23`) | Mantidos nos rótulos padronizados internacionais ASTM F2503. |
| Adesivo de medicamento / Bomba de insulina | `medication patch` / `insulin pump` | `parche medicado` / `bomba de insulina` | `m11` (`m11-01`, `m11-06`) | **RadInfo-ES** (`2026-12-23`, `bomba de insulina`); **não verificado** para `parche medicado` | Triagem de dispositivos e adesivos com metal em RM. |
| Tesla (`T`) / Núcleos de hidrogênio / Líquido articular | `tesla` / `hydrogen nuclei` / `joint fluid` | `tesla (T)` / `núcleos de hidrógeno` / `líquido articular` | `m11` (`m11-02`–`m11-04`) | **BIPM-SI** (`2026-12-23`); **Bushong-ES** (Referência editorial); **DPTM** (`2026-12-23`) | Fundamentos de RM e contraste articular. |
| Bobina embutida (em RM) | `built-in coil` | `bobina integrada` | `m11` (`m11-05`) | **não verificado** | Bobina fixa no corpo do equipamento de RM. |
| Jaleco de manga longa / Terapia com radiofármaco | `long-sleeved lab coat` / `radiopharmaceutical therapy` | `bata de manga larga` / `terapia con radiofármaco` | `m13` (`m13-02`) | **OIEA-SSG46** (`2026-12-23`); **OMS-SegPac** (`2026-12-23`) | Alinhado a `bata` (§ 3) e medicina nuclear terapêutica. |
| Arco em C portátil / Centro cirúrgico / Propé | `mobile C-arm` / `operating room` / `shoe covers` | `arco en C portátil` / `quirófano` / `cubrezapatos` | `m13` (`m13-05`, `m13-06`) | **OIEA-SSG46** (`2026-12-23`, `quirófano` 3×); **não verificado** para `arco en C portátil` e `cubrezapatos` | Radiologia intervencionista e centro cirúrgico. |
| Radionuclídeo / Segregação (de resíduos) | `radionuclide` / `segregation` | `radionúclido` / `segregación` | `m14` (`m14-05`) | **OIEA-SSG46** (`2026-12-23`, `segregación` 2×); **OIEA-GSR3** (`2026-12-23`); **DPTM** (`2026-12-23`) | Gestão de resíduos e rejeitos radioativos. |
| Resíduo infectante e patológico / químico / farmacêutico / Recipiente rígido de perfurocortantes | `infectious and pathological waste` / `chemical` / `pharmaceutical waste` / `rigid sharps container` | `residuo infeccioso y patológico` / `residuo químico` / `residuo farmacéutico` / `recipiente rígido de material cortopunzante` | `m14` (`m14-05`) | **OMS-SegPac** (`2026-12-23`) | Classificação de resíduos de serviços de saúde da OMS. |
| Reencapar (agulha) / Processadora de filmes | `recapping` / `film processor` | `reencapuchar` / `procesadora de películas` | `m14` (`m14-05`) | **não verificado** | Prática vetada com agulhas e resíduos químicos de processamento. |

---

### 5.13 Adendo TRI-C3 — termos novos de `m15` a `m27` (`2026-12-23`)

Termos técnicos recorrentes encontrados na tradução em volume do lote 2 (`m15`–`m27`) que ainda não possuíam entrada própria nas seções 5.1 a 5.12. Cada entrada traz fonte em espanhol e data de acesso (`2026-12-23` ou referência editorial), ou **`não verificado`** quando sem fonte primária confirmada.

| Termo (pt-BR) | Termo (en-US) | Termo (es — espanhol neutro) | Unidade(s) / Aula(s) | Fonte em espanhol e data de acesso | Observação |
| --- | --- | --- | --- | --- | --- |
| Alvo de tungstênio | `tungsten target` | `blanco de tungsteno` | `m21` (`m21-01`) | **Bushong-ES** (Referência editorial) | Alinhado a `tungsteno` (§ 5.8.4). |
| Milissievert (`mSv`) | `millisievert` | `milisievert` | `m21` (`m21-02`) | **OIEA-SSG46** (`2026-12-23`, 3×); **BIPM-SI** (`2026-12-23`) | Submúltiplo SI de `sievert`. |
| Coulomb por quilograma / Joule por quilograma | `coulomb per kilogram` / `joule per kilogram` | `culombio por kilogramo` / `julio por kilogramo` | `m21` (`m21-02`) | **BIPM-SI** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Unidades derivadas do SI para exposição e kerma/dose absorvida. |
| Microgray-metro quadrado (`µGy·m²`) | `µGy·m²` | `µGy·m²` | `m21` (`m21-04`) | **OIEA-SSG46** (`2026-12-23`); **BIPM-SI** (`2026-12-23`) | Unidade SI do produto kerma-área (`PKA`). |
| Leitura relativa | `relative reading` | `lectura relativa` | `m21` (`m21-05`, `m21-06`) | **não verificado** | Saída normalizada no laboratório de inverso do quadrado e CSR. |
| Faixa de interesse / Curva de apresentação | `range of interest` / `display curve` | `rango de interés` / `curva de presentación` | `m22` (`m22-01`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Mapeamento de histograma e curva de exibição digital. |
| Pós-processamento | `post-processing` | `posprocesamiento` | `m22` (`m22-02`) | **Bushong-ES** (Referência editorial); **SEFM-PECCRD** (`2026-12-23`) | Grafado junto sem hífen conforme ortografia RAE (`pos-`). |
| Pares de linhas (finas) | `fine line pairs` | `pares de líneas` (`pares de líneas finas`) | `m22` (`m22-03`) | **SEFM-PECCRD** (`2026-12-23`); **Bushong-ES** (Referência editorial) | Padrão de resolução espacial em monitores e testes de CQ. |
| Quadradinho interior de baixo contraste | `low-contrast inner patch` | `recuadro interior de bajo contraste` | `m22` (`m22-03`) | **não verificado** | Elemento descritivo do padrão de teste visual de monitor. |
| Dados de aquisição | `acquisition data` | `datos de adquisición` | `m22` (`m22-04`) | **SEFM-PECCRD** (`2026-12-23`) | Metadados técnicos gerados pela modalidade. |
| Fluxo de exportação anonimizada | `de-identified export workflow` | `flujo de exportación anonimizada` | `m22` (`m22-05`) | **não verificado** | Rotina de ensino/pesquisa sem identificadores do paciente. |
| Cadastro provisório | `temporary registration` | `registro provisional` | `m22` (`m22-06`) | **não verificado** | Cadastro em contingência durante indisponibilidade de RIS/PACS. |
| Etiqueta de identificação | `identification label` | `etiqueta de identificación` | `m23` (`m23-01`) | **não verificado** | Verificação visual de identificação na imagem. |
| Trança de cabelo / Sensor de dedo | `hair braid` / `finger sensor` | `trenza de cabello` / `sensor de dedo` | `m23` (`m23-02`) | **não verificado** | Exemplos de artefato por objeto externo e dispositivo médico. |
| Subexposição / Sobreexposição | `underexposure` / `overexposure` | `subexposición` / `sobreexposición` | `m23` (`m23-04`) | **OIEA-SSG46** (`2026-12-23`, 1× e 3×); **Bushong-ES** (Referência editorial) | Desvios de exposição avaliados pelo índice de exposição e ruído. |
| Base pulmonar / Largura do campo | `lung base` / `field width` | `base pulmonar` / `ancho del campo` | `m23` (`m23-05`) | **Bontrager-ES** (Referência editorial); **DPTM** (`2026-12-23`, `base pulmonar`) | Critérios de cobertura e colimação em radiografia de tórax. |
| Taxa de rejeição | `reject rate` | `tasa de rechazo` | `m23` (`m23-06`) | **SEFM-PECCRD** (`2026-12-23`) | Indicador de controle de qualidade no programa de rejeitadas. |
| Ossos tarsais / metatarsais / Mediopé | `tarsals` / `metatarsals` / `midfoot` | `tarsianos` / `metatarsianos` / `mediopié` | `m24` (`m24-01`, `m24-06`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Grupos ósseos e região anatômica do pé. |
| Tendão patelar / Deformidade | `patellar tendon` / `deformity` | `tendón rotuliano` / `deformidad` | `m24` (`m24-02`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Alinhado a `rótula` (§ 3). |
| Movimento multiaxial / Entorse | `multiaxial motion` / `sprain` | `movimiento multiaxial` / `esguince` | `m24` (`m24-03`, `m24-06`) | **DPTM** (`2026-12-23`) | Mecânica articular do quadril e trauma de tornozelo. |
| Celdillas etmoidales | `ethmoid air cells` | `celdillas etmoidales` | `m25` (`m25-04`) | **DPTM** (`2026-12-23`); **Bontrager-ES** (Referência editorial) | Cavidades do seio etmoidal em radiografia de crânio/seios. |
| Adulto voluntário (não grávido) / Feto | `non-pregnant adult volunteer` / `fetus` | `adulto voluntario no embarazado` / `feto` | `m27` (`m27-02`, `m27-05`) | **OIEA-SSG46** (`2026-12-23`, `voluntario` 33×, `feto` 54×) | Imobilização assistida em pediatria e proteção em gestantes. |

---

## 6. Lista consolidada de termos marcados como `"não verificado"`

Todos os termos abaixo estão sem fonte oficial espanhola (OIEA, OMS, SEFM, DPTM, RadInfo-ES, BIPM-SI ou livro-texto em espanhol) e ficam marcados como **`não verificado`** (**82 linhas** na Seção 5: **34 linhas** na Seção 5.7 de UI/gamificação + **32 linhas** nas seções 5.6 e 5.8–5.11 + **10 linhas** no adendo TRI-C2 § 5.12 + **6 linhas** no adendo TRI-C3 § 5.13) para revisão humana ou decisão de produto:

1. **Interface, navegação e gamificação (34 linhas da Seção 5.7 — convenção de UI do app):**
   `Estudiar`, `Perfil`, `Ruta (Ruta de estudio)`, `Unidad`, `Lección`, `Evaluación (Checkpoint)`, `Hito`, `Vidas` vs. `Corazones`, `Racha`, `Liga semanal / Clasificación`, `Repaso`, `Practicar / Práctica`, `Meta diaria`, `XP`, `Logros / Insignias`, `Decoraciones`, `<Nombre de la app> Ilimitado` *(decisão em aberto)*, `Muestra de 30 minutos`, `Restaurar compras / Gestionar suscripción`, `Ajustes`, `Recordatorio de estudio / Notificaciones`, `Copia de seguridad en iCloud`, `Efectos de sonido / Vibración`, `Créditos de imágenes`, `Pista / Explicación`, `Continuar / Omitir / Siguiente`, `Se recarga cada {minutes} min`, `Sala de imagen (situaciones de sala)`, `Evaluación / Evaluaciones`, `Marco Dorado`, `Insignia Cometa`, `Tarjeta Dorada`, `Recordatorios de estudio`, `Cuenta de Apple`.
2. **Termos operacionais, pedagógicos ou sem norma internacional única em espanhol (19 entradas nas seções 5.6 e 5.8–5.11):**
   - `profesional de imagen` / `profesional de imagen diagnóstica` (§ 5.6, § 5.8.1 — escolha deliberada de neutralidade pela Decisão I3, sem título regulado único);
   - `servicio docente` / `laboratorio didáctico` / `laboratorio de simulación` (§ 5.6, § 5.10.1, § 5.11);
   - `unidad` e convenção de nomes do elenco (`Profa. Lia`, `Sra. Marta`, `Sr. Jorge`) (§ 5.8.1);
   - `tabla de transferencia` (`m17`, § 5.8.2);
   - `asa del tubo de rayos X` (`m17`, § 5.8.2);
   - `teclado de la consola de control` (`m17`, § 5.8.2);
   - `toma de oxígeno` (`m17`, § 5.8.2);
   - `botón de llamada` / `timbre de llamada` (`m17`, § 5.8.2);
   - `texto incrustado en la imagen` (`m22`, § 5.8.7);
   - `caída del sistema / procedimiento escrito de contingencia` (`m22`, § 5.8.7);
   - `conciliar registros / fusionar estudios` (`m22`, § 5.8.7);
   - `aceptar con reservas` (`m06-06`, § 5.9.1);
   - `sala de trauma / unidad de hospitalización / maniquí de posicionamiento` (`m25`, `m16`, § 5.9.2, § 5.10.1, § 5.11);
   - `soporte de espuma / banda de inmovilización / madre, padre o tutor / piel frágil / audición reducida / riesgo de caída / barra de apoyo / andador` (`m27`, § 5.9.2, § 5.11);
   - `bloque acolchado de posicionamiento / posicionador de pie` (`m30`, § 5.9.2, § 5.11);
   - termos específicos de radiologia veterinária (`cuña de espuma`, `tutor/propietario`) (`m31`, § 5.9.2);
   - terminologia forense SWGDE (`cadena de custodia`, `envase sellado`, `precinto`, `entrega firmada`, `libro de registro`) e de conservação de acervo (`radiografía de objetos`, `taller de conservación`, `cordón de aislamiento`) (`m31`, § 5.9.2);
   - `personal de traslado` (`camillero`/`celador`), `canal autorizado del servicio`, `autorizar un implante en RM / turno simulado`, `conducto de evacuación / botón de quench`, `práctica clínica supervisada`, `video de recuerdo`, `habilitación profesional` (`m11`, `m14`, `s-rm`, `s-us`, § 5.10).
3. **Termos novos do adendo TRI-C2 sem fonte oficial confirmada (10 linhas da Seção 5.12):**
   `anotación digital` (`m02`), `proporción directa / proporción inversa` (`m03`), `zona de libre acceso` (`m04`), `inmovilizador mecánico` (`m04`), `reescalado` (`m05`, `m06`), `braille` (`m09`), `parche medicado` (`m11`, na linha híbrida com `bomba de insulina`), `bobina integrada` (`m11`), `arco en C portátil` e `cubrezapatos` (`m13`, na linha híbrida com `quirófano`), `reencapuchar` e `procesadora de películas` (`m14`).
4. **Termos novos do adendo TRI-C3 sem fonte oficial confirmada (6 linhas da Seção 5.13):**
   `lectura relativa` (`m21`), `recuadro interior de bajo contraste` (`m22`), `flujo de exportación anonimizada` (`m22`), `registro provisional` (`m22`), `etiqueta de identificación` (`m23`), `trenza de cabello / sensor de dedo` (`m23`).

---

## 7. Medição do volume de tradução (medido em `2026-12-23`)

Medição feita na branch `trilha/c1-espanhol-neutro` (base `origin/trilha/plano-mais-15`, SHA `deac28d1`), no Node 20 (`v20.20.2`) e Python 3.

### 7.1 Resumo medido

| Escopo | Arquivos / Unidades | Chaves ou strings | Palavras (`pt-BR`) | Palavras (`en-US`) | Observação |
| --- | --- | ---: | ---: | ---: | --- |
| **253 aulas da trilha `rtg-2026`** (`content-manifest/rtg-2026/aulas/*.json` e `aulas/en-US/*.json`) | 40 unidades / 253 aulas / 1.265 interações | 27.285 strings (`pt-BR`) / 27.273 (`en-US`) | **338.440** *(traduzíveis)* / 366.939 *(todos os valores string)* | **334.263** *(traduzíveis)* / 362.412 *(todos os valores string)* | Exclui chaves técnicas (`id`, `code`, `speaker`, `type`, `role`, `url`, `accessedAt`, `sources`, `sourceIds`, etc.) na coluna "traduzíveis". |
| **Amostra `m01`** (`aulas/en-US/m01.json`) | 1 unidade / 6 aulas / 30 interações | 654 strings (`en-US`) / 666 (`pt-BR`) | 9.506 | 8.940 | Representa ~2,7 % do volume das 253 aulas. |
| **Catálogo principal da interface** (`radiant-app/src/localization/catalog.ts`, 19 módulos `*Copy.ts` + 2 inline) | 20 módulos | **996 chaves (`CopyKey`)** | **4.798** | **4.728** | Todo texto principal da UI (`firstRunCopy` 9, `subscriptionCopy` 67, `heartsCopy` 28, `missionsCopy` 19, `journeyCopy` 59, `reviewCopy` 47, `profileCopy` 109, `creditsCopy` 12, `pushCopy` 48, `leagueCopy` 43, `settingsCopy` 93, `appCopy` 36, `lessonFlowCopy` 189, `checkpointCopy` 43, `homeCopy` 45, `quizCopy` 55, `rewardsCopy` 40, `diagramCopy` 1, `pixelCopy` 51, `catalog` 2). |
| **Textos alternativos de diagramas** (`radiant-app/src/localization/diagramCopy.ts` — `diagramAltEnUS`) | 1 arquivo | **89 chaves** | — *(em specs)* | **2.499** | Acessibilidade dos 89 diagramas em código. |
| **Metadados de créditos de imagem** (`radiant-app/src/localization/creditsMetadata.ts`) | 1 arquivo | **48 entradas / 96 campos** (`alt` + `modification`) | — *(em `imagens.json`)* | **2.184** | Mais função `localizeCreditAuthor*`. |
| **Chaves nativas iOS/Android** (`radiant-app/src/localization/native/*.json`) | 1 JSON por idioma | **4 chaves folha** (`ios`: 2, `android`: 2) | — | **19** | `CFBundleDisplayName`, `NSUserNotificationUsageDescription`, `app_name`, `study_reminders_channel_name`. |
| **Total dentro de `radiant-app/src/localization/`** | — | **1.185 chaves/campos** (996 + 89 + 96 + 4) | — | **9.430** | Escopo total de interface + acessibilidade em `localization/`. |
| **Complementares fora de `localization/`** (`unidades-en-US.json` + `rtgImageAlt.ts`) | 2 arquivos | **102 campos/chaves** (40×2 + 22) | — | **1.775** (1.144 + 631) | Necessários na Rodada 2 para paridade completa da trilha `es`. |

### 7.2 Comandos usados para a medição

```bash
# 1. Palavras das 253 aulas (pt-BR e en-US)
python3 - <<'PY'
import glob, json

def measure_lessons(pattern):
    files = sorted(glob.glob(pattern))
    skip_keys = {"id", "code", "unitId", "lessonId", "sourceId", "imageId", "figureId", "kind", "type", "slug", "url", "href", "path", "stage", "format", "interaction", "role", "speaker", "accessedAt", "use", "diagramId", "targetId", "key"}
    skip_blocks = {"sources", "sourceIds", "citations", "meta", "metadata", "targets", "regions", "points", "zones"}
    total_lessons = total_interactions = 0
    trans, all_vals = [], []
    def walk_trans(obj, key=None):
        if isinstance(obj, str):
            if key not in skip_keys: trans.append(obj)
        elif isinstance(obj, list):
            for x in obj: walk_trans(x, key)
        elif isinstance(obj, dict):
            for k, v in obj.items():
                if k not in skip_blocks: walk_trans(v, k)
    def walk_all(obj):
        if isinstance(obj, str): all_vals.append(obj)
        elif isinstance(obj, list):
            for x in obj: walk_all(x)
        elif isinstance(obj, dict):
            for v in obj.values(): walk_all(v)
    for f in files:
        data = json.load(open(f, encoding="utf-8"))
        total_lessons += len(data.get("lessons", []))
        total_interactions += sum(len(l.get("interactions", [])) for l in data.get("lessons", []))
        walk_trans(data); walk_all(data)
    return {"files": len(files), "lessons": total_lessons, "interactions": total_interactions,
            "strings": len(trans), "words_translatable": sum(len(s.split()) for s in trans),
            "words_all_values": sum(len(s.split()) for s in all_vals)}

print("PT-BR:", measure_lessons("content-manifest/rtg-2026/aulas/*.json"))
print("EN-US:", measure_lessons("content-manifest/rtg-2026/aulas/en-US/*.json"))
PY

# 2. Chaves do catálogo da interface em radiant-app/src/localization/ (Node 20)
PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH" node -e '
const fs = require("fs");
const { loadAppContract } = require("./scripts/content/load-app-contract.cjs");
const { catalogs } = loadAppContract("localization/catalog.ts");
const { diagramAltEnUS } = loadAppContract("localization/diagramCopy.ts");
const { creditsMetadataEnUS } = loadAppContract("localization/creditsMetadata.ts");
const { RTG_IMAGE_ALT_EN_US } = loadAppContract("features/student-checkpoints/batches/rtgImageAlt.ts");
const nativeEn = JSON.parse(fs.readFileSync("radiant-app/src/localization/native/en-US.json", "utf8"));
const unidadesEn = JSON.parse(fs.readFileSync("content-manifest/rtg-2026/unidades-en-US.json", "utf8"));
const wc = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
console.log({
  catalogKeys: Object.keys(catalogs["pt-BR"]).length,
  catalogWordsPtBR: Object.keys(catalogs["pt-BR"]).reduce((a, k) => a + wc(catalogs["pt-BR"][k]), 0),
  catalogWordsEnUS: Object.keys(catalogs["en-US"]).reduce((a, k) => a + wc(catalogs["en-US"][k]), 0),
  diagramAltKeys: Object.keys(diagramAltEnUS).length,
  creditsMetadataEntries: Object.keys(creditsMetadataEnUS).length,
  creditsMetadataFields: Object.keys(creditsMetadataEnUS).reduce((a, k) => a + Object.keys(creditsMetadataEnUS[k]).length, 0),
  nativeJsonLeafKeys: Object.keys(nativeEn.ios).length + Object.keys(nativeEn.android).length,
  rtgImageAltKeys: Object.keys(RTG_IMAGE_ALT_EN_US).length,
  unidadesEntries: Object.keys(unidadesEn).length,
});
'
```
