# Guia de Estilo em Espanhol Neutro (`es`) — Trilha `rtg-2026`

> **Base documental:** este guia define o padrão de espanhol neutro pan-hispânico (Espanha e América Latina) para a interface do app e as aulas da trilha `rtg-2026`, partindo da voz do elenco em [`radiant-app/docs/CHARACTER_COPY_VOICE.md`](../../../radiant-app/docs/CHARACTER_COPY_VOICE.md) e [`docs/design/2026-11-13-biblia-de-personagens.md`](../../design/2026-11-13-biblia-de-personagens.md), das decisões do dono em `2026-12-19` ([ADR I3](../../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)) e `2026-12-23` ([ADR trilha +15%](../../adr/ADR-2026-12-23-trilha-mais-15.md)), e do glossário terminológico em [`glossario-pt-en-es.md`](./glossario-pt-en-es.md).

---

## 1. Decisões em aberto para o dono (Porta P1)

Duas escolhas editoriais de produto em espanhol continuam abertas e dependem de confirmação do dono na Porta P1. A amostra [`amostra/m01.json`](./amostra/m01.json) aplica as recomendações abaixo para avaliação prática.

### 1.1 Tratamento do estudante (`tú` ou `usted`) — **decisão em aberto**

| Opção | Alcance geográfico | Efeito no tom do app |
| --- | --- | --- |
| **`tú` (tuteo pan-hispânico)** *(recomendado)* | Compreendido e natural na Espanha, no México, no Peru, no Chile, no Equador, na Venezuela, na América Central e em grande parte da Colômbia; é o padrão de aplicativos educativos em espanhol internacional (equivalente direto ao `você` de `pt-BR` e ao `you` de `en-US`). | Mantém a voz próxima, calma e de mentor acessível definida para Pixel, Profa. Lia, Caio e Duda, sem distância excessiva nem rigidez burocrática. |
| **`usted` (ustedeo)** | Padrão de cortesia formal em todos os países hispanofalantes e de uso cotidiano em partes da Colômbia e da Costa Rica. | Transmite mais distância institucional; pode soar excessivamente formal em falas da colega estudante (Duda) e nos feedbacks curtos de gamificação do Pixel. |
| `vos` / `vosotros` *(descartados)* | `vos` é regional (Rio da Prata e partes da América Central); `vosotros` é exclusivo da Espanha. | **Não usar** em nenhum caso. Para a 2.ª pessoa do plural, usar sempre **`ustedes`**. |

**Recomendação:** adotar **`tú`** na interface, nas instruções de aula e nas falas do elenco dirigidas ao estudante (com **`ustedes`** no plural), **reservando `usted` para falas da equipe dirigidas aos pacientes fictícios (`Sra. Marta`, `Sr. Jorge`)** — espelhando o respeito de sala já presente no português (*"a senhora"*, *"o senhor"*).

> **Exemplos do contraste recomendado (aplicado na amostra `m01.json`):**
> - *Interface / aula (para o estudante):* `"Hoy aprenderás a separar las tareas técnicas de las decisiones clínicas."` / `"Detente, describe la discrepancia y llama a Lia."`
> - *Equipe falando com o paciente fictício:* `"Sra. Marta, respire hondo y contenga el aire un segundo."`
> - *Alternativa caso o dono escolha `usted` global na P1:* `"Hoy aprenderá a separar las tareas técnicas..."` / `"Deténgase, describa la discrepancia y llame a Lia."` (exigiria reescrever apenas as formas verbais e pronominais de 2.ª pessoa antes da Rodada 2).

### 1.2 Nome do app em espanhol — **decisão em aberto**

