# EUA-A8 — revisão cruzada das unidades traduzidas pela faixa B

Revisão sem edição das 20 unidades que a faixa B traduziu para inglês americano: `m17` a `m32`, `s-rm`, `s-rt`, `s-tc` e `s-us`. Feita em 2026-12-03 sobre `origin/eua/b7a-especialidades-e-creditos` (`8c2fee83`) já junto à faixa A (`596bdf50`). Nenhum JSON de aula e nenhuma linha do glossário foram alterados.

## Contagem

**96 defeitos em 20 unidades e 126 aulas lidas.** Por classe: **(a) 36** erro de fato ou de sentido · **(b) 4** resposta que mudou, distrator que ficou certo ou pista que entrega · **(c) 14** termo fora do glossário ou incoerente na unidade · **(d) 42** inglês não americano ou frase que não se diria. Por gravidade: 0 alta, 22 média, 74 baixa. Nenhuma unidade saiu sem defeito. Em nenhum item o gabarito mudou.

| Unidade | Título em inglês | Aulas lidas | (a) | (b) | (c) | (d) | Total | Alta | Média | Baixa |
| --- | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `m17` | Patient Safety in the Exam Room | 6 de 6 | 1 | 0 | 2 | 2 | 5 | 0 | 1 | 4 |
| `m18` | Skeleton, Joints, and Surface Landmarks | 6 de 6 | 0 | 0 | 1 | 4 | 5 | 0 | 1 | 4 |
| `m19` | Electricity, X-Ray Tube, and Generator | 6 de 6 | 3 | 0 | 1 | 1 | 5 | 0 | 1 | 4 |
| `m20` | Body Systems at Work | 6 de 6 | 1 | 0 | 0 | 3 | 4 | 0 | 0 | 4 |
| `m21` | Radiobiology and Dosimetry | 6 de 6 | 1 | 0 | 0 | 1 | 2 | 0 | 0 | 2 |
| `m22` | Image Processing, Display, and Informatics | 6 de 6 | 3 | 1 | 0 | 1 | 5 | 0 | 2 | 3 |
| `m23` | Critical Image Reading and Repeat Analysis | 6 de 6 | 1 | 1 | 1 | 1 | 4 | 0 | 1 | 3 |
| `m24` | Lower Extremity, Pelvis, and Spine | 6 de 6 | 6 | 0 | 0 | 0 | 6 | 0 | 6 | 0 |
| `m25` | Skull, Facial Bones, Portable, and Trauma | 6 de 6 | 0 | 0 | 0 | 2 | 2 | 0 | 0 | 2 |
| `m26` | Contrast Studies and Fluoroscopy | 6 de 6 | 1 | 0 | 1 | 2 | 4 | 0 | 1 | 3 |
| `m27` | Pediatric, Older Adult, and Pregnant Patients | 6 de 6 | 4 | 0 | 2 | 4 | 10 | 0 | 3 | 7 |
| `m28` | Cross-Sectional Anatomy II: Body and Spine | 6 de 6 | 1 | 0 | 0 | 2 | 3 | 0 | 0 | 3 |
| `m29` | MRI Sequences, Contrast, and Basic Artifacts | 6 de 6 | 2 | 0 | 2 | 2 | 6 | 0 | 1 | 5 |
| `m30` | Bone Densitometry and Body Composition | 6 de 6 | 0 | 1 | 0 | 3 | 4 | 0 | 1 | 3 |
| `m31` | Other Fields: Veterinary, Forensic, Research | 6 de 6 | 1 | 0 | 0 | 4 | 5 | 0 | 1 | 4 |
| `m32` | Equipment Quality Control and DRLs | 6 de 6 | 2 | 0 | 0 | 1 | 3 | 0 | 0 | 3 |
| `s-rm` | MRI Deep Dive | 8 de 8 | 2 | 0 | 1 | 2 | 5 | 0 | 1 | 4 |
| `s-rt` | Radiation Therapy Deep Dive | 8 de 8 | 3 | 1 | 2 | 2 | 8 | 0 | 1 | 7 |
| `s-tc` | Computed Tomography Deep Dive | 8 de 8 | 2 | 0 | 0 | 4 | 6 | 0 | 1 | 5 |
| `s-us` | Ultrasound for the Technologist | 6 de 6 | 2 | 0 | 1 | 1 | 4 | 0 | 0 | 4 |
| **Total** | | **126** | **36** | **4** | **14** | **42** | **96** | **0** | **22** | **74** |

## As dez correções mais graves

Ordem de gravidade segundo quem consolidou. O texto de cada uma foi conferido no arquivo da aula.

