# EUA-A9c — destino dos achados da EUA-B8r na faixa A

Cada um dos 233 achados da revisão `EUA-B8r-revisao-faixa-A.md` que cabem à faixa A tem aqui um destino: 223 nas 20 unidades (`m01` a `m16`, `s-ir`, `s-md`, `s-mn`, `s-od`) e 10 em `radiant-app/src/localization/diagramCopy.ts`. Os 6 achados de `rtgImageAlt.ts` são da faixa B nesta rodada e não entram. Feito em 2026-12-04 sobre `origin/eua/a8-juncao-e-revisao` (`8d4dc06f`). Nenhum arquivo em português, nenhum gabarito, identificador ou contagem mudou.

## Contagem

**233 achados: 164 aplicados, 55 aplicados com outra redação, 14 recusados, 0 parados por depender de mudança no português.**

| Escopo | Achados | Aplicados | Com outra redação | Recusados | Parados | Além da lista | Tipos além da lista |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| `m01` | 35 | 24 | 11 | 0 | 0 | 56 | 9 sugestão m01, 46 gênero, 1 resumo |
| `m02` | 20 | 10 | 8 | 2 | 0 | 44 | 43 releitura, 1 gênero |
| `m03` | 32 | 29 | 3 | 0 | 0 | 35 | 35 releitura |
| `m04` | 19 | 10 | 6 | 3 | 0 | 2 | 1 título, 1 resumo |
| `m05` | 17 | 11 | 5 | 1 | 0 | 1 | 1 resumo |
| `m06` | 18 | 12 | 4 | 2 | 0 | 1 | 1 resumo |
| `m07` | 16 | 13 | 2 | 1 | 0 | 1 | 1 resumo |
| `m08` | 1 | 0 | 0 | 1 | 0 | 1 | 1 resumo |
| `m09` | 0 | 0 | 0 | 0 | 0 | 2 | 1 título, 1 resumo |
| `m10` | 7 | 7 | 0 | 0 | 0 | 1 | 1 resumo |
| `m11` | 4 | 4 | 0 | 0 | 0 | 1 | 1 resumo |
| `m12` | 6 | 5 | 1 | 0 | 0 | 1 | 1 resumo |
| `m13` | 7 | 5 | 2 | 0 | 0 | 2 | 1 resumo, 1 título |
| `m14` | 6 | 6 | 0 | 0 | 0 | 9 | 1 título, 1 resumo, 7 gênero |
| `m15` | 5 | 3 | 2 | 0 | 0 | 2 | 1 título, 1 resumo |
| `m16` | 5 | 3 | 1 | 1 | 0 | 8 | 1 título, 1 resumo, 6 gênero |
| `s-ir` | 8 | 6 | 2 | 0 | 0 | 10 | 1 resumo, 9 gênero |
| `s-md` | 6 | 3 | 2 | 1 | 0 | 2 | 1 gênero, 1 resumo |
| `s-mn` | 6 | 6 | 0 | 0 | 0 | 15 | 14 gênero, 1 resumo |
| `s-od` | 5 | 3 | 1 | 1 | 0 | 8 | 7 gênero, 1 resumo |
| **20 unidades** | **223** | **160** | **50** | **13** | **0** | **202** | 9 sugestão m01, 91 gênero, 18 resumo, 78 releitura, 6 título |
| `diagramCopy.ts` | 10 | 4 | 5 | 1 | 0 | 0 | — |
| **Total** | **233** | **164** | **55** | **14** | **0** | **202** | |

Os 14 recusados: 10 são divergências entre faixas que esperam o tecnólogo (`mannequin` em `m02`, `m05`, `m06` duas vezes, `m07` e `m08`; `anatomic` em `m02`; `kV` e a glosa de `bremsstrahlung` em `m04`; `teaching clinic` em `s-md`), 3 não procedem contra o português (`m04-06` "inverse square", a pista de `s-od-03` e a de `m16-03`, que o original entrega do mesmo jeito) e 1 é de diagrama (`ciclo-de-testes`).

"Além da lista" são as correções que não vieram de um achado: a releitura integral de `m02` (43) e de `m03` (35), os pronomes com gênero herdado do português, as nove sugestões da `m01` e o alinhamento de título e resumo ao mapa da trilha.

## Como foi feito e o que não cobre

- Um corretor por unidade (20 subagentes Claude Opus), com as mesmas instruções: conferir cada achado contra o português, aplicar ou recusar, procurar aspas simples de citação e pronome com gênero herdado, e alinhar título e resumo ao mapa. As descrições de diagramas foram conferidas e corrigidas pelo consolidador.
- O consolidador conferiu por script, em cada unidade: lint e paridade verdes; só strings de texto visível mudaram em relação ao commit anterior (545 strings nas 20 unidades, nenhuma em `sources`, `competency`, `diagramIdeas`, ids, `correct` ou `alvo`); o número de linhas de cada tabela bate com o número de achados do revisor; e os sete erros confirmados pelo controlador estão corrigidos no arquivo.
- **As redações finais não foram relidas uma a uma pelo consolidador.** A decisão de aplicar, reescrever ou recusar é de cada corretor; as 78 correções de releitura de `m02` e `m03` e as 91 trocas de pronome são julgamento de modelo e ninguém as revisou depois.
- A `m01` trocou por forma neutra também pacientes de cenários de gestação e de mamografia (linhas `gênero` de `m01-04` e `m01-06`). As outras unidades mantiveram o pronome nesses cenários. Fica para o tecnólogo ou o dono decidir.

## Descrições de diagramas (`diagramCopy.ts`)

| # | Classe | Diagrama | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- |
| 1 | a | `artefatos-de-rm` | aplicado | one with a dark void with a bright, distorted border |
| 2 | a | `radiografia-roteiro` | aplicado com outra redação | "bright margins on the film." O português diz "no filme" e não fala de colimação; só "light" virou "bright". |
| 3 | a | `seios-da-face-frente` | aplicado com outra redação | "large areas at the top and bottom". "Masses" sugeria lesão; "sinus spaces" nomearia o que a figura pede para identificar. |
| 4 | c | `dxa-dois-feixes` | aplicado com outra redação | "Bone densitometer in isometric view". É a segunda forma do glossário e não põe a sigla na descrição. |
| 5 | c | `dxa-posicionamento` | aplicado com outra redação | "Two bone densitometer tables seen from the feet" |
| 6 | c | `ossos-do-pe` | aplicado | great toe on top |
| 7 | d | `dosimetro-no-corpo` | aplicado | ponto final acrescentado |
| 8 | d | `bexiga-e-uretra` | aplicado com outra redação | "Bladder shown open, with its inner folds". "Contours" perderia o relevo interno. |
| 9 | d | `ciclo-de-testes` | recusado | "Timeline of a piece of equipment" é inglês corrente, e "Equipment testing timeline" acrescenta "testing", que o português evita e que a aula pede para o aluno reconhecer. |
| 10 | d | `dano-ao-dna` | aplicado | one single-strand break and one double-strand break |

## Unidades

As seções abaixo são as tabelas de cada unidade, como cada corretor as entregou.

## m01 — Entering the Profession and Patient Care