- No Brasil (`pt-BR`), o app se chama **`Radiant`**.
- Em inglês (`en-US`) e em português fora do Brasil (`pt-PT`, decisão de `2026-12-23`), o app se chama **`RadTech Daily`**, por conflito de marca com o visualizador DICOM *RadiAnt* nos Estados Unidos e na União Europeia (que inclui a Espanha).
- **Em espanhol (`es`), o nome do app ainda não foi decidido pelo dono** ([ADR 2026-12-23](../../adr/ADR-2026-12-23-trilha-mais-15.md)).
- **Regra operacional até a decisão:** não fixar `"Radiant"` nem `"RadTech Daily"` em textos de aula ou traduções em espanhol. Na interface (Rodada 2), toda menção ao nome do produto deve ler exclusivamente a chave parametrizada `appName` do catálogo (`radiant-app/src/localization/catalog.ts`), sem nome escrito à mão em componentes ou lições.

---

## 2. Espanhol neutro pan-hispânico: ortografia e léxico

Todo texto em espanhol deve ser natural e inequívoco tanto na Espanha quanto na América Latina, evitando localismos de qualquer país ou região.

### 2.1 Regras ortográficas e gramaticais (RAE / ASALE)

Base normativa: *Ortografía de la lengua española* (RAE/ASALE, 2010) e *Diccionario panhispánico de dudas* (DPD).

- **Acentuação de maiúsculas:** letras maiúsculas levam acento gráfico normalmente (`Á`, `É`, `Í`, `Ó`, `Ú`, ex.: `Ángulo`, `Índice`, `Órgano`).
- **Capitalização de títulos:** usar **maiúscula apenas na primeira palavra e em nomes próprios** (*sentence case*), padrão do espanhol — diferente do *Title Case* do inglês (`"Entrar en la profesión y cuidar"`, nunca `"Entrar En La Profesión Y Cuidar"`).
- **Sem palavras inteiras em caixa alta ≥ 4 letras:** o contrato de estilo do app (`copy-style-contract.mjs` e `rtg-lesson-lint.mjs`) interpreta texto todo em maiúsculas com 4 ou mais letras como ênfase indevida. Sempre acompanhar siglas de quatro ou mais letras de texto em minúsculas (`"el sistema PACS"`, `"el formato DICOM"`, `"el criterio ALARA"`).
- **Linguagem neutra e centrada na pessoa:** evitar masculino genérico excludente quando uma forma neutra for igualmente natural (`"la persona"`, `"el paciente"`, `"quien realiza el estudio"`, `"el equipo"`). Em cenários em que sexo/gestação faz parte do caso clínico (ex.: atraso menstrual ou mamografia na `m01`), manter o gênero correspondente ao caso. Nunca usar `@`, `x` ou `e` inclusivo artificial (`"todxs"`, `"todes"`), pois quebram leitores de tela (`VoiceOver`/`TalkBack`).
- **Títulos profissionais genéricos (Decisão I3 + Decisão 4):** nunca usar títulos regulados por um país específico como nome da profissão nas aulas:
  - **Evitar:** `TSID`, `técnico superior en imagen para el diagnóstico` (Espanha), `tecnólogo médico` (Chile/Peru), `licenciado en producción de bioimágenes` (Argentina), `técnico radiólogo` (México).
  - **Usar sempre:** **`profesional de imagen diagnóstica`** (forma curta: **`profesional de imagen`**) nas 39 unidades de imagem e **`profesional de radioterapia`** na unidade `s-rt`.

### 2.2 Armadilhas lexicais entre Espanha, América Latina e calques do português/inglês