| # | Unidade e aula | Campo | O que está errado | Correção sugerida |
| --- | --- | --- | --- | --- |
| 1 | `m24-01`, `m24-06` | 6 campos (itens, retorno, ajuda, checkpoint e recuperação) | Os metatarsais são chamados de `midfoot`. Nos EUA, `midfoot` é navicular, cuboide e cuneiformes; os metatarsais são `forefoot`. Uma frase fica falsa: "The three cuneiforms are tarsals, not the five numbered midfoot bones". | Trocar por "bones in the middle of the foot" ou usar `metatarsals`, como no português; ver as 6 linhas da seção `m24`. |
| 2 | `s-rm-02` | `interactions[1].pairs[3].left` | "Hélio fora do tubo de saída" (vazando para a sala) virou "Helium escaping outside the vent pipe", que se lê como o caminho seguro. É par de um exercício de associação sobre risco na sala de RM. | "Helium leaking into the room instead of the vent pipe" |
| 3 | `m27-02` | `checkpoint[1].options[0].label` | "Faixa folgada" virou "A snug, gentle strap". `Snug` é justa. A pergunta é o que a imobilização nunca permite, e o retorno da resposta certa diz que faixa justa é força. | "A loose strap across the legs that does not squeeze" |
| 4 | `m23-02` | `checkpoint[0].prompt` e retornos das opções 0, 2 e 3 | "fileira de elos claros" virou "a bright chain of woven links". `Woven` entrega a resposta, que é a trança de cabelo. | "a row of bright links", também nos três retornos |
| 5 | `m30-05` | `interactions[1].points[2].where` e `points[3].where` | "haste comprida" virou "long upper limb" e "long lower limb". O campo é o rótulo que o VoiceOver lê para cada ponto, e nomeia a parte que o aluno deve identificar (`Arm`, `Leg`). | "long shape left of the chest, left panel" e "long shape at the bottom, below the V, left panel" |
| 6 | `m31-04` | `concept.body` e `concept.keyPoints[1]` | "autoria" (quem causou a marca) virou `ownership` (a quem o objeto pertence). A mesma aula trata o dono do objeto como outro item. | "who was responsible" |
| 7 | `s-tc-06` | `closing.line.text` | "Protocolo não é coisa de quem esquece" virou "Protocols are not for people who forget", que diz que quem esquece não deve usar protocolo. | "Protocols aren't a crutch for people who forget. They're how a team works together." |
| 8 | `m29-06` | `recovery.transfer.item.options[1].label` | "ficar quieta" (imóvel) virou "stay quiet" (em silêncio), num item sobre não se mexer na RM. | "hold still" |
| 9 | `s-rt-02` | `concept.body` | "o feixe sai conformado" virou "the beam exits shaped to the target", logo depois de `target` nomear o alvo de metal pesado. | "the beam is shaped as it exits the machine" |
| 10 | `m22-05` | `interactions[1].distractors[0]` | O distrator `irreversible` cabe na lacuna da compressão com perda: "irreversible compression" é sinônimo corrente de `lossy`. O defeito já existe no português ("irreversível"). | Trocar o distrator nos dois idiomas, por exemplo `manual`. |

Ficaram logo abaixo: `m19-05` ("Filtered portion" num exercício de rotular), `m27-06` ("the exam order" por "a ordem dos pacientes"), `m27-01` a `m27-03` ("responsável" alternando entre `caregiver` e `parent or guardian`), `m17-03` ("order a team transfer") e os resumos de unidade de `m22` e `m26`, que perderam conteúdo.

## O que atravessa as unidades

- **Falas sem contração.** Os revisores de `m20`, `m29` e `m32` apontaram, cada um por si, que as falas de personagens quase não usam contração ("I did not know that", "I will get her") e soam rígidas. O resto do corpus em inglês usa. "That is it:" abre retornos de acerto 24 vezes em 7 unidades (contagem por `grep` nos arquivos de `aulas/en-US/`); o revisor que notou não registrou como defeito.
- **Defeitos que já vêm do português.** Quatro achados apontam problema no texto original, que a tradução só repetiu: `m22-05` (distrator "irreversível"), `m22-01` (o "pixel mais escuro" ligado à área colimada, que na imagem é clara), `m23-02` `interactions[0].help` (a pista em português aponta para um distrator; o inglês mudou o sentido e acertou) e `m32-03` `recovery.transfer` (enunciado fala de técnico e retorno fala do estudante). Só o primeiro e o terceiro estão nas tabelas; os outros dois os revisores deixaram de fora por não serem erro de tradução. Quem decide é o dono do conteúdo em português.
- **Resumos de unidade.** `m22`, `m26` e `m28` têm o `unit.summary` com conteúdo perdido ou frase que soa como ordem. O resumo foi encurtado para caber no limite do verificador.
- **Campo `alvo` em português.** Vários revisores notaram que `alvo` fica em português nos arquivos em inglês. É chave interna dos alvos de toque e não aparece ao aluno: a busca por português nos 40 lotes gerados dá zero.

## Como foi feita e o que ela não cobre

- Um revisor por unidade (20 subagentes Claude Opus), com as mesmas instruções: despejo lado a lado de todas as strings visíveis com o gabarito de cada item, leitura de todas as aulas, só defeito nas quatro classes, sem repetir as 23 divergências entre faixas já listadas (EUA-B6, EUA-B7a e `manikin` ou `mannequin`). Cada revisor declarou ter lido todas as aulas da unidade.
- A consolidação conferiu por script que o trecho citado em português e em inglês existe no arquivo da aula para os 22 achados de gravidade média, e à mão os das dez mais graves. **Os 74 achados de gravidade baixa não foram conferidos um a um.**
- É leitura de modelo, não de tecnólogo. Os revisores marcaram "a confirmar" onde não tinham certeza. A classe (d) é a mais sujeita a gosto.
- Três revisores (`m18`, `m23`, `s-rt`) leram as seções 5.9 e 5.10 do glossário só por busca dos termos da unidade. Termo que só exista nelas pode ter escapado na classe (c).
- A contagem por classe é a de cada revisor. Achados repetidos em vários campos contam uma linha quando o revisor os juntou (`m32`, falas sem contração) e várias quando separou (`m24`, seis linhas para o mesmo erro).

As seções abaixo são os relatórios das unidades, como cada revisor os entregou.

