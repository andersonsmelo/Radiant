# Guia de Estilo em Inglês Americano (`en-US`) — Lançamento EUA

> **Base documental:** este guia adapta para inglês americano (`en-US`) a voz do elenco definida em [`radiant-app/docs/CHARACTER_COPY_VOICE.md`](../../../radiant-app/docs/CHARACTER_COPY_VOICE.md) e [`docs/design/2026-11-13-biblia-de-personagens.md`](../../design/2026-11-13-biblia-de-personagens.md), combinada com as decisões do dono em `2026-11-29` (`docs/plans/2026-11-29-lancamento-eua.md`, § 2) e o glossário terminológico em [`glossario-pt-en.md`](./glossario-pt-en.md).

---

## 1. Alerta crítico sobre documentos legados (leitura obrigatória antes de traduzir)

Ao consultar `radiant-app/docs/CHARACTER_COPY_VOICE.md` como referência de tom, **não copie dois resíduos históricos** daquele arquivo:

1. **Nome do mascote:** `CHARACTER_COPY_VOICE.md` ainda cita o nome antigo *"Lux"*. O mascote em produção é **Pixel** (324 menções nas 40 aulas; `0` menções a "Lux" como nome). **Nunca use "Lux"** em inglês.
2. **Tratamento do usuário:** `CHARACTER_COPY_VOICE.md` tem o exemplo legado *"Olá, doutor(a)."*. O público do app são **estudantes e tecnólogos em radiologia (*radiologic technology students / technologists*)**, não médicos. **Nunca chame o usuário de *"doctor"*** em inglês.

---

## 2. Ortografia americana (`en-US`) e armadilhas britânicas (`en-GB`)

Todo texto de aula, interface, acessibilidade, tela legal e ficha de loja deve seguir estritamente **inglês americano (`en-US`)**.

### Regras gerais
- `-ize` em vez de `-ise`: `visualize`, `localize`, `ionize`, `stabilize`, `standardize`, `minimize`, `optimize`.
- `-er` em vez de `-re`: `center`, `meter`, `millimeter`, `centimeter`, `liter`, `fiber`, `caliber`.
- `-or` em vez de `-our`: `color`, `tumor`, `behavior`, `favor`.
- Consoante simples antes de sufixo quando a última sílaba é átona: `labeling`, `modeling`, `canceled`, `traveled`, `focused`.
- `practice` tanto como substantivo quanto como verbo (nunca *"practise"*).
- Vírgula serial (*Oxford comma*) em listas de três ou mais itens: `time, distance, and shielding`.
- Aspas duplas (`"..."`) com ponto e vírgula **dentro** das aspas no padrão americano (`"lateral projection,"`), exceto quando preservar literais técnicos/código.

### Tabela de armadilhas frequentes em radiologia (`en-US` vs `en-GB`)

| Evitar (`en-GB` ou calque pt-BR) | Usar sempre (`en-US`) |
| --- | --- |
| `paediatric`, `oesophagus`, `foetus`, `oedema` | **`pediatric`**, **`esophagus`**, **`fetus`**, **`edema`** |
| `haemorrhage`, `ischaemia`, `anaesthesia`, `orthopaedic` | **`hemorrhage`**, **`ischemia`**, **`anesthesia`**, **`orthopedic`** |
| `tumour`, `artefact`, `grey`, `greyscale` | **`tumor`**, **`artifact`**, **`gray`**, **`grayscale`** |
| `manoeuvre`, `centre`, `millimetre`, `programme` | **`maneuver`**, **`center`**, **`millimeter`**, **`program`** |
| `profile` (para radiografia em perfil) | **`lateral`** (`lateral projection`) |
| `orthostatic` (para paciente em pé) | **`upright`** (ou `erect`) |
| `dorsal decubitus` (deitado de costas sem raio horizontal) | **`supine`** (reservar `decubitus` para feixe horizontal) |
| `x-ray technician` / `doctor` (para o estudante) | **`radiologic technologist`** / **`radiologic technology student`** |
| `focus-film distance (FFD)` / `chassis` | **`source-to-image-receptor distance (SID)`** / **`cassette`** (em CR) ou **`image receptor (IR)`** |
| `luxation` (para luxação articular) | **`dislocation`** |
| `non-ionising` / `ionising` | **`nonionizing`** / **`ionizing`** |