| Evitar (regionalismo ou calque) | Usar sempre (`es` neutro) | Motivo |
| --- | --- | --- |
| `ordenador` (ES) / `computadora` (AL) | **`equipo`** / **`estación de trabajo`** / **`consola`** | Elimina o divisor léxico Espanha vs. América Latina mantendo precisão técnica. |
| `mandil plomado` (MX/PE) | **`delantal plomado`** | Forma usada no OIEA SSG-46 em espanhol e compreendida em toda a região. |
| `expediente clínico` (MX) | **`historia clínica`** (ou **`registro del paciente`**) | Forma principal no DPTM (RANME/ALANAM) e no OIEA SSG-46. |
| `petición` / `volante` (ES) / `orden` ambígua | **`solicitud de examen`** (forma curta: **`solicitud`**) | Presente no OIEA SSG-46 (25 ocorrências) e clara na Espanha e na América Latina. |
| `reporte` (anglicismo AL) / `laudo` (calque pt-BR) | **`informe`** / **`informe radiológico`** | Termo médico padrão pan-hispânico (DPTM, OIEA SSG-46). |
| `brazalete` (MX/CO) | **`pulsera de identificación`** (`pulsera`) | Compreendido na Espanha e na América Latina sem ambiguidade com o manguito de pressão. |
| `radioscopia` / `escopia` (ES tradicional) | **`fluoroscopia`** | Forma única no OIEA SSG-46 (45 ocorrências), RadInfo-ES e DPTM. |
| `tomografía computada` / `TAC` | **`tomografía computarizada (TC)`** | Forma oficial no OIEA SSG-46, DPTM e RadInfo-ES. |
| `ultrasonido` (para o exame, AL) | **`ecografía`** (reservar `ultrasonido` para a onda acústica) | Recomendação do DPTM e uso do OIEA SSG-46; mencionar `ultrasonido` entre parênteses apenas na 1.ª menção da `s-us`. |
| `coger` (ES; tabu em parte da AL) | **`tomar`** / **`sujetar`** / **`recoger`** | Evita conotação imprópria na América Latina. |
| `plática` (MX) / `charla` informal | **`conversación`** / **`explicación`** | Neutro pan-hispânico. |
| `celular` (AL) / `móvil` (ES) | **`teléfono`** / **`dispositivo`** | Neutro na UI e em orientações de sala. |
| `chequear` / `checar` (anglicismo) | **`verificar`** / **`comprobar`** / **`revisar`** | Preciso e aceito em todo o domínio hispanofalante. |
| `pararse` (AL: levantar-se / ES: deter-se) | **`ponerse de pie`** (levantar-se) / **`detenerse`** (pausar) | Elimina falso amigo interno do espanhol. |
| `chamar` / `pausa` literal como *"parar"* ambíguo | **`hacer una pausa`** / **`detenerse`** | Claro em fluxos de segurança clínica. |
| `perfil` (calque pt-BR para projeção lateral) | **`proyección lateral`** (`lateral`) | Padrão do Bontrager-ES e do DPTM. |
| `lentes` / `anteojos` (AL) | **`gafas plomadas`** / **`protección ocular plomada`** | OIEA SSG-46 usa `gafas` (8 ocorrências, 0 de `anteojos`). |

---

## 3. Pontuação

1. **Sinais duplos obrigatórios:** toda frase interrogativa abre com **`¿`** e fecha com **`?`**; toda exclamativa abre com **`¡`** e fecha com **`!`** (`"¿Qué haces ahora?"`, `"¡Excelente!"`). Nunca omitir o sinal de abertura.
2. **Aspas e pontuação adjacente:**
   - Nos JSONs das aulas e na interface, usar **aspas duplas retas (`"..."`)** (compatível com os validadores e evita mistura com aspas tipográficas).
   - Conforme a *Ortografía de la lengua española* (RAE/ASALE, 2010), **ponto final, vírgula, ponto e vírgula e dois-pontos ficam SEMPRE fora das aspas de fechamento** (`"radiografía de muñeca derecha".`), ao contrário do inglês americano.
3. **Proibição de travessão com espaços:** não usar ` — ` nem ` – ` cercados de espaço (regra do `rtg-lesson-lint.mjs`). Usar vírgula, ponto ou dois-pontos. Em incisos, se indispensável, usar parênteses ou vírgulas.
4. **Enumerações (sem vírgula serial antes de `y`/`o`):** em espanhol não se usa vírgula antes de `y`, `e`, `o`, `u` em listas simples (`"identidad, higiene y comunicación"`, `"tiempo, distancia y blindaje"`).
5. **Dois-pontos:** após dois-pontos no meio de uma frase explicativa, usar **minúscula** (`"Falso: decir lo que muestra la imagen es interpretar."`), reservando maiúscula apenas após dois-pontos que introduzem citação direta completa ou cabeçalho independente.
6. **Reticências (`...`):** usar três pontos seguidos sem espaço antes e com espaço depois (máximo de uso moderado em falas hesitantes da Duda).