## m17 — Patient Safety in the Exam Room

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 2 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | d | média | m17-03 | objective; closing.body | Hoje você vai conseguir ordenar uma transferência feita em equipe… / Agora você ordena a transferência em equipe… | Today you will learn to order a team transfer… / Now you order a team transfer… | Today you will learn to put the steps of a team transfer in order… / Now you sequence a team transfer, lock the wheels… (em inglês, "order a transfer" lê-se como mandar fazer a transferência, e isso foge ao papel do estudante, que a unidade ensina) |
| 2 | a | baixa | m17-04 | checkpoint[0].options[3].feedback | A sujeira nem sempre é visível, e a limpeza não depende dela. | Contamination is rarely visible, and cleaning does not depend on seeing dirt. | Contamination is not always visible, and cleaning does not depend on seeing dirt. |
| 3 | c | baixa | m17-03 | concept.body; scene.lines[1]; recovery.guided.item.options[0].label | combinar o sinal … deslizar em conjunto no sinal / Quem conta o movimento? / no sinal combinado | agree on the count, … slide together on the cue / Who calls the count? / on the agreed count | Usar uma só forma na aula toda (ex.: "agree on the count … slide together on the count"; "on the agreed count"), também em interactions[1].items[0]/[3] e recovery.guided.item.options[2]/[3], que usam "cue" |
| 4 | c | baixa | m17-05, m17-06 | m17-05 concept.title / interactions[4].feedbackIncorrect; m17-06 concept.body / keyPoints[1] | Reconhecer, parar e chamar | Recognize, stop, and call (m17-05) / you recognize, pause, and call (m17-05 interactions[4]) / recognize, pause, and call (m17-06) | Fixar uma só forma para o lema da unidade, de preferência "recognize, stop, and call", que já é a forma de m17-05 e da ação de interromper o exame |
| 5 | d | baixa | m17-01 | interactions[1].points[2].label | Registro na tela | Screen record | On-screen record (em inglês, "screen record" lembra gravação de tela) |

## m18 — Skeleton, Joints, and Surface Landmarks

Aulas lidas: 6 de 6. Defeitos: (a) 0 · (b) 0 · (c) 1 · (d) 4.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | d | média | m18-03 | recovery.guided.item.options[2].feedback | Curvas para o lado esquerdo não fazem parte das quatro curvas normais vistas de perfil. | Sideways curves are not among the four normal lateral curves of the spine. | Curves toward the patient's left are not among the four normal curves seen from the side. |
| 2 | d | baixa | m18-04 | concept.keyPoints[0] | Fibrosa e cartilagínea mexem pouco ou nada; a sinovial mexe livremente. | Fibrous and cartilaginous move little or none; synovial moves freely. | Fibrous and cartilaginous joints move little or not at all; synovial joints move freely. |
| 3 | c | baixa | m18-04 | interactions[4].statements[1].text | Dobrar o joelho, diminuindo o ângulo entre coxa e perna, é extensão. | Bending the knee and narrowing the angle between thigh and leg is extension. | Bending the knee and narrowing the angle between the thigh and lower leg is extension. |
| 4 | d | baixa | m18-06 | interactions[4].options[2].label | Insistir até ele concordar, para cumprir a tarefa | Keep pushing until he agrees to finish the task | Keep pushing until he agrees, so you can finish the task |
| 5 | d | baixa | m18-06 | interactions[2].turns[1].options[1].label | Não precisa ter vergonha, é só um osso, e já estou quase terminando. | No need to feel embarrassed, it's just a bone, and I'm almost done anyway here. | No need to feel embarrassed, it's just a bone, and I'm almost done anyway. |

## m19 — Electricity, X-Ray Tube, and Generator

Aulas lidas: 6 de 6. Defeitos: (a) 3 · (b) 0 · (c) 1 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | m19-05 | interactions[1].points[3].label | Parte removida pela filtração | Filtered portion | Portion removed by filtration (igual a checkpoint[0].options[3], que já diz "The portion removed by the filter"; "filtered portion" pode ser lido como o feixe que passou pelo filtro) |
| 2 | a | baixa | m19-03 | checkpoint[1].options[1].feedback | A do filamento é outra corrente, fornecida pelo transformador menor. | Filament current is a separate circuit fed by the smaller transformer. | Filament current is a separate current, supplied by the smaller transformer. |
| 3 | a | baixa | m19-06 | concept.body | Um tubo em dificuldade pode dar sinais fora do habitual | A struggling x-ray tube often gives warning signs | A struggling x-ray tube can give unusual warning signs |
| 4 | c | baixa | m19-01 | concept.title | Do fio da parede ao tubo | From wall line to x-ray tube | From line power to x-ray tube (glossário § 5.8.4: `line power`; "wall line" também em m19-05 interactions[0].options[2].label "Alternating current in the wall line" e m19-01 recovery.transfer.item.options[1].label "the wall line power"; usar "line power" nos três) |
| 5 | d | baixa | m19-05 | scene.lines[2].text | Vamos ler a forma antes dos números? | Let's read the shape before worrying about numbers? | Shall we read the shape before worrying about numbers? |