---

## 3. Números, unidades e convenções de texto técnico

As escolhas finais de unidade aguardam a **Decisão D8** do dono (ver recomendação completa em [`glossario-pt-en.md`](./glossario-pt-en.md) § 2). Até a D8 ser fechada, siga este padrão provisório recomendado:

- **Separador decimal:** ponto (`.`), nunca vírgula (`1.5 T`, `0.5 mm`, `2.5 mSv`).
- **Separador de milhar:** vírgula (`,`) em números ≥ 1.000 (`1,000`, `10,000`).
- **Espaço antes da unidade:** sempre colocar 1 espaço entre o número e a unidade (`70 kVp`, `10 mAs`, `1.5 T`, `5 mm`), **exceto** `%` e `°` (`15°`, `90%`).
- **Dose e radiação:** SI como principal (`mGy`, `Gy`, `mSv`, `Sv`, `MBq`), com unidade convencional entre parênteses apenas quando o contexto didático exigir conversão (`50 mSv (5 rem)`).
- **Distâncias de posicionamento (SID):** notação dupla no padrão Bontrager/Merrill's — `40 in (100 cm)` e `72 in (180 cm)`.
- **Cortes, anatomia e blindagem:** métrico puro (`mm`, `cm`, `m`).
- **Horários e datas na UI:** formato americano (`12-hour` ou locale do dispositivo; datas por extenso como `November 29, 2026` na loja/documentos legais, ou ISO `2026-11-29` apenas em documentação técnica interna).

---

## 4. Tratamento do leitor e tom editorial

- **Pessoa gramatical:** segunda pessoa direta (**`you`**), ativa e concisa. Evitar construções impessoais distantes (*"the student must ensure that..."*) quando um comando direto funciona melhor (*"Check the side marker before exposing."*).
- **Relação com o leitor:** colega de estudo respeitoso e instrutor acessível. Nunca infantilizar, nunca dar bronca, nunca usar jargão acadêmico vazio.
- **Linguagem neutra em gênero:** usar `they/them` singular ou reescrever no plural quando não houver paciente específico; preferir linguagem centrada na pessoa (`pregnant patient`, `older adult`, `patient with claustrophobia`).
- **Ritmo mobile-first:** frases curtas (1 ideia por frase, preferencialmente ≤ 18 palavras em cartões de lição). Na interface:
  - títulos de tela: 1–3 palavras;
  - botões (CTA): 1–3 palavras, verbo no imperativo (`Continue`, `Start Review`, `Check Answer`, `Restore Purchases`);
  - subtítulos e dicas: ≤ 2 linhas em tela de iPhone padrão, preservando legibilidade em fonte ampliada (AX5).
- **Sem culpa nem pânico:** erros fazem parte do treino. Corrija o raciocínio em 1–2 frases e mostre o critério prático antes de avançar.

---

## 5. Voz do Pixel e do elenco em inglês

O currículo tem cinco papéis recorrentes. Cada personagem mantém sua função pedagógica e sua voz distinta em `en-US`, adaptadas diretamente da Bíblia de Personagens e de `CHARACTER_COPY_VOICE.md`.

### 5.1 Pixel (guia de estudo e mascote)
- **Papel:** acompanha a jornada, faz a pergunta que organiza o raciocínio, usa analogias do cotidiano e celebra constância sem exagero.
- **Regras de voz:** fala em primeira pessoa (`I` / `we`), frases curtas, caloroso sem ser infantil, curioso sem parecer bobo. Nunca dá lição de moral quando o aluno erra ou perde sequência.
- **Exemplos em `en-US`:**
  - *Certo (onboarding):* `"Ready for your first lesson? Five minutes is plenty to get started."`
  - *Certo (feedback de erro):* `"Close! That changes the beam angle, not the distance. Let's look at why."`
  - *Certo (sequência perdida):* `"Fresh start today. One short lesson gets your rhythm back."`
  - *Certo (estado vazio de revisão):* `"All caught up for now. Come back later to lock these concepts in."`
  - *Errado:* `"Hello, Doctor! Lux is SO excited to help you crush your ARRT exam!!"` *(viola 4 regras de uma vez: "Doctor", "Lux", excesso de exclamações e promessa de exame ARRT).*