---

## 4. Números, datas e unidades no Sistema Internacional (SI)

Conforme a **Decisão 4** ([ADR 2026-12-23](../../adr/ADR-2026-12-23-trilha-mais-15.md)), o conteúdo em espanhol usa **exclusivamente o Sistema Internacional de Unidades (SI)** — sem polegadas (`in`), sem pés (`ft`), sem libras (`lb`), sem Fahrenheit (`°F`) e sem unidades convencionais americanas (`rad`, `rem`, `R`, `mCi`) como padrão.

| Dimensão | Regra para `es` | Exemplos corretos | Evitar |
| --- | --- | --- | --- |
| **Dose e atividade** | SI puro: `Gy`, `mGy`, `Sv`, `mSv`, `Bq`, `MBq`, `mGy·cm`, `Gy·cm²`. | `0,3 mSv`, `50 mSv`, `10 mGy`, `370 MBq` | `5 rem`, `10 mCi`, `2 rad` |
| **Distâncias e anatomia** | Métrico puro: `mm`, `cm`, `m`. DFRI/SID sempre em centímetros (`100 cm`, `180 cm`). | `100 cm`, `180 cm`, `5 mm`, `2 m` | `40 in`, `72 in`, `40 in (100 cm)` |
| **Fatores técnicos e RM/US** | `kVp` (radiografia/fluoroscopia), `kV` (TC e potencial físico), `mA`, `mAs`, `ms`, `s`, `keV`, `MeV`, `MHz`, `kHz`, `T`, `W/kg`, `dB(A)`. | `70 kVp`, `10 mAs`, `1,5 T`, `42,6 MHz`, `1540 m/s` | `70kvp`, `1.5T`, `5 mms` |
| **Espaço antes da unidade e de `%`** | **Um espaço obrigatório** entre número e símbolo da unidade **e antes de `%`** (BIPM-SI e *Ortografía* RAE 2010). **Sem espaço antes de `°`**. Sem ponto abreviativo nem plural nos símbolos. | `5 mm`, `90 %`, `15°`, `2,5 mSv` | `5mm`, `5 mm.`, `90%`, `15 °` |
| **Separador decimal** | **Recomendado: vírgula (`,`)** — padrão do OIEA SSG-46 em espanhol (`0,3 mSv`, `0,07 mm`), da OMS em espanhol, da SEFM e da maioria dos países hispanofalantes (Espanha e América do Sul). *Divergência registrada:* México e América Central usam ponto (`.`); a RAE (2010) aceita ambos e recomenda o ponto para unificação internacional. A decisão final (vírgula vs. ponto) pode ser ratificada pelo dono na Porta P1; até lá, usar **vírgula** de forma consistente em 100% dos textos `es`. | `1,5 T`, `0,5 mm`, `2,5 mSv` | Misturar `1,5 T` e `1.5 T` no mesmo app |
| **Separador de milhar** | **Espaço** em números de cinco ou mais dígitos (e opcionalmente em quatro dígitos apenas em tabelas alinhadas; em texto corrido, quatro dígitos ficam juntos: `1540 m/s`, `2026`). **Nunca usar ponto nem vírgula** para milhares, evitando ambiguidade entre Espanha e México. | `1540 m/s`, `10 000`, `30 000` | `10.000`, `10,000` |
| **Datas e horas** | Em texto de aula, escrever o mês por extenso (`12 de marzo de 1960`) para eliminar a ambiguidade `DD/MM` vs. `MM/DD`. Horas no formato de 24 horas (`14:00`) em textos neutros. | `12 de marzo de 1960`, `14:00` | `03/12/1960`, `2:00 PM` |

---

## 5. Voz do Pixel e do elenco em espanhol neutro