## m20 — Body Systems at Work

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 0 · (d) 3.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | baixa | m20-04 | interactions[1].points[0].where | à esquerda de quem vê, órgão em feijão, inteiro (por fora) | on the viewer's left, whole bean-shaped outer organ | on the viewer's left, whole bean-shaped organ shown from the outside |
| 2 | d | baixa | m20-06 | interactions[2].turns[0].line; turns[0].options[2].reply; turns[1].options[0].reply; turns[1].options[2].reply | Me disseram que vou ter que prender a respiração… / Não sabia. / Sem respirar nenhum pouco? Não sei se consigo. | They told me I will have to hold my breath… / I did not know that. / Do not breathe at all? I am not sure I can do that. | They told me I'll have to hold my breath… / I didn't know that. / Don't breathe at all? I'm not sure I can do that. (a unidade inteira não tem nenhuma contração, enquanto o resto do corpus em inglês usa; a fala leiga da paciente é onde soa mais rígido) |
| 3 | d | baixa | m20-06 | objective | …ao que muda numa aquisição, sem escolher conduta. | …to what changes during acquisition, without choosing clinical care. | …to what changes during acquisition, without making clinical decisions. |
| 4 | d | baixa | m20-05 | interactions[3].statements[2].text | Nervos motores levam ao músculo a ordem para se contrair. | Motor nerves carry the command to contract to a muscle. | Motor nerves carry the command for a muscle to contract. |

## m21 — Radiobiology and Dosimetry

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 0 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | baixa | m21-01 | recovery.guided.item.options[2].label | Do tubo de raios X | From the x-ray tube housing | From the x-ray tube |
| 2 | d | baixa | m21-03 | interactions[1].points[0].where | no peito, à frente da peça azul | on the chest, front of the blue apron | on the chest, in front of the blue apron |

## m22 — Image Processing, Display, and Informatics

Aulas lidas: 6 de 6. Defeitos: (a) 3 · (b) 1 · (c) 0 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | b | média | m22-05 | interactions[1].distractors[0] (cloze; gabarito {{1}} lossless, {{2}} lossy) | irreversível | irreversible | "manual" (em inglês, "irreversible compression" é sinônimo corrente de lossy, inclusive no DICOM, e cabe em {{2}}; o defeito já existe no português, mas o tradutor o manteve) |
| 2 | a | média | m22 (unidade) | unit.summary | …por onde o exame viaja, até a cópia e a parada do sistema, sempre com o limite do estudante: olhar, relatar e seguir a rotina. | …and how exams travel to backup or downtime—staying within student limits. | What the system does to an image before showing it, how the monitor displays it, and how the exam travels, including exported copies and system downtime, always within the student's limits: look, report, and follow procedure. |
| 3 | a | baixa | m22-06 | interactions[2].turns[1].options[2].label (opção correta) | Que o sistema parou e eu aviso quando souber mais. | Explain the system is down and I'll update her soon. | Explain the system is down and I'll update her when I know more. |
| 4 | a | baixa | m22-06 | interactions[2].turns[1].options[0].reply (opção errada) | Ela vai ficar preocupada, mas é o que eu sei agora. | That'll worry her, though I suppose it's one way to handle it. | That'll worry her, but it's what I know right now. |
| 5 | d | baixa | m22-03 | interactions[3].turns[0].options[1].label | Descrevo o que vi e chamo o responsável pelo monitor. | Describe what I saw and alert the display lead. | Describe what I saw and call the person responsible for the monitor. |

## m23 — Critical Image Reading and Repeat Analysis

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 1 · (c) 1 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | b | média | m23-02 | checkpoint[0].prompt (e feedbacks de options[0], [2], [3]) | uma fileira de elos claros desce do alto, pelo ombro, até o ápice de um pulmão | a bright chain of woven links runs down from the top across the shoulder to a lung apex | On another radiograph, a row of bright links runs down from the top across the shoulder to a lung apex without following any bone. What is the likely source? ("woven" entrega a trança; trocar também "woven links" por "links" nos feedbacks das opções 0, 2 e 3) |
| 2 | a | baixa | m23-02 | interactions[0].help | Lembre qual passo fecha a rotina. | Think back to where artifacts sit in the five-step sequence. | Manter o inglês, que está certo; o português aponta para o passo que fecha a rotina (índice de exposição, um distrator) e deve ser corrigido no PT, ex. "Lembre em que posição os artefatos ficam nos cinco passos." (a confirmar) |
| 3 | c | baixa | m23-04 | interactions[1].controls[0].label | Corrente-tempo | Tube current-time | Tube current-time product (glossário § 5.2: `Tube current-time product (mAs)`) |
| 4 | d | baixa | m23-06 | interactions[2].turns[0].options[2].label | Falha do colega do turno anterior. | Mistake made by the classmate from last shift. | Mistake made by a coworker on the last shift. |

## m24 — Lower Extremity, Pelvis, and Spine

