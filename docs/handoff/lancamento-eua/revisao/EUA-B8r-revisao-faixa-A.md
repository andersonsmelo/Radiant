# EUA-B8r — Revisão editorial e clínica da Faixa A (`en-US`)

- **Base revisada:** branch `origin/eua/a7-especialidades-e-figuras` (worktree `../Radiant-eua-b`, modo 100% leitura — nenhuma tradução ou arquivo do app foi editado).
- **Referências aplicadas:** `docs/content/eua/glossario-pt-en.md` (§§ 2, 3 e 5.1–5.9 na branch + § 5.10 via `origin/eua/b7a-especialidades-e-creditos`), `docs/content/eua/guia-de-estilo-en-US.md`, `docs/handoff/lancamento-eua/EUA-A4b-retorno.md` e `radiant-app/src/features/student-checkpoints/batches/locales/en-US/presentations.ts`.
- **Escopo integral lido:** **20 unidades** (**127 aulas** lidas lado a lado `pt-BR` × `en-US`: `m01`–`m16` [96 aulas], `s-ir` [8], `s-md` [8], `s-mn` [8], `s-od` [7]), **22 textos alternativos de imagem** (`radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts`), **89 descrições de diagramas** (`radiant-app/src/localization/diagramCopy.ts`) e as **9 sugestões da `m01`** (`EUA-A4b-retorno.md`).
- **Verificação negativa global (nas 20 unidades):** `0` ocorrências de `ARRT`/`ASRT` (D1), `0` ocorrências de `Radiant`/`Lux`, `0` siglas `pt-BR` residuais (`TC`, `RM`, `MN`, `CAE`, `CSR`, `CQ`, `OAD`–`OPE`), `0` vírgulas decimais em texto visível e `100%` de paridade estrutural de índices/flags `correct` entre `pt-BR` e `en-US`.

---

## Contagem de defeitos por classe

Cada achado abaixo recebeu uma única classe primária (`(a)` fato/sentido, `(b)` gabarito/distrator/pista, `(c)` glossário/coerência interna, `(d)` inglês não americano/calque/gramática):

| Escopo | Aulas / Itens lidos | `(a)` Fato / sentido | `(b)` Gabarito / distrator / pista | `(c)` Glossário / coerência | `(d)` `en-US` / calque / gramática | Total |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| `m01` | 6 aulas | 4 | 2 | 2 | 27 | **35** |
| `m02` | 6 aulas | 2 | 2 | 3 | 13 | **20** |
| `m03` | 6 aulas | 7 | 0 | 4 | 21 | **32** |
| `m04` | 6 aulas | 10 | 2 | 3 | 4 | **19** |
| `m05` | 6 aulas | 6 | 0 | 5 | 6 | **17** |
| `m06` | 6 aulas | 10 | 1 | 4 | 3 | **18** |
| `m07` | 6 aulas | 5 | 2 | 3 | 6 | **16** |
| `m08` | 6 aulas | 0 | 0 | 1 | 0 | **1** |
| `m09` | 6 aulas | 0 | 0 | 0 | 0 | **0** |
| `m10` | 6 aulas | 2 | 0 | 4 | 1 | **7** |
| `m11` | 6 aulas | 0 | 0 | 1 | 3 | **4** |
| `m12` | 6 aulas | 2 | 0 | 3 | 1 | **6** |
| `m13` | 6 aulas | 3 | 0 | 2 | 2 | **7** |
| `m14` | 6 aulas | 2 | 0 | 0 | 4 | **6** |
| `m15` | 6 aulas | 3 | 1 | 0 | 1 | **5** |
| `m16` | 6 aulas | 2 | 2 | 1 | 0 | **5** |
| `s-ir` | 8 aulas | 1 | 0 | 2 | 5 | **8** |
| `s-md` | 8 aulas | 2 | 0 | 2 | 2 | **6** |
| `s-mn` | 8 aulas | 0 | 0 | 3 | 3 | **6** |
| `s-od` | 7 aulas | 1 | 2 | 1 | 1 | **5** |
| **Subtotal 20 unidades** | **127 aulas** | **62** | **14** | **44** | **103** | **223** |
| `rtgImageAlt.ts` | 22 imagens | 1 | 3 | 1 | 1 | **6** |
| `diagramCopy.ts` | 89 diagramas | 3 | 0 | 3 | 4 | **10** |
| **Total geral** | **127 aulas + 111 textos visuais** | **66** | **17** | **48** | **108** | **239** |

---

## As 10 correções mais graves

| # | Classe | Localização | Problema medido | Correção prioritária |
| ---: | :---: | --- | --- | --- |
| 1 | `(b)` | `m15-04`, `checkpoint[1].options[1].label` | Numa aula dedicada à diferença entre tecido e sistema, a resposta marcada `correct: true` para *"Which system detects and processes sensory information..."* virou **`Nervous tissue`** (invalidando o gabarito). | Trocar para `The nervous system`. |
| 2 | `(a)` | `m03-05`, `checkpoint[1].options[3].feedback` | Tradução corrompida com erro físico-matemático: `"Quadruplicar exigiria quatro vezes mais espiras"` virou **`Doubling would require four times more breaths`** (`Quadruplicar` → `Doubling` e `espiras` → `breaths`!). | `Quadrupling the voltage would require four times as many turns. The turns ratio here is two to one.` |
| 3 | `(a)` | `m06-02`, `concept.body` | Sentido físico invertido: `"A de forma aparece quando o alinhamento falha"` virou **`Shape distortion comes from alignment.`** | `Shape distortion comes from misalignment.` |
| 4 | `(a)` | `m03-02`, `interactions[4].help` | Contradiz frontalmente a lei do inverso do quadrado: `"Por que área a mesma luz se espalha quando a distância dobra?"` virou **`Why does the same light spread over the same area when the distance doubles?`** | `How much area does the same light spread over when the distance doubles?` |
| 5 | `(a)` | `m04-06`, `interactions[2].pairs[0].right` | Dupla inversão matemática: `"a dose cai com o quadrado da distância"` virou **`dose falls with the inverse square of the distance`** (que equivale a $1/(1/d^2) = d^2$). | `Distance: dose drops with the square of the distance (inverse-square law)` |
| 6 | `(a)` | `m15-04`, `recovery.transfer.item.options[3].feedback` | Feedback trocado aponta para o sistema nervoso (`Think back to the system that processes information.`) quando a pergunta pede o sistema cardiovascular (`delivers oxygen and nutrients`). | `The skeletal system supports the body. Review which system delivers oxygen and nutrients.` |
| 7 | `(a)` | `m06-06`, `concept.keyPoints[2]` | Erro de segurança e escopo do estudante: `"escalonar, sem corrigir sozinho"` virou **`Report any unmet criterion to your supervisor before changing the record.`** (sugerindo que o aluno altera o registro depois de avisar). | `Report any unmet criterion to your supervisor instead of changing the record on your own.` |
| 8 | `(a)` | `m01-02`, `interactions[4].statements[1].text` | Falso cognato clínico: **`orthostasis`** em medicina nos EUA significa hipotensão ortostática (queda de pressão ao levantar), não posição ortostática — e o feedback da afirmação valida o termo como correto para a equipe. | `Terms like erect positioning and suspended maximal inspiration work well to explain the step.` |
| 9 | `(a)` | `s-ir-05`, `interactions[3].context` | Erro de sentido espacial em cenário de reação adversa a contraste: `"e os demais estão no comando"` (na sala de comando) virou **`and the others are in charge`**. | `You're beside the table, and the others are in the control room.` |
| 10 | `(b)` | `rtgImageAlt.ts` (`m28:tc-coronal-abdome-01`, `m29:rm-artefato-metal-ombro-01`, `m29:rm-movimento-sagital-*`) e `s-od-03` (`i3.help`, `i4.help`) | Textos alternativos de 3 itens `comparison` entregam a resposta no leitor de tela (ex.: `m29-05 i2` repete *"very bright areas clustered around dark spots"*), e em `s-od-03` a pista `i3.help` (`Look for the word between`) quebrou no inglês enquanto `i4.help` (`One starts with bite; the other, with peri`) entrega ambas as lacunas. | Reescrever os `alt` para descrição visual neutra que não ecoe o enunciado/gabarito e reescrever as duas pistas de `s-od-03` pela função anatômica das incidências. |

*(Menção honrosa logo abaixo do Top 10: `m04-05 checkpoint[0].options[3]` [`Apply justification and optimization` — omite "não há limite" e quebra paralelismo], `m04-06 i4.options[0].feedback` [item `criticalSafety` que omitiu "quem ajuda não deve estar gestante"], `m07-02` [`base of the Y` 4× com erro anatômico] e `m13-01` [omitiu que a câmara gama não emite radiação].)*

---

## Parecer sobre as 9 sugestões da `m01` (`docs/handoff/lancamento-eua/EUA-A4b-retorno.md`)

| # | Aula e campo | Parecer | Motivo (1 linha) |
| ---: | --- | --- | --- |
| 1 | `M01.01`, título do fechamento (`closing.title`) | **Concorda** | `Knowing what is yours` é calque literal de posse; `Knowing your role` é natural e nomeia exatamente o foco da aula. |
| 2 | `M01.01`, fala final de Caio (`closing.line.text`) | **Concorda** | `being called in` remete a chamado de sobreaviso (*on-call*) em hospitais dos EUA; a alternativa soa natural na voz colaborativa de Caio. |
| 3 | `M01.01`, feedback do exercício 5 (`interactions[4].options[1].feedback`) | **Concorda** | Elimina o calque `the path to the results` com inglês direto e coerente com a opção correta (`results come in the report`). |
| 4 | `M01.02`, fala final (`closing.line.text`) | **Terceira forma:** `Good questions mean you never have to guess. Next, we'll look at hand hygiene.` | A 1ª frase atual já é natural e mais fiel à aula (perguntas abertas, não apenas "claras" — uma pergunta indutiva pode ser clara e ainda errada); só a 2ª frase carrega o calque `care continues with your hands`. |
| 5 | `M01.03`, título do fechamento (`closing.title`) | **Concorda** | Elimina o calque `in the script` ("roteiro") e nomeia com precisão clínica o fechamento da aula. |
| 6 | `M01.03`, fala final (`closing.line.text`) | **Concorda** | Corrige a inversão sintática artificial herdada do português preservando integralmente o contraste e a voz de Caio. |
| 7 | `M01.04`, feedback do caso sobre implante (`interactions[3].options[0].feedback`) | **Concorda** | Remove o calque `With that discrepancy open` e explicita em inglês natural que ninguém entra até a equipe resolver a divergência. |
| 8 | `M01.05`, fala final (`closing.line.text`) | **Concorda** | Corrige construção agramatical (`speak ... only what the task needs`) e usa vocabulário clínico natural de privacidade (`care team`, `in private`, `need to know`). |
| 9 | `M01.06`, título do fechamento (`closing.title`) | **Concorda** | `The workflow is yours` soa literal e vago como título; `Putting the workflow into practice` fecha a unidade integradora com naturalidade. |