Adaptação fiel de `CHARACTER_COPY_VOICE.md` e da Bíblia de Personagens (`2026-11-13`). **Alertas legados mantidos:** nunca usar `"Lux"` (o mascote é **Pixel**) e nunca chamar o estudante de `"doctor"` / `"doctora"`.

| Personagem | Nome em `es` | Papel e voz em espanhol neutro | Exemplo certo (`es`) | Exemplo errado (`es`) |
| --- | --- | --- | --- | --- |
| **Pixel** | `Pixel` | Guia de estudo curioso, organizado e acolhedor. Fala em 1.ª pessoa (`yo` / `nosotros`), frases curtas, faz perguntas que separam o problema em partes. Nunca repreende nem ironiza. | `"Entonces separemos: ¿qué haces tú, qué no decides y qué llevas a otra persona?"` | `"¡Hola, doctor! ¡¡Lux te va a ayudar a aprobar tu examen nacional!!"` |
| **Profa. Lia** | `Profa. Lia` / `la profesora Lia` (`Lia` no diálogo direto) | Supervisora de estágio do serviço-escola. Metódica, segura, exigente no critério técnico e generosa. Reconhece o acerto antes de ajustar o detalhe. | `"No necesitabas saber la respuesta. Necesitabas detectar la pregunta, y lo hiciste."` | `"Otra vez mal. Ya deberías saber esto de memoria."` |
| **Caio** | `Caio` | Profissional experiente da rotina de sala. Calmo, prático, fala em equipe (`nosotros`), chama o paciente pelo nome com `usted`, nunca interpreta nem antecipa laudo. | `"Si tienes dudas, pregunta. Preferimos que nos llames ahora antes que descubrir un problema después."` | `"Parece neumonía en la pantalla, ya se lo digo al paciente."` |
| **Duda** | `Duda` | Colega estudante no mesmo estágio. Faz as perguntas honestas que o aluno tem receio de fazer, testa atalhos em voz alta na 1.ª pessoa do presente. Nunca é ridicularizada. | `"Primer día. La paciente de la simulación me preguntó si su examen saldrá mal. ¿Qué le respondo?"` | `"Qué tonta soy, siempre se me olvida todo."` |
| **Pacientes fictícios** | `Sra. Marta`, `Sr. Jorge` *(e demais nomes fictícios com `Sra.`/`Sr.`)* | Linguagem cotidiana e leiga, sem jargão técnico; expressam dúvida, dor ou receio reais. O elenco dirige-se a eles com **`usted`**. | `"Disculpe, una consulta rápida: tengo retraso menstrual. ¿Hay algún problema si me hacen la radiografía hoy?"` | `"Sospecho una fractura desplazada del quinto metatarsiano."` |

---

## 6. O que NÃO se traduz (e siglas que mudam em espanhol)