Aulas lidas: 6 de 6. Defeitos: (a) 6 · (b) 0 · (c) 0 · (d) 0.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | m24-01 | interactions[2].items[1].label; interactions[2].items[4].label | Haste do meio do pé, numerada de 1 a 5 / Osso comprido do meio do pé que leva ao hálux | Midfoot shaft, numbered 1 through 5 / Long midfoot bone leading to the great toe | Long shaft in the middle of the foot, numbered 1 through 5 / Long bone in the middle of the foot leading to the great toe (em anatomia dos EUA, `midfoot` é navicular, cuboide e cuneiformes; metatarsais são `forefoot`. A própria aula usa `midfoot` para o navicular em interactions[4].statements[2].feedback e recovery.transfer.item.options[2].feedback) |
| 2 | a | média | m24-01 | interactions[2].feedbackCorrect | Você separou os ossos de trás, os do meio e os das pontas do pé. | You separated the hindfoot bones, midfoot bones, and toe bones cleanly. | You separated the bones at the back, in the middle, and at the tips of the foot. (`hindfoot` é só tálus e calcâneo; `midfoot` não são os metatarsais) |
| 3 | a | média | m24-01 | interactions[2].help | Os metatarsais são numerados; as falanges são os ossos dos dedos. | Midfoot bones are numbered 1 to 5; the tips of the foot are the toe bones. | The metatarsals are numbered; the phalanges are the toe bones. |
| 4 | a | média | m24-01 | checkpoint[1].options[1].feedback | O primeiro metatarsal é um dos cinco ossos do meio do pé, não um tarsal. | The first metatarsal is one of the five midfoot bones, not a tarsal. | The first metatarsal is one of the five bones in the middle of the foot, not a tarsal. |
| 5 | a | média | m24-01 | recovery.guided.item.options[2].feedback | Os cuneiformes são três tarsais, não os cinco ossos do meio do pé. | The three cuneiforms are tarsals, not the five numbered midfoot bones. | The three cuneiforms are tarsals, not the five numbered bones in the middle of the foot. (em inglês, cuneiformes são justamente ossos do `midfoot`; a frase fica falsa) |
| 6 | a | média | m24-06 | recovery.transfer.item.options[3].feedback | Esses são ossos do meio e das pontas do pé, e não formam o tornozelo. | Those are midfoot and toe bones and do not form the ankle. | Those bones sit in the middle and at the tips of the foot and do not form the ankle. |

## m25 — Skull, Facial Bones, Portable, and Trauma

Aulas lidas: 6 de 6. Defeitos: (a) 0 · (b) 0 · (c) 0 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | d | baixa | m25-05 | interactions[4].turns[0].options[1].label | Peço apoio da equipe: feixe para o outro lado, e o senhor longe. | I'll get team support: beam aimed away, and you kept back. | I'll get the team to help: we'll aim the beam away and keep you at a distance. |
| 2 | d | baixa | m25-06 | concept.body | a equipe médica coordena o cuidado e libera quando o paciente pode ser movido. | the medical team coordinates care and clears when the patient may be moved. | the medical team coordinates care and decides when the patient may be moved. |

## m26 — Contrast Studies and Fluoroscopy

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 1 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | unit | unit.summary | …vê como pulso e imagem retida mudam a exposição, aprende onde ficar na sala e acompanha os estudos digestivo e urinário. | …see how pulsed fluoro and last-image hold change exposure, and follow GI and urinary exams. | …see how pulsed fluoro and last-image hold change exposure, learn where to stand in the room, and follow GI and urinary exams. |
| 2 | c | baixa | m26-05 | interactions[4].feedbackCorrect; checkpoint[0].options[1].feedback | Você separou o estudo do cólon do estudo do trato digestivo alto. / Engolir é do estudo do trato digestivo alto. | You distinguished the colon study from the upper GI study. / Swallowing is for an upper GI study. | Usar `upper GI series`, como no conceito, no hotspot e na recuperação da mesma aula e no glossário § 5.9.2: "…from the upper GI series." / "Swallowing is for an upper GI series." |
| 3 | d | baixa | m26-02 | interactions[0].options[2].feedback | O colimador limita o campo, mas não registra. Retome a cadeia. | The collimator limits the field, not image capture. Review the imaging chain. | The collimator limits the field but does not record the image. Review the imaging chain. |
| 4 | d | baixa | m26-06 | interactions[3].turns[0].options[0].label | Vou avisar a equipe, que diz a hora certa de urinar. | I'll let the team know so they can tell us when to void. | I'll let the team know, and they'll tell you the right time to go. |

## m27 — Pediatric, Older Adult, and Pregnant Patients

Aulas lidas: 6 de 6. Defeitos: (a) 4 · (b) 0 · (c) 2 · (d) 4.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | m27-02 | checkpoint[1].options[0].label | Faixa folgada sobre as pernas, sem apertar | A snug, gentle strap across the legs without squeezing | A loose strap across the legs that does not squeeze |
| 2 | a | média | m27-06 | interactions[3].feedbackCorrect | Você levou à equipe a ordem e o estado de quem acompanha, sem decidir sozinho. | You brought the exam order and the caregiver's dizziness to the team instead of deciding alone. | You brought the order of patients and the grandmother's dizziness to the team instead of deciding alone. |
| 3 | a | baixa | m27-04 | recovery.transfer.item.options[3].feedback | Dispensar a posição não é do estudante; descreva e peça apoio à equipe. | Dropping a view is not the student's decision; describe the limit and ask the team. | Skipping the position change is not the student's decision; describe what you see and ask the team for support. |
| 4 | a | baixa | (unidade) | unit.summary | a pessoa idosa, que pede fala, pele e chão cuidados; e a gestante, cujo exame a equipe decidiu. | older adults needing care; and pregnant patients. | older adults, who need careful speech, gentle skin handling, and a safe floor; and pregnant patients whose exam the team has approved. |
| 5 | c | média | m27-01 a m27-03 | m27-01 concept.keyPoints[0], interactions[1].pairs[3].right, interactions[4].statements[1]; m27-02 interactions[0].options[1], checkpoint[1].options[2]; m27-03 checkpoint[1].options[1] (e demais) | responsável | caregiver (12 ocorrências), alternando com parent or guardian (11) para o mesmo termo | parent or guardian (glossário § 5.9, linha de m27) em todas as ocorrências de "responsável" |
| 6 | c | baixa | m27-01, m27-02 | m27-01 title, interactions[2].regions[0].label; m27-02 interactions[1].regions[0].label | Falar com a criança e com quem a acompanha / Acompanhante à cabeceira / Mão do acompanhante | Talking with Children and Caregivers / Caregiver at the head of the table / Caregiver's hand | Usar companion para "acompanhante", como em m27-04 a m27-06 (ex.: Companion at the head of the table), ou fixar um só termo na unidade |
| 7 | d | baixa | m27-03 | interactions[1].regions[0..3].label | Pernas da criança da esquerda / Tórax da criança da direita | Left child's legs / Right child's chest | Child on the left: legs / Child on the right: chest (evita ler como perna esquerda ou lado direito do tórax) |
| 8 | d | baixa | m27-03 | checkpoint[1].options[3].label | A criança, por onde sente incômodo | The child, based on where it feels sore | The child, based on where they feel sore |
| 9 | d | baixa | m27-03 | scene.lines[1].text | Fora do que o pedido manda, o que entra no campo é radiação sem necessidade. | Everything inside the field outside the order gets unnecessary radiation. | Anything in the field beyond what the order calls for gets unnecessary radiation. |
| 10 | d | baixa | m27-06 | interactions[3].turns[0].options[1].reply | Então combino com a equipe antes de começar. | Good, check in with the team before starting. | So you check in with the team before starting. |