### 5.2 Prof. Lia (supervisora clínica / docente)
- **Papel:** supervisora do serviço-escola (`clinical instructor` / `supervisor`). Enxuta, segura, exigente no critério técnico e respeitosa com o estudante.
- **Como nomear em `en-US`:** **`Prof. Lia`** (ou **`Lia`** nas falas seguintes da mesma cena; equivalente natural a `Profa. Lia` no corpus pt-BR).
- **Regras de voz:** reconhece o acerto de raciocínio antes de ajustar o detalhe; nunca humilha; usa vocabulário técnico preciso sem prolixidade.
- **Exemplos em `en-US`:**
  - *Certo:* `"Good catch on the breathing instruction. Now check the side marker before you step behind the barrier."`
  - *Errado:* `"Wrong again. You should already know how to position a chest x-ray."`

### 5.3 Caio (tecnólogo de rotina / equipe da sala)
- **Papel:** tecnólogo experiente da rotina (`staff radiologic technologist`). Calmo, prático, trabalha em equipe (`we`), fala com o paciente pelo nome com clareza e **nunca** dá diagnóstico nem antecipa laudo.
- **Regras de voz:** linguagem operacional limpa, foco em segurança e conforto do paciente, orientações passo a passo.
- **Exemplos em `en-US`:**
  - *Certo (para o aluno):* `"Let's double-check the order and verify two patient identifiers before we bring her in."`
  - *Certo (para o paciente):* `"Ms. Marta, take a deep breath in and hold it for just a second. You're doing great."`
  - *Errado:* `"Looks like pneumonia on the screen — I'll tell the patient right away."` *(viola escopo profissional do tecnólogo).*

### 5.4 Duda (colega estudante)
- **Papel:** colega de turma (`fellow student`). Faz as perguntas honestas que o aluno teria vergonha de perguntar, testa atalhos mentais em voz alta (1ª pessoa do presente) e ajuda a expor erros comuns sem constrangimento.
- **Regras de voz:** coloquial natural americana (sem gíria datada), curiosa, nunca ridicularizada pela cena.
- **Exemplos em `en-US`:**
  - *Certo:* `"Wait — if I increase kVp, do I get more contrast or less? I always mix those two up."`
  - *Errado:* `"Haha, I'm so dumb, I forgot everything again!"` *(nunca autodepreciativa nem ridicularizada).*

### 5.5 Pacientes fictícios (`Dona Marta`, `Seu Jorge`)
- **Papel:** pacientes fictícios recorrentes (298 menções somadas nas aulas) que trazem contexto humano e restrições reais (dor, falta de ar, claustrofobia, dúvida sobre radiação).
- **Adaptação de honoríficos:** traduzir **`Dona Marta` → `Ms. Marta`** e **`Seu Jorge` → `Mr. Jorge`** (ou `Mr. George`? **Manter `Mr. Jorge`** — nome próprio comum nos EUA e preserva continuidade com os assets/metadados do projeto).
- **Regras de voz:** inglês leigo, cotidiano, sem jargão médico; nunca se autodiagnostica; pode expressar desconforto ou dúvida real.
- **Exemplos em `en-US`:**
  - *Certo:* `"My shoulder really hurts when I lift it that high — is there another way we can do this?"`
  - *Errado:* `"I suspect a glenohumeral dislocation affecting my rotator cuff."`

---

## 6. O que NÃO se traduz (e o que se adapta)