---

## Revisão dos 22 textos alternativos de imagem (`radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts`)

Todos os **22 textos alternativos** foram comparados par a par com `content-manifest/rtg-2026/imagens.json` e cruzados com todas as interações de aula que referenciam cada imagem. `16` entradas estão limpas; **6 defeitos reais** identificados (sendo **3 de classe `(b)`** em que o `alt` entrega a resposta no leitor de tela — padrão herdado do texto `pt-BR`, sinalizado aqui por impacto direto em acessibilidade):

| Classe | Aula / Imagem | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(b)` | `m28-05` (`i5` `comparison`) | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m28:tc-coronal-abdome-01']` | `O tronco aparece de frente, da base do tórax até o quadril, com a coluna clara no centro.` | `The trunk is seen from the front, from the base of the chest to the hips, with the bright spine in the center.` | Entrega a resposta de *"Which one is in the coronal plane?"* ao dizer *"seen from the front"* contra *"oval outline"* da outra opção; usar descrição neutra de formato vertical: `Grayscale CT image on a black background, in portrait format. A bright vertical column runs down the center of the torso between softer gray structures. No text markers.` |
| `(b)` | `m29-05` (`i2` `comparison`) | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m29:rm-artefato-metal-ombro-01']` | `Corte sagital de um ombro em tons de cinza, com áreas muito claras agrupadas ao redor de pontos escuros.` | `Sagittal slice of a shoulder in grayscale, with very bright areas clustered around dark spots.` | Repete quase literalmente o enunciado (*"a dark area of signal loss with very bright areas around it"*), entregando a alternativa B no VoiceOver. Reescrever sem ecoar a pergunta: `Sagittal grayscale MRI of a shoulder showing localized areas of extreme contrast near the joint.` |
| `(b)` | `m29-06` (`i2` `comparison`) | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m29:rm-movimento-sagital-referencia-01']` e `...artefato-01` | `Linhas escuras de vários sulcos se distinguem...` / `Vários sulcos se confundem...` | `The dark lines of several sulci stand out from the surrounding gray tissue.` / `Several sulci blend into the neighboring gray regions.` | O contraste direto *stand out* vs. *blend into* entrega qual imagem ficou borrada em *"On which image did motion make the contours less sharp?"*. Usar descrições neutras de mesma estrutura (ex.: `Sagittal grayscale MRI slice of the brain showing cortical folds, Image A / Image B`). |
| `(a)` | `m28-05` / `m28-06` | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m28:tc-axial-torax-01']` | `Dois campos escuros grandes ladeiam uma massa clara central...` | `Two large dark fields flank a bright central mass...` | Em radiologia `en-US`, `mass` implica lesão patológica (§ 5.6) num exame normal; alinhar com `creditsMetadata.ts`: `Two large dark areas flank a bright central area...` |
| `(c)` | `m30-02` / `m30-06` | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m30:dxa-quadril-coluna-01']` | `mostra a parte de cima de um osso da coxa` | `shows the upper part of a thigh bone` | Fora do glossário § 5.5 (`femur` / `proximal femur`); o próprio enunciado de `m30-02 i2` já nomeia `femur`, então não há risco de spoiler. Alinhar com `creditsMetadata.ts`: `shows the upper femur`. |
| `(d)` | `m29-03` | `RTG_IMAGE_ALT_EN_US['image:rtg-2026:m29:rm-ponderacoes-encefalo-01']` | `com brilhos diferentes entre as três.` | `with different brightness among the three.` | Construção pouco natural em `en-US`; usar `with different brightness levels across the three panels.` (ou `with differences in brightness.`). |

---

## Revisão das 89 descrições de diagramas (`radiant-app/src/localization/diagramCopy.ts`)

Todas as **89 descrições** foram comparadas par a par com o campo `alt` em `pt-BR` nos 89 arquivos de `radiant-app/src/ui/diagrams/specs/*.ts` e cruzadas com seus usos em `hotspot`/`label`. `79` entradas estão limpas (sem spoilers que entreguem respostas); **10 defeitos reais** identificados:

| Classe | Diagrama (`id`) | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `artefatos-de-rm` | `diagramAltEnUS['artefatos-de-rm']` | `um com buraco preto de borda clara e torta` | `one with a black hole with a bright, warped edge` | `black hole` remete a astronomia em `en-US`; usar `one with a dark void with a bright, distorted border`. |
| `(a)` | `radiografia-roteiro` | `diagramAltEnUS['radiografia-roteiro']` | `margens claras no filme.` | `light margins on the film.` | `film` contradiz o foco digital (§ 5.2) e `light` é calque de "claras" (`bright`); usar `bright collimation margins on the image.`. |
| `(a)` | `seios-da-face-frente` | `diagramAltEnUS['seios-da-face-frente']` | `massas grandes no alto e embaixo` | `large masses at the top and bottom` | `masses` sugere patologia/tumores (§ 5.6) em vez de cavidades sinusais; alinhar com `creditsMetadata.ts`: `large sinus spaces at the top and bottom`. |
| `(c)` | `dxa-dois-feixes` | `diagramAltEnUS['dxa-dois-feixes']` | `Densitômetro em vista isométrica` | `Densitometer in isometric view` | `Densitometer` isolado nos EUA remete ao aparelho óptico de filme; glossário § 5.9.2 padroniza `DXA scanner` / `bone densitometer`. Usar `DXA scanner in isometric view`. |
| `(c)` | `dxa-posicionamento` | `diagramAltEnUS['dxa-posicionamento']` | `Duas mesas de densitômetro` | `Two densitometer tables` | Mesmo ajuste de glossário § 5.9.2: `Two DXA scanner tables`. |
| `(c)` | `ossos-do-pe` | `diagramAltEnUS['ossos-do-pe']` | `hálux em cima` | `big toe on top` | Glossário § 5.8.3 e `creditsMetadata.ts` usam `great toe` (termo anatômico padrão em Bontrager/OpenStax). Usar `great toe on top`. |
| `(d)` | `dosimetro-no-corpo` | `diagramAltEnUS['dosimetro-no-corpo']` | `quadro com o dosímetro de referência` *(sem ponto)* | `a board with the control dosimeter` *(sem ponto)* | Única das 89 entradas sem ponto final. Acrescentar `.` no fim. |
| `(d)` | `bexiga-e-uretra` | `diagramAltEnUS['bexiga-e-uretra']` | `Bexiga aberta, com o relevo interno` | `Opened bladder, showing its inner folds` | `Opened bladder` soa não idiomático; usar `Open bladder, showing its inner contours` (ou `Cutaway view of the bladder`). |
| `(d)` | `ciclo-de-testes` | `diagramAltEnUS['ciclo-de-testes']` | `Linha do tempo de um equipamento:` | `Timeline of a piece of equipment:` | Calque literal de "de um equipamento"; usar `Equipment testing timeline:`. |
| `(d)` | `dano-ao-dna` | `diagramAltEnUS['dano-ao-dna']` | `uma quebra simples e uma dupla.` | `one single break and one double break.` | Glossário § 5.8.6 e radiobiologia nos EUA usam `one single-strand break and one double-strand break.` (`pelve-de-frente` também pode trocar `light piece` por `pale structure` em revisão estética). |

---

## Revisão por unidade (20 unidades da Faixa A)

### Unidade `m01` — Entrando na profissão e cuidando do paciente (`6` aulas lidas: `m01-01` a `m01-06`)