## m28 — Cross-Sectional Anatomy II: Body and Spine

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 0 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | baixa | m28-03 | concept.body | Atrás vêm a vértebra e, no canal dela, a medula. | Posteriorly sit the vertebra and its spinal canal. | Posteriorly sit the vertebra and, inside its spinal canal, the spinal cord. (a medula some do conceito, mas é cobrada em checkpoint[0].options[3] e recovery.transfer.item.options[3]) |
| 2 | d | baixa | unidade | unit.summary | Completa o mapa dos cortes axiais com abdome superior, pelve e pescoço em tomografias reais e a coluna em esquema… | Complete axial slices with upper abdomen, pelvis, and neck on real CT scans plus a spine diagram, recognizing the three planes and slice level without interpreting. | Completes the axial map with the upper abdomen, pelvis, and neck on real CT scans and the spine in a diagram, and teaches you to recognize the three planes and the slice level, locating structures without interpreting them. (em inglês a frase lê como ordem ao aluno, "complete axial slices", e perde o sentido de completar o mapa) |
| 3 | d | baixa | m28-04 | interactions[1].feedbackCorrect | Isso: você achou cada parte da coluna no corte de lado. | Nice work: you located each part of the spine on the side slice. | Nice work: you located each part of the spine on the sagittal slice. ("side slice" é decalque; o estudante americano diria "sagittal slice" ou "side view") |

## m29 — MRI Sequences, Contrast, and Basic Artifacts

Aulas lidas: 6 de 6. Defeitos: (a) 2 · (b) 0 · (c) 2 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | m29-06 | recovery.transfer.item.options[1].label | Dizer que ela precisa ser corajosa e ficar quieta | Tell them they need to be brave and stay quiet | Tell them they need to be brave and hold still |
| 2 | a | baixa | m29-04 | checkpoint[1].options[2].label | Quando o TE é alongado em demasia | When TE is lengthened slightly too much | When TE is lengthened too much |
| 3 | c | baixa | m29-05 | interactions[4].options[1].label | Para e descreve a marca e o lugar à tecnóloga | Stop and describe the mark and location to the tech | Stop and describe the mark and location to the technologist |
| 4 | c | baixa | m29-06 | recovery.transfer.item.options[3].label | Explicar o que se sabe e levar o resto à tecnóloga | Share what you know and bring the rest to the tech | Share what you know and bring the rest to the technologist |
| 5 | d | baixa | m29-06 | interactions[2].turns[0].options[2].reply; turns[1].options[0].label; turns[1].options[0].reply; turns[2].line; turns[2].options[2].reply | Eu não sei se consigo me acostumar. / vou chamá-la. / E se eu não aguentar ficar parada? / Vou segurar com firmeza. | I am not sure I can get used to it. / I will get her. / I would rather hear it… / What if I cannot stand lying still anymore? / I will keep a good hold on it. | Usar contrações na fala oral, como nas falas de cena da mesma aula: I'm not sure… / I'll get her. / I'd rather… / What if I can't stay still? / I'll hold on to it tight. |
| 6 | d | baixa | m29-03 | concept.body | …a supressão de gordura, assunto da próxima aula. | …fat suppression, covered next lesson. | …fat suppression, covered in the next lesson. |

## m30 — Bone Densitometry and Body Composition

Aulas lidas: 6 de 6. Defeitos: (a) 0 · (b) 1 · (c) 0 · (d) 3.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | b | média | m30-05 | interactions[1].points[2].where e points[3].where | no painel da esquerda, a haste comprida, à esquerda do peito / no painel da esquerda, embaixo, a haste comprida abaixo do V | long upper limb left of the chest, left panel / long lower limb below the V shape, left panel | long shape left of the chest, left panel / long shape at the bottom, below the V, left panel |
| 2 | d | baixa | m30-03 | concept.body | Na ordem ensinada para o fêmur: deitar a pessoa, centrar o corpo na mesa… | Follow this femur sequence: lie the patient supine, center the body… | Follow this femur sequence: have the patient lie supine, center the body… |
| 3 | d | baixa | m30-01 | interactions[1].points[0].where | embaixo, o bloco azul sob o tampo, no meio do desenho | below, the blue block under the top, center of drawing | below, the blue block under the tabletop, center of the drawing |
| 4 | d | baixa | m30-04 | checkpoint[1].options[0].feedback | Excluir vértebra é decisão da equipe, e não de quem posiciona. | Excluding a vertebra is the team's decision, not the person positioning the patient. | Excluding a vertebra is the team's decision, not the decision of whoever positions the patient. |

