# Nomes Candidatos para o App nos EUA — Decisão D2 (Porta P2)

> **Decisão do dono (`2026-12-11` — D2):** o nome do app nos Estados Unidos é **`RadTech Daily`**, com o subtítulo de loja **`Radiography Study & Review`** (`26 / 30` caracteres). Ele não está na tabela abaixo: o dono pediu um nome com associação direta a radiologia, para o app aparecer nas buscas.
> - **Histórico:** em `2026-12-10` o dono tinha escolhido `RadCadence`. A busca no USPTO de `2026-12-11` achou 159 marcas vivas com "Cadence" nas classes do app e nas coordenadas, entre elas uma da Epic Systems em software (classe 9), e o nome foi trocado.
> - **Triagem do controlador em `2026-12-11`, sem advogado** (não há advogado no projeto): na App Store dos EUA, nenhum app de título igual nem que contenha o nome; `radtechdaily.com` sem registro; no USPTO (`tmsearch.uspto.gov`, só marcas vivas), nenhuma marca com o composto. Achados que ficam registrados: a marca `RADTECH` (reg. 3405460, RadTech, LLC, classes 3, 9 e 21, acessórios e periféricos de computador); `RAD TECH TUTOR` (pendente, classe 41), `RAD TECH DESIGNS` e `RAD TECH ARTIST`; "rad tech" é termo comum da profissão, então a marca é fraca e o risco de conflito é baixo.
> - **Descartados na mesma busca:** nomes com "Radiography" (a ASRT tem `RADIOGRAPHY ROADMAP` e outras em educação), com "X-Ray" (disputado em software) e `RadTech Coach` (perto de `RAD TECH TUTOR`). `RadTech Reps` e `RadTech Path` passaram limpos e ficam de reserva.
> - **Limites:** é triagem, não parecer jurídico. Não cobre busca por som parecido, marcas usadas sem registro nem o Google Play.

> **Avisos obrigatórios:**
> 1. **A escolha do nome é exclusiva do dono** (Decisão **D2** de [`docs/plans/2026-11-29-lancamento-eua.md`](../../plans/2026-11-29-lancamento-eua.md), Porta P2).
> 2. **Este documento não constitui parecer jurídico e não conclui sobre risco de infração ou registrabilidade de marca.** A busca completa de anterioridade — incluindo busca fonética, classes correlatas, direitos *common law* estaduais e exame completo no banco oficial do USPTO — **é responsabilidade exclusiva de um advogado de marcas licenciado nos Estados Unidos** antes de registrar marca, comprar domínio ou publicar o app.
> 3. **Regra D1 respeitada:** nenhum candidato nem subtítulo utiliza `ARRT`, `ASRT`, `ACR`, `RSNA` ou qualquer marca registrada de terceiro.
> 4. **Adendo EUA-B3 (`2026-11-29`):** a API pública da App Store (`itunes.apple.com/search`) usa busca difusa (*fuzzy*) e pode devolver contagens variáveis de resultados não relacionados entre execuções (`resultCount: 0` da rodada 2 não se repetiu). As dez buscas foram **refeitas em `2026-11-29`** registrando o **fato estável**: existência de app com **título igual** (`Sim`/`Não`), existência de app cujo **título contém o nome** (`Sim`/`Não`), e a **lista dos títulos devolvidos** na data.

---

## 1. Critério de ordenação e metodologia das quatro buscas (2026-11-29)

Todos os **10 candidatos** (cada um com subtítulo de **até 30 caracteres** para o limite do App Store Connect) foram verificados em **2026-11-29** nas quatro fontes abaixo:

1. **App Store dos EUA (API pública oficial da Apple — refeita no adendo EUA-B3 em `2026-11-29`):** consulta direta `GET https://itunes.apple.com/search?term=<Nome>&country=us&entity=software&limit=25` (HTTP 200 em `2026-11-29`). Registra os dois fatos estáveis — **título igual** (`Sim`/`Não`) e **título contém o nome** (`Sim`/`Não`) — mais todos os títulos devolvidos pela busca difusa da Apple.
2. **Google Play dos EUA (busca pública com `gl=US`):** consulta direta `GET https://play.google.com/store/search?q=%22<Nome>%22&c=apps&gl=US&hl=en` (HTTP 200 em `2026-11-29`). Registra se houve pacote ou título exato retornado na vitrine pública US (nota: a vitrine web sem sessão autenticada no Play Console é triagem inicial; conferência visual em aparelho/console dos EUA permanece recomendada antes de Android entrar em onda futura).
3. **USPTO (Classes 9 — software, 41 — educação, 42 — tecnologia/SaaS):** triagem pública em índices web de registros/pedidos federais para cada termo em `2026-11-29`, apontando explicitamente o portal primário `https://tmsearch.uspto.gov/`. Como não houve acesso automatizado autenticado ao motor interativo completo do USPTO nem busca *common law* estadual, a **busca exaustiva no `tmsearch.uspto.gov` / TSDR e em *common law* consta explicitamente como `não verificado`** em todos os candidatos — papel do advogado de marcas dos EUA.
4. **Domínio `.com` (Verisign RDAP oficial):** consulta direta `GET https://rdap.verisign.com/com/v1/domain/<nome>.com` em `2026-11-29`. HTTP `404` indica que o domínio **não consta como registrado** no registro `.com` da Verisign nessa data; HTTP `200` indica domínio **já registrado**. Disponibilidade efetiva para compra e eventual preço *premium/reserved* só se confirmam em registrador credenciado (nada foi registrado nesta task).

### Critério de ordenação

Os candidatos estão ordenados estritamente por **ausência de colisão encontrada**, sem atribuir nota de risco jurídico:

- **Grupo 1 (posições 1 a 8):** na App Store EUA, **título igual = Não** e **título contém o nome = Não**; no Google Play US, `0` correspondências exatas (`quoted_pkgs=0`); na triagem pública do USPTO, `0` registros exatos nem sinais fonéticos próximos em radiologia; e domínio `.com` **não registrado** no RDAP Verisign (`HTTP 404`). Dentro do Grupo 1, a ordem reflete clareza de pronúncia em inglês americano e conexão direta com estudo de radiologia.
- **Grupo 2 (posições 9 e 10):** **título igual = Não** e **título contém o nome = Não** nas duas lojas, mas com **1 sinal lateral registrado** para avaliação do dono e do advogado de marcas (em `RadPacing`, proximidade de prefixo com `RADPAC` do ACR em índice público; em `RadTrail`, domínio `radtrail.com` já registrado no RDAP Verisign).

---

## 2. Tabela resumo (10 candidatos)