| Categoria | Regra | Exemplos |
| --- | --- | --- |
| **Identificadores internos e chaves JSON** | **Nunca traduzir.** | `unit.id` (`m01`–`m32`, `s-*`), `lesson.id` (`m01-01`), `interaction.id` (`i1`–`i5`), `source.id`, `speaker` (`pixel`, `lia`, `caio`, `duda`, `paciente`), `type`, `role`, `imageId`, `diagramId`, `alvo`. |
| **Siglas internacionais idênticas em `es`** | **Manter inalteradas.** | `AP`, `PA`, `MLO`, `CC`, `TE`, `TR`, `RF`, `HU`, `CTDIvol`, `CTDIw`, `DLP`, `ALARA`, `DICOM`, `PACS`, `RIS`, `PET`, `SPECT`, `CR`, `DR`, `FLAIR`, `STIR`, `DWI`, `SAR`, `BI-RADS`, `DXA`, `LINAC`, `CBCT`, `IMRT`, `VMAT`, `GTV`, `CTV`, `PTV`, `OAR`, `HDR`, `IGRT`, `LUT`, `FOV`, `ROI`, `EI`, `DI`, `SNR`, `VOI`, `ATP`, `XP`, `kVp`, `kV`, `mA`, `mAs`, `mSv`, `mGy`, `keV`, `MeV`, `MHz`, `kHz`, `T1`, `T2`, `T2*`, `B0`. |
| **Siglas que mudam em `es` frente a `pt-BR` e/ou `en-US`** | **Converter obrigatoriamente.** | `DNA` → **`ADN`**, `WHO` → **`OMS`**, `IAEA` → **`OIEA`**, `WMA` → **`AMM`**, `TC`/`CT` → **`TC`**, `RM`/`MRI` → **`RM`**, `MN`/`NM` → **`MN`**, `CAE`/`AEC` → **`CAE`**, `CSR`/`HVL` → **`CHR`**, `CQ`/`QC` → **`CC`** (ou por extenso `control de calidad`), `NRD`/`DRL` → **`NRD`**, `DFRI`/`SID` → **`DFRI`** (com `SID` apenas como sinônimo), `OAD/OAE/OPD/OPE` (`RAO/LAO/RPO/LPO`) → **`OAD/OAI/OPD/OPI`**, marcador `D/E` (`R/L`) → **`D/I`** (*derecha/izquierda*), `IV` → **`IV`** (*intravenoso/a*; mantém sigla), `EPI`/`PPE` → **`EPP`** (equipos de protección personal — ou `equipo de protección`, evitando a divergência `EPI` ES vs. `EPP` AL!). |
| **Nomes próprios do elenco e licenças** | **Manter nomes e códigos de licença.** | `Pixel`, `Lia`, `Caio`, `Duda`, `Sra. Marta`, `Sr. Jorge`; licenças `CC BY 4.0`, `CC0 1.0`, `ISC`, `MIT`, `SIL OFL 1.1`. |
| **Bloco `sources` dos JSONs** | Manter `id`, `url`, `accessedAt`, `use` intactos; manter títulos originais das obras citadas (em inglês ou na língua original) e traduzir `licenseNote` para espanhol, seguindo o padrão de `aulas/en-US/m01.json`. | `iaea-ssg46-2018`, `who-higiene-maos-2009`, `wma-declaracao-lisboa`. |

> **Nota sobre `EPI` vs. `EPP`:** na Espanha usa-se *equipo de protección individual (EPI)* e na América Latina *equipo de protección personal (EPP)*. Para manter espanhol neutro sem sigla regional, preferir no texto corrido **`equipo de protección`** ou nomear a barreira concreta (`guantes`, `mascarilla`, `bata`, `delantal plomado`).

---

## 7. Lista de verificação de neutralidade (Decisão 4 — válida para `pt`, `en` e `es`)

Esta lista operacionaliza a **Decisão 4** do [ADR 2026-12-23](../../adr/ADR-2026-12-23-trilha-mais-15.md) e **vale igualmente para português (`pt-BR`), inglês (`en-US`) e espanhol (`es`)** em todas as aulas, animações explicativas (`explainer`), textos alternativos e textos de interface da trilha `rtg-2026`.

Toda entrega nova ou traduzida deve passar pelos **7 critérios abaixo** antes da revisão:

### 7.1 Critério 1 — Nenhuma lei, decreto, portaria ou norma de um país

- [ ] O texto não cita leis, decretos, portarias, resoluções, normas regulamentadoras ou códigos de um país específico.
- **Exemplos vetados:**
  - `pt`: `LGPD`, `RDC 611`, `RDC`, `Portaria 453`, `NR-32`, `NN 3.01`, `CLT`, `Constituição`, `Código Penal/Civil`, `Lei Brasileira`, `código de ética` nacional.
  - `en`: `HIPAA`, `FDA 21 CFR`, `10 CFR Part 20`, `MQSA`, `OSHA`, `ADA`, `COPPA`, `CCPA`, `Texas SB 2420`, `UK GDPR`, `IR(ME)R`, `PIPEDA`, `Bill 25`.
  - `es`: `Real Decreto`, `RD 601/2019`, `RD 1029/2022`, `NOM-229-SSA1`, `Ley General de Salud`, `LOPDGDD`, `Ley 17.557`, `Decreto 1800`, `Resolución` nacional, `código deontológico` nacional.