Achados da EUA-B8r: 35. Aplicados: 24 · Aplicados com outra redação: 11 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m01-01 | interactions[2].statements[1].text | aplicado com outra redação | Saying who reviews the image and that results come in the report guides her without interpreting. (restaura "without interpreting"; "a designated provider" sugerido passava de 1,2× no lint e se afastava de "o serviço designa") |
| 2 | a | m01-02 | interactions[4].statements[1].text | aplicado com outra redação | Terms like erect positioning and suspended maximal inspiration work well to explain the step to the patient. (acrescenta "to the patient", do português) |
| 3 | a | m01-04, m01-05 | m01-04 concept.body; m01-05 interactions[0].options[2].feedback | aplicado com outra redação | m01-04: "In MRI, some implants can be scanned safely under specific conditions, and the team needs the exact type." (mantém "tipo exato", sem "and model") / m01-05: Pausing is not canceling: some implants can be scanned safely, and the team evaluates them. |
| 4 | a | m01-06 | interactions[1].feedbackIncorrect | aplicado | Rebuild the workflow with the questions: who is it, what is ordered, did they understand, and only then acquisition. Recheck what each card assumes. |
| 5 | b | m01-02 | interactions[1].help | aplicado com outra redação | Look for the question someone could answer with a single word of agreement. (volta à forma do português, que aponta a pergunta de resposta única sem nomear "state") |
| 6 | b | m01-02 | interactions[1].distractors[1] | aplicado com outra redação | initial (o lint reprova "sign": a resposta "state" passa de 1,2× do maior distrator; "initial" mantém o sentido de "assine") |
| 7 | c | m01-05 | interactions[4].context | aplicado | Simulated CT exam. Mr. Jorge is already lying on the table. … |
| 8 | c | m01-03, m01-06 | sanitize (11 ocorrências) | aplicado com outra redação | "clean your hands" / "perform hand hygiene" conforme a frase: m01-03 scene.lines[0], concept.body, interactions[2].items[0,2,4], checkpoint[1].prompt e options[0].label, recovery.transfer.options[3].label; m01-06 concept.body ("Hand hygiene is performed…"), interactions[1].items[0], checkpoint[1].options[0].label e .feedback ("sanitized hands" → "hand hygiene") |
| 9 | d | unit, m01-06 | unit.summary; interactions[4].prompt | aplicado | unit.summary: "…patient ID, hand hygiene, reasons to pause, privacy, and communication." / m01-06: "…all checked out with no unresolved concerns." (ver "resumo" em Além da lista) |
| 10 | d | m01-01 | interactions[0].options[3].label | aplicado | Ask the diner at the next table who saw it all. |
| 11 | d | m01-01 | interactions[1].items[3].label | aplicado | Choose which exam addresses the patient's symptoms |
| 12 | d | m01-01 | interactions[4].prompt | aplicado com outra redação | At the simulated CT reception desk, a family member asks you for a "quick preview" on whether their father's scan was normal. You saw the image during acquisition. What is your role? ("their" em vez de "his": acompanhante sem gênero definido) |
| 13 | d | m01-01 | interactions[2].feedbackIncorrect; interactions[4].options[1].feedback | aplicado | "…or explain how results are shared?" / "You acknowledged the request and explained how to get the results without interpreting the image." (= sugestão m01 nº 3) |
| 14 | d | m01-01 | closing.title | aplicado | Knowing your role (= sugestão m01 nº 1) |
| 15 | d | m01-01 | closing.line.text | aplicado | If you're unsure, ask. We'd rather hear from you now than find out something went wrong later. (= sugestão m01 nº 2) |
| 16 | d | m01-01 | checkpoint[1].prompt | aplicado | During simulation, the instructor gives an instruction you only half understood. The equipment is already set up. Which action counts as asking for support? |
| 17 | d | m01-01 | recovery.guided.item.options[1].label | aplicado | Adjust the controls by trial and error until the screen changes. |
| 18 | d | m01-01, m01-02, m01-05 | doubt (5 ocorrências) | aplicado com outra redação | m01-01: "repeating to reassure her…", "bring a question to the team", "Describing what is unclear lets you…"; m01-02: "Picking the chart name dismisses the mismatch without resolving it."; m01-05: "Referring back to an earlier explanation leaves their question unanswered." ("their": paciente sem gênero definido) |
| 19 | d | m01-02 | concept.body | aplicado | … Here, all charts and wristbands are simulated. |
| 20 | d | m01-02 | concept.body; concept.keyPoints[1]; recovery.guided.item.options[0].feedback, [2].label, [2].feedback | aplicado | "Place in line, room, or bed never identify anyone." / "…never the room or place in line." / "…without relying on place in line." / "Rely on the waiting-room order." / "The waiting order shows who is called next, not who the person is." |
| 21 | d | m01-02 | closing.line.text | aplicado | Good questions mean you never have to guess. Next, we'll look at hand hygiene. (= sugestão m01 nº 4, terceira forma) |
| 22 | d | m01-02 | recovery.guided.item.options[1].feedback | aplicado | Saying the name leads the patient to agree. Ask the person to state their details. |
| 23 | d | m01-03, m01-02, m01-06 | script (4 ocorrências) | aplicado | m01-03 closing.title: "Hand hygiene and surface cleaning" (= sugestão m01 nº 5); m01-03 interactions[2].prompt: "Put this simulation workflow in order, …"; m01-02 interactions[2].feedbackCorrect: "This applies to this workflow; …"; m01-06 interactions[1].feedbackCorrect: "This fits this workflow; …" |
| 24 | d | m01-03 | interactions[3].options[1].feedback; recovery.guided.item.options[1,3].feedback | aplicado | "Fresh gloves over unwashed hands…" / "Gloves over unwashed hands…" / "…touching it with contaminated hands." |
| 25 | d | m01-03 | closing.line.text | aplicado | We can catch up when we're behind. We can't undo exposing someone to germs. (= sugestão m01 nº 6) |
| 26 | d | m01-04 | interactions[1].prompt | aplicado | Ms. Marta said her period is late, and the order is for an abdominal radiograph. Judge each statement about what happens next. |
| 27 | d | m01-04 | interactions[3].options[0].feedback | aplicado | What he told you doesn't match the form. No one enters the MRI room until the team resolves the discrepancy. (= sugestão m01 nº 7) |
| 28 | d | m01-04 | checkpoint[1].options[2].label | aplicado com outra redação | Having the team screen them before they enter. ("them/they": acompanhante sem gênero; distratores ajustados igual, ver Além da lista) |
| 29 | d | m01-04 | recovery.guided.item.options[0].feedback | aplicado | With order and history in conflict, you paused and reached out to someone who can clarify the side. |
| 30 | d | m01-05 | interactions[1].statements[1].text e feedbackCorrect | aplicado com outra redação | Calling patients the facility's way, without naming the exam or reason, protects privacy. / feedbackCorrect: "You saw that calling patients the facility's way, without naming the exam or reason, protects privacy, …" ("using the facility's method" passava de 1,2× no lint) |
| 31 | d | m01-05 | closing.line.text | aplicado | Got it. I'll talk about Mr. Jorge with the care team in private and share only what they need to know. (= sugestão m01 nº 8) |
| 32 | d | m01-06 | interactions[0].options[0].feedback | aplicado | The image stays in the system, and the request goes to someone who can authorize study material. |
| 33 | d | m01-06 | interactions[3].options[2].feedback | aplicado | You caught the new detail, paused before exposure, and reported it to your supervisor in the patient's own words. |
| 34 | d | m01-06 | closing.title | aplicado | Putting the workflow into practice (= sugestão m01 nº 9) |
| 35 | d | m01-06 | checkpoint[0].options[2].feedback | aplicado com outra redação | The new detail came up before the door: you kept the patient outside the room and called the team that evaluates the device. ("the patient" em vez de "her": paciente sem gênero definido) |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | sugestão m01 | m01-01 | closing.title | Knowing what is yours | Knowing your role (= achado nº 14) |
| 2 | sugestão m01 | m01-01 | closing.line.text | When in doubt, nobody here minds being called in. … | If you're unsure, ask. We'd rather hear from you now than find out something went wrong later. (= achado nº 15) |
| 3 | sugestão m01 | m01-01 | interactions[4].options[1].feedback | …explained the path to the results… | …explained how to get the results without interpreting the image. (= achado nº 13) |
| 4 | sugestão m01 | m01-02 | closing.line.text | Good questions mean you never have to guess. In the next lesson, care continues with your hands. | Good questions mean you never have to guess. Next, we'll look at hand hygiene. (terceira forma do parecer; = achado nº 21) |
| 5 | sugestão m01 | m01-03 | closing.title | Hands and surfaces in the script | Hand hygiene and surface cleaning (= achado nº 23) |
| 6 | sugestão m01 | m01-03 | closing.line.text | A delayed schedule we can make up. … | We can catch up when we're behind. We can't undo exposing someone to germs. (= achado nº 25) |
| 7 | sugestão m01 | m01-04 | interactions[3].options[0].feedback | His statement contradicts the form. With that discrepancy open, … | What he told you doesn't match the form. No one enters the MRI room until the team resolves the discrepancy. (= achado nº 27) |
| 8 | sugestão m01 | m01-05 | closing.line.text | Got it. About Mr. Jorge, I speak with the team, … | Got it. I'll talk about Mr. Jorge with the care team in private and share only what they need to know. (= achado nº 31) |
| 9 | sugestão m01 | m01-06 | closing.title | The workflow is yours | Putting the workflow into practice (= achado nº 34) |
| 10 | gênero | m01-01 | interactions[4].options[2].label | Show the image on screen so he can decide. | Show the image on screen so they can decide. |
| 11 | gênero | m01-01 | interactions[4].options[3].label | Tell him to come back another day without explanation. | Tell them to come back another day without explanation. |
| 12 | gênero | m01-01 | interactions[4].options[3].feedback | Sending him away without explaining leaves him without guidance. Revisit what you can s… | Sending them away without explaining leaves them without guidance. Revisit what you can… |
| 13 | gênero | m01-01 | scene.lines[0].text | First day. The simulated patient asked me if her exam will show anything wrong. What do… | First day. The simulated patient asked me if their exam will show anything wrong. What … |
| 14 | gênero | m01-03 | scene.lines[1].text | The table touched him, and you touched the table. And where is the next patient going t… | The table touched them, and you touched the table. And where is the next patient going … |
| 15 | gênero | m01-03 | interactions[4].prompt | The patient rested her chin and hands on the detector stand and left; the next patient … | The patient rested their chin and hands on the detector stand and left; the next patien… |
| 16 | gênero | m01-03 | interactions[4].options[1].label | Clean the supports she touched. | Clean the supports the patient touched. |
| 17 | gênero | m01-03 | interactions[4].feedbackCorrect | You broke both paths: the surface she touched and the hands that will touch the next pe… | You broke both paths: the surface the patient touched and the hands that will touch the… |
| 18 | gênero | m01-03 | checkpoint[0].prompt | You adjusted the height of the table the simulated patient was lying on, without touchi… | You adjusted the height of the table the simulated patient was lying on, without touchi… |
| 19 | gênero | m01-03 | checkpoint[0].options[0].feedback | The table was in contact with him. Revisit: the fifth moment exists for this exact case. | The table was in contact with the patient. Revisit: the fifth moment exists for this ex… |
| 20 | gênero | m01-04 | checkpoint[1].options[0].label | Nothing, since the exam is not for him. | Nothing, since the exam is not for them. |
| 21 | gênero | m01-04 | checkpoint[1].options[1].label | Having him stand far from the scanner center. | Having them stand far from the scanner center. |
| 22 | gênero | m01-04 | checkpoint[1].options[3].label | Having him remove only his watch and keys. | Having them remove only their watch and keys. |
| 23 | gênero | m01-04 | recovery.guided.item.prompt | The mock order says "left shoulder." The simulated patient points to his right shoulder… | The mock order says "left shoulder." The simulated patient points to their right should… |
| 24 | gênero | m01-04 | recovery.guided.item.options[2].label | Follow the patient, since he knows where it hurts. | Follow the patient, since they know where it hurts. |
| 25 | gênero | m01-04 | interactions[4].text | The order is for a chest CT, but the patient talks about her spine: you {{1}} and clari… | The order is for a chest CT, but the patient talks about their spine: you {{1}} and cla… |
| 26 | gênero | m01-04 | checkpoint[0].options[1].label | Reassure her: the dose is low, proceed. | Reassure them: the dose is low, proceed. |
| 27 | gênero | m01-04 | checkpoint[0].options[2].label | Cancel the exam and send her home. | Cancel the exam and send them home. |
| 28 | gênero | m01-04 | checkpoint[0].options[3].label | Have her sign a waiver and proceed. | Have them sign a waiver and proceed. |
| 29 | gênero | m01-04 | recovery.transfer.item.prompt | At the simulated CT reception desk, while putting away her bag, a patient mentions she … | At the simulated CT reception desk, while putting away their bag, a patient mentions a … |
| 30 | gênero | m01-04 | recovery.transfer.item.options[0].label | Proceed, since she made no complaint. | Proceed, since they made no complaint. |
| 31 | gênero | m01-04 | recovery.transfer.item.options[0].feedback | She did not complain, yet she shared a detail missing from the order. Revisit what new … | They did not complain, yet they shared a detail missing from the order. Revisit what ne… |
| 32 | gênero | m01-04 | recovery.transfer.item.options[1].label | Place a lead apron on her and run the scan. | Place a lead apron on them and run the scan. |
| 33 | gênero | m01-04 | recovery.transfer.item.options[2].label | Reschedule her yourself for another month. | Reschedule them yourself for another month. |
| 34 | gênero | m01-05 | interactions[2].pairs[0].left | Patient asks for her daughter to come along | Patient asks for their daughter to come along |
| 35 | gênero | m01-05 | interactions[2].pairs[3].left | Patient says he no longer wants the exam | Patient says they no longer want the exam |
| 36 | gênero | m01-05 | checkpoint[0].options[0].feedback | The exam type is already her health information. Revisit: what does the neighbor need f… | The exam type is already her health information. Revisit: what does the neighbor need f… |
| 37 | gênero | m01-05 | checkpoint[0].options[1].label | Tell him he can check the system himself. | Tell them they can check the system themselves. |
| 38 | gênero | m01-05 | checkpoint[0].options[3].label | Tell him, since he also works at the hospital. | Tell them, since they also work at the hospital. |
| 39 | gênero | m01-05 | checkpoint[1].prompt | A simulated patient asks you to explain the step again because she did not understand, … | A simulated patient asks you to explain the step again because they did not understand,… |
| 40 | gênero | m01-05 | checkpoint[1].options[0].feedback | You treated her question as part of care: without understanding, she cannot give inform… | You treated their question as part of care: without understanding, they cannot give inf… |
| 41 | gênero | m01-05 | checkpoint[1].options[2].label | Ask her to sign first and ask questions later. | Ask them to sign first and ask questions later. |
| 42 | gênero | m01-05 | checkpoint[1].options[3].label | Continue, since she already agreed to come. | Continue, since they already agreed to come. |
| 43 | gênero | m01-05 | checkpoint[1].options[3].feedback | Showing up does not mean she understood the step. Check again what makes consent informed. | Showing up does not mean they understood the step. Check again what makes consent infor… |
| 44 | gênero | m01-05 | recovery.guided.item.prompt | In the simulation elevator, a classmate starts sharing the full name and details of the… | In the simulation elevator, a classmate starts sharing the full name and details of the… |
| 45 | gênero | m01-06 | checkpoint[0].prompt | In an MRI simulation, the patient confirms her details, the order matches her story, an… | In an MRI simulation, the patient confirms their details, the order matches their story… |
| 46 | gênero | m01-06 | checkpoint[0].options[1].label | Ask her to detach the pump herself and proceed. | Ask them to detach the pump themselves and proceed. |
| 47 | gênero | m01-06 | checkpoint[0].options[1].feedback | Removing a medication device is neither your decision nor hers alone. Check again who m… | Removing a medication device is neither your decision nor theirs alone. Check again who… |
| 48 | gênero | m01-06 | recovery.guided.item.options[2].feedback | There has been no explanation yet for her to understand. Recheck the first of the four … | There has been no explanation yet for them to understand. Recheck the first of the four… |
| 49 | gênero | m01-06 | interactions[2].items[1].label | Patient mentions her period is late | Patient mentions a late period |
| 50 | gênero | m01-06 | recovery.transfer.item.prompt | In the simulated mammography room, the patient confirms her details and order. After he… | In the simulated mammography room, the patient confirms their details and order. After … |
| 51 | gênero | m01-06 | recovery.transfer.item.options[0].label | Proceed, since her details and order matched. | Proceed, since their details and order matched. |
| 52 | gênero | m01-06 | recovery.transfer.item.options[1].label | Call the next patient and let her think it over. | Call the next patient and leave this one to think it over. |
| 53 | gênero | m01-06 | recovery.transfer.item.options[1].feedback | Leaving her waiting does not answer the question she raised. Recheck what the explanati… | Leaving them waiting does not answer the question they raised. Recheck what the explana… |
| 54 | gênero | m01-06 | recovery.transfer.item.options[2].feedback | Shutting down the conversation takes away her chance to understand before consenting. | Shutting down the conversation takes away their chance to understand before consenting. |
| 55 | gênero | m01-06 | recovery.transfer.item.options[3].feedback | You returned to the open step: without understanding, she cannot give informed consent. | You returned to the open step: without understanding, they cannot give informed consent. |
| 56 | resumo | unit | unit.summary | (igual ao mapa) …pause signals… | …reasons to pause… (achado nº 9). O mapa unidades-en-US.json ainda diz "pause signals" e não se edita aqui: o controlador precisa levar "reasons to pause" ao mapa, ou a aula volta a divergir dele. |