| # | Grupo | Nome candidato | Subtítulo (`en-US`) | Chars | App Store EUA (refeita `2026-11-29`: igual / contém / devolvidos) | Google Play EUA (`gl=US`) | USPTO Classes 9 / 41 / 42 | Domínio `.com` (Verisign RDAP) | Data |
| --- | --- | --- | --- | :---: | --- | --- | --- | --- | --- |
| 1 | **1** | **RadCadence** | `Radiology Study & Review` | 24 | Igual: **Não** · Contém: **Não** · 3 difusos (`Corentium Pro by Airthings`, `RAD-LAB`, `ExamGOAL`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radcadence.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 2 | **1** | **RadCairn** | `Guided Radiology Study Trail` | 28 | Igual: **Não** · Contém: **Não** · 3 difusos (`OneRADON XP`, `Radon Informer`, `Rakovica Inndex`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radcairn.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 3 | **1** | **RadHone** | `Radiography Skills & Practice` | 29 | Igual: **Não** · Contém: **Não** · 1 difuso (`RAHMATH PATHIPPAGAM`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radhone.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 4 | **1** | **RadGrasp** | `Radiology Concepts & Practice` | 29 | Igual: **Não** · Contém: **Não** · 15 difusos (lista completa na § 3.4) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radgrasp.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 5 | **1** | **RadCues** | `Radiologic Tech Study Guide` | 27 | Igual: **Não** · Contém: **Não** · 5 difusos (`Radyo Dinle`, `EcoTracker`, `NRPP Radon`, `Radviliškiečio Kortelė`, `Rakovica Inndex`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radcues.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 6 | **1** | **IsoTrail** | `Radiology Study & Positioning` | 29 | Igual: **Não** · Contém: **Não** · 5 difusos (`Safetrac`, `Isolife`, `GeoTrAC - Geotrails`, `OpenTrail (73c461)`, `DynaTrail Drivers`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `isotrail.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 7 | **1** | **RadAnchor** | `Radiology Study & Retention` | 27 | Igual: **Não** · Contém: **Não** · 25 difusos (apps devocionais/música indiana; lista na § 3.7) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radanchor.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 8 | **1** | **RadTally** | `Daily Radiology Quiz & Review` | 29 | Igual: **Não** · Contém: **Não** · 2 difusos (`Radyo 2000 90.6`, `ExamGOAL`) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; `tmsearch.uspto.gov`: `não verificado` | `radtally.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 9 | **2** | **RadPacing** | `Spaced Radiology Study Path` | 27 | Igual: **Não** · Contém: **Não** · 22 difusos (lista completa na § 3.9) | `0` exatos (`quoted_pkgs=0`) | `0` exatos em índice web; sinal próximo: `RADPAC` (Reg. `#2515167`, ACR Association); `tmsearch.uspto.gov`: `não verificado` | `radpacing.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 10 | **2** | **RadTrail** | `Guided Radiology Study Path` | 27 | Igual: **Não** · Contém: **Não** · 25 difusos (apps ferroviários/transporte; lista na § 3.10) | `0` exatos (`quoted_pkgs=0`) | `0` exatos em índice web (`Radster Trail` em bicicletas elétricas, setor distinto); `tmsearch.uspto.gov`: `não verificado` | `radtrail.com` — **HTTP 200 (REGISTRADO)** | 2026-11-29 |

---

## 3. Registro detalhado das quatro buscas por candidato (refeito em 2026-11-29)

### 3.1 `RadCadence` — Subtítulo: `Radiology Study & Review` (24/30 chars)
- **Ideia do nome:** une `Rad` (radiologia) + `Cadence` (ritmo diário de estudo e revisão espaçada).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadCadence&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 3 títulos difusos devolvidos: `Corentium Pro by Airthings` (`id=1493964577`, Utilities), `RAD-LAB` (`id=1567412980`, Utilities), `ExamGOAL` (`id=6670694412`, Education).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadCadence%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCadence`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radcadence.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.2 `RadCairn` — Subtítulo: `Guided Radiology Study Trail` (28/30 chars)
- **Ideia do nome:** `Rad` + `Cairn` (marco de pedras que guia quem percorre uma trilha — alinha-se diretamente ao mapa de trilha e marcos do app).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadCairn&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 3 títulos difusos devolvidos: `OneRADON XP` (`id=6449913979`, Productivity), `Radon Informer` (`id=6736916052`, News), `Rakovica Inndex` (`id=6502990963`, Travel).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadCairn%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCairn`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radcairn.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.3 `RadHone` — Subtítulo: `Radiography Skills & Practice` (29/30 chars)
- **Ideia do nome:** `Rad` + `Hone` (afiar/aprimorar uma habilidade prática com repetição curta). Curto (7 letras), fácil de pronunciar nos EUA.
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadHone&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 1 título difuso devolvido: `RAHMATH PATHIPPAGAM` (`id=1577165164`, Book).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadHone%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadHone`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radhone.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.4 `RadGrasp` — Subtítulo: `Radiology Concepts & Practice` (29/30 chars)
- **Ideia do nome:** `Rad` + `Grasp` (dominar/compreender conceitos difíceis — física, posicionamento e proteção).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadGrasp&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 15 títulos difusos devolvidos: `eSvD` (`id=399812738`, News), `RadStar Alpha Series` (`id=1434038140`, Business), `Corentium Pro by Airthings` (`id=1493964577`, Utilities), `OneRADON XP` (`id=6449913979`, Productivity), `Radyo 2000 90.6` (`id=505793543`, Music), `RadonPRO` (`id=1157657879`, Utilities), `Danløn` (`id=1045009885`, Business), `Råd & Rön e-tidning` (`id=957328096`, Lifestyle), `NRPP Radon Measurement Exam` (`id=6760768680`, Education), `Rák` (`id=1118772644`, Education), `Smart Radon` (`id=1361575838`, Education), `Äripäeva Raadio` (`id=1297940530`, News), `NuklidCalc` (`id=6463144495`, Utilities), `RADS Guide` (`id=6757205130`, Medical), `Gantry Radiology` (`id=6762879998`, Education).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadGrasp%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadGrasp`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radgrasp.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.5 `RadCues` — Subtítulo: `Radiologic Tech Study Guide` (27/30 chars)
- **Ideia do nome:** `Rad` + `Cues` (pistas visuais, marcos anatômicos e lembretes rápidos de posicionamento e proteção).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadCues&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 5 títulos difusos devolvidos: `Radyo Dinle - Turkish Radios` (`id=1386218143`, Music), `EcoTracker by Ecosense` (`id=1572238248`, Lifestyle), `NRPP Radon Measurement Exam` (`id=6760768680`, Education), `Radviliškiečio Kortelė` (`id=6739352784`, News), `Rakovica Inndex` (`id=6502990963`, Travel).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadCues%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCues`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radcues.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.6 `IsoTrail` — Subtítulo: `Radiology Study & Positioning` (29/30 chars)
- **Ideia do nome:** `Iso` (de *isocenter* / *isotope*, termos nativos de radiologia e radioterapia) + `Trail` (trilha guiada). Única opção do conjunto sem o prefixo `Rad-`, diferenciando-se em listas de busca saturadas por "Rad*".
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=IsoTrail&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 5 títulos difusos devolvidos: `Safetrac` (`id=6740837205`, Business), `Isolife` (`id=1527433982`, Sports), `GeoTrAC - Geotrails` (`id=1469056717`, Travel), `OpenTrail (73c461)` (`id=6803203800`, Health & Fitness), `DynaTrail Drivers` (`id=1222818971`, Utilities).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22IsoTrail%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `IsoTrail`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/isotrail.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.7 `RadAnchor` — Subtítulo: `Radiology Study & Retention` (27/30 chars)
- **Ideia do nome:** `Rad` + `Anchor` (fixação de memória por revisão espaçada e fundamentos sólidos).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadAnchor&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 25 títulos difusos devolvidos (apps de música/calendário/estudo devocional indiano): `mySatsang` (`id=6444313821`), `NagmaLive - Lehra & Tabla` (`id=967589706`), `Gujarat Samachar Gujarati News` (`id=623725053`), `Stotra Lahari` (`id=578476402`), `Shubh Panchang: Hindu Calendar` (`id=1253005792`), `Vignanam` (`id=1557728556`), `Nila Tamil Calendar 2027` (`id=1078089869`), `iTanpura Lite` (`id=327862615`), `iSruthi-Tampura Sruthi box` (`id=669394303`), `Hindu Calendar - Panchang` (`id=1187338109`), `Akshar Amrutam` (`id=1480522819`), `NewsOnAir` (`id=1450030867`), `Isha Chants` (`id=1158670101`), `Daily Satsang` (`id=515574404`), `Gujarati Calendar 2027 - New` (`id=1447344402`), `Raag Sadhana: Lehra & Tabla` (`id=1262872518`), `Telugu Calendar 2027: e-Puja` (`id=1344830355`), `Ahnik` (`id=1332408375`), `Swamini Vato Study` (`id=1333957121`), `Deva & Miten’s Gayatri Sangha` (`id=1532051211`), `Satsang Diksha` (`id=1546458348`), `Kripalu Nidhi` (`id=1519473620`), `Lehra Studio Ultimate` (`id=1217673000`), `Hindu Calendar 2027` (`id=1446528559`), `Sadhu Sanga` (`id=1491447403`).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadAnchor%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadAnchor`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radanchor.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.8 `RadTally` — Subtítulo: `Daily Radiology Quiz & Review` (29/30 chars)
- **Ideia do nome:** `Rad` + `Tally` (contagem diária, sequência, pontos e revisão). Evoca a mecânica de hábitos curtos.
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadTally&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 2 títulos difusos devolvidos: `Radyo 2000 90.6` (`id=505793543`, Music), `ExamGOAL` (`id=6670694412`, Education).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadTally%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadTally`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radtally.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.9 `RadPacing` — Subtítulo: `Spaced Radiology Study Path` (27/30 chars) *(Grupo 2)*
- **Ideia do nome:** `Rad` + `Pacing` (ritmo de estudo constante).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadPacing&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 22 títulos difusos devolvidos: `RadonEye` (`id=1491883383`), `EcoQube by Ecosense` (`id=1526962363`), `RadStar Alpha Series` (`id=1434038140`), `OneRADON XP` (`id=6449913979`), `Rad Onc Calc` (`id=1494077153`, Education), `EcoTracker by Ecosense` (`id=1572238248`), `Ecosense – Radon Monitoring` (`id=6753267960`), `RadonEye Pro` (`id=1458690374`), `EcoQube Pro` (`id=6449368684`), `TeraTrak R1` (`id=1500451007`), `Radon Map of Santa Barbara` (`id=416709311`), `Radon Informer` (`id=6736916052`), `BURNLAB` (`id=6446193138`), `RAD-LAB` (`id=1567412980`), `NRPP Radon Measurement Exam` (`id=6760768680`), `RadonSketch` (`id=6751263976`), `IKIER` (`id=6446014359`), `Smart Radon` (`id=1361575838`), `PLATIT AG` (`id=1052272804`), `Radaway ShowerAR` (`id=1556650178`), `ACR Radiology Advocacy Network` (`id=972888396`, Productivity), `RADS Guide` (`id=6757205130`, Medical).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadPacing%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro exato para `RadPacing`, mas apontou a marca existente **`RADPAC`** (Reg. `#2515167`, *American College of Radiology Association*) no setor de radiologia, além de uso comum de *"Radpacing"* em língua alemã no triatlo/ciclismo. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radpacing.com` → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3.10 `RadTrail` — Subtítulo: `Guided Radiology Study Path` (27/30 chars) *(Grupo 2)*
- **Ideia do nome:** `Rad` + `Trail` (direto e memorável, mas com domínio `.com` já ocupado).
- **App Store EUA (`2026-11-29`):** `https://itunes.apple.com/search?term=RadTrail&country=us&entity=software&limit=25` → **Título igual: Não** · **Título contém o nome: Não** · 25 títulos difusos devolvidos (apps ferroviários/transporte urbano): `rideRTC` (`id=909691507`), `RTD MyRide` (`id=1302195466`), `Denver Transit: RTD Bus TImes` (`id=1176578705`), `MARTA — Official` (`id=386648039`), `Interrail Rail Planner` (`id=579547877`), `רכבת ישראל - Israel Railways` (`id=482854019`), `Tri-Rail` (`id=549883638`), `rejsekort` (`id=6469603787`), `Rail Europe - Train Tickets` (`id=993672511`), `Train Ride` (`id=6479373224`), `onTime : MNR - MetroNorth Rail` (`id=381792721`), `SoFloGO` (`id=6503294583`), `Train Simulator Rails Strategy` (`id=1507958556`), `RTD NextRide` (`id=6757501246`), `Vy - train and bus` (`id=439655098`), `KORAIL+` (`id=1000558562`), `SunRail Mobile` (`id=6449265958`), `Rheinbahn App & eezy.nrw` (`id=1583017950`), `MBTA Rail • Commuter Rail` (`id=991877851`), `BD Train Tracking` (`id=6791611007`), `Super Fun Trains - All Aboard` (`id=963739429`), `onTime : Transit` (`id=1154570449`), `Flytoget` (`id=456924023`), `Railstream` (`id=1520484749`), `TrainKothai: Train Tracking BD` (`id=6786984387`).
- **Google Play EUA (`2026-11-29`):** `https://play.google.com/store/search?q=%22RadTrail%22&c=apps&gl=US&hl=en` → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro exato para `RadTrail` nas classes 9/41/42 (registrou-se apenas uso de *"Radster Trail"* por fabricante de bicicletas elétricas, setor distinto). Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com` (`2026-11-29`):** `https://rdap.verisign.com/com/v1/domain/radtrail.com` → **HTTP 200 (domínio já registrado)** — motivo de classificação no Grupo 2.

---

## 4. Candidatos descartados durante a triagem prévia (registro de transparência)

Os nomes abaixo foram testados em `2026-11-29` e **excluídos da lista final** por colisão imediata já visível em fontes públicas:

| Nome testado | Motivo factual do descarte (2026-11-29) | Fonte primária |
| --- | --- | --- |
| `RadStep` | App já existente na App Store EUA (`id=6776268136`). | `https://itunes.apple.com/search?term=RadStep&country=us&entity=software&limit=10` |
| `DosePath` | App já existente na App Store EUA (`id=6772962080`). | `https://itunes.apple.com/search?term=DosePath&country=us&entity=software&limit=10` |
| `RadShift` | App `RadShifts` já existente na categoria *Medical* na App Store EUA (`id=6766889730`). | `https://itunes.apple.com/search?term=RadShift&country=us&entity=software&limit=10` |
| `Collima` | Registro/pedido anterior no USPTO (Serial `90876402`) e produto `collima.ai` em uso. | `https://tsdr.uspto.gov/#caseNumber=90876402&caseSearchType=US_APPLICATION&caseType=DEFAULT&searchType=statusSearch` |
| `RadBench` | Nome já usado por benchmark público de IA em radiologia (Harrison.ai). | Triagem web pública (`2026-11-29`) |