- **Substituição neutra:** `"según las normas locales del servicio"` / `"according to facility policy and local rules"` / `"conforme a rotina do serviço e as regras locais"`.
- **Exceção permitida:** leis da física e regras científicas (*lei de Ohm / Ohm's law / ley de Ohm*, *lei do inverso do quadrado / inverse-square law / ley del inverso del cuadrado*, *regra de Bergonié e Tribondeau*).

### 7.2 Critério 2 — Nenhum órgão regulador ou ministério nacional

- [ ] O texto não cita agências reguladoras, autoridades sanitárias ou ministérios de um país.
- **Exemplos vetados:**
  - `pt`: `ANVISA`, `CNEN`, `ANSN`, `INMETRO`, `Ministério da Saúde`, `Vigilância Sanitária`.
  - `en`: `FDA`, `NRC`, `CDC`, `EPA`, `MHRA`, `Health Canada`, `ARPANSA`, `Department of Health`.
  - `es`: `CSN` (Consejo de Seguridad Nuclear), `COFEPRIS`, `INVIMA`, `ANMAT`, `ISP`, `DIGESA`, `Ministerio de Sanidad`, `Ministerio de Salud`, `Secretaría de Salud`.
- **Permitidos (organismos internacionais):** `OIEA` / `IAEA`, `OMS` / `WHO`, `OPS` / `PAHO`, `ICRP` / `CIPR`, `ICRU`, `IEC`, `BIPM`, `AMM` / `WMA`.

### 7.3 Critério 3 — Nenhum conselho profissional, associação nacional ou exame de certificação local

- [ ] O texto não cita conselhos de classe, colégios profissionais nacionais nem promete preparo para provas ou registros de um país.
- **Exemplos vetados:**
  - `pt`: `CONTER`, `CRTR`, `CFM`, `CRM`, `COFEN`, `COREN`, `CBR`, `concurso público`.
  - `en`: `ARRT`, `ASRT`, `HCPC`, `CAMRT`, `MRPBA`, `registry exam`, `board exam`, `exam prep`.
  - `es`: `SEGRA`, `COPTESS`, `colegios oficiales`, `oposiciones`, `examen nacional de habilitación`, `matrícula nacional`.
- **Observação:** entidades científicas usadas como referência factual (ex.: `ESR/EFRS`, `SEFM`, `RadiologyInfo/RSNA-ACR`) podem aparecer no bloco interno `sources` para rastreabilidade bibliográfica, mas **nunca** como autoridade regulatória ou conselho profissional no texto dirigido ao aluno.

### 7.4 Critério 4 — Nenhuma moeda ou preço fixo no texto

- [ ] Nenhum texto de aula ou string de interface fixa moeda ou valor monetário (`R$`, `US$`, `$`, `€`, `£`, `MX$`, `ARS`, `COP`, `PEN`, `reais`, `dollars`, `euros`, `pesos`, `soles`).
- Na interface de assinatura, preços e símbolos monetários vêm exclusivamente do retorno localizado da loja (`StoreKit` / `Play Billing`).

### 7.5 Critério 5 — Nenhuma marca comercial, fabricante ou sigla proprietária

- [ ] Nenhum texto cita marcas de fabricantes de equipamentos, meios de contraste comerciais, hospitais reais ou siglas proprietárias de console (ex.: `CareDose`, `Auto-mA`, `TSE` vs. `FSE` proprietário, `NEX`/`NSA`) quando existe termo técnico genérico.
- **Exceções técnicas universais aceitas:** padrões abertos e epônimos científicos sem equivalente neutro (`DICOM`, `PACS`, `RIS`, `BI-RADS`, `Bucky`, `Doppler`, `Hounsfield`, `Larmor`, `Fourier`, `Compton`, `Bergonié y Tribondeau`), nomes de licenças (`CC BY 4.0`, `CC0 1.0`, `SIL OFL 1.1`), e nomes de plataforma estritamente na UI de sistema (`iCloud`, `Apple`, `Game Center`).

### 7.6 Critério 6 — Nenhum sistema de saúde nacional, costume local ou unidade não-SI

- [ ] Nenhum texto cita sistemas públicos ou privados de saúde de um país.
  - **Vetados:** `SUS`, `UBS`, `UPA`, `SAMU` (`pt`); `NHS`, `Medicare`, `Medicaid`, `VA`, `HMO` (`en`); `SNS`, `IMSS`, `ISSSTE`, `EPS`, `OSDE`, `PAMI`, `Fonasa`, `Isapre`, `EsSalud`, `SIS`, `obras sociales` (`es`).
- [ ] Todas as grandezas físicas, anatômicas, de dose e de distância usam **unidades no SI** (`mGy`, `Gy`, `mSv`, `Sv`, `Bq`, `mm`, `cm`, `m`, `s`, `ms`, `T`, `MHz`, `kVp`/`kV`, `mAs`). Nas novas unidades e em todo o espanhol, não introduzir unidades imperiais (`in`, `ft`, `lb`, `°F`) nem unidades convencionais de radiação (`rad`, `rem`, `R`, `mCi`) como padrão.
- [ ] Nenhum gentílico, nome de país ou referência cultural restrita (`"no Brasil"`, `"in the U.S."`, `"en España"`, `"en México"`, feriados nacionais, horários comerciais locais).

### 7.7 Critério 7 — Títulos profissionais genéricos e vocabulário livre de regionalismos

- [ ] A profissão usa o termo genérico do idioma, sem título regulado local:
  - `pt-BR`: **`profissional de imagem`** / **`profissionais de bioimagem e imagem diagnóstica`** (e **`profissional de radioterapia`** em `s-rt`) — ver `scripts/content/rtg-profession-terms.mjs`.
  - `en-US`: **`imaging professional`** / **`diagnostic imaging professional`** (e **`radiation therapist`** em `s-rt`).
  - `es`: **`profesional de imagen`** / **`profesional de imagen diagnóstica`** (e **`profesional de radioterapia`** em `s-rt`).
- [ ] Em `es`, zero ocorrências de `vos`, `vosotros`, `ordenador`, `computadora`, `mandil`, `expediente clínico`, `coger`, `checar`/`chequear`, `celular`/`móvil`, `plática`, `reporte` (para informe radiológico) ou `laudo`.

### 7.8 Verificação automática sugerida (para estender `rtg-national-terms.mjs` na Rodada 2)

Na Rodada 2 (Faixa A), os padrões abaixo podem ser incorporados ao verificador automático de aulas para cobrir `es` (em complemento às guardas já existentes em `scripts/content/rtg-national-terms.mjs` e `scripts/content/rtg-profession-terms.mjs` para `pt-BR` e `en-US`):

```text
Normas/órgãos/sistemas (es):
  Real Decreto | RD \d+ | NOM-\d+ | Ley General de Salud | LOPDGDD | Ley \d+
  CSN | COFEPRIS | INVIMA | ANMAT | DIGESA | SEGRA | COPTESS
  IMSS | ISSSTE | Fonasa | EsSalud | OSDE | PAMI | SNS | EPS | obras sociales
  Ministerio de (Sanidad|Salud) | Secretaría de Salud | en España | en México | español(a|es)? | mexican[oa]s?

Profissão regional (es):
  TSID | técnico superior en imagen | tecnólogo médico | licenciado en (producción de )?bioimágenes | técnico radiólogo

Moedas e não-SI (pt/en/es):
  R\$ | US\$ | € | £ | MX\$ | \b\d+\s*(in|ft|lb|rem|mrem|rad|mCi)\b

Regionalismos lexicais (es):
  \b(vosotros|ordenador|computadora|mandil|expediente clínico|checar|chequear|coger|plática|laudo)\b
```