**Defeitos encontrados:** 35 (`4 (a)`, `2 (b)`, `2 (c)`, `27 (d)` — inclui os 9 pontos cobertos no parecer da `EUA-A4b-retorno.md` acima).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m01-01` | `interactions[2].statements[1].text` | `Dizer que o serviço designa quem avalia e que o resultado vem no laudo orienta sem interpretar.` | `Saying the facility assigns a reviewer and results come in the report guides her.` | `Saying a designated provider reviews the image and results come in the report guides her without interpreting.` |
| `(a)` | `m01-02` | `interactions[4].statements[1].text` | `Termos como ortostase e apneia inspiratória máxima servem bem para explicar a etapa à paciente.` | `Terms like orthostasis and maximal inspiratory apnea work well to explain the step.` | `Terms like erect positioning and suspended maximal inspiration work well to explain the step.` |
| `(a)` | `m01-04`, `m01-05` | `m01-04.concept.body`; `m01-05.interactions[0].options[2].feedback` | `alguns implantes são aceitos` (2×) | `some implants are conditional` (2×, sem `MR` nem explicação; exclui `MR Safe`) | `m01-04`: `In MRI, some implants can be scanned safely under specific conditions, and the team needs the exact type and model.` / `m01-05`: `Pausing is not canceling: some implants can be scanned safely, and the team evaluates them.` |
| `(a)` | `m01-06` | `interactions[1].feedbackIncorrect` | `Reconstrua o percurso pelas perguntas: quem é, o que está pedido, ela entendeu, e só depois a aquisição.` | `Rebuild the workflow with the four questions: who is it, what is ordered, did they understand, and only then acquisition.` | Anuncia `four questions` mas lista só três. Usar `Rebuild the workflow with the questions: who is it, what is ordered, did they understand, and only then acquisition.` |
| `(b)` | `m01-02` | `interactions[1].help` | `Procure a pergunta que pode ser respondida com uma única palavra de concordância.` | `Look for the difference between stating details and agreeing with a single word.` | Entrega literalmente a resposta `state` da lacuna `{{1}}`. Usar `Think about the difference between having the person give their own details and just agreeing with a single word.` |
| `(b)` | `m01-02` | `interactions[1].distractors[1]` | `assine` | `write` | `write` é parcialmente plausível em fichas de admissão nos EUA; restaurar `sign`. |
| `(c)` | `m01-05` | `interactions[4].context` | `Simulação de tomografia.` | `CT simulation.` | Em radiologia EUA, `CT simulation` é planejamento de radioterapia (§ 5.4). Usar `Simulated CT exam.` |
| `(c)` | `m01-03`, `m01-06` | `m01-03`: `concept.body`, `scene.lines[0]`, `interactions[2].items[0,2,4]`, `checkpoint[1].prompt`, `options[0].label`, `recovery.transfer.item.options[3].label`; `m01-06`: `concept.body`, `interactions[1].items[0]`, `checkpoint[1].options[0]` | `higienizar as mãos` / `higienize as mãos` | `sanitize your hands` / `Hands are sanitized` (alternando com `perform hand hygiene`) | Em controle de infecção nos EUA (CDC), `sanitize` indica álcool gel, insuficiente após fluidos corporais. Padronizar para `clean your hands` / `perform hand hygiene`. |
| `(d)` | `unit`, `m01-06` | `unit.summary`; `m01-06.interactions[4].prompt` | `sinais de pausa` / `sem sinal em aberto` | `pause signals` / `with no open signals` | `unit.summary`: `reasons to pause`; `m01-06`: `with no unresolved concerns`. |
| `(d)` | `m01-01` | `interactions[0].options[3].label` | `Perguntar ao cliente da mesa ao lado, que viu tudo.` | `Ask the diner at the next table who watched.` | `Ask the diner at the next table who saw it all.` |
| `(d)` | `m01-01` | `interactions[1].items[3].label` | `Escolher qual exame responde à queixa` | `Choose which exam answers the complaint` | `Choose which exam addresses the patient's symptoms` |
| `(d)` | `m01-01` | `interactions[4].prompt` | `um acompanhante pede que você “adiante” se o exame do pai dele estava normal.` | `a companion asks you to "give a heads-up" on whether his father's scan was normal.` | `a family member asks you for a "quick preview" on whether his father's scan was normal.` |
| `(d)` | `m01-01` | `interactions[2].feedbackIncorrect`; `interactions[4].options[1].feedback` | `caminho do resultado` (2×) | `path to results` / `path to the results` | `explain how results are shared` / `explained how to get the results without interpreting the image.` |
| `(d)` | `m01-01` | `closing.title` *(sugestão #1 EUA-A4b)* | `Saber o que é seu` | `Knowing what is yours` | `Knowing your role` |
| `(d)` | `m01-01` | `closing.line.text` *(sugestão #2 EUA-A4b)* | `Na dúvida, ninguém aqui acha ruim ser chamado. Ruim é descobrir depois.` | `When in doubt, nobody here minds being called in. What hurts is finding out later.` | `If you're unsure, ask. We'd rather hear from you now than find out something went wrong later.` |
| `(d)` | `m01-01` | `checkpoint[1].prompt` | `o instrutor dá uma orientação que você entendeu pela metade. O equipamento já está pronto.` | `the instructor gives a direction you only half understood. The equipment is already ready.` | `the instructor gives an instruction you only half understood. The equipment is already set up.` |
| `(d)` | `m01-01` | `recovery.guided.item.options[1].label` | `Ajustar os controles por tentativa até a tela mudar.` | `Adjust the controls by trial until the screen changes.` | `Adjust the controls by trial and error until the screen changes.` |
| `(d)` | `m01-01`, `m01-02`, `m01-05` | `m01-01` (`i3.statements[2].feedback`, `closing.body`, `recovery.guided.options[3].feedback`); `m01-02` (`i1.options[3].feedback`); `m01-05` (`checkpoint[1].options[1].feedback`) | `tirar a dúvida` / `levar uma dúvida` / `Descrever a dúvida` / `encerra a dúvida` / `deixa a dúvida dela onde estava` | `settle a doubt` / `bring a doubt` / `exact doubt` / `closes the doubt` / `earlier talk leaves her doubt unresolved` | Respectivamente: `repeating to reassure her`; `bring a question to the team`; `Describing what is unclear`; `dismisses the mismatch without resolving it`; `Referring back to an earlier explanation leaves her question unanswered.` |
| `(d)` | `m01-02` | `concept.body` | `Aqui, ficha e pulseira são sempre fictícias.` | `Here, charts and wristbands are always mock.` | `Here, all charts and wristbands are simulated.` (ou `always mock records.`) |
| `(d)` | `m01-02` | `concept.body`, `concept.keyPoints[1]`, `recovery.guided.item.options[0,2]` | `Lugar na fila` / `a fila` | `Queue order` / `waiting queue order` / `The queue shows who is next in line` (`en-GB`) | Usar `place in line` / `waiting order` / `waiting-room order`. |
| `(d)` | `m01-02` | `closing.line.text` *(sugestão #4 EUA-A4b)* | `Na próxima aula, o cuidado continua pelas mãos.` | `In the next lesson, care continues with your hands.` | `Good questions mean you never have to guess. Next, we'll look at hand hygiene.` |
| `(d)` | `m01-02` | `recovery.guided.item.options[1].feedback` | `Dizer o nome induz a confirmação.` | `Saying the name leads confirmation.` | `Saying the name leads the patient to agree.` |
| `(d)` | `m01-03`, `m01-02`, `m01-06` | `m01-03` (`closing.title` [sugestão #5], `i3.prompt`); `m01-02` (`i3.feedbackCorrect`); `m01-06` (`i2.feedbackCorrect`) | `roteiro` (4×) | `script` (`in the script`, `simulation script`, `this script`, `our script`) | `Hand hygiene and surface cleaning`; `Put this simulation workflow in order...`; `This applies to this workflow...` / `This fits this workflow...`. |
| `(d)` | `m01-03` | `interactions[3].options[1].feedback`; `recovery.guided.item.options[1,3].feedback` | `mão não higienizada` / `mãos contaminadas` | `uncleaned hands` (3×) | `unwashed hands` (e `contaminated hands` em `recovery.guided.item.options[3].feedback`). |
| `(d)` | `m01-03` | `closing.line.text` *(sugestão #6 EUA-A4b)* | `Sala atrasada a gente recupera. Caminho aberto para microrganismo, não.` | `A delayed schedule we can make up. An open path for germs, we cannot.` | `We can catch up when we're behind. We can't undo exposing someone to germs.` |
| `(d)` | `m01-04` | `interactions[1].prompt` | `pedido é de radiografia do abdome.` | `the order is for an abdomen radiograph.` | `the order is for an abdominal radiograph.` |
| `(d)` | `m01-04` | `interactions[3].options[0].feedback` *(sugestão #7 EUA-A4b)* | `Com essa divergência, ninguém entra na sala.` | `His statement contradicts the form. With that discrepancy open, nobody enters the MRI room.` | `What he told you doesn't match the form. No one enters the MRI room until the team resolves the discrepancy.` |
| `(d)` | `m01-04` | `checkpoint[1].options[2].label` | `Triagem dele pela equipe antes de entrar.` | `Team screening for him before entering.` | `Having the team screen him before he enters.` |
| `(d)` | `m01-04` | `recovery.guided.item.options[0].feedback` | `buscou quem pode esclarecer o lado.` | `reached out to who can clarify the side.` | `reached out to someone who can clarify the side.` |
| `(d)` | `m01-05` | `interactions[1].statements[1].text` e `feedbackCorrect` | `Chamar do modo do serviço, sem dizer exame nem motivo, protege a privacidade.` | `Calling the facility's way without naming exam or reason protects privacy.` | `Calling patients using the facility's method, without naming the exam or reason, protects privacy.` |
| `(d)` | `m01-05` | `closing.line.text` *(sugestão #8 EUA-A4b)* | `Do Seu Jorge, eu falo com a equipe, na sala, e só o que a tarefa pedir.` | `Got it. About Mr. Jorge, I speak with the team, in the room, and only what the task needs.` | `Got it. I'll talk about Mr. Jorge with the care team in private and share only what they need to know.` |
| `(d)` | `m01-06` | `interactions[0].options[0].feedback` | `A imagem fica onde foi feita, e o pedido segue para quem pode autorizar material de estudo.` | `The image stays where it was made, and the request goes to who can authorize study material.` | `The image stays in the system, and the request goes to someone who can authorize study material.` |
| `(d)` | `m01-06` | `interactions[3].options[2].feedback` | `e a levou à supervisão com as palavras da paciente.` | `and reported it to supervision in the patient's own words.` | `and reported it to your supervisor in the patient's own words.` |
| `(d)` | `m01-06` | `closing.title` *(sugestão #9 EUA-A4b)* | `O percurso é seu` | `The workflow is yours` | `Putting the workflow into practice` |
| `(d)` | `m01-06` | `checkpoint[0].options[2].feedback` | `chamou quem avalia o dispositivo.` | `called who evaluates the device.` | `called the team that evaluates the device.` |

---

### Unidade `m02` — Orientação do corpo e linguagem da imagem (`6` aulas lidas: `m02-01` a `m02-06`)

**Defeitos encontrados:** 20 (`2 (a)`, `2 (b)`, `3 (c)`, `13 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m02-02` | `recovery.guided.hook` | `o R se refere ao lado… do personagem, e não ao lado… da tela.` | `R identifies the person's … side, which appears on the … of the screen.` | `Finish the sentence: R identifies the person's … side, not the … side of the screen.` |
| `(a)` | `m02-03` | `scene.setting` | `Laboratório didático, com um modelo de tronco desmontável` | `Teaching lab with a removable torso model` | `Teaching lab with a dissectible torso model` (ou `anatomical torso model with removable parts`) |
| `(b)` | `m02-02` | `interactions[3].options[0..3].label` | `Troco...` / `Paro...` / `Sigo...` / `Apago...` | 3 distratores com `"I ..."` vs. só a correta no imperativo (`"Pause..."`) | Uniformizar todas no imperativo: `Change the R to L on the screen and move on to the next patient.` / `Pause, describe the discrepancy, and call Prof. Lia.` / `Proceed because the two wrists look alike.` / `Erase the marker and leave the image without a letter.` |
| `(b)` | `m02-06` | `recovery.guided.item.options[0..3].label` | `Pela vista...` / `Pela posição...` / `Pelo tamanho...` / `Pela letra...` | `Where she's looking from.` (correta) vs. 3 distratores começando com `Based on...` | Paralelizar as 4 opções no mesmo padrão sintático (ex.: `Where she's looking from.` / `Where the organs usually sit.` / `How large the image looks on screen.` / `Which letter is larger.`). |
| `(c)` | `m02-01` | `scene.setting`, `scene.lines[0..1].text` | `boneco anatômico` / `boneco` (3×) | `anatomy mannequin` / `mannequin` (3×) | `anatomical manikin` / `manikin` (glossário § 5.9.2). |
| `(c)` | `m02-05` | `interactions[4].prompt`, `statements[1..2].text` | `quadrante superior direito` / `o superior direito` | `upper right quadrant` (2×) / `the upper right` | `right upper quadrant` nas 3 ocorrências (glossário § 5.9.1 e `recovery.transfer` da própria aula). |
| `(c)` | `m02-01`, `03`–`06` | `unit.summary` + 11 ocorrências de `anatomic` vs. `m02-06.interactions[0].help` (`anatomical`) | `anatômico/a` | `anatomic` (12×) vs. `In anatomical use...` (1× na mesma interação de `anatomic name`) | Uniformizar internamente (`anatomical`, conforme §§ 5.1–5.8 do glossário, ou seguir decisão D5). |
| `(d)` | `m02-02` | `interactions[0].options[0].feedback` | `De frente, os lados se cruzam.` | `From the front, the sides are reversed each other.` | `From the front, the sides are reversed. Review the view.` |
| `(d)` | `m02-05` | `interactions[4].feedbackIncorrect` | `de frente os lados se cruzam com os seus.` | `from the front the sides are reversed with theirs.` | `from the front, the patient's sides are reversed from yours.` |
| `(d)` | `m02-02`, `05`, `06` | 14 ocorrências (`m02-02`, `m02-05`, `m02-06`) | `à direita da tela` / `à esquerda da tela` | `to the right of the screen` / `to the left of the screen` | Em `en-US` indica *fora* da tela; substituir por `on the right of the screen` / `on the left of the screen`. |
| `(d)` | `m02-02` | `interactions[4].statements[0].text` e `.feedback` | `vale o lado da tela...` / `o marcador fala do corpo.` | `it's the side of the screen...` / `the marker talks about the body.` | `To verify the L marker, use the side of the screen rather than the side of the patient's body.` / `Wrong: the marker identifies the patient's body side.` |
| `(d)` | `m02-02` | `interactions[4].statements[3].text` | `Deitado, o paciente deixa de ter lado` | `Lying down, the patient loses the side` | `When lying down, the patient no longer has a right or left side, and the marker loses its meaning.` |
| `(d)` | `m02-02` | `checkpoint[0].options[3].feedback` | `quem define é o corpo na vista informada.` | `who defines it is the body in the stated view.` | `the body in the stated view defines the side.` |
| `(d)` | `m02-02` | `checkpoint[1].prompt` e `options[3].feedback` | `O que fazer neste cenário?` / `o que falta nela?` | `What to do in this situation?` / `what is missing in it?` | `What should you do in this situation?` / `Reconsider: what is missing from it?` |
| `(d)` | `m02-02` | `recovery.transfer.item.prompt` | `o personagem está de costas` | `the character is facing backward` | `the person is facing away from you` (ou `shown from behind`) |
| `(d)` | `m02-03` | `i2.statements[1..3].feedback`, `checkpoint[0..1]`, `recovery.transfer.item.prompt` | `o coronal é vertical` / `nenhum dos três planos separa isso` / `Que nome esse plano recebe?` | `the coronal is vertical` / `none of the three planes separate this` / `What name does this plane receive?` | Incluir `plane` após cada adjetivo, usar `none of the three planes makes this separation` e `What is this plane called?`. |
| `(d)` | `m02-05` | `scene.lines[0].text`, `interactions[3].context` | `“perna direita”` / `“perna é tudo”` | `‘right lower leg,’` / `‘Isn't that all just the leg?’` (aspas simples `en-GB`) | Trocar por aspas duplas americanas (`"..."`, guia § 2). |
| `(d)` | `m02-05` | `interactions[4].statements[2].feedback` | `o lado direito do paciente, de frente, cruza com o seu.` | `the patient's right side, facing you, crosses with yours.` | `when the patient faces you, their right side is reversed from yours.` |
| `(d)` | `m02-06` | `recovery.guided.hook` | `Complete a frase: primeiro vejo a…, depois o… e por fim os…` | `Complete the phrase: first I see the…, then the… and finally the…` | `Complete the sentence: first I check the…, then the…, and finally the…` |
| `(d)` | `m02-06` | `recovery.transfer.item.prompt` | `dos pés da mesa, olhando em direção à cabeça dele.` | `from the feet of the table, looking toward their head.` | `as you would view them from the foot of the table, looking toward their head.` |

---

### Unidade `m03` — Fundamentos quantitativos e física (`6` aulas lidas: `m03-01` a `m03-06`)

**Defeitos encontrados:** 32 (`7 (a)`, `0 (b)`, `4 (c)`, `21 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m03-01` | `interactions[4].statements[2].text` | `Só se compara valor com valor da mesma grandeza.` | `Compare values of the same physical quantity.` | Virou imperativo num item verdadeiro/falso. Usar `You can only compare values of the same physical quantity.` |
| `(a)` | `m03-01` | `recovery.transfer.item.options[1].feedback` | `O prefixo mili é maior, mas o número 0,5 compensa.` | `A millitesla is the larger unit. The value in mT is also smaller, at 0.5.` | `A millitesla is the larger unit, but the number 0.5 is smaller and offsets that. Check the conversion before deciding.` |
| `(a)` | `m03-02` | `interactions[4].help` | `Por que área a mesma luz se espalha quando a distância dobra?` | `Why does the same light spread over the same area when the distance doubles?` | `How much area does the same light spread over when the distance doubles?` |
| `(a)` | `m03-03` | `interactions[4].context` | `um átomo fictício há dois níveis desenhados: um em -8 eV e outro em -2 eV.` | `a model atom at two energy levels, −8 eV and −2 eV.` | `A practice diagram shows a model atom with two energy levels, −8 eV and −2 eV.` |
| `(a)` | `m03-05` | `checkpoint[0].options[2..3].feedback` | `a tabela informa 0,5 s` / `Retome o tempo informado.` | `The table says 0.5 s` / `shown on the table` (enunciado não tem tabela) | `That uses 5 s. The exposure time is 0.5 s, which is half a second.` / `That uses 0.05 s. Check the decimal place in the given exposure time.` |
| `(a)` | `m03-05` | `checkpoint[1].options[3].feedback` | `Quadruplicar exigiria quatro vezes mais espiras. A razão do enunciado é de dois para um.` | `Doubling would require four times more breaths. The ratio of the statement is two to one.` | `Quadrupling the voltage would require four times as many turns. The turns ratio here is two to one.` |
| `(a)` | `m03-06` | `recovery.transfer.item.prompt` | `a tabela do kit informa comprimento de onda de 0,7 m no ar da sala.` | `Its wavelength in the room air is 0.7 m. Which equation gives the speed of sound in this kit...` | `In a lab kit, a test speaker emits sound at 500 Hz with a wavelength of 0.7 m in the room air. Which equation gives the speed of sound here, and what is the speed?` |
| `(c)` | `m03-04` | `interactions[3].help` | `o raio X vem depois da luz visível` / `no vácuo` | `X-rays come after...` / `in vacuum` | `x-rays` em minúscula no meio da frase (§ 3) e `in a vacuum` (`across the spectrum`). |
| `(c)` | `m03-05` | `interactions[0].options[2..3].feedback` | `A ressonância magnética` / `A ressonância` | `Magnetic resonance` / `Resonance` | `MRI` em ambas as ocorrências (glossário § 5.4). |
| `(c)` | `m03-05` | `interactions[0].help` | `que você fixou na aula passada.` | `you covered in last class.` | `you covered in the last lesson.` (glossário § 5.7 + artigo). |
| `(c)` | `m03-05` | `checkpoint[0].options[2].label` | `1000 mAs` | `1000 mAs` | `1,000 mAs` (vírgula de milhar, § 2). |
| `(d)` | `m03-01` | `closing.line.text` | `alguém disser só oitenta... oitenta o quê?` | `‘eighty,’ ... ‘Eighty what?’` (aspas simples `en-GB`) | `The next time someone says "eighty," you'll know what to ask. "Eighty what?"` |
| `(d)` | `m03-01` | `interactions[0].help` | `o que o prefixo quilo faz com o grama.` | `what the prefix kilo does with the gram.` | `Think about what the prefix kilo does to a gram.` |
| `(d)` | `m03-01` | `interactions[3].options[2].label` | `Completa a planilha com s, que é a unidade de base` | `Complete the spreadsheet with s, which is the base unit` | `Fill in s on the worksheet, since it is the base unit` |
| `(d)` | `m03-02` | `interactions[4].statements[2].text` | `De longe o sensor capta mais luz` | `From afar, the sensor captures more light` | `Farther away, the sensor captures more light, and the reading increases.` |
| `(d)` | `m03-02` | `closing.title` | `O que você consegue fazer agora` | `What can you do now` | `What you can do now` |
| `(d)` | `m03-02` | `recovery.transfer.item.options[1].feedback` | `Confira de novo o sentido da variação.` | `Check again the direction of the variation.` | `In the table, as speed increases, time decreases. Check the direction of change again.` |
| `(d)` | `m03-03` | `checkpoint[0].prompt` | `A ficha de um núcleo informa Z = 6 e A = 14.` | `The nucleus's chart shows Z = 6 and A = 14.` | `A reference card for a nucleus lists Z = 6 and A = 14. How many neutrons does this nucleus have?` |
| `(d)` | `m03-03` | `checkpoint[0].options[0].feedback` | `que é o próprio Z.` | `which is itself Z.` | `Six is the number of protons, which is Z. Find the number of neutrons by subtracting Z from A.` |
| `(d)` | `m03-03` | `recovery.guided.item.options[1].label` | `Ionização` | `ionization` (minúscula) | `Ionization` |
| `(d)` | `m03-03` | `recovery.guided.item.options[3].label` | `Perda de próton` | `Loss of proton` | `Loss of a proton` |
| `(d)` | `m03-04` | `interactions[4].prompt` e `options[0].label` | `conferir o quadro com ela?` / `O lugar está certo: megahertz define a faixa do quadro` | `look at the board with her?` / `The place is right: megahertz defines the range of the frame` | `review the chart with her?` / `The placement is right: megahertz defines the band on the chart` |
| `(d)` | `m03-04` | `checkpoint[1].options[2].feedback` | `Confira de novo a relação entre as três.` | `Check again the relationship between the three.` | `Check the relationship between the three again.` |
| `(d)` | `m03-04` | `checkpoint[1].options[3].feedback` | `A relação pede o produto dos dois valores.` | `The relation asks for the product of the two values.` | `The equation calls for the product of the two values.` |
| `(d)` | `m03-04` | `recovery.guided.item.options[0].label` | `É maior que o das ondas de rádio` | `It is bigger than that of radio waves` | `It is longer than that of radio waves` |
| `(d)` | `m03-05` | `interactions[0].options[0].feedback` | `Retome a ordem: qual faixa abre a lista?` | `Let's go back to order: which band opens the list?` | `Go back to the spectrum order: which band comes first?` |
| `(d)` | `m03-05` | `interactions[0].options[1].label` e `.feedback` | `Raios ultravioleta` / `já na parte alta. Confira de novo...` | `ultraviolet rays` / `already in the upper part. Check out...` | `Ultraviolet rays` / `Ultraviolet light comes right after visible light, toward the higher-frequency end. Check the low-frequency end again.` |
| `(d)` | `m03-05` | `interactions[1].answers` e `.distractors` | `se mede em {{1}}` (`volt`, `tesla`, ...) | `measured in {{1}}` com banco no singular (`volt`, `tesla`) | Pluralizar banco: `volts`, `teslas`, `amperes`, `coulombs`, `joules`. |
| `(d)` | `m03-05` | `interactions[4].feedbackIncorrect` | `Alguma afirmação supôs...` | `Some statement assumed...` | `One of your answers assumed that a steady field was enough. Compare the two moments: when is the field inside the coil changing?` |
| `(d)` | `m03-05` | `closing.line.text` | `Na próxima aula não entra relação nova. Entra a escolha: qual delas a situação pede.` | `In the next class, there is no new relationship. There is the choice: which one does the situation ask for.` | `In the next lesson, there are no new relationships—just choosing which one the situation calls for.` |
| `(d)` | `m03-05` | `recovery.transfer.item.options[1].feedback` | `Ainda faltam duas ordens de grandeza.` | `There are still two orders of magnitude left.` | `That's still short by two orders of magnitude. Check how many decimal places are in 0.00005.` |
| `(d)` | `m03-06` | `recovery.transfer.item.options[3].feedback` | `Somar hertz com metro mistura grandezas diferentes.` | `Adding hertz with meter mixes different quantities.` | `Adding hertz and meters mixes different quantities.` |

---

### Unidade `m04` — Radiação, interação e proteção (`6` aulas lidas: `m04-01` a `m04-06`)

**Defeitos encontrados:** 19 (`10 (a)`, `2 (b)`, `3 (c)`, `4 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m04-03` | `interactions[3].options[1].label` | `Avisa o Caio para não disparar e chama a Duda` | `Tell Caio to hold the exposure and call Duda out` | `call someone out` = repreender em público. Usar `Tell Caio to hold the exposure and ask Duda to step out`. |
| `(a)` | `m04-04` | `concept.body` e `concept.keyPoints[2]` | `não o destino de uma pessoa.` / `Risco não é prognóstico individual.` | `This describes populations.` / `Risk describes probability across a population.` | `This describes populations, not what will happen to one individual.` / `Risk describes probability across a population, not an individual prognosis.` |
| `(a)` | `m04-04` | `closing.line.text` | `Prever o futuro de alguém não é papel de ninguém aqui.` | `Bring questions about what could happen to a particular patient to the team.` | `Explaining the concept is your role. Predicting any individual's future isn't anyone's role here.` |
| `(a)` | `m04-05` | `concept.body` e `concept.keyPoints[0]` | `não para a exposição médica de pacientes.` / `Limite de dose não se aplica ao paciente` | `Patients' medical exposures follow justification and optimization.` (omite a negação) | `Dose limits apply to occupational and public exposures, not to patients' medical exposures.` / `Dose limits do not apply to patients; justification and optimization do.` |
| `(a)` | `m04-05` | `checkpoint[0].options[0].feedback` | `Esse valor é o limite do trabalhador (média de 5 anos), não do paciente.` | `The 20 mSv value in the model is the occupational limit averaged over five years.` | `The 20 mSv value in ICRP 103 and IAEA GSR Part 3 is the occupational limit averaged over five years, not a patient limit.` |
| `(a)` | `m04-05` | `checkpoint[1].options[0].feedback` | `Avisar não é motivo de afastamento: permite ao serviço adaptar as condições de trabalho...` | `In this scenario, notifying management enables a review of working conditions...` | `Exactly. Notifying management is not grounds for removal from work—it lets the facility review and adapt working conditions to protect the embryo or fetus.` |
| `(a)` | `m04-05` | `interactions[3].options[0..2]`, `options[2].feedback`, `closing.body` | `designação` / `apontar quem responde por recursos, designações e avisos.` | `appointments` / `assign responsibility for resources, appointments, and reporting.` | `appointments` em clínica = agendamentos; e `assign` muda "identificar". Usar `appoints the radiation safety officer` e `identify who is responsible for resources, appointing a radiation safety officer, and reporting.` |
| `(a)` | `m04-06` | `interactions[2].pairs[0].right` | `Distância: a dose cai com o quadrado da distância` | `Distance: dose falls with the inverse square of the distance` | `Distance: dose drops with the square of the distance (inverse-square law)` |
| `(a)` | `m04-06` | `interactions[3].options[0].feedback` (`criticalSafety`) | `quem ajuda a segurar não deve estar gestante, e a equipe ainda não decidiu.` | `doesn't change the facility's restrictions on who can help hold the child.` | `A short exposure doesn't change the safety rule: someone who is pregnant should not hold the patient, and the team still has to decide.` |
| `(a)` | `m04-06` | `concept.body`, `checkpoint[1].options[2].feedback`, `interactions[4].options[0].feedback` | `O acompanhante só fica na sala se for imprescindível` / `Isso é proibido...` / `a pessoa que estava no feixe.` | `The simulated facility only allows...` / `In this exercise, he can comfort the child.` / `the person at the beam.` | `A companion stays in the room only when essential.` / `Holding the image receptor by hand is prohibited. His role is to comfort the child, not hold the receptor.` / `the person in the beam.` |
| `(b)` | `m04-04` | `interactions[2].options[2].label` | `Reação tecidual, por ter limiar e gravidade` | `Tissue reaction, with a threshold` (única opção sem `because`, entregando a resposta e omitindo gravidade) | `Tissue reaction, because it has a threshold and rising severity` |
| `(b)` | `m04-05` | `checkpoint[0].options[3].label` e `.feedback` | `Não há limite: valem justificação e otimização` | `Apply justification and optimization` (única no imperativo contra 3 sintagmas nominais + omite "não há limite") | `There is no dose limit; justification and optimization apply` / `Exactly. Dose limits do not apply to patients' medical exposures; exams must be justified and optimized.` |
| `(c)` | `m04-01` | `interactions[4].prompt` e `options[0].feedback` | `60 kV para 100 kV` (tensão do tubo em radiografia) | `60 kV to 100 kV` | Glossário § 2 / § 5.2 fixa `kVp` para tensão de tubo em radiografia (`60 kVp to 100 kVp`). |
| `(c)` | `m04-02` | `checkpoint[0].options[2].label` e `.feedback` | `Radiação de freamento no alvo do tubo` | `Bremsstrahlung at the tube target` (1ª ocorrência na unidade sem glosa `braking radiation`, § 5.8.4) | `Braking radiation (bremsstrahlung) at the tube target` |
| `(c)` | `m04-04` | `concept.body`, `i3`, `i5`, `recovery.guided` (7×) | `efeitos hereditários` | `heritable effects` / `Heritable effect` | Glossário § 5.8.6 padroniza `hereditary effects` / `Hereditary effect` (usado em `m21`). |
| `(d)` | `m04-01` | `concept.body` | `os raios X viram luz, a luz vira carga elétrica` | `x-rays become light, then the light becomes electrical charge.` | *Comma splice*; usar `x-rays become light, and then the light becomes electrical charge.` |
| `(d)` | `m04-01` | `interactions[0].options[2].label` | `Precisam de um meio material para se propagar` | `They need a material to travel through` | `They need a medium to travel through` |
| `(d)` | `m04-01` | `interactions[1].items[0]` | `O filamento do cátodo é aquecido` | `Heat the filament in the cathode` (único imperativo entre 4 declarações físicas) | `The filament in the cathode is heated` |
| `(d)` | `m04-05` | `interactions[4].options[0,2,3].label` | `Sala de espera: público` | `The waiting person: public.` | `Person in the waiting room: public.` |

---

### Unidade `m05` — Formação da imagem digital (`6` aulas lidas: `m05-01` a `m05-06`)

**Defeitos encontrados:** 17 (`6 (a)`, `0 (b)`, `5 (c)`, `6 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m05-01` | `concept.keyPoints[0]` | `Direta: raios X viram carga.` | `Direct conversion forms charge from x-rays.` | `Direct conversion forms charge directly from x-rays.` |
| `(a)` | `m05-02` | `interactions[2].pairs[0..3].left` | `Campo de 20 cm, matriz de 500` (e `1000`, `2000`) | `20 cm field, 500-pixel matrix` (e `1,000-pixel`, `2,000-pixel`) | `20 cm field, 500 × 500 matrix` (e `1,000 × 1,000 matrix`, `2,000 × 2,000 matrix`, igual a `i4`). |
| `(a)` | `m05-02` | `interactions[4].context` | `duas imagens do mesmo objeto de teste, descritas na ficha do laboratório.` | `two images of the same test object.` (omite `ficha do laboratório`, deixando `the data sheet` sem antecedente) | `Caio shows two images of the same test object, described on a lab data sheet.` |
| `(a)` | `m05-05` | `interactions[4].options[0].feedback` | `por um problema que pode ser só de busca.` | `when the issue might be a missing search result.` | `when the image may simply need to be searched for in PACS. Look for the existing file first.` |
| `(a)` | `m05-06` | `scene.lines[0].text` | `A pergunta não é de quem é a culpa, é em que etapa apareceu.` | `We're here to figure out when the problem started.` | `We're not looking for someone to blame—we're figuring out which stage caused each problem.` |
| `(a)` | `m05-06` | `interactions[3].context` | `Duda nota que ele está bem acima do alvo...` | `All three readings are well above the exam target.` (omite Duda, deixando `her`/`she` órfãos) | `Duda notices that all three readings are well above the exam target.` |
| `(c)` | `m05-01` | `concept.body`, `i2.items[4]`, `i5.options[2].label` | `processado para apresentação` | `processed for display` / `for display` | `processed for presentation` / `for presentation` (coerência com § 5.9.1, `m05-04` e `m05-06`). |
| `(c)` | `m05-04` | `scene.setting` | `Estação de visualização do laboratório` | `Display workstation in the teaching lab` | `Viewing workstation in the teaching lab` (glossário § 5.8.7). |
| `(c)` | `m05-04` | `interactions[4].context` | `uma mão de simulador` | `a practice hand` | `a hand phantom` (coerência com `phantom` no resto de `m05`). |
| `(c)` | `m05-05` | `interactions[4].context`, `options[1].label` | `manequim` (2×) | `mannequin` (2×) | `manikin` (glossário § 5.9.2) ou `phantom`. |
| `(c)` | `m05-05` | `recovery.transfer.item.prompt`, `options[2].feedback` | `sistema digital direto` | `direct digital system` (colide com `direct conversion` de `m05-01`) | `digital radiography (DR) system` (glossário § 5.4). |
| `(d)` | `m05-01` | `checkpoint[0].options[0..3].label` | `Recebe luz... e entrega carga` (4 opções) | `It takes in light and produces...` | `Receives light and produces electrical charge` (padronizar as 4 opções com `Receives`). |
| `(d)` | `m05-03` | `interactions[1].help` | `O mAs controla a quantidade de fótons.` | `The mAs affects the number of photons.` | `mAs controls the number of photons.` (sem artigo `The`). |
| `(d)` | `m05-03` | `recovery.transfer.item.options[1].feedback` | `A quantidade de fótons não dobra a diferença de brilho` | `Twice as many photons doesn't double... It changes...` | `Doubling the number of photons doesn't double the brightness difference between tissues. It changes how much random variation you see.` |
| `(d)` | `m05-04` | `interactions[3].options[3].label` | `chamar a supervisão` (em pergunta sobre Duda) | `call your supervisor` | `Pause, describe the area, and call her supervisor` |
| `(d)` | `m05-05` | `interactions[3].context` | `com outra data de nascimento.` | `shows a different birthday.` | `shows a different date of birth.` |
| `(d)` | `m05-05` | `checkpoint[0].options[3].label` | `Mesmo estudo, mesmo equipamento e mesma modalidade` | `One study, the same equipment and modality` | `The same study, equipment, and modality` (Oxford comma + paralelismo). |

---

### Unidade `m06` — Geometria, técnica e qualidade de imagem (`6` aulas lidas: `m06-01` a `m06-06`)

**Defeitos encontrados:** 18 (`10 (a)`, `1 (b)`, `4 (c)`, `3 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m06-01` | `checkpoint[0].options[0].label` | `Diminui: o feixe chega menos aberto ao objeto` | `It decreases as the beam diverges less` | `It decreases because the rays reaching the object are less divergent` |
| `(a)` | `m06-02` | `concept.body` | `A de forma aparece quando o alinhamento falha.` | `Shape distortion comes from alignment.` | `Shape distortion comes from misalignment.` |
| `(a)` | `m06-02` | `concept.body` | `Com o tubo angulado até ficar perpendicular ao objeto inclinado, e o detector no lugar, ela tende a alongar.` | `Angle the tube so the ray is perpendicular to the tilted object, and the projection tends to elongate.` | `Angle the tube so the ray is perpendicular to the tilted object while the detector stays flat, and the projection tends to elongate.` |
| `(a)` | `m06-02` | `concept.body` e `interactions[4].options[0].feedback` | `os raios da periferia saem mais inclinados` (2×) | `at steeper angles` (2×) | `at more oblique angles` nas duas ocorrências. |
| `(a)` | `m06-02` | `recovery.guided.item.options[2].feedback` | `Retome a frase do gancho.` | `Think about the reference setup from the opening scene.` (a cena de abertura não define o setup) | `This alignment doesn't mirror the image. Revisit the prompt above about the reference setup.` |
| `(a)` | `m06-03` | `closing.title` | `Tendências, não receita` | `Use the trends to read the image` (`read the image` = laudar/interpretar) | `Trends, not a recipe` (ou `Trends, not a formula`) |
| `(a)` | `m06-05` | `interactions[2].pairs[3].left` | `Paciente tossindo no momento do disparo` | `The patient coughs as you make the exposure` | `The patient starts coughing just before the exposure` |
| `(a)` | `m06-06` | `concept.body` | `alinhamento sem distorção evidente; nitidez, ruído e artefatos;` | `Then look at alignment and distortion, sharpness, noise, and artifacts.` (funde passos 3 e 4 cobrados em `i2`) | `Next, check alignment and distortion. Then check sharpness, noise, and artifacts.` |
| `(a)` | `m06-06` | `concept.keyPoints[2]` | `Falhou um critério: escalonar, sem corrigir sozinho.` | `Report any unmet criterion to your supervisor before changing the record.` | `Report any unmet criterion to your supervisor instead of changing the record on your own.` |
| `(a)` | `m06-01` | `closing.body` | `São relações qualitativas: a técnica de cada exame vem do protocolo do serviço.` | `Use these relationships to compare setups and the facility's protocol to choose technique.` (ambiguidade de sintaxe/sentido) | `Use these relationships to compare setups, and follow the facility's protocol to choose technique.` |
| `(b)` | `m06-02` | `recovery.guided.item.options[3].label` | `Forma próxima à do objeto` | `A shape close to the object's` (único fragmento nominal entre 3 distratores iniciados por `The object will appear...`) | `The object will appear close to its actual shape` |
| `(c)` | `m06-01` | `concept.keyPoints[2]`, `i3.feedbackCorrect`, `i4.options[3].feedback` | `quadrado da distância` | `inverse square law` (3× sem hífen; § 5.8.6/§ 5.9.1: `inverse-square law`) | Usar `inverse-square law` nas 3 ocorrências (e introduzir no `concept.body`). |
| `(c)` | `m06-02` | `interactions[3].context` | `o antebraço do manequim` | `the mannequin's forearm` | `the manikin's forearm` (glossário § 5.9.2). |
| `(c)` | `m06-03` | `concept.body` | `O kV define a energia do feixe` | `Peak tube voltage (kVp) affects beam energy.` | `Kilovoltage peak (kVp) affects beam energy.` (glossário § 5.2). |
| `(c)` | `m06-03` | `interactions[3].context` | `a imagem de um manequim` | `The simulated image of a mannequin` | `The simulated image of a manikin` (glossário § 5.9.2). |
| `(d)` | `m06-03` | `interactions[0].options[0].label` | `Contraste, a diferença entre tons vizinhos` | `Contrast, which tells adjacent shades apart` | `Contrast, the difference between adjacent shades` |
| `(d)` | `m06-03`, `m06-06` | `m06-03.i3.pairs[0..2].left`; `m06-06.i1.options[1].label` | `Aumentar o kV / mAs` | `Increase the kVp` / `Increase the mAs` / `Reduce the mAs` (4×) | Remover artigo `the`: `Increase kVp`, `Increase mAs`, `Reduce mAs substantially`, `Increase mAs to be safe`. |
| `(d)` | `m06-05` | `concept.body` | `esperar a tosse passar antes do disparo.` | `If the patient is coughing, wait until it passes.` | `If the patient is coughing, wait for the cough to pass.` |

---

### Unidade `m07` — Posicionamento musculoesquelético (`6` aulas lidas: `m07-01` a `m07-06`)

**Defeitos encontrados:** 16 (`5 (a)`, `2 (b)`, `3 (c)`, `6 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m07-01` | `closing.body` | `Agora você localiza rádio, ulna, olécrano e carpais, e sabe dizer o que a mão em PA...` | `Locate the radius, ulna, olecranon, and carpals to describe what the PA hand...` | `Locate the radius, ulna, olecranon, and carpals, and describe what the PA hand, lateral wrist, and lateral elbow projections should show.` |
| `(a)` | `m07-02` | `i5.prompt`, `i5.options[3].feedback`, `closing.body`, `checkpoint[1].options[1].feedback` | `base do Y` (4×; no `concept.body`: `junction where the arms meet the stem`) | `base of the Y` (4×; em inglês radiológico indica o pé inferior da haste/ângulo inferior da escápula) | `center of the Y` (ou `junction of the Y`) nas 4 ocorrências. |
| `(a)` | `m07-03` | `scene.lines[0].text` | `Dói aqui, nesse osso de fora do tornozelo.` | `It hurts right here, on the outside of my ankle.` (omite "nesse osso", deixando `That bump` de Caio sem referente) | `It hurts right here, on this bony bump on the outside of my ankle.` |
| `(a)` | `m07-05` | `closing.title` | `A coluna por regiões` | `Read the spine by region` (`read` = laudar/interpretar) | `Check the spine by region` (ou `The spine by region`) |
| `(a)` | `m07-05` | `closing.line.text` | `Então 'quase tudo apareceu' não é critério.` | `Almost everything isn't a criterion.` (sem aspas, lê-se "quase nada é critério") | `"Almost everything" isn't a criterion. I'll count the vertebrae before I judge coverage.` |
| `(b)` | `m07-01` | `interactions[1].pairs[2].right` | `Extremidade distal do úmero, do lado de dentro` (par de `Epicôndilo medial`) | `Distal humerus on the medial side` (par de `Medial epicondyle` — ecoa `medial`) | `Distal humerus on the inner side` |
| `(b)` | `m07-05` | `interactions[4].options[0].label` | `Cobertura completa, com a maioria das lombares` | `Complete coverage of most lumbar levels` (distrator fica literalmente verdadeiro para L2–L5) | `Complete coverage, since most lumbar levels are shown` |
| `(c)` | `m07-01` | `interactions[3].options[1].feedback` | `A incidência PA já parte da palma apoiada` | `The reference PA position uses the palm against the detector.` | `The reference PA projection starts with the palm against the image receptor.` (§§ 3 e 5.1). |
| `(c)` | `m07-01`, `04`, `05` | `m07-01.i4.context`, `m07-04.recovery.transfer` (2×), `m07-05.i4.context` | `manequim` (4×) | `mannequin` (4×) | `manikin` nas 4 ocorrências (glossário § 5.9.2). |
| `(c)` | `m07-03` | `concept.body` | `No AP do encaixe do tornozelo (mortise)` | `The AP mortise projection` (logo após falar do joelho; § 5.9.1 usa `AP ankle mortise`) | `The AP ankle mortise projection` |
| `(d)` | `m07-03` | `interactions[1].help` | `uma vista de lado.` | `a side-on projection.` (`en-GB`) | `a projection from the side.` |
| `(d)` | `m07-04` | `interactions[3].options[2].feedback` | `mexendo só no lado sem dor` | `Moving only the painless leg` | `Moving only the unaffected leg` |
| `(d)` | `m07-05` | `interactions[0].help`, `recovery.transfer.item.options[1].feedback` | `sob a pele` (2×) | `below the skin` (2×) | `under the skin` (como em `m07-04`). |
| `(d)` | `m07-06` | `concept.body` | `feixe de lado e pouco ou nenhum movimento.` | `The beam passes from the side with little or no movement.` | `The beam passes from the side with little or no patient movement.` |
| `(d)` | `m07-06` | `checkpoint[0].prompt` | `como a referência orienta fazer um ajuste de posição?` | `How does the reference make fine position adjustments...` | `According to the reference, how should you make fine position adjustments for a horizontal-beam lateral hip?` |
| `(d)` | `m07-06` | `recovery.guided.item.options[3].label` | `Liberar o paciente sem a imagem` | `Discharge the patient without the image` (`discharge` = alta hospitalar) | `Dismiss the patient without the image` |

---

### Unidade `m08` — Tórax, abdome e cabeça (`6` aulas lidas: `m08-01` a `m08-06`)

**Defeitos encontrados:** 1 (`1 (c)` — achado recorrente em 11 ocorrências). Unidade muito limpa em anatomia, projeções, gabaritos e fluência `en-US` (divergências `breathing cue` e `outer corner of the eye` já constam na tabela de divergências para D5).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(c)` | `m08-01`–`04`, `06` | 11 ocorrências (`m08-01.i1,i4`; `m08-02.scene,i2,i4,recovery.transfer`; `m08-03.i4`; `m08-04.scene,i4`; `m08-06.recovery.transfer`) | `manequim` / `manequim articulado` | `mannequin` / `jointed mannequin` (11×) | `manikin` / `jointed manikin` (glossário § 5.9.2). |

---

### Unidade `m09` — Preparo, meios de contraste e cuidado ampliado (`6` aulas lidas: `m09-01` a `m09-06`)

**Nenhum defeito encontrado** nas **6 aulas lidas** (`m09-01` a `m09-06`, além de `unit.title` e `unit.summary`) em nenhuma das quatro classes `(a)`, `(b)`, `(c)` ou `(d)`. Fidelidade clínica de contrastes, regras do ACR, limites de atuação do estudante, sinais de reação/extravasamento, consentimento informado e fluência `en-US` conferidos integralmente.

---

### Unidade `m10` — Anatomia seccional e fundamentos de TC (`6` aulas lidas: `m10-01` a `m10-06`)

**Defeitos encontrados:** 7 (`2 (a)`, `0 (b)`, `4 (c)`, `1 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m10-03` | `concept.keyPoints[0]` | `Tubo e detectores giram juntos; a mesa desloca o paciente.` | `The tube and detectors rotate together while the table positions the patient.` | `The tube and detectors rotate together while the table moves the patient through the gantry.` |
| `(a)` | `m10-05` | `checkpoint[1].options[3].label` | `A janela muda só a exibição, não a aquisição feita` | `Windowing changes the display after acquisition` | `Windowing changes only the display, not the acquisition` |
| `(c)` | `m10-06` | `interactions[2].context` | `na altura dos joelhos do simulador.` | `down to the simulator's knees.` (`simulator` = aparelho CT-sim, § 5.4) | `down to the simulated patient's knees.` (ou `manikin's knees.`) |
| `(c)` | `m10-06` | `interactions[4].options[1].label` | `exige reposicionar o simulador` | `requires repositioning the simulator` | `requires repositioning the simulated patient` |
| `(c)` | `m10-06` | `concept.body`, `i2.items[1]`, `i3.context/help`, `i5.options[1]`, `checkpoint[0].options[1]` (8×) | `localizador` | `localizer` (8× em `m10-06`, contra `scout` / `scout radiograph` em `m10-03`/`m10-04`) | Padronizar para `scout` (`scout radiograph` na 1ª menção de `m10-06`). |
| `(c)` | `m10-06` | `interactions[4].options[3].feedback` | `O plano coronal previsto não está no arquivo.` | `The requested coronal view is missing from the archive.` | `The requested coronal reformat is missing from the archive.` (§ 3 e § 5.10.1). |
| `(d)` | `m10-01`, `m10-02` | `m10-01` (`concept.body`, `i1.prompt`, `i3.prompt/feedbackIncorrect`, `recovery.guided`); `m10-02` (`i2.prompt`) | `deitado de barriga para cima` / `de costas` | `lying faceup` (6×) | `lying on their back` (ou `supine`, § 5.1). |

---

### Unidade `m11` — Fundamentos de ressonância magnética (`6` aulas lidas: `m11-01` a `m11-06`)

**Defeitos encontrados:** 4 (`0 (a)`, `0 (b)`, `1 (c)`, `3 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(c)` | `m11-05` | `checkpoint[0].options[3].label` | `Falta de sinal, por bobina longe do punho` | `Signal loss from a coil far from the wrist` (colide com `signal loss` = artefato de metal na mesma aula) | `Weak signal from a coil far from the wrist` |
| `(d)` | `m11-02` | `interactions[1].feedbackIncorrect` | `quem mantém o campo constante, quem o varia... e quem emite` | `who holds the field steady, who varies it..., and who transmits and receives.` | `which component holds the field steady, which varies it with position, and which transmits and receives.` |
| `(d)` | `m11-05` | `interactions[4].options[2].feedback` | `trata como detalhe uma marca que pode indicar objeto metálico` | `treats a possible sign of metal in the field as a detail.` | `treats a possible sign of metal in the field as a minor detail.` |
| `(d)` | `m11-05`, `m11-06` | 9 ocorrências (`m11-05.i5`; `m11-06.concept`, `i3`, `i4`, `i5`, `checkpoint[0]`, `recovery.transfer`) | `'artefato'`, `'confere'`, `'joelho E'`, etc. | `'artifact'`, `'it matches,'`, `'left knee.'` (aspas simples `en-GB`) | Trocar todas as aspas simples de citação por aspas duplas americanas (`"..."`, guia § 2). |

---

### Unidade `m12` — Mamografia e densitometria óssea (`6` aulas lidas: `m12-01` a `m12-06`)

**Defeitos encontrados:** 6 (`2 (a)`, `0 (b)`, `3 (c)`, `1 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m12-06` | `interactions[0].options[0].feedback` | `Retome o que acompanha a imagem.` | `Review what follows the image.` (`follows` = vem depois) | `Review what should accompany the image.` |
| `(a)` | `m12-06` | `recovery.guided.hook` | `na densitometria, medir sempre do mesmo …` | `DXA aims to measure the same...` (muda de *modo* para *alvo*) | `DXA aims to measure in the same...` |
| `(c)` | `m12-02` | `checkpoint[1].options[0].feedback` | `radiação espalhada` | `Scattered radiation` (contra § 3 e 5 ocorrências de `scatter radiation` na mesma aula) | `Scatter radiation would still reach the detector.` |
| `(c)` | `m12-03` | `interactions[0].options[3].label` e `.feedback` | `escápulas` (2×) | `shoulder blades` (2×; glossário § 5.5: `Scapula`) | `The region between the scapulae` / `The scapulae are in the back.` |
| `(c)` | `m12-03` | `recovery.transfer.item.options[1].label` | `Clavícula, ombro, cotovelo, punho e dedos da mão` | `Collarbone, shoulder, elbow, wrist, and fingers` | `Clavicle, shoulder, elbow, wrist, and fingers` (§ 5.5). |
| `(d)` | `m12-04`, `m12-06` | `m12-04.interactions[3].context`; `m12-06.interactions[3].context` | `'Apareceu alguma coisa?...'` / `'sair certinho'` | `'Did something show up?...'` / `'comes out right.'` (aspas simples `en-GB`) | Trocar por aspas duplas americanas (`"..."`, guia § 2). |

---

### Unidade `m13` — Visão geral de MN, RT e intervencionista (`6` aulas lidas: `m13-01` a `m13-06`)

**Defeitos encontrados:** 7 (`3 (a)`, `0 (b)`, `2 (c)`, `2 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m13-01` | `concept.body` e `concept.keyPoints[1]` | `ela não emite radiação.` / `A câmara gama detecta; não emite.` | `The gamma camera detects that energy...` / `The gamma camera detects radiation from the patient.` (omite a negação central) | `The gamma camera only detects that energy and turns it into an image; it does not emit radiation.` / `The gamma camera detects radiation; it does not emit it.` |
| `(a)` | `m13-02` | `interactions[3].context` | `Ao passar pela sala de administração, vazia naquele momento, você vê uma gota de líquido no chão, perto da bancada onde ficam as seringas blindadas.` | `Outside the empty administration room, you see a drop of liquid on the floor near the bench with shielded syringes.` | `Passing by the empty administration room, you see a drop of liquid on the floor near the workbench with shielded syringes.` |
| `(a)` | `m13-03` | `interactions[1].pairs[3].right` | `Orienta os cuidados durante o tratamento` | `Explains how to care for yourself during treatment` | `Guides patient care during treatment` |
| `(c)` | `m13-05` | `concept.keyPoints[0]`, `interactions[0].prompt`, `recovery.guided.options[3].feedback` | `espalhamento` / `radiação espalhada` | `scattered radiation` (3×; glossário § 3 fixa `scatter radiation`) | Substituir por `scatter radiation` nos 3 campos. |
| `(c)` | `m13-06` | `concept.body`, `checkpoint[1].prompt` | `responsável pela proteção radiológica` | `the person responsible for radiation safety` / `the person in charge of radiation safety` | `the radiation safety officer` (coerência com `m13-02` e §§ 5.8.6/5.9.1). |
| `(d)` | `m13-02` | `concept.body`, `i5.prompt`, `checkpoint[0].options[1].feedback`, `recovery.transfer.prompt` | `o serviço (...) monitora / costuma forrar` | `The service surveys...` / `The service lines the floor...` (4×) | Substituir `The service` por `Staff` ou `The department`. |
| `(d)` | `m13-04` | `interactions[4].options[1].feedback` | `Um desvio de posição no dia se resolve reposicionando.` | `The team can correct a shift on the day by repositioning.` (`en-GB`) | `The team can correct a shift on treatment day by repositioning.` |

---

### Unidade `m14` — Qualidade, gestão e integração (`6` aulas lidas: `m14-01` a `m14-06`)

**Defeitos encontrados:** 6 (`2 (a)`, `0 (b)`, `0 (c)`, `4 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m14-01` | `interactions[4].options[0].label` | `Testar os parâmetros afetados e registrar o resultado.` | `Test the affected settings and record the result` | `Test the affected parameters and record the result` |
| `(a)` | `m14-06` | `interactions[2].pairs[2].right` | `Só se for imprescindível, com proteção, e a equipe decide` | `The team decides if their presence is essential and requires protection` | `Only if their presence is essential, with protection, as decided by the team` |
| `(d)` | `m14-02` | `checkpoint[0].options[2].feedback` | `A paciente confirma os dados dela` (enunciado sem gênero em inglês) | `The patient can verify her own information.` | `The patient can verify their own information. The facility handles corrections to its documents.` |
| `(d)` | `m14-03` | `checkpoint[0].options[0..3].label` | `Ela é conhecida...` (4 opções após `a patient` neutro) | `She knows...` / `her case` / `She seems...` | Usar `They/their` nas 4 opções (guia § 4). |
| `(d)` | `m14-05` | `checkpoint[0].prompt` | `uma luva de procedimento` | `a procedure glove` | `an exam glove` |
| `(d)` | `m14-06` | `checkpoint[0].options[0,3].label`, `options[3].feedback` | `com ela` / `o dela` (após `The patient` neutro) | `her date of birth` / `her name` / `is hers` | Usar `their`/`theirs` nos 3 trechos. |

---

### Unidade `m15` — Células, tecidos e funções (`6` aulas lidas: `m15-01` a `m15-06`)

**Defeitos encontrados:** 5 (`3 (a)`, `1 (b)`, `0 (c)`, `1 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `unit` | `unit.summary` | `sem prognóstico individual.` | `The focus is on general concepts.` (omite a negação) | `...and why tissues differ in radiation sensitivity—focusing on general concepts, not individual predictions.` |
| `(a)` | `m15-04` | `recovery.transfer.item.options[3].feedback` | `Ele sustenta o corpo. Retome o conceito da aula.` (pergunta sobre oxigênio/nutrientes) | `The skeletal system supports the body. Think back to the system that processes information.` | `The skeletal system supports the body. Review which system delivers oxygen and nutrients.` |
| `(a)` | `m15-05` | `closing.line.text` | `Isso prepara a aula de efeitos biológicos: conceito, e não prognóstico.` | `Next, you'll study biological effects at the level of general concepts.` | `This sets you up for studying biological effects: general concepts, not individual predictions.` |
| `(b)` | `m15-04` | `checkpoint[1].options[1].label` | `O nervoso` *(em pergunta `"Qual sistema..."`)* | `Nervous tissue` *(marcada `correct: true`)* | `The nervous system` |
| `(d)` | `m15-06` | `checkpoint[1].options[1].label` | `Este paciente vai ter efeito no intestino` | `This patient will have an effect on the intestine.` | `This patient will have intestinal effects.` |

---

### Unidade `m16` — A condição do paciente na aquisição (`6` aulas lidas: `m16-01` a `m16-06`)

**Defeitos encontrados:** 5 (`2 (a)`, `2 (b)`, `1 (c)`, `0 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `m16-03` | `interactions[4].help` | `A posição usada fica só na sua memória?` | `Where do you record the position you used?` | `Should the position you used stay only in your memory, or should you document it?` |
| `(a)` | `m16-03` | `checkpoint[0].options[2].label` | `Perguntar em que posição ela respira melhor e ver o protocolo.` | `Ask where they breathe most easily and check the protocol.` | `Ask which position makes breathing easiest and check the protocol.` |
| `(b)` | `m16-03` | `interactions[0].help` | `Pense em quem não fica de pé: sentada ou o quê?` | `If the patient can't stand, remember which seated position you learned.` (só 1 opção é sentada) | `Think about which upright alternative to standing you learned for chest imaging.` |
| `(b)` | `m16-06` | `interactions[2].statements[2].text` | `Dar nome ao que a imagem mostra de diferente faz parte do seu papel.` *(Falso)* | `Your role includes identifying the cause of a difference seen on the image.` *(Falso — inclui causas técnicas)* | `Your role includes interpreting or diagnosing what a different-looking image shows.` |
| `(c)` | `m16-05` | `interactions[1].feedbackCorrect`, `feedbackIncorrect`, `help` | `barreira` (inclui `isolation room`) | `protective equipment` (3×) | `protective measures` (ou `precaution measures`) nos 3 campos. |

---

### Unidade `s-ir` — Aprofundamento em radiologia intervencionista (`8` aulas lidas: `s-ir-01` a `s-ir-08`)

**Defeitos encontrados:** 8 (`1 (a)`, `0 (b)`, `2 (c)`, `5 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `s-ir-05` | `interactions[3].context` | `Você está ao lado da mesa, e os demais estão no comando.` | `You're beside the table, and the others are in charge.` | `You're beside the table, and the others are in the control room.` |
| `(c)` | `unit` | `unit.title` | `Aprofundamento em Radiologia Intervencionista` | `Interventional Radiology in Depth` (diverge de `presentations.ts` e especialidades irmãs) | `Interventional Radiology Deep Dive` |
| `(c)` | `s-ir-02`, `s-ir-07` | `s-ir-02.concept.body`, `s-ir-02.i4.pairs[3].right`, `s-ir-07.concept.body` | `produto kerma-área` / `kerma acumulado` | `kerma-area product` (sem siglas `KAP`/`DAP` do § 3) / `cumulative kerma` (sem `air`) | Na 1ª menção: `kerma-area product (KAP, also called dose-area product or DAP)`; em `pairs[3].right`: `cumulative air kerma`. |
| `(d)` | `s-ir-03` | `concept.body` | `uma malha que entra recolhida num cateter e se expande` | `a mesh delivered collapsed on a catheter and expands` | `A stent is a mesh that is delivered collapsed on a catheter and expands against the vessel wall.` |
| `(d)` | `s-ir-03` | `concept.keyPoints[0]` | `dentro da validade.` | `within its expiration date.` | `not past its expiration date.` (ou `unexpired`). |
| `(d)` | `s-ir-04` | `interactions[1].pairs[2].right` | `Pouca folga em volta dos olhos` | `Little gap around the eyes` | `Minimal gap around the eyes` |
| `(d)` | `s-ir-05` | `scene.lines[0].text` | `E hoje eu tomei meu remédio, viu? Tem problema?` | `And I took my medicine today, okay? Is that a problem?` | `And I took my medicine today, just so you know. Is that a problem?` |
| `(d)` | `s-ir-06` | `interactions[1].items[0,4]` | `antes da lista do dia` / `no fim da lista` | `before the day's list` / `at the end of the list` (`en-GB` NHS) | `Team briefing before the day's schedule` / `Team debriefing at the end of the schedule` |

---

### Unidade `s-md` — Aprofundamento em mamografia e densitometria (`8` aulas lidas: `s-md-01` a `s-md-08`)

**Defeitos encontrados:** 6 (`2 (a)`, `0 (b)`, `2 (c)`, `2 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `s-md-02` | `interactions[3].options[1].label` | `Não usar a bandeja e avisar o responsável` (antes do 1º atendimento) | `Stop using the paddle and tell the supervisor` | `Don't use the paddle and tell the supervisor` |
| `(a)` | `s-md-07` | `interactions[3].options[0].label` | `O médico compara e dá o resultado; registro o exame` | `The physician gives the result; I document the exam` (omite `compares`) | `The physician compares and gives the result; I document the exam` |
| `(c)` | `unit` | `unit.title` | `Aprofundamento em mamografia e densitometria` | `Advanced Mammography and Bone Densitometry` (diverge de `presentations.ts`) | `Mammography and Densitometry Deep Dive` |
| `(c)` | `s-md-01`, `02`, `04`, `06`, `08` | `scene.setting` (5 aulas) e `s-md-06.interactions[3].context` | `serviço-escola` | `teaching clinic` (6×; glossário § 5.6 fixa `clinical training site` / `teaching lab`) | `clinical training site` (ou `teaching lab` nos cenários de laboratório; alinhar após decisão D5). |
| `(d)` | `s-md-07` | `concept.body` | `preparar, deitar, pernas no bloco` | `prepare, lay the patient down, legs on the block` | `Spine order taught: prepare, have the patient lie down, legs on the block, ask for stillness, document limitations.` |
| `(d)` | `s-md-08` | `interactions[4].context` | `aguarda na recepção.` | `waiting in reception.` (`en-GB`) | `He's already dressed and waiting in the waiting room.` |

---

### Unidade `s-mn` — Aprofundamento em medicina nuclear (`8` aulas lidas: `s-mn-01` a `s-mn-08`)

**Defeitos encontrados:** 6 (`0 (a)`, `0 (b)`, `3 (c)`, `3 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(c)` | `unit` | `unit.title` | `Aprofundamento em Medicina Nuclear` | `Nuclear Medicine in Depth` (diverge de `presentations.ts`) | `Nuclear Medicine Deep Dive` |
| `(c)` | `s-mn-03` | `recovery.guided.item.options[0].label` | `No colimador de furos` | `The hole collimator` | `The parallel-hole collimator` |
| `(c)` | `s-mn-08` | `interactions[2].pairs[1].left` | `Uniformidade de hoje sem data nem responsável` | `Today's uniformity with no date or initials` (`concept.body` usa `person responsible`) | `Today's uniformity with no date or person responsible` |
| `(d)` | `s-mn-01` | `concept.body` | `O tecnécio-99m tem 6 horas; o flúor-18, 110 minutos.` | `Technetium-99m has 6 hours; fluorine-18, 110 minutes.` | `Technetium-99m has a 6-hour half-life; fluorine-18, 110 minutes.` |
| `(d)` | `s-mn-05` | `recovery.guided.item.options[0].label` | `Passar à equipe, que instrui a lactante` | `Pass it to the team, who instruct her` (`en-GB` plural em coletivo) | `Pass it to the team, which instructs her` (ou `Pass it to the team to instruct her`) |
| `(d)` | `s-mn-06` | `interactions[3].options[3].label` | `Libera a agenda, pois o resultado de ontem vale` | `Open the schedule, since yesterday's result still counts` | `Proceed with the schedule, since yesterday's result still counts` |

---

### Unidade `s-od` — Radiologia odontológica (`7` aulas lidas: `s-od-01` a `s-od-07`)

**Defeitos encontrados:** 5 (`1 (a)`, `2 (b)`, `1 (c)`, `1 (d)`).

| Classe | Aula | Campo | Texto pt-BR | Texto en-US | Correção sugerida |
| :---: | --- | --- | --- | --- | --- |
| `(a)` | `s-od-06` | `concept.body` | `ida ao ponto de disparo definido pelo serviço` | `the exposure position set by the facility` (omite `ida ao`, gerando ambiguidade com posição do paciente) | `moving to the exposure position set by the facility` |
| `(b)` | `s-od-03` | `interactions[2].help` | `Procure a palavra entre.` | `Look for the word between.` (quebrada: resposta é `Bitewing`, sem `inter`/`between`) | `Think of the view used for the touching surfaces of the back teeth.` |
| `(b)` | `s-od-03` | `interactions[3].help` | `Uma começa com inter; a outra, com peri.` | `One starts with bite; the other, with peri.` (entrega literalmente ambas as lacunas `bitewing` e `periapical`) | `Match the first blank to the back-teeth touching-surfaces view, and the second to the root-tip view.` |
| `(c)` | `s-od-02`, `03`, `06`, `07` | `s-od-02.i4` vs. `s-od-03.i5`, `s-od-06.i3/i4`, `s-od-07.scene` | `paciente simulado` / `paciente fictícia` | `simulated patient` vs. `mock patient` (oscilação interna) | Padronizar para `simulated patient` (ou `fictional patient` quando o `pt-BR` diz `fictício/a`). |
| `(d)` | `s-od-06` | `recovery.guided.item.options[1].label` | `Uma gestante, mesmo se oferecendo` | `A pregnant person, even if she offers` (`person` neutro + `she`, guia § 4) | `A pregnant person, even if they offer` |