## m31 — Other Fields: Veterinary, Forensic, Research

Aulas lidas: 6 de 6. Defeitos: (a) 1 · (b) 0 · (c) 0 · (d) 4.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | m31-04 | concept.body; concept.keyPoints[1] | Não interpreta nem conclui sobre causa, autoria ou data do que viu. / Causa, autoria e data do achado são conclusões da equipe forense. | They do not interpret or draw conclusions about the cause, ownership, or age of what they see. / Cause, ownership, and age of a finding are forensic team conclusions. | They do not interpret or draw conclusions about the cause, who was responsible, or the age of what they see. / Cause, who was responsible, and age of a finding are forensic team conclusions. ("autoria" é quem causou, não a quem o objeto pertence; "a quem pertence" já é item separado em interactions[3].items[3]) |
| 2 | d | baixa | m31-02 | title | Proteger quem segura | Protecting Anyone Who Holds | Protecting Whoever Holds the Animal |
| 3 | d | baixa | m31-01 | scene.lines[2].text | o que cabe a cada pessoa da sala? | what belongs to each person in the room? | and whose job is each part in the room? |
| 4 | d | baixa | m31-01 | interactions[2].prompt | Conduza a conversa sem prometer o que cabe à equipe. | Guide the conversation without promising what belongs to the team. | Guide the conversation without promising anything that is the team's call. |
| 5 | d | baixa | m31-03 | interactions[1].points[1].where | no alto ao centro, as duas mãos apertadas | top center, the two shaking hands | top center, the two hands in a handshake |

## m32 — Equipment Quality Control and DRLs

Aulas lidas: 6 de 6. Defeitos: (a) 2 · (b) 0 · (c) 0 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | baixa | m32-03 | interactions[4].turns[0].options[1].reply | Hum, mas ele não ficou maior. Ele foi parar mais para o lado. | Hmm, it did not just grow larger. The whole rectangle shifted to one side. | Hmm, but it didn't get bigger. The whole rectangle shifted to one side. ("did not just grow larger" dá a entender que o campo também cresceu, o que o português nega) |
| 2 | a | baixa | m32-06 | interactions[3].turns[0].options[1].reply | Faz sentido: deve ter alguém indicado. Vou ver na escala do serviço. | Makes sense: someone has to be designated. I will check the shift roster. | Makes sense: there must be someone designated. I'll check the shift roster. ("has to be designated" vira obrigação de designar alguém; o português supõe que já existe alguém designado) |
| 3 | d | baixa | m32-03, m32-04, m32-05, m32-06 | scene.lines e turns[].line / turns[].options[].reply (ex.: m32-03 interactions[4].turns[0].options[2].reply; m32-04 interactions[3].turns[0].line; m32-05 interactions[4].turns[0].line; m32-06 interactions[3].turns[0].options[0].reply) | Mas não vejo linha nem mancha… / Eu aposto que é só poeira. / Então estou fazendo algo errado? / Tá bem, então eu chamo… | I do not see any line or spot, though… / I bet it is just dust. / Does that mean I am doing something wrong? / Okay then, I will call them in and we will keep the schedule moving. | I don't see any line or spot, though… / I bet it's just dust. / Does that mean I'm doing something wrong? / Okay then, I'll call them in and we'll keep the schedule moving. (as falas da unidade quase não usam contração, embora a própria unidade use "Let's" e "Won't"; na fala coloquial de Duda e Caio isso soa rígido) |

## s-rm — MRI Deep Dive

Aulas lidas: 8 de 8. Defeitos: (a) 2 · (b) 0 · (c) 1 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | s-rm-02 | interactions[1].pairs[3].left | Hélio fora do tubo de saída | Helium escaping outside the vent pipe | Helium leaking into the room instead of the vent pipe |
| 2 | a | baixa | s-rm-02 | concept.keyPoints[2] | …de preferência trancada, mas deve abrir por dentro. | …preferably locked, while opening from inside. | The magnet room door stays closed and, when unmonitored, preferably locked, but it must open from the inside. |
| 3 | c | baixa | s-rm-07 | title, objective, concept.title, interactions[1] (sign) × concept.body, interactions[2].items[0], scene.lines[3] (mark) | marca (sempre a mesma palavra) | Reading the Sign… / describe an artifact's sign… / Describe the mark / what mark do you see | Usar uma forma só em toda a aula, de preferência `mark` (ex.: "Artifacts: Reading the Mark and Alerting"); `sign` sugere achado radiológico interpretado |
| 4 | d | baixa | s-rm-04 | concept.keyPoints[0] | Corte, fase, frequência, espaço k, transformada: esta é a sequência da aquisição. | Slice, phase, frequency, k-space, transform: that is the acquisition sequence. | Slice, phase, frequency, k-space, transform: that is the order of acquisition. |
| 5 | d | baixa | s-rm-05 | interactions[3].options[3].label | Leva o pedido dela à tecnóloga, sem alterar a série | Relay her question to the technologist without editing | Relay her question to the technologist without changing the series |

## s-rt — Radiation Therapy Deep Dive