Aspas: nenhuma aspa simples usada como citação na unidade (só apóstrofos). Título: igual ao mapa, sem mudança. Pronomes que ficaram com gênero: todos se referem a personagem nomeado (Ms. Marta, Mr. Jorge, Rui Prado), à filha de Mr. Jorge ou a "the gentleman" do próprio enunciado.

## m02 — Body Orientation and Imaging Language

Achados da EUA-B8r: 20. Aplicados: 10 · Aplicados com outra redação: 8 · Recusados: 2 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m02-02 | recovery.guided.hook | aplicado | Finish the sentence: R identifies the person's … side, not the … side of the screen. |
| 2 | a | m02-03 | scene.setting | aplicado | Teaching lab with a dissectible torso model |
| 3 | b | m02-02 | interactions[3].options[0..3].label | aplicado com outra redação | Change the R to L on the screen and keep the line moving. / Pause, describe the discrepancy, and call Prof. Lia. (já estava assim) / Proceed, because the two wrists look alike. / Erase the marker and leave the image without a letter. ("move on to the next patient" do revisor trocado: a fila é do laboratório, não de pacientes) |
| 4 | b | m02-06 | recovery.guided.item.options[1..3].label | aplicado | Where the organs usually sit. / How large the image looks on screen. / Which letter is larger. (correta mantida: Where she's looking from.) |
| 5 | c | m02-01 | scene.setting, scene.lines[0..1].text | recusado | Divergência entre faixas nº 23 (`mannequin`/`manikin`), espera o tecnólogo. |
| 6 | c | m02-05 | interactions[4].prompt, statements[1..2].text | aplicado com outra redação | prompt: A script mentions the right upper quadrant of the abdomen, … / s1: The right upper quadrant is above the line through the umbilicus. / s2: If the patient faces you, the right upper quadrant is above the umbilicus, on your left. (s2 sem o particípio solto "Facing you", com tamanho dentro da regra de 1,2× do lint) |
| 7 | c | m02-01, 03–06 | unit.summary + 11× `anatomic` / i0.help `anatomical` | recusado | Divergência entre faixas nº 11 (`anatomic`/`anatomical`), espera o tecnólogo. A única forma `anatomical` (m02-06 interactions[0].help) saiu por releitura ("In anatomy, …"), então a unidade ficou só com `anatomic`. |
| 8 | d | m02-02 | interactions[0].options[0].feedback | aplicado com outra redação | That's where it would appear in a view from behind. From the front, the sides are reversed. Check the view again. |
| 9 | d | m02-05 | interactions[4].feedbackIncorrect | aplicado | Review the two clues, height and side: the quadrant side is the patient's side, and from the front, the patient's sides are reversed from yours. |
| 10 | d | m02-02, 05, 06 | 15 campos com "to the right/left of the screen" | aplicado | "on the right/left of the screen" em: m02-02 i0.options[0..1].label, i2.prompt, i2.options[0].feedback, i2.options[3].feedback, i4.statements[1].text, checkpoint[0].options[0].feedback, checkpoint[0].options[1].label, recovery.transfer.item.prompt (ver #15), recovery.transfer.item.options[0..1].feedback; m02-05 recovery.transfer.item.prompt; m02-06 checkpoint[0].prompt, recovery.transfer.item.prompt (ver #20). Ex.: No: the L should be on the left of the screen. |
| 11 | d | m02-02 | interactions[4].statements[0].text e .feedback | aplicado com outra redação | To verify the L, use the side of the screen, not the side of the patient's body. / Wrong: the marker identifies the patient's body side. Use the view and the body side, not the screen side. |
| 12 | d | m02-02 | interactions[4].statements[3].text | aplicado com outra redação | When the patient lies down, the body no longer has a right or left side, and the marker loses its meaning. |
| 13 | d | m02-02 | checkpoint[0].options[3].feedback | aplicado | The conclusion matches, but the reason doesn't: the body in the stated view defines the side. |
| 14 | d | m02-02 | checkpoint[1].prompt e options[3].feedback | aplicado com outra redação | In the simulation, a practice image arrives without any side marker. What should you do in this situation? / How the image looks doesn't tell you the body side. Reconsider: what is missing from it? |
| 15 | d | m02-02 | recovery.transfer.item.prompt | aplicado com outra redação | In another simulation, the person is shown from behind and the R appears on the right of the screen. Is the marker consistent? |
| 16 | d | m02-03 | interactions[1].statements[1..3].feedback, checkpoint[0].options[3].feedback, checkpoint[1].options[2..3].feedback, recovery.transfer.item.prompt | aplicado | …the coronal plane is vertical… / Correct: the transverse, or axial, plane is horizontal… / Correct: the sagittal plane is vertical… / The coronal, or frontal, plane is the vertical plane… / …made by the coronal, or frontal, plane. / …and none of the three planes makes this separation. / What is this plane called? |
| 17 | d | m02-05 | scene.lines[0].text, interactions[3].context | aplicado | The paper says “right lower leg,” but … / …order says “right lower leg.” … Duda says, “Isn't that all just the leg?” … |
| 18 | d | m02-05 | interactions[4].statements[2].feedback | aplicado com outra redação | Correct: above the umbilicus in the upper quadrant, and on your left because when the patient faces you, their right side is reversed from yours. ("Right:" virou "Correct:", ambíguo numa questão de lado) |
| 19 | d | m02-06 | recovery.guided.hook | aplicado | Complete the sentence: first I check the…, then the…, and finally the… |
| 20 | d | m02-06 | recovery.transfer.item.prompt | aplicado | In another simulation, a diagram shows the patient lying on their back, as you would view them from the foot of the table, looking toward their head. The R appears on the right of the screen. Is the marker consistent? |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | releitura | m02-01 | concept.body | …called anatomic position. Stand upright, face forward, and hold your arms… (imperativo lido como instrução ao aluno) | …called anatomic position: standing upright, facing forward, with the arms at the sides and the palms facing forward. |
| 2 | releitura | m02-01 | interactions[1].feedbackCorrect | It's her hand in your field of view. | The hand is hers; the field of view is yours. |
| 3 | releitura | m02-01 | checkpoint[0].options[1].feedback | Check which side the stated view puts on either side of it. | …not one of its sides. Check which view the diagram gives you. |
| 4 | releitura | m02-02 | interactions[0].prompt | In a frontal diagram, … the character's right hand | In a diagram from the front, … the person's right hand |
| 5 | releitura | m02-02 | interactions[0].options[1].feedback | the character's right appears to the left of the observer. It is the basis for verifying markers. | the person's right appears on the viewer's left. That's the basis for checking markers. |
| 6 | releitura | m02-02 | interactions[0].help | Remember the handshake with someone who is facing you. | Think back to shaking hands with someone who is facing you. |
| 7 | releitura | m02-02 | interactions[2].options[1].label | The two diagrams. | Both diagrams. |
| 8 | releitura | m02-02 | interactions[2].options[2].label | Neither of the two. | Neither diagram. |
| 9 | releitura | m02-02 | interactions[2].options[2].feedback | Re-examine: … where is the right of the character? | Think again: … where is the person's right? |
| 10 | releitura | m02-02 | interactions[2].help | First locate the right of the character and then look for the R. | Find the person's right first, and then look for the R. |
| 11 | releitura | m02-02 | interactions[3].options[0].feedback | …alters the image information. … you do not correct on your own. | …alters the information in the image. … you don't fix it on your own. |
| 12 | releitura | m02-02 | interactions[3].options[2].feedback | …a questionable side in the flow. Re-examine: … | …a questionable side down the workflow. Think again: … |
| 13 | releitura | m02-02 | interactions[4].statements[2].feedback | …is a piece placed in the field…; the digital annotation comes later… | …is a physical marker placed in the field…; the digital annotation is added afterward… |
| 14 | releitura | m02-02 | interactions[4].statements[3].feedback | the marker continues indicating a body side… | the marker still identifies a side of the body… |
| 15 | releitura | m02-02 | interactions[4].feedbackCorrect | You checked the marker from the body side… | You checked the marker against the body side… |
| 16 | releitura | m02-02 | interactions[4].help | Before looking at the letter, say where the left of the body is in this viewing position. | Before you look at the letter, say where the body's left is from this viewing position. |
| 17 | releitura | m02-02 | closing.body | you describe and hand it to the team | you describe the problem and report it to the team |
| 18 | releitura | m02-02 | checkpoint[0].options[1].feedback | This response looks at the screen side… frontal view. | This answer goes by the screen side… front view. |
| 19 | releitura | m02-02 | checkpoint[0].options[2].label | No: only the marker R can be used. | No: only an R marker can be used. |
| 20 | releitura | m02-02 | checkpoint[1].options[1].label | Describe the absence and alert the team. | Describe what's missing and alert the team. |
| 21 | releitura | m02-02 | recovery.guided.item.options[1].feedback | …does not indicate… Reconsider the character's view. | …doesn't indicate… Check the person's view again. |
| 22 | releitura | m02-02 | recovery.transfer.item.options[2].feedback | The marker continues indicating the body side in any view. | The marker still identifies the body side in any view. |
| 23 | releitura | m02-03 | scene.lines[0].text | …each slice shows something. | …each slice shows something different. |
| 24 | releitura | m02-03 | interactions[2].feedbackIncorrect | in each plane, ask what is on each side of it. … the easiest to switch. | for each plane, ask what lies on either side of it. … the easiest to mix up. |
| 25 | releitura | m02-03 | interactions[3].help | …top of the head and descend. | …top of the head and work your way down. |
| 26 | releitura | m02-05 | interactions[0].options[1].feedback | Revisit the upper and lower pair. | Look for the pair that describes higher and lower. |
| 27 | releitura | m02-05 | interactions[3].options[1].feedback | Switching regions would change the exam on your own. Bring the discrepancy to the team in this exercise. | Switching regions means deciding the exam on your own. In this exercise, the discrepancy goes to the team. |
| 28 | releitura | m02-05 | interactions[4].statements[0].text | Facing you, the patient's right side appears to your right. | When the patient faces you, the patient's right side appears on your right. |
| 29 | releitura | m02-05 | interactions[4].statements[0].feedback | Wrong: facing you, the sides are reversed… to your left. | Wrong: when the patient faces you, the sides are reversed… on your left. |
| 30 | releitura | m02-05 | interactions[4].statements[1].feedback | Right: the abdomen is divided… (ambíguo com o lado direito) | Correct: the abdomen is divided… |
| 31 | releitura | m02-05 | interactions[4].feedbackCorrect | …above the umbilicus line… which from the front appears to the left. | …above the line through the umbilicus… which appears on your left from the front. |
| 32 | releitura | m02-05 | checkpoint[0].options[1].feedback | The foot is after the ankle… | The foot is beyond the ankle… |
| 33 | releitura | m02-05 | checkpoint[1].options[0].feedback | The wrist is farther than the elbow. | The wrist is farther from the trunk than the elbow. |
| 34 | releitura | m02-06 | interactions[0].options[1].feedback | Arm is just the segment… | The arm is only the segment… |
| 35 | releitura | m02-06 | interactions[0].help | In anatomical use, the everyday name only applies to one segment. | In anatomy, the everyday name applies to only one segment. |
| 36 | releitura | m02-06 | interactions[2].feedbackIncorrect | Double check: two letters indicate patient sides… | Double-check: two letters indicate the patient's sides… |
| 37 | releitura | m02-06 | interactions[3].options[2].label | I ignore the text and stick only with the arrow. | I ignore the text and go with the arrow. |
| 38 | releitura | m02-06 | interactions[3].options[2].feedback | Choosing one piece of information does not resolve the difference… Double check… | Picking one clue doesn't resolve the conflict… Double-check… |
| 39 | releitura | m02-06 | interactions[4].prompt | Complete the sentence that gives the patient's side from the marker L…, using the word bank. | Use the word bank to complete the sentence that finds the patient's side from the L marker… |
| 40 | releitura | m02-06 | closing.body | Now you can receive a new image… | Now you can take an unfamiliar image… |
| 41 | releitura | m02-06 | checkpoint[0].options[1].feedback | From the back, you and the patient look in the same direction. | From behind, you and the person face the same direction. |
| 42 | releitura | m02-06 | recovery.guided.item.options[2].feedback | Size does not guide the image. | Size doesn't tell you how to orient the image. |
| 43 | releitura | m02-06 | recovery.transfer.item.options[3].label | No. Right appears on the left. | No: from there, their right is on the left. |
| 44 | gênero | m02-06 | checkpoint[1].options[3].label | From above, looking at his face. | From above, looking at their face. |

Título: igual ao mapa. Resumo: difere do mapa e NÃO foi copiado. O mapa diz "Build spatial body language: …, until you can orient a new image on your own.": é decalque de "linguagem espacial do corpo", e em inglês "body language" significa comunicação não verbal. Ficou o resumo da aula ("Learn to use anatomic position, laterality, side markers, body planes, cavities, and regions so you can orient an unfamiliar image on your own."). Quem corrige o mapa é o controlador.

## m03 — Quantitative and Physics Foundations

Achados da EUA-B8r: 32. Aplicados: 29 · Aplicados com outra redação: 3 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m03-01 | interactions[4].statements[2].text | aplicado | You can only compare values of the same physical quantity. |
| 2 | a | m03-01 | recovery.transfer.item.options[1].feedback | aplicado | A millitesla is the larger unit, but the number 0.5 is smaller and offsets that. Check the conversion before deciding. |
| 3 | a | m03-02 | interactions[4].help | aplicado | How much area does the same light spread over when the distance doubles? |
| 4 | a | m03-03 | interactions[4].context | aplicado | A practice diagram shows a model atom with two energy levels, −8 eV and −2 eV. (resto da frase mantido) |
| 5 | a | m03-05 | checkpoint[0].options[2..3].feedback | aplicado | That uses 5 s. The exposure time is 0.5 s, which is half a second. / That uses 0.05 s. Check the decimal place in the given exposure time. |
| 6 | a | m03-05 | checkpoint[1].options[3].feedback | aplicado | Quadrupling the voltage would require four times as many turns. The turns ratio here is two to one. |
| 7 | a | m03-06 | recovery.transfer.item.prompt | aplicado com outra redação | A test speaker emits sound at 500 Hz, and the kit's table lists a wavelength of 0.7 m in the room air. Which equation gives the speed of sound in this kit, and what is the speed? (mantém a tabela do kit, que o português cita) |
| 8 | c | m03-04 | interactions[3].help | aplicado | In the order of the spectrum, x-rays come after visible light and infrared comes before. Does the speed in a vacuum change across the spectrum? |
| 9 | c | m03-05 | interactions[0].options[2..3].feedback | aplicado | ... MRI uses radiofrequency pulses. / ... MRI works in a much lower frequency range. |
| 10 | c | m03-05 | interactions[0].help | aplicado | Remember the two ends of the spectrum you covered in the last lesson. |
| 11 | c | m03-05 | checkpoint[0].options[2].label | aplicado | 1,000 mAs |
| 12 | d | m03-01 | closing.line.text | aplicado | The next time someone says "eighty," you'll know what to ask. "Eighty what?" |
| 13 | d | m03-01 | interactions[0].help | aplicado | Think about what the prefix kilo does to a gram. |
| 14 | d | m03-01 | interactions[3].options[2].label | aplicado | Fill in s on the worksheet, since it is the base unit |
| 15 | d | m03-02 | interactions[4].statements[2].text | aplicado | Farther away, the sensor captures more light, and the reading increases. |
| 16 | d | m03-02 | closing.title | aplicado | What you can do now |
| 17 | d | m03-02 | recovery.transfer.item.options[1].feedback | aplicado | In the table, as speed increases, time decreases. Check the direction of change again. |
| 18 | d | m03-03 | checkpoint[0].prompt | aplicado | A reference card for a nucleus lists Z = 6 and A = 14. How many neutrons does this nucleus have? |
| 19 | d | m03-03 | checkpoint[0].options[0].feedback | aplicado | Six is the number of protons, which is Z. Find the number of neutrons by subtracting Z from A. |
| 20 | d | m03-03 | recovery.guided.item.options[1].label | aplicado | Ionization |
| 21 | d | m03-03 | recovery.guided.item.options[3].label | aplicado | Loss of a proton |
| 22 | d | m03-04 | interactions[4].prompt e options[0].label | aplicado | What do you point out when you review the chart with her? / The placement is right: megahertz defines the band on the chart |
| 23 | d | m03-04 | checkpoint[1].options[2].feedback | aplicado | Adding different quantities does not give speed. Check the relationship between the three again. |
| 24 | d | m03-04 | checkpoint[1].options[3].feedback | aplicado | Here the frequency was divided by the wavelength. The equation calls for the product of the two values. |
| 25 | d | m03-04 | recovery.guided.item.options[0].label | aplicado | It is longer than that of radio waves |
| 26 | d | m03-05 | interactions[0].options[0].feedback | aplicado | X-rays are at the high-frequency end of the spectrum. Go back to the spectrum order: which band comes first? |
| 27 | d | m03-05 | interactions[0].options[1].label e .feedback | aplicado | Ultraviolet rays / Ultraviolet light comes right after visible light, toward the higher-frequency end. Check the low-frequency end again. |
| 28 | d | m03-05 | interactions[1].answers e .distractors | aplicado | volts, teslas / amperes, coulombs, joules |
| 29 | d | m03-05 | interactions[4].feedbackIncorrect | aplicado com outra redação | At least one answer assumed that a steady field was enough. Compare the two moments: when is the field inside the coil changing? |
| 30 | d | m03-05 | closing.line.text | aplicado com outra redação | In the next lesson, there are no new relationships. You'll just choose which one the situation calls for. (sem travessão: nenhuma aula en-US usa) |
| 31 | d | m03-05 | recovery.transfer.item.options[1].feedback | aplicado | That's still short by two orders of magnitude. Check how many decimal places are in 0.00005. |
| 32 | d | m03-06 | recovery.transfer.item.options[3].feedback | aplicado | Adding hertz and meters mixes different quantities. The relationship between the three is a product. |

### Além da lista

Título e resumo da unidade iguais aos de unidades-en-US.json (nada a copiar). Aspas: só o achado 12 (já na lista). Gênero: os pronomes restantes ("her" de Duda, "him" de Caio) se referem a personagens com nome; nada a mudar.

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | releitura | m03-01 | interactions[1].help | First separate those that increase the unit from those that reduce it. | First separate the prefixes that scale the unit up from those that scale it down. |
| 2 | releitura | m03-01 | recovery.transfer.item.options[2].label | You can't compare mT with µT. | You can't compare mT with µT (sem ponto, como as outras opções) |
| 3 | releitura | m03-02 | interactions[0].options[3].feedback | ...is a point among many, and we still don't know... | ...is just one point among many, and you still don't know... |
| 4 | releitura | m03-02 | interactions[4].statements[2].feedback | Wrong: the sensor has the same size; the light spreads... | The sensor stays the same size. The light spreads over a larger area, and the reading drops. |
| 5 | releitura | m03-02 | interactions[4].feedbackCorrect | ...four times more area... It is only valid for a small source, without absorption. | ...four times as much area... receives one-fourth. This holds only for a small source with no absorption. |
| 6 | releitura | m03-02 | closing.body | Start a graph with its axes. | Start reading a graph with its axes. |
| 7 | releitura | m03-02 | checkpoint[0].options[1].feedback | Here the division lost a decimal place. Check again: 40 divided by 0.2. | This answer is off by one decimal place. Check 40 divided by 0.2 again. |
| 8 | releitura | m03-02 | recovery.transfer.item.prompt | The table shows three speeds for crossing the same hallway: ... (perdia o tempo) | The table shows the time it takes to cross the same hallway at three speeds: ... |
| 9 | releitura | m03-02 | recovery.transfer.item.options[3].feedback | ...multiply time by speed in each line... | ...multiply time by speed in each row... |
| 10 | releitura | m03-03 | interactions[4].options[3].label | It becomes ionized with 8 eV. | Becomes ionized with 8 eV (paralelo às outras opções) |
| 11 | releitura | m03-03 | checkpoint[1].options[1].feedback | The emission occurs when... | Emission occurs when... |
| 12 | releitura | m03-03 | recovery.guided.item.options[1].feedback | ...it only changed its level: check again where it ends. | ...it only changes levels. Check again where it ends up. |
| 13 | releitura | m03-03 | recovery.transfer.item.options[1].label | They are the same element, with a different number of neutrons. | They are the same element with a different number of neutrons |
| 14 | releitura | m03-04 | closing.body | ...how frequency and wavelength are related... compare the energy of photons, and separate electromagnetic waves... | ...how frequency and wavelength offset each other... compare photon energies, and distinguish electromagnetic waves... |
| 15 | releitura | m03-04 | checkpoint[0].options[2].label | The two have the same energy, because the speed is the same. | (sem ponto final) |
| 16 | releitura | m03-04 | checkpoint[0].options[2].feedback | The speed in vacuum is the same... | The speed in a vacuum is the same... |
| 17 | releitura | m03-04 | checkpoint[0].options[3].feedback | The choice of the photon is correct, but the reason is not: in vacuum, all... | You chose the right photon for the wrong reason. In a vacuum, all electromagnetic waves travel at the same speed. |
| 18 | releitura | m03-04 | recovery.guided.item.options[1].feedback | ...the wavelengths cannot coincide. | ...the wavelengths cannot be the same. |
| 19 | releitura | m03-04 | recovery.guided.item.options[2].feedback | ...is fixed in vacuum. | ...is fixed in a vacuum. |
| 20 | releitura | m03-04 | recovery.transfer.item.options[1].feedback | The statement says that the color remained the same: check again. | The question says the color stays the same. Check again. |
| 21 | releitura | m03-05 | interactions[1].prompt | ...magnetic units with the bank. | ...magnetic units with the words from the bank. |
| 22 | releitura | m03-05 | interactions[2].help | How much does an electron gain when it is accelerated by 1 volt? | How much energy does an electron gain when it is accelerated through 1 volt? |
| 23 | releitura | m03-05 | interactions[4].statements[2].feedback | Correct: without variation of the field passing through the coil, there is no induced voltage. | Yes. If the field through the coil doesn't change, no voltage is induced. |
| 24 | releitura | m03-05 | interactions[4].statements[3].feedback | Right: the voltage only appears when the field... changes. | Right: voltage appears only while the field through the coil is changing. ("só enquanto") |
| 25 | releitura | m03-05 | interactions[4].help | Compare the two moments: in which of them is the field inside the coil changing? | Compare the two moments. When is the field inside the coil changing? |
| 26 | releitura | m03-05 | closing.body | At the MRI room, pause if a metal object could enter. | Stop outside the MRI room door if you're carrying a metal object. |
| 27 | releitura | m03-05 | recovery.guided.item.prompt | In a circuit, an electron is accelerated by... What energy does it gain? | In a diagram, an electron is accelerated through... How much energy does it gain? ("esquema" virou "circuit") |
| 28 | releitura | m03-05 | recovery.transfer.item.options[0].feedback | This value lost three digits in the division. Write the Earth's field... | That's off by three orders of magnitude. Write Earth's field as 50 µT and redo the comparison. |
| 29 | releitura | m03-06 | interactions[3].statements[0].text | The one with 400 nm has a higher frequency... | The 400 nm photon has a higher frequency, because the speed is fixed. |
| 30 | releitura | m03-06 | interactions[3].statements[0].feedback | Correct: with fixed speed in vacuum, shorter wavelength comes with higher frequency. | Yes. With the speed fixed in a vacuum, a shorter wavelength means a higher frequency. |
| 31 | releitura | m03-06 | interactions[3].statements[3].feedback | Wrong: E = h × f, and the one at 400 nm has... | E = h × f, and the 400 nm photon has a higher frequency, so it carries more energy. |
| 32 | releitura | m03-06 | closing.line.text | ...when the radiation encounters matter. | ...when radiation meets matter. |
| 33 | releitura | m03-06 | checkpoint[1].options[2].label | Replace the tesla with volt in both values | Replace teslas with volts in both values |
| 34 | releitura | m03-06 | recovery.guided.item.options[0].feedback | None of them appear in the situation. | None of them appear in this problem. |
| 35 | releitura | m03-06 | recovery.guided.item.options[1].feedback | Here the quantities are the energy of the photon and frequency. Recall: the situation mentions current and time. | This relationship uses photon energy and frequency. The problem gives current and time. |

## m04 — Radiation, Interaction, and Protection

Achados da EUA-B8r: 19. Aplicados: 10 · Aplicados com outra redação: 6 · Recusados: 3 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m04-03 | interactions[3].options[1].label | aplicado | Tell Caio to hold the exposure and ask Duda to step out |
| 2 | a | m04-04 | concept.body e concept.keyPoints[2] | aplicado | "This describes populations, not what will happen to one individual." / "Risk describes probability across a population, not an individual prognosis." |
| 3 | a | m04-04 | closing.line.text | aplicado | Explaining the concept is your role. Predicting any individual's future isn't anyone's role here. |
| 4 | a | m04-05 | concept.body e concept.keyPoints[0] | aplicado | "Dose limits apply to occupational and public exposures, not to patients' medical exposures." (substitui as duas frases antigas) / "Dose limits do not apply to patients; justification and optimization do." |
| 5 | a | m04-05 | checkpoint[0].options[0].feedback | aplicado com outra redação | The 20 mSv value is the occupational limit averaged over five years, not a patient limit. (sem citar ICRP/IAEA no feedback, como o português) |
| 6 | a | m04-05 | checkpoint[1].options[0].feedback | aplicado com outra redação | Exactly. Notifying management is not grounds for removal from work. It lets the facility review and adapt working conditions to protect the embryo or fetus. (travessão trocado por ponto) |
| 7 | a | m04-05 | interactions[3].options[0..2].label, options[1..2].feedback, closing.body | aplicado com outra redação | opções: "...appoints the radiation safety officer..." (opção [2]: "The patient provides resources. A student appoints the radiation safety officer and handles the fault.", encurtada pelo limite de 110 caracteres do lint); feedbacks: "...resources and for appointing the radiation safety officer..."; closing.body: "...and say who is responsible for resources, appointing a radiation safety officer, and reporting." |
| 8 | a | m04-06 | interactions[2].pairs[0].right | recusado | "falls with the inverse square of the distance" é a forma corrente em inglês (decisão do controlador no brief). |
| 9 | a | m04-06 | interactions[3].options[0].feedback | aplicado com outra redação | A short exposure doesn't change the rule. Someone helping to hold the child must not be pregnant, and the team still has to decide. |
| 10 | a | m04-06 | concept.body, checkpoint[1].options[2].feedback, interactions[4].options[0].feedback | aplicado | "A companion stays in the room only when essential." / "Holding the image receptor by hand is prohibited. His role is to comfort the child, not hold the receptor." / "...too late to protect the person in the beam." |
| 11 | b | m04-04 | interactions[2].options[2].label | aplicado com outra redação | Tissue reaction, because of its threshold and severity (a sugestão de 63 caracteres passava de 1,2× o maior distrator, 49) |
| 12 | b | m04-05 | checkpoint[0].options[3].label e .feedback | aplicado com outra redação | "No dose limit: justification and optimization apply" (encurtado pela regra de 1,2×) / "Exactly. Dose limits do not apply to patients' medical exposures. Exams must be justified and optimized." |
| 13 | c | m04-01 | interactions[4].prompt e options[0].feedback | recusado | divergência entre faixas nº 9 (kVp vs. kV), espera o tecnólogo |
| 14 | c | m04-02 | checkpoint[0].options[2].label e .feedback | recusado | divergência entre faixas nº 3 (glosa de bremsstrahlung), espera o tecnólogo |
| 15 | c | m04-04 | concept.body, i3, i5, recovery.guided (7×) | aplicado | heritable → hereditary nas 7 ocorrências (glossário § 5.8.6) |
| 16 | d | m04-01 | concept.body | aplicado | In an indirect flat-panel detector, x-rays become light, and then the light becomes electrical charge. |
| 17 | d | m04-01 | interactions[0].options[2].label | aplicado | They need a medium to travel through |
| 18 | d | m04-01 | interactions[1].items[0] | aplicado | The filament in the cathode is heated |
| 19 | d | m04-05 | interactions[4].options[0,2,3].label | aplicado | "...Person in the waiting room: public." nas opções [0] e [2]; na [3], "His daughter and the person in the waiting room: public." |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | título | m04 | unit.title | Radiation, Interactions, and Protection | Radiation, Interaction, and Protection |
| 2 | resumo | m04 | unit.summary | Follow x-rays from the tube to the detector. Learn how radiation interacts… | From x-ray production to the detector: matter interactions, biological effects, radiation protection principles, and when to pause and call the team. |

Aspas: nenhuma citação com aspas simples no texto em inglês (a única ocorrência está em `diagramIdeas`, campo interno). Gênero: nenhum pronome herdado de enunciado neutro; os pronomes restantes têm referente com gênero definido (Ms. Marta, Duda, "mãe dele", técnica grávida, pai).

## m05 — Digital Image Formation

Achados da EUA-B8r: 17. Aplicados: 11 · Aplicados com outra redação: 5 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m05-01 | concept.keyPoints[0] | aplicado | Indirect conversion uses light before forming charge. Direct conversion forms charge directly from x-rays. |
| 2 | a | m05-02 | interactions[2].pairs[0..3].left | aplicado | 20 cm field, 500 × 500 matrix / 20 cm field, 1,000 × 1,000 matrix / 20 cm field, 2,000 × 2,000 matrix / 30 cm field, 1,000 × 1,000 matrix |
| 3 | a | m05-02 | interactions[4].context | aplicado | Caio shows two images of the same test object, described on a lab data sheet. Image A uses ... |
| 4 | a | m05-05 | interactions[4].options[0].feedback | aplicado com outra redação | That means exposing again when the only problem may be finding the file. Look for the existing file first. |
| 5 | a | m05-06 | scene.lines[0].text | aplicado com outra redação | Time to play detective. Four practice images have problems. We're not looking for someone to blame. We're finding the stage where each problem appeared. |
| 6 | a | m05-06 | interactions[3].context | aplicado | ... Duda notices that all three readings are well above the exam target. A classmate says, ... |
| 7 | c | m05-01 | concept.body, interactions[1].items[4], interactions[4].options[2].label | aplicado | ... digitized, corrected, and processed for presentation. / The system corrects and processes the data for presentation / Processing the image for presentation |
| 8 | c | m05-04 | scene.setting | aplicado | Viewing workstation in the teaching lab |
| 9 | c | m05-04 | interactions[4].context | aplicado com outra redação | Caio processes one acquisition of a hand phantom with two protocols. ... |
| 10 | c | m05-05 | interactions[4].context, options[1].label | recusado | divergência entre faixas nº 23 (manequim / mannequin × manikin), espera o tecnólogo |
| 11 | c | m05-05 | recovery.transfer.item.prompt, options[2].feedback | aplicado com outra redação | ... a test image from a digital radiography (DR) system. ... / Exactly. In DR systems, exposure parameters are usually recorded in the DICOM header. |
| 12 | d | m05-01 | checkpoint[0].options[0..3].label | aplicado | Receives light and produces electrical charge / Receives x-rays and produces visible light / Receives electrical charge and produces digital values / Receives digital values and produces shades of gray |
| 13 | d | m05-03 | interactions[1].help | aplicado com outra redação | The mAs controls the number of photons. Which property depends on how many reach the detector? (mantido o artigo, corrente em inglês americano; corrigido affects → controls) |
| 14 | d | m05-03 | recovery.transfer.item.options[1].feedback | aplicado | Doubling the number of photons doesn't double the brightness difference between tissues. It changes how much random variation you see. |
| 15 | d | m05-04 | interactions[3].options[3].label | aplicado | Pause, describe the area, and call her supervisor |
| 16 | d | m05-05 | interactions[3].context | aplicado | ... shows a different date of birth. ... |
| 17 | d | m05-05 | checkpoint[0].options[3].label | aplicado | The same study, equipment, and modality |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unidade | unit.summary | Follow a digital image from the detector to an archive where it can be traced. Learn how ... and why brightness on the screen doesn't reveal the dose. | From detector signal to traceable archive: how digital images are acquired, sampled, processed, displayed, and stored without confusing display brightness with dose. |

Aspas: nenhuma aspa simples de citação no texto visível em inglês (as duas ocorrências estão em `diagramIdeas`, campo interno). Gênero: todos os pronomes (`she`, `her`, `herself`, `he`, `him`) se referem a Duda ou Caio, personagens nomeados; nada a mudar. Título igual ao do mapa.

## m06 — Geometry, Technique, and Image Quality

Achados da EUA-B8r: 18. Aplicados: 12 · Aplicados com outra redação: 4 · Recusados: 2 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m06-01 | checkpoint[0].options[0].label | aplicado com outra redação | It decreases because the beam diverges less at the object (a sugestão tinha 68 caracteres e passava de 1,2× o maior distrator, que tem 51) |
| 2 | a | m06-02 | concept.body | aplicado | Shape distortion comes from misalignment. |
| 3 | a | m06-02 | concept.body | aplicado com outra redação | Angle the tube so the ray is perpendicular to the tilted object while the detector stays in place, and the projection tends to elongate. ("stays in place" segue "o detector no lugar"; "flat" acrescentava sentido) |
| 4 | a | m06-02 | concept.body e interactions[4].options[0].feedback | aplicado | ...where rays arrive at more oblique angles. / Rays near the edge arrive at more oblique angles, so... (2 ocorrências) |
| 5 | a | m06-02 | recovery.guided.item.options[2].feedback | aplicado com outra redação | This alignment doesn't mirror the image. Go back to the sentence you completed about the reference setup. (o "gancho" é o recovery.guided.hook, uma frase de completar) |
| 6 | a | m06-03 | closing.title | aplicado | Trends, not a recipe |
| 7 | a | m06-05 | interactions[2].pairs[3].left | aplicado | The patient starts coughing just before the exposure |
| 8 | a | m06-06 | concept.body | aplicado | Next, check alignment and distortion. Then check sharpness, noise, and artifacts. |
| 9 | a | m06-06 | concept.keyPoints[2] | aplicado | Report any unmet criterion to your supervisor instead of changing the record on your own. |
| 10 | a | m06-01 | closing.body | aplicado | Use these relationships to compare setups, and follow the facility's protocol to choose technique. |
| 11 | b | m06-02 | recovery.guided.item.options[3].label | aplicado | The object will appear close to its actual shape |
| 12 | c | m06-01 | concept.keyPoints[2], interactions[2].feedbackCorrect, interactions[3].options[3].feedback, concept.body | aplicado | inverse-square law nas 3 ocorrências; no concept.body: For a point source, beam intensity follows the inverse-square law: it falls with the square of the distance. |
| 13 | c | m06-02 | interactions[3].context | recusado | divergência entre faixas nº 23 (mannequin/manikin), espera o tecnólogo |
| 14 | c | m06-03 | concept.body | aplicado | Kilovoltage peak (kVp) affects beam energy. |
| 15 | c | m06-03 | interactions[3].context | recusado | divergência entre faixas nº 23 (mannequin/manikin), espera o tecnólogo |
| 16 | d | m06-03 | interactions[0].options[0].label | aplicado com outra redação | Contrast, which is how adjacent shades differ (mantém o paralelismo "X, which..." dos três distratores; "which is the difference between adjacent shades" passaria de 1,2×) |
| 17 | d | m06-03, m06-06 | m06-03 interactions[2].pairs[0..2].left; m06-06 interactions[0].options[1].label | aplicado | Increase kVp / Increase mAs / Reduce mAs substantially / Increase mAs to be safe (4 ocorrências) |
| 18 | d | m06-05 | concept.body | aplicado | If the patient is coughing, wait for the cough to pass. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | m06 | unit.summary | Follow the image from setup to review. See how distance, alignment, exposure, field size, and motion affect image quality and when to pause and call the team. | From source, object, and detector geometry to image evaluation: how distance, alignment, exposure, field size, and motion change quality and when to call the team. (copiado de unidades-en-US.json) |

Aspas: nenhuma aspa simples de citação na unidade. Gênero: os únicos pronomes com gênero (she/her de Duda, his de Mr. Jorge) são de personagens com nome; nada a trocar. Título igual ao do mapa.

## m07 — Musculoskeletal Positioning

Achados da EUA-B8r: 16. Aplicados: 13 · Aplicados com outra redação: 2 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m07-01 | closing.body | aplicado | Locate the radius, ulna, olecranon, and carpals, and describe what the PA hand, lateral wrist, and lateral elbow projections should show. |
| 2 | a | m07-02 | interactions[4].prompt, interactions[4].options[3].feedback, closing.body, checkpoint[1].options[1].feedback | aplicado | "base of the Y" → "center of the Y" nas 4 ocorrências (ex.: "Report that the humeral head does not overlie the center of the Y.") |
| 3 | a | m07-03 | scene.lines[0].text | aplicado | I twisted my foot getting off the bus. It hurts right here, on this bony bump on the outside of my ankle. |
| 4 | a | m07-05 | closing.title | aplicado | Check the spine by region |
| 5 | a | m07-05 | closing.line.text | aplicado | "Almost everything" isn't a criterion. I'll count the vertebrae before I judge coverage. |
| 6 | b | m07-01 | interactions[1].pairs[2].right | aplicado | Distal humerus on the inner side |
| 7 | b | m07-05 | interactions[4].options[0].label | aplicado | Complete coverage, since most lumbar levels are shown |
| 8 | c | m07-01 | interactions[3].options[1].feedback | aplicado | The reference PA projection starts with the palm against the image receptor. Look for what's missing from the field. |
| 9 | c | m07-01, m07-04, m07-05 | m07-01.interactions[3].context, m07-04.recovery.transfer (2×), m07-05.interactions[3].context | recusado | divergência entre faixas nº 23 (manequim: mannequin × manikin), espera o tecnólogo |
| 10 | c | m07-03 | concept.body | aplicado | The AP ankle mortise projection uses 15° to 20° of medial rotation from the hip and shows a uniform joint space. |
| 11 | d | m07-03 | interactions[1].help | aplicado | Complete overlap of paired structures often comes from a projection from the side. |
| 12 | d | m07-04 | interactions[3].options[2].feedback | aplicado | Moving only the unaffected leg would still mean deciding alone. … |
| 13 | d | m07-05 | interactions[0].help, recovery.transfer.item.options[1].feedback | aplicado | "below the skin" → "under the skin" nas 2 ocorrências |
| 14 | d | m07-06 | concept.body | aplicado | The beam passes from the side with little or no patient movement. |
| 15 | d | m07-06 | checkpoint[0].prompt | aplicado com outra redação | According to the reference, how should you adjust the position for a horizontal-beam lateral hip? (o português diz "um ajuste de posição", sem "fine") |
| 16 | d | m07-06 | recovery.guided.item.options[3].label | aplicado com outra redação | Let the patient leave without the image ("Dismiss the patient" também soa impróprio; "Liberar o paciente" = deixar ir embora) |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unit | unit.summary | Connect bony landmarks of the limbs, shoulder and pelvic girdles, and spine to basic projections. Check alignment and coverage, and adapt safely to patient limitations. | Connect bony landmarks of the limbs, girdles, and spine to introductory projections, alignment and coverage criteria, and safe adaptations for patient limitations. (copiado do mapa) |

Aspas e gênero: nenhuma citação com aspas simples no inglês; todos os pronomes com gênero se referem a personagens nomeados (Ms. Marta, Mr. Jorge). Título igual ao do mapa.

## m08 — Chest, Abdomen, and Head

Achados da EUA-B8r: 1. Aplicados: 0 · Aplicados com outra redação: 0 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | c | m08-01–04, m08-06 | 11 ocorrências (`mannequin` / `jointed mannequin`) | recusado | Divergência entre faixas nº 23 (`manequim`: `mannequin` × `manikin`), espera o tecnólogo; as 11 ocorrências ficam como estão. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unit | unit.summary | Connect anatomy to basic chest, abdominal, and skull projections. Check breathing, rotation, and coverage, and learn to adapt safely from the order through image review. | Connect chest, abdomen, and skull structures to introductory projections, inspiration, rotation, and coverage criteria, and safe adaptations from order to evaluation. |

Notas da varredura da unidade inteira:
- Aspas: nenhuma aspa simples usada como citação em texto visível. A única ocorrência fica em `lessons[5].diagramIdeas[0]`, campo interno em português, e não foi alterada.
- Gênero: todos os `she`/`he`/`her`/`his`/`him` se referem a personagens com nome e gênero definidos (Ms. Marta, Mr. Jorge, Caio, Marta Souza). Nada trocado.
- Título: `unit.title` é igual ao do mapa.
- Resumo: copiado do mapa. Nenhum termo contraria o glossário ou o guia de estilo. Observação: o mapa diz "evaluation", e o título da m08-06 diz "Image Review". Só o mapa resolve essa diferença.

## m09 — Exam Prep, Contrast Media, and Extended Care

Achados da EUA-B8r: 0. Aplicados: 0 · Aplicados com outra redação: 0 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | título | m09 | unit.title | Exam Prep, Contrast, and Patient Support | Exam Prep, Contrast Media, and Extended Care |
| 2 | resumo | m09 | unit.summary | Check exam prep against the facility protocol, report risks, and recognize a possible contrast reaction. Prescribing, selecting, and administering contrast stay with the team. | Read the protocol, verify exam prep, report risk factors to the team, and recognize a contrast reaction—always without prescribing, choosing, or administering. |

Aspas: nenhuma aspa simples usada como citação na unidade (todas as 154 ocorrências de `'` são contração ou posse). Gênero: todos os `she`/`he`/`her`/`his` se referem a Ms. Marta, Mr. Jorge, Duda, ou a paciente cujo sexo o português define ("a paciente", "uma paciente surda", menstruação atrasada); nenhuma troca.

## m10 — Cross-Sectional Anatomy and CT Basics

Achados da EUA-B8r: 7. Aplicados: 7 · Aplicados com outra redação: 0 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m10-03 | concept.keyPoints[0] | aplicado | The tube and detectors rotate together while the table moves the patient through the gantry. |
| 2 | a | m10-05 | checkpoint[1].options[3].label | aplicado | Windowing changes only the display, not the acquisition |
| 3 | c | m10-06 | interactions[2].context | aplicado | ...from above the diaphragm down to the simulated patient's knees. (mesma forma de m10-04 i4.context e m10-05 scene) |
| 4 | c | m10-06 | interactions[4].options[1].label | aplicado | The scout, which requires repositioning the simulated patient |
| 5 | c | m10-06 | concept.body, interactions[1].items[1], interactions[2].context, interactions[2].help, interactions[4].options[1].label/feedback, checkpoint[0].options[1].label/feedback (8×) | aplicado | 1ª menção: "the range marked on the scout radiograph covers..."; demais 7: "scout" (ex.: "On the scout, Duda sees...", "The scout was used to mark the scan range...", "Check the scan range on the scout."). Sinônimo "localizer" mantido só na apresentação de m10-03, como pede o glossário § 5.10.1 |
| 6 | c | m10-06 | interactions[4].options[3].feedback | aplicado | Exactly. The requested coronal reformat is missing from the archive. It can be reconstructed from the same volume without another exposure. Let the team know so they can generate it. |
| 7 | d | m10-01, m10-02 | m10-01 concept.body, i1.prompt, i3.prompt, i3.feedbackIncorrect, recovery.guided.item.options[2].feedback; m10-02 i2.prompt (6×) | aplicado | "lying faceup" → "supine" (§ 5.1): "When the patient is supine, the anterior side is at the top."; "...view the patient lying supine?"; "A patient is lying supine in an axial image..."; "...a patient lying supine."; "...when the patient is supine." (2×) |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unit | unit.summary | Orient an axial slice and follow CT from the scout image to the reconstructed series. Learn how windowing... | Read the body in slices and follow CT from scout to reconstructed series: orientation, windowing, slice thickness, and dose indicators as scanner output. (copiado de unidades-en-US.json) |

Aspas: nenhuma aspa simples de citação no inglês (as do português já estavam em aspas duplas ou paráfrase). Gênero: os pronomes restantes (Duda "she", Ms. Marta "her/she", Mr. Jorge "he/his", Caio "him") são de personagens com nome e gênero definidos; mantidos. Título igual ao do mapa.

## m11 — MRI Foundations

Achados da EUA-B8r: 4. Aplicados: 4 · Aplicados com outra redação: 0 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | c | m11-05 | checkpoint[0].options[3].label | aplicado | Weak signal from a coil far from the wrist |
| 2 | d | m11-02 | interactions[1].feedbackIncorrect | aplicado | Think again about which component holds the field steady, which varies it with position, and which transmits and receives. |
| 3 | d | m11-05 | interactions[4].options[2].feedback | aplicado | Writing it down and moving on treats a possible sign of metal in the field as a minor detail. Review what this mark suggests. |
| 4 | d | m11-05, m11-06 | 9 ocorrências: m11-05 interactions[4].options[2].label; m11-06 concept.body, interactions[2].context, interactions[3].context, interactions[3].options[3].label, interactions[4].context, interactions[4].options[1].label, checkpoint[0].prompt, recovery.transfer.item.prompt | aplicado | Aspas simples de citação trocadas por duplas nas 9: "artifact", "it matches," "it doesn't match," "I'm not sure.", "no" (2x), "Last month ... can't see it.", "yes", "left knee.", "right knee", "will get in the way.", "used to working around magnets." Apóstrofos de contração mantidos; diagramIdeas[1] (campo interno, ainda em português) não tocado. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unit | unit.summary | Learn MRI safety before entering the scanner room. Explore magnetic fields, radiofrequency, ... Pause and ask the team for help when needed. | Build MRI safety before entering the room along with magnetic field, RF, signal, relaxation, weighting, coils, and artifacts—always pausing to call the team. |

Observações:
- Título igual ao do mapa ("MRI Foundations"); só o resumo divergia e foi copiado do mapa, como manda o brief, porque nada no glossário ou no guia o reprova. A redação do mapa é pior que a antiga: "Build MRI safety ... along with magnetic field" é decalque de "Desenvolve a segurança ... e as ideias de campo". Fica para o controlador decidir se corrige o mapa.
- Gênero: nenhuma troca. Os pronomes femininos e masculinos seguem o português (a acompanhante, a paciente, um maqueiro, Dona Marta, Seu Jorge, Duda). Na m11-06, recovery.transfer, o português diz "um técnico de manutenção ... Ele", e o inglês já usa "they". Mantive porque é neutro e a regra não pede para reverter.
- Achado 1: a divergência nº 15 (signal loss / signal void) trata do termo do artefato de metal e não da alternativa da bobina. "Weak signal" vale para qualquer escolha do tecnólogo e é mais fiel à física (bobina longe dá sinal fraco, não ausência de sinal).

## m12 — Mammography and Bone Densitometry

Achados da EUA-B8r: 6. Aplicados: 5 · Aplicados com outra redação: 1 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m12-06 | interactions[0].options[0].feedback | aplicado | If you keep it to yourself, the person interpreting the exam won't know. Review what should accompany the image. |
| 2 | a | m12-06 | recovery.guided.hook | aplicado com outra redação | Finish the sentence: Mammography aims to show all breast tissue. DXA aims to always measure in the same... (acrescentei "always" para o "sempre" do português) |
| 3 | c | m12-02 | checkpoint[1].options[0].feedback | aplicado | More compression doesn't do the grid's job. Scatter radiation would still reach the detector. |
| 4 | c | m12-03 | interactions[0].options[3].label e .feedback | aplicado | The region between the scapulae / The scapulae are in the back. Review which direction the gland extends. |
| 5 | c | m12-03 | recovery.transfer.item.options[1].label | aplicado | Clavicle, shoulder, elbow, wrist, and fingers |
| 6 | d | m12-04, m12-06 | m12-04.interactions[3].context; m12-06.interactions[3].context | aplicado | asks, "Did something show up? You can tell me. I can handle it." / so the scan "comes out right." |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unidade | unit.summary | Explore breast anatomy, patient communication, mammography equipment, … leave diagnosis to the physician. | From patient care to technical checks: breast anatomy, mammography chain, CC and MLO coverage, documentation, DXA basics, and when to pause, without interpreting. (copiado do mapa) |

Notas: nenhuma outra aspa simples de citação na unidade. Os pronomes she/her e he/his se referem a pacientes com nome e tratamento definidos (Ms./Mr.) ou a pacientes de mamografia, então ficaram como estavam. O título já era igual ao do mapa.

## m13 — Nuclear Medicine, Radiation Therapy, and IR

Achados da EUA-B8r: 7. Aplicados: 4 · Aplicados com outra redação: 3 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m13-01 | concept.body; concept.keyPoints[1] | aplicado com outra redação | body: "The gamma camera only detects that energy and turns it into an image. It does not emit radiation." / keyPoints[1]: "The gamma camera detects radiation. It does not emit it." (ponto em vez de ponto e vírgula, frases curtas do guia § 4) |
| 2 | a | m13-02 | interactions[3].context | aplicado | "Passing by the empty administration room, you see a drop of liquid on the floor near the workbench with the shielded syringes." |
| 3 | a | m13-03 | interactions[1].pairs[3].right | aplicado | "Guides patient care during treatment" |
| 4 | c | m13-05 | concept.keyPoints[0]; interactions[0].prompt; recovery.guided.item.options[3].feedback | aplicado | "main source of scatter radiation for staff" / "Where does that scatter radiation go?" / "shields people beside the table from scatter radiation." (formas verbais "radiation scattered by" mantidas) |
| 5 | c | m13-06 | concept.body; checkpoint[1].prompt | aplicado | body: "Who do I call? The department lead and the radiation safety officer." / prompt: "When should you suspect contamination and call the radiation safety officer?" |
| 6 | d | m13-02 | concept.body; interactions[4].prompt; checkpoint[0].options[1].feedback; recovery.transfer.item.prompt | aplicado com outra redação | "Staff survey and record checks of people, clothing, and surfaces…" / "Staff line the floor and bed…" / "Staff check people, clothing, and surfaces… They log every result." / "On receipt, staff survey the outside of the package. What is the survey checking for?" (pronome ajustado ao plural; "On receipt" recupera "No recebimento") |
| 7 | d | m13-04 | interactions[4].options[1].feedback | aplicado | "The team can correct a shift on treatment day by repositioning." |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | m13 | unit.summary | Explore nuclear medicine, radiation therapy, and interventional radiology. Learn where radiation comes from, how each service works, who does what, and when to pause and ask for help. | Overview of nuclear medicine, radiation therapy, and interventional radiology: radiation sources, workflow, team roles, protection, and when to ask for support. (copiado do mapa; recupera "como a equipe se protege", que a aula omitia) |
| 2 | título | m13 | unit.title | Nuclear Medicine, Radiation Therapy, and IR | Mantido. O mapa diz "Overview of NM, RT, and Interventional": "RT" colide com `radiologic technologist` (glossário § 2) e "Interventional" sozinho não é o termo do glossário (`interventional radiology (IR)`). Mapa não editado; decisão do controlador. |

Aspas: nenhuma aspa simples de citação no inglês. Gênero: nenhuma troca; todos os pronomes têm referente com nome ou gênero definido no português (Duda, Caio, Ms. Marta, Mr. Jorge, "uma estagiária", "uma colega", "a paciente" em m13-04 i[4]).

## m14 — Quality, Management, and Integration

Achados da EUA-B8r: 6. Aplicados: 6 · Aplicados com outra redação: 0 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m14-01 | interactions[4].options[0].label | aplicado | Test the affected parameters and record the result |
| 2 | a | m14-06 | interactions[2].pairs[2].right | aplicado | Only if their presence is essential, with protection, as decided by the team |
| 3 | d | m14-02 | checkpoint[0].options[2].feedback | aplicado | The patient can verify their own information. The facility handles corrections to its documents. |
| 4 | d | m14-03 | checkpoint[0].options[0..3].label | aplicado | They know someone who works in the department / They complained the loudest at the check-in desk / The clinical team assessed their case as urgent / They seem to be in more of a hurry than the others |
| 5 | d | m14-05 | checkpoint[0].prompt | aplicado | In the simulation, an exam glove is left over. It didn't touch blood or other body fluids. Under WHO waste segregation, which category does it belong to? |
| 6 | d | m14-06 | checkpoint[0].options[0,3].label, options[3].feedback | aplicado | Verify their date of birth and call the team if it doesn't match / Create a record with their name and start acquiring images / …which of the two existing records is theirs. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | título | unidade | unit.title | Quality, Operations, and Applied Practice | Quality, Management, and Integration |
| 2 | resumo | unidade | unit.summary | Practice the skills that make an imaging department reliable: … | Close the core with what sustains a reliable service: quality control tests and logs, protected data, fair workflow, critical reading, waste handling, and new cases. |
| 3 | gênero | m14-01 | recovery.transfer.item.prompt | "…here," she says. | "…here," they say. |
| 4 | gênero | m14-02 | interactions[4].prompt | How can she verify it privately? | How can the receptionist verify it privately? |
| 5 | gênero | m14-03 | interactions[4].prompt | …so she can decide whom to reschedule? | …so they can decide whom to reschedule? |
| 6 | gênero | m14-03 | checkpoint[1].prompt | She asks at the desk whether she should join… | They ask at the desk whether they should join… |
| 7 | gênero | m14-03 | checkpoint[1].options[2].label | Let her choose where she wants to go in the line | Let them choose where they want to go in the line |
| 8 | gênero | m14-03 | checkpoint[1].options[2].feedback | …can describe her needs. | …can describe their needs. |
| 9 | gênero | m14-03 | checkpoint[1].options[3].label | Move her to the front yourself… | Move them to the front yourself… |

Mantidos de propósito: pronomes de personagens com nome (Ms. Marta, Mr. Jorge, Caio, Prof. Lia), "the young woman" (m14-03 recovery.guided) e "a 67-year-old woman" (m14-06 recovery.transfer), cujo sexo faz parte do cenário. Aspas simples de citação: nenhuma.

## m15 — Cells, Tissues, and Body Functions

Achados da EUA-B8r: 5. Aplicados: 3 · Aplicados com outra redação: 2 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | unit | unit.summary | aplicado com outra redação | Explore cell parts, cell division, the four basic tissues, levels of organization, and why tissues differ in radiation sensitivity, focusing on general concepts rather than predictions for individual patients. (glossário: "prognóstico individual" = prediction for an individual patient) |
| 2 | a | m15-04 | recovery.transfer.item.options[3].feedback | aplicado | The skeletal system supports the body. Review which system delivers oxygen and nutrients. |
| 3 | a | m15-05 | closing.line.text | aplicado com outra redação | This sets you up to study biological effects: general concepts, not predictions for individual patients. (termo do glossário no lugar de "individual predictions") |
| 4 | b | m15-04 | checkpoint[1].options[1].label | aplicado | The nervous system (gabarito `correct: true` e ordem das opções inalterados; PT "O nervoso" em pergunta "Qual sistema...") |
| 5 | d | m15-06 | checkpoint[1].options[1].label | aplicado | This patient will have intestinal effects. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | título | unit | unit.title | Cells, Tissues, and Their Functions | Cells, Tissues, and Body Functions (copiado do mapa) |
| 2 | resumo | unit | unit.summary | (mapa: "...without individual prognosis.") | Não copiado: o mapa usa "individual prognosis", contra o glossário (linha "Prognóstico individual" → prediction for an individual patient). Mantido o da aula, corrigido pelo achado 1. O mapa precisa da mesma correção (não editado). |

Aspas: nenhuma aspa simples de citação na unidade. Gênero: os pronomes encontrados (his/her/him/she) referem-se a personagens nomeados (Ms. Marta, o neto Pedrinho, Ms. Rita); nada a mudar.

## m16 — Patient Condition During Acquisition

Achados da EUA-B8r: 5. Aplicados: 3 · Aplicados com outra redação: 1 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | m16-03 | interactions[4].help | aplicado com outra redação | Should the position you used stay only in your memory? (fiel ao PT; a sugestão do revisor acrescentava "or should you document it?", que entrega a resposta) |
| 2 | a | m16-03 | checkpoint[0].options[2].label | aplicado | Ask which position makes breathing easiest and check the protocol. |
| 3 | b | m16-03 | interactions[0].help | recusado | O português entrega "sentada" do mesmo jeito ("sentada ou o quê?"); a pista em inglês não revela mais que o original (mesmo critério da s-od-03). |
| 4 | b | m16-06 | interactions[2].statements[2].text | aplicado | Your role includes interpreting or diagnosing what a different-looking image shows. |
| 5 | c | m16-05 | interactions[1].feedbackCorrect, feedbackIncorrect, help | aplicado | You matched each protective measure to the corresponding precautions. / ... Each route calls for different protective measures. / Touch, droplets, or air: which protective measure fits? |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | título | m16 | unit.title | The Patient's Condition During Image Acquisition | Patient Condition During Acquisition (copiado do mapa) |
| 2 | resumo | m16 | unit.summary | (mantido) Practice responding to pain, ... images that depart from the standard ... | Não copiado: o mapa diz "nonstandard images", e o glossário (m16-06) fixa "image that differs from the standard". Mapa não editado. |
| 3 | gênero | m16-01 | recovery.transfer.item.prompt | ...asks you to tell her what's wrong... | ...asks you to tell them what's wrong... |
| 4 | gênero | m16-01 | recovery.transfer.item.options[0].label | Tell her it's probably something minor. | Tell the patient it's probably something minor. |
| 5 | gênero | m16-01 | recovery.transfer.item.options[1].label | Acknowledge her concern and refer her to her doctor. | Acknowledge their concern and refer them to their doctor. |
| 6 | gênero | m16-01 | recovery.transfer.item.options[1].feedback | Right. Acknowledge her concern... | Right. Acknowledge their concern... |
| 7 | gênero | m16-01 | recovery.transfer.item.options[3].label | Say you can't tell her anything and turn away. | Say you can't tell the patient anything and turn away. |
| 8 | gênero | m16-01 | recovery.transfer.item.options[3].feedback | You can still acknowledge her concern... | You can still acknowledge their concern... |

Pronomes mantidos de propósito: personagens nomeados (Ms. Marta, Mr. Jorge, Carla) e paciente da aula de gestação (m16-04). Aspas simples de citação: nenhuma no inglês.

## s-ir — Interventional Radiology Deep Dive

Achados da EUA-B8r: 8. Aplicados: 6 · Aplicados com outra redação: 2 · Recusados: 0 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | s-ir-05 | interactions[3].context | aplicado | You're beside the table, and the others are in the control room. |
| 2 | c | unit | unit.title | aplicado | Interventional Radiology Deep Dive (copiado do mapa unidades-en-US.json) |
| 3 | c | s-ir-02, s-ir-07 | s-ir-02 concept.body; s-ir-02 interactions[3].pairs[3].right; s-ir-07 concept.body | aplicado com outra redação | s-ir-02 body: "also the kerma-area product (KAP, or dose-area product, DAP) and cumulative reference air kerma" (a redação sugerida estourava 110 palavras); pairs[3].right: "…, kerma-area product, and cumulative air kerma"; s-ir-07 body: "and kerma-area product (KAP, or DAP), summed over the whole beam" |
| 4 | d | s-ir-03 | concept.body | aplicado com outra redação | A stent is a mesh, delivered collapsed on a catheter, that expands against the vessel wall. (a forma sugerida "that is delivered … and expands" levava o corpo a 111 palavras) |
| 5 | d | s-ir-03 | concept.keyPoints[0] | aplicado | The source checklist requires equipment that is available and not past its expiration date. |
| 6 | d | s-ir-04 | interactions[1].pairs[2].right | aplicado | Minimal gap around the eyes |
| 7 | d | s-ir-05 | scene.lines[0].text | aplicado | Last time, that liquid gave me a strange hot flush. And I took my medicine today, just so you know. Is that a problem? |
| 8 | d | s-ir-06 | interactions[1].items[0], items[4] | aplicado | Team briefing before the day's schedule / Team debriefing at the end of the schedule |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | resumo | unit | unit.summary | Go deeper into interventional radiology through supervised simulation: … Performing inv… | Deepen interventional radiology in supervised simulation: vessels, imaging, room setup, protection, prep, records, and quality. Does not teach invasive procedures. (copiado do mapa) |
| 2 | gênero | s-ir-03 | interactions[4].context | she asks if she can step in … since she brought an apron | they ask if they can step in … since they brought an apron |
| 3 | gênero | s-ir-03 | interactions[4].options[0..2].label | take her in / with her quickly / Let her in, since she's | take them in / with them quickly / Let them in, since they're |
| 4 | gênero | s-ir-04 | interactions[4].context | A classmate … says his is in the locker | A classmate … says theirs is in the locker |
| 5 | gênero | s-ir-05 | recovery.transfer.item.prompt | on her skin … after her contrast exam … what to tell her | on their skin … after their contrast exam … what to tell them |
| 6 | gênero | s-ir-05 | recovery.transfer.item.options[0].label | Say it's normal and she can wait | Say it's normal and they can wait |
| 7 | gênero | s-ir-07 | interactions[4].context | The supervisor has her back turned, talking with a group | The supervisor is turned away, talking with a group |
| 8 | gênero | s-ir-07 | recovery.transfer.item.options[0..3].label | She's right / She's wrong (4 opções) | They're right / They're wrong |
| 9 | gênero | s-ir-08 | checkpoint[1].prompt | he'll be able … on his own during his rotation | they'll be able … on their own during their rotation |
| 10 | gênero | s-ir-08 | checkpoint[1].options[1].feedback; options[2].label | give him this role / as long as he records | give them this role / as long as they record |

Sem aspas simples de citação na unidade. Mantidos os pronomes de personagens nomeados (Ms. Marta, Mr. Jorge, incluindo scene.lines[2] "she" = Ms. Marta).

## s-md — Mammography and Densitometry Deep Dive

Achados da EUA-B8r: 6. Aplicados: 3 · Aplicados com outra redação: 2 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | s-md-02 | interactions[3].options[1].label | aplicado | Don't use the paddle and tell the supervisor |
| 2 | a | s-md-07 | interactions[3].options[0].label | aplicado com outra redação | The physician compares and reports; I document the exam (a sugestão, com 64 caracteres, passava de 1,2× o maior distrator, que tem 47) |
| 3 | c | unit | unit.title | aplicado | Mammography and Densitometry Deep Dive (igual ao mapa unidades-en-US.json) |
| 4 | c | s-md-01, 02, 04, 06, 08 | scene.setting e s-md-06.interactions[3].context | recusado | divergência entre faixas nº 18 (`teaching clinic`), espera o tecnólogo |
| 5 | d | s-md-07 | concept.body | aplicado com outra redação | Spine order taught: prepare, have the patient lie down, legs on the block, ask for stillness, document limitations. (para caber nas 110 palavras, "The report states which study and site it compares" virou "The report names the study and site compared") |
| 6 | d | s-md-08 | interactions[4].context | aplicado | He's already dressed and waiting in the waiting room. |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | gênero | s-md-05 | recovery.transfer.item.prompt | … How do you correct her? | … How do you correct this? |
| 2 | resumo | unit | unit.summary | Builds on breast anatomy, physics, positioning, image criteria, technologies, and bone densitometry in supervised simulation. Trains coverage and documentation, without interpretation, and doesn't certify real operation. | Deepen breast anatomy, physics, positioning, criteria, technologies, and DXA in supervised simulation. Trains coverage and records without interpreting. |

Pronomes mantidos de propósito: todos os `she`/`her` restantes se referem a paciente de mamografia (cenário com sexo definido), a personagem com nome (Ms. Celia, Ms. Marta, Ms. Dalva, Ms. Neide, Ms. Ivone) ou à pergunta de gravidez. Os `he`/`his` se referem a Mr. Renato, Mr. Alberto e Mr. Rui. Não há aspas simples usadas como citação.

## s-mn — Nuclear Medicine Deep Dive

Achados da EUA-B8r: 6. Aplicados: 5 · Aplicados com outra redação: 0 · Recusados: 0 · Parados (precisa mudar o português): 0.

Nota: o achado 5 foi aplicado com a primeira das duas redações que o revisor sugeriu, por isso conta como "aplicado".

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | c | unit | unit.title | aplicado | Nuclear Medicine Deep Dive (igual ao mapa unidades-en-US.json; presentations.ts ainda diz "Nuclear Medicine in Depth" e não foi tocado) |
| 2 | c | s-mn-03 | recovery.guided.item.options[0].label | aplicado | The parallel-hole collimator |
| 3 | c | s-mn-08 | interactions[2].pairs[1].left | aplicado | Today's uniformity with no date or person responsible |
| 4 | d | s-mn-01 | concept.body | aplicado | … Technetium-99m has a 6-hour half-life; fluorine-18, 110 minutes. … (105 palavras) |
| 5 | d | s-mn-05 | recovery.guided.item.options[0].label | aplicado | Pass it to the team, which instructs her |
| 6 | d | s-mn-06 | interactions[3].options[3].label | aplicado | Proceed with the schedule, since yesterday's result still counts |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | gênero | s-mn-02 | recovery.transfer.item.options[3].label | It's fine if he wears gloves… | It's fine if they wear gloves… |
| 2 | gênero | s-mn-04 | recovery.transfer.item.options[0].label | It's fine if he waits six hours first | It's fine if they wait six hours first |
| 3 | gênero | s-mn-04 | recovery.transfer.item.options[0].feedback | …the decision isn't his. | …the decision isn't theirs. |
| 4 | gênero | s-mn-04 | recovery.transfer.item.options[3].label | It's fine if he notes it on his own sheet | It's fine if they note it on their own sheet |
| 5 | gênero | s-mn-05 | interactions[4].prompt | …whether he can hold his 2-year-old son… | …whether they can hold their 2-year-old son… |
| 6 | gênero | s-mn-05 | interactions[4].options[0].label | …out of his body | …out of their body |
| 7 | gênero | s-mn-05 | interactions[4].options[1].label | …who will instruct him | …who will instruct them |
| 8 | gênero | s-mn-05 | interactions[4].options[2].label | No, and he should avoid… | No, and they should avoid… |
| 9 | gênero | s-mn-05 | interactions[4].options[3].label | Suggest he look up… | Suggest they look up… |
| 10 | gênero | s-mn-05 | checkpoint[1].prompt | …and he says he's short of breath… | …and they say they're short of breath… |
| 11 | gênero | s-mn-05 | checkpoint[1].options[0].label | Ask him to hang on… | Ask them to hang on… |
| 12 | gênero | s-mn-05 | checkpoint[1].options[2].label | Tell him to get up… | Tell them to get up… |
| 13 | gênero | s-mn-05 | checkpoint[1].options[2].feedback | …what he's feeling. | …what they're feeling. |
| 14 | gênero | s-mn-08 | interactions[3].options[2].label | …ask her to come back… | …ask them to come back… |
| 15 | resumo | unit | unit.summary | (mantido) | O texto do mapa ("…Not for handling radiotracers.") não foi copiado: ele omite "administrar" do aviso de escopo do português ("Não habilita a manipular nem administrar radiofármacos"). O glossário também usa "radiopharmaceutical" como termo principal. A aula mantém "…It does not qualify you to handle or administer radiopharmaceuticals." |

Aspas: nenhuma aspa simples usada como citação na unidade. O único apóstrofo fora de contração é um possessivo (photons').

Pronomes mantidos de propósito: Ms. Marta e Mr. Jorge (personagens com nome) e a paciente lactante de s-mn-05 recovery.guided (o sexo faz parte do cenário).

## s-od — Dental Radiography

Achados da EUA-B8r: 5. Aplicados: 3 · Aplicados com outra redação: 1 · Recusados: 1 · Parados (precisa mudar o português): 0.

| # | Classe | Aula | Campo | Destino | Texto final em inglês, ou motivo |
| ---: | :---: | --- | --- | --- | --- |
| 1 | a | s-od-06 | concept.body | aplicado com outra redação | "…collimation to the receptor, moving to the facility's exposure position, and exposure with the supervisor present." (a redação sugerida levava o corpo a 111 palavras; esta mantém 108) |
| 2 | b | s-od-03 | interactions[2].help | aplicado | Think of the view used for the touching surfaces of the back teeth. |
| 3 | b | s-od-03 | interactions[3].help | recusado | O português entrega os prefixos do mesmo jeito ("Uma começa com inter; a outra, com peri."); a pista em inglês é fiel (decisão do controlador). |
| 4 | c | s-od-03, 04, 06, 07 | contexto, enunciado e cena com "paciente fictício/a" | aplicado | "mock patient" → "fictional patient" nas 10 ocorrências em que o português diz "paciente fictício/a" (s-od-03 i5.context; s-od-04 i3.context; s-od-06 i3.context, i4.context "fictional child patient", checkpoint[1].prompt; s-od-07 scene.lines[0], i4.context, i5.prompt, recovery.guided e recovery.transfer). "Mr. Jorge, a simulated patient" (português "paciente simulado") fica. "mock order/image/chart" não é paciente e ficou fora do achado. |
| 5 | d | s-od-06 | recovery.guided.item.options[1].label | aplicado | A pregnant person, even if they offer |

### Além da lista

| # | Tipo | Aula | Campo | Antes | Depois |
| ---: | --- | --- | --- | --- | --- |
| 1 | gênero | s-od-06 | recovery.guided.item.options[1].feedback | …even if she offers. | …even if they offer. |
| 2 | gênero | s-od-03 | recovery.transfer.item.prompt | …because she thinks another is better… | …because they think another is better… |
| 3 | gênero | s-od-03 | recovery.transfer.item.options[0].label | I change it, because she has more time in the room. | I change it, because they have more time in the room. |
| 4 | gênero | s-od-05 | interactions[3].options[2].label | …raise my doubt with her later. | …raise my doubt with the supervisor later. |
| 5 | gênero | s-od-06 | recovery.transfer.item.options[1].label | I agree, if he wears an apron. | I agree, if they wear an apron. |
| 6 | gênero | s-od-07 | interactions[3].context | …rehearsing the technique on him. | …rehearsing the technique on themselves. |
| 7 | gênero | s-od-07 | interactions[4].options[0].label | I reduce the field, because she asked me to. | I reduce the field, because the patient asked me to. |
| 8 | resumo | s-od | unit.summary | Teeth and dental arches, equipment, intraoral radiography, panoramic imaging, cone-beam CT, and protection, always within what a trainee is allowed to do. | Teeth and arches, equipment, intraoral radiography, panoramic imaging, cone-beam CT, and radiation protection within the scope of a trainee. |

Mantidos de propósito: pronomes de Ms. Marta e Mr. Jorge (personagens com nome), da mãe grávida em s-od-06 i4 e do filho dela, e "Being a grandmother doesn't rule her out". Aspas simples usadas como citação: nenhuma na unidade. Título igual ao do mapa.