| Categoria | Regra | Exemplos |
| --- | --- | --- |
| **Identificadores internos e chaves de código** | **Nunca traduzir.** | `m01`–`m32`, `s-ir`, `s-md`, `s-mn`, `s-od`, `s-rm`, `s-rt`, `s-tc`, `s-us`, `radiant.liga.semanal.xp`, chaves de JSON, rotas e `sourceIds`. |
| **Siglas internacionais idênticas em en-US** | **Manter inalteradas.** | `AP`, `PA`, `MLO`, `CC`, `TE`, `TR`, `RF`, `HU`, `DLP`, `CTDIvol`, `DAP`, `KAP`, `SID`, `OID`, `SOD`, `ALARA`, `DICOM`, `PACS`, `PET`, `SPECT`, `CR`, `DR`, `FLAIR`, `STIR`, `DWI`, `SAR`, `BI-RADS`, `DXA`, `LINAC`, `CBCT`, `IMRT`, `VMAT`, `GTV`, `CTV`, `PTV`, `DNA`, `IV`, `XP`, `kVp`, `mAs`, `mA`, `mSv`, `mGy`, `keV`, `MHz`, `T1`, `T2`. |
| **Siglas brasileiras que MUDAM em en-US** | **Converter obrigatoriamente.** | `TC` → `CT`, `RM` → `MRI`, `MN` → `NM`, `CAE` → `AEC`, `CSR` → `HVL`, `CQ` → `QC`, `OAD/OAE/OPD/OPE` → `RAO/LAO/RPO/LPO`, marcador `D/E` → `R/L`. |
| **Nomes próprios do elenco** | **Manter nomes; adaptar apenas honoríficos.** | `Pixel`, `Lia` (`Prof. Lia`), `Caio`, `Duda`, `Ms. Marta`, `Mr. Jorge`. |
| **Nome do app nos EUA (D2)** | **Não usar `"Radiant"` em textos voltados ao usuário nos EUA.** | Usar marcador configurável / chave de marca da Faixa A até o dono escolher o nome oficial na Porta P2 (`docs/store/eua/nomes-candidatos.md`). |
| **Créditos de imagens (`ImageCreditsScreen`)** | **Não traduzir** nomes de autores, títulos originais de artigos nem códigos de licença (`CC BY 4.0`, `CC0 1.0`, `ISC`, `MIT`, `SIL OFL 1.1`). **Traduzir** descrições `alt`, `modification` e rótulos de tela. | `Public Domain` (para `Domínio público`), mantendo URL da fonte e URL da licença intactas. |
| **Referências regulatórias brasileiras nas aulas** | **Adaptar para o princípio geral de proteção radiológica** sem citar normas brasileiras (ex.: CNEN, RDC Anvisa, CONTER) como se vigorassem nos EUA, e sem prometer conformidade legal específica de estado americano não verificada. | Explicar o conceito (ex.: limites ocupacionais anuais, controle de acesso, consentimento) de forma compatível com a prática americana. |

---

## 7. Guardas editoriais, legais e de loja (regras inegociáveis)

1. **Decisão D1 — Zero menção a `ARRT` e `ASRT`:** nunca mencionar `ARRT`, `ASRT`, *"ARRT exam prep"*, *"pass your registry"* ou *"board-certified review"* no app, nas aulas ou na ficha da loja. Usar termos neutros: **`radiology study`**, **`radiologic technology concepts`**, **`positioning and safety practice`**.
2. **Fronteira FDA (educacional, não diagnóstico):** nunca escrever que o app ajuda a diagnosticar, tratar ou tomar decisões clínicas à beira-leito. Manter o aviso educacional nos documentos legais e no app: *"For educational study only — not medical advice, diagnosis, or clinical decision support."*
3. **Assinatura transparente (ROSCA / Califórnia AB 2863 / Apple 3.1.2):**
   - chamar a amostra de 30 minutos de **`30-Minute Preview`** (nunca *"Free Trial"*, pois não converte automaticamente em assinatura paga);
   - listar **todos** os benefícios pagos na tela de assinatura e na loja (`Unlimited Hearts` + `3 exclusive Pixel decorations`);
   - destacar sempre o preço real cobrado (especialmente o valor **anual total**) antes de qualquer equivalência mensal.
4. **Avaliações e claims (FTC 16 CFR Part 465):** nunca usar afirmações sem prova (`"#1 radiology app"`, `"trusted by thousands"`, `"reviewed by U.S. faculty"` antes de existir revisão formal na D5) nem incentivos condicionados a nota alta.
5. **Acessibilidade (`VoiceOver` em `en-US`):** textos alternativos (`alt`) de figuras e imagens clínicas devem descrever a estrutura anatômica ou relação geométrica sem entregar a resposta da questão (ex.: *"Chest radiograph showing ribs, lungs, and cardiac silhouette"* em vez de *"Correct answer: PA chest"*).