Aulas lidas: 8 de 8. Defeitos: (a) 3 · (b) 1 · (c) 2 · (d) 2.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | s-rt-02 | concept.body | Ao atingir um alvo de metal pesado, eles geram raios X de alta energia, e o feixe sai conformado. | Striking a heavy-metal target produces high-energy x-rays, and the beam exits shaped to the target. | Striking a heavy-metal target produces high-energy x-rays, and the beam is shaped as it exits the machine. ("target" acabou de designar o alvo de metal; o feixe não é conformado a ele) |
| 2 | a | baixa | s-rt-06 | scene.lines[2].text | Então a pergunta de hoje é outra: para que serve cada nome? | So today's question is simpler: what does each name stand for? | So today's question is a different one: what is each name for? ("stand for" pede o desdobramento da sigla, não a finalidade que a aula ensina) |
| 3 | a | baixa | s-rt-01 | interactions[4].options[0].label | Acolhe e leva a pergunta ao radio-oncologista | Listen and refer her to the radiation oncologist | Listen and take her question to the radiation oncologist ("refer" é ato clínico de encaminhar a paciente, fora do papel do estudante) |
| 4 | b | baixa | s-rt-02 | interactions[4].help | Pense no que a blindagem do aparelho faz quando não há feixe. | Think about where the unit's shielding keeps the source when the beam is off. | Think about what the unit's shielding does when there is no beam. (a versão em inglês já diz que a blindagem guarda a fonte, o que descarta os três distratores) |
| 5 | c | baixa | s-rt-04 | interactions[0].options[2].label | Adquirir a imagem de referência | To acquire the daily reference image | To acquire the reference image (na unidade, a referência vem da simulação e a imagem diária é "daily setup image"; "daily reference" mistura os dois) |
| 6 | c | baixa | s-rt-07 | interactions[0].options[3].label | É substituído pela imagem de referência | It is replaced by the daily reference scan | It is replaced by the reference scan (mesma mistura de "daily setup image" com "reference scan") |
| 7 | d | baixa | s-rt-03 | interactions[0].options[1].label | O colimador, quando as lâminas se abrem | The collimator leaves opening inside the head | The collimator, when its leaves open (dá para ler "leaves" como verbo) |
| 8 | d | baixa | s-rt-07 | interactions[0].options[1].label | É reescrito pelo técnico a cada dia | The therapist rewrites it before each day | The therapist rewrites it every day |

## s-tc — Computed Tomography Deep Dive

Aulas lidas: 8 de 8. Defeitos: (a) 2 · (b) 0 · (c) 0 · (d) 4.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | média | s-tc-06 | closing.line.text | Protocolo não é coisa de quem esquece. É coisa de quem trabalha em equipe. | Protocols are not for people who forget. They are for people who work as a team. | Protocols aren't a crutch for people who forget. They're how a team works together. |
| 2 | a | baixa | s-tc-05 | concept.body | Para o iodado na veia, perguntam-se, entre outros pontos, reações anteriores, alergias, doença renal, diabetes, tireoide e gravidez. | For IV iodinated contrast, screening covers prior reactions, allergies, kidney disease, diabetes, thyroid conditions, and pregnancy. | For IV iodinated contrast, screening covers, among other things, prior reactions, allergies, kidney disease, diabetes, thyroid conditions, and pregnancy. |
| 3 | d | baixa | s-tc-01 | checkpoint[0].options[2].feedback | A equipe vê se um adulto que aceita ajudar pode ficar, ou outra forma. | The team decides if a willing adult can stay or use another option. | The team decides whether a willing adult can stay or whether another approach works. |
| 4 | d | baixa | s-tc-04 | scene.lines[2].text | Se a aquisição foi uma só, de que tipo é a diferença entre elas? | If there was only one acquisition, what kind of difference is between them? | If there was only one acquisition, what kind of difference is there between them? |
| 5 | d | baixa | s-tc-06 | interactions[3].options[2].label | Aponto à equipe, antes de adquirir, que a faixa excede a região | Alert the team before scanning that range exceeds the region | Before scanning, alert the team that the range exceeds the region |
| 6 | d | baixa | s-tc-04 | title | Reconstrução e apresentação aprofundadas | Deepening Reconstruction and Display | Reconstruction and Display in Depth |

## s-us — Ultrasound for the Technologist

Aulas lidas: 6 de 6. Defeitos: (a) 2 · (b) 0 · (c) 1 · (d) 1.

| # | Classe | Gravidade | Aula | Campo | Português | Inglês | Correção sugerida |
| --- | :---: | :---: | --- | --- | --- | --- | --- |
| 1 | a | baixa | s-us-06 | concept.body | Na maioria dos países, o tecnólogo executa o exame e o médico radiologista o interpreta | In many countries, a sonographer or technologist performs the scan and a radiologist interprets it | In most countries, a sonographer or technologist performs the scan and a radiologist interprets it |
| 2 | a | baixa | s-us-03 | concept.body | Por isso a escolha do transdutor depende do alvo. | That is why the transducer depends on the target. | That is why transducer choice depends on the target. |
| 3 | c | baixa | s-us-01, s-us-02, s-us-04 (toda a unidade) | scene.lines[0].text (s-us-01), concept.body (s-us-01), scene.lines[0].text (s-us-04) | O aparelho manda som… / O aparelho mede o tempo de retorno… / O aparelho tem botão de modo B… | The machine sends sound waves… / The system measures the return time… / The unit has buttons for B-mode… | Escolher uma forma para "aparelho" (o glossário § 5 dá `unit`, com `machine` como variante; `system` não consta) e usá-la em toda a unidade, ex.: "The unit measures the return time…" |
| 4 | d | baixa | s-us-03 | interactions[0].prompt | de que é feito o elemento ativo do transdutor, que converte campo elétrico em som e som em campo elétrico? | what is the active element of a transducer made of so it converts electric fields into sound and back? | From the previous lesson: the active element of a transducer converts electric fields into sound and back. What is it made of? |
