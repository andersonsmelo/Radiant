# Nomes Candidatos para o App nos EUA — Decisão D2 (Porta P2)

> **Avisos obrigatórios:**
> 1. **A escolha do nome é exclusiva do dono** (Decisão **D2** de [`docs/plans/2026-11-29-lancamento-eua.md`](../../plans/2026-11-29-lancamento-eua.md), Porta P2).
> 2. **Este documento não constitui parecer jurídico e não conclui sobre risco de infração ou registrabilidade de marca.** A busca completa de anterioridade — incluindo busca fonética, classes correlatas, direitos *common law* estaduais e exame completo no banco oficial do USPTO — **é responsabilidade exclusiva de um advogado de marcas licenciado nos Estados Unidos** antes de registrar marca, comprar domínio ou publicar o app.
> 3. **Regra D1 respeitada:** nenhum candidato nem subtítulo utiliza `ARRT`, `ASRT`, `ACR`, `RSNA` ou qualquer marca registrada de terceiro.

---

## 1. Critério de ordenação e metodologia das quatro buscas (2026-11-29)

Todos os **10 candidatos** (cada um com subtítulo de **até 30 caracteres** para o limite do App Store Connect) foram verificados em **2026-11-29** nas quatro fontes abaixo:

1. **App Store dos EUA (API pública oficial da Apple):** consulta direta `GET https://itunes.apple.com/search?term=<Nome>&country=us&entity=software&limit=10` (HTTP 200 em `2026-11-29`). Registra contagem total de apps retornados e existência de colisão exata ou parcial no título.
2. **Google Play dos EUA (busca pública com `gl=US`):** consulta direta `GET https://play.google.com/store/search?q=%22<Nome>%22&c=apps&gl=US&hl=en` (HTTP 200 em `2026-11-29`). Registra se houve pacote ou título exato retornado na vitrine pública US (nota: a vitrine web sem sessão autenticada no Play Console é triagem inicial; conferência visual em aparelho/console dos EUA permanece recomendada antes de Android entrar em onda futura).
3. **USPTO (Classes 9 — software, 41 — educação, 42 — tecnologia/SaaS):** triagem pública em índices web de registros/pedidos federais para cada termo em `2026-11-29`, apontando explicitamente o portal primário `https://tmsearch.uspto.gov/`. Como não houve acesso automatizado autenticado ao motor interativo completo do USPTO nem busca *common law* estadual, a **busca exaustiva no `tmsearch.uspto.gov` / TSDR e em *common law* consta explicitamente como `não verificado`** em todos os candidatos — papel do advogado de marcas dos EUA.
4. **Domínio `.com` (Verisign RDAP oficial):** consulta direta `GET https://rdap.verisign.com/com/v1/domain/<nome>.com` em `2026-11-29`. HTTP `404` indica que o domínio **não consta como registrado** no registro `.com` da Verisign nessa data; HTTP `200` indica domínio **já registrado**. Disponibilidade efetiva para compra e eventual preço *premium/reserved* só se confirmam em registrador credenciado (nada foi registrado nesta task).

### Critério de ordenação

Os candidatos estão ordenados estritamente por **ausência de colisão encontrada**, sem atribuir nota de risco jurídico:

- **Grupo 1 (posições 1 a 8):** `0` apps encontrados na API pública da App Store EUA (`results=0`), `0` correspondências exatas na busca Google Play US (`quoted_pkgs=0`), `0` registros exatos nem sinais fonéticos próximos em radiologia localizados na triagem pública do USPTO, e domínio `.com` **não registrado** no RDAP Verisign (`HTTP 404`). Dentro do Grupo 1, a ordem reflete clareza de pronúncia em inglês americano e conexão direta com estudo de radiologia.
- **Grupo 2 (posições 9 e 10):** `0` apps exatos nas duas lojas, mas com **1 sinal lateral registrado** para avaliação do dono e do advogado de marcas (em `RadPacing`, proximidade de prefixo com `RADPAC` do ACR em índice público; em `RadTrail`, domínio `radtrail.com` já registrado no RDAP Verisign).

---

## 2. Tabela resumo (10 candidatos)

| # | Grupo | Nome candidato | Subtítulo (`en-US`) | Chars | App Store EUA (iTunes API) | Google Play EUA (`gl=US`) | USPTO Classes 9 / 41 / 42 | Domínio `.com` (Verisign RDAP) | Data |
| --- | --- | --- | --- | :---: | --- | --- | --- | --- | --- |
| 1 | **1** | **RadCadence** | `Radiology Study & Review` | 24 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radcadence.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 2 | **1** | **RadCairn** | `Guided Radiology Study Trail` | 28 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radcairn.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 3 | **1** | **RadHone** | `Radiography Skills & Practice` | 29 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radhone.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 4 | **1** | **RadGrasp** | `Radiology Concepts & Practice` | 29 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radgrasp.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 5 | **1** | **RadCues** | `Radiologic Tech Study Guide` | 27 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radcues.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 6 | **1** | **IsoTrail** | `Radiology Study & Positioning` | 29 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `isotrail.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 7 | **1** | **RadAnchor** | `Radiology Study & Retention` | 27 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radanchor.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 8 | **1** | **RadTally** | `Daily Radiology Quiz & Review` | 29 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` achados em índice web; busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radtally.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 9 | **2** | **RadPacing** | `Spaced Radiology Study Path` | 27 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` exatos em índice web; sinal próximo no setor: `RADPAC` (Reg. `#2515167`, ACR Association); busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radpacing.com` — **HTTP 404** (não registrado) | 2026-11-29 |
| 10 | **2** | **RadTrail** | `Guided Radiology Study Path` | 27 | `0` resultados (`0` colisões) | `0` exatos (`quoted_pkgs=0`) | `0` exatos em índice web (há linha `Radster Trail` em bicicletas elétricas, setor distinto); busca exaustiva `tmsearch.uspto.gov`: `não verificado` | `radtrail.com` — **HTTP 200 (REGISTRADO)** | 2026-11-29 |

---

## 3. Registro detalhado das quatro buscas por candidato (2026-11-29)

### 1. `RadCadence` — Subtítulo: `Radiology Study & Review` (24/30 chars)
- **Ideia do nome:** une `Rad` (radiologia) + `Cadence` (ritmo diário de estudo e revisão espaçada).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadCadence&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadCadence%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCadence`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radcadence.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 2. `RadCairn` — Subtítulo: `Guided Radiology Study Trail` (28/30 chars)
- **Ideia do nome:** `Rad` + `Cairn` (marco de pedras que guia quem percorre uma trilha — alinha-se diretamente ao mapa de trilha e marcos do app).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadCairn&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadCairn%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCairn`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radcairn.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 3. `RadHone` — Subtítulo: `Radiography Skills & Practice` (29/30 chars)
- **Ideia do nome:** `Rad` + `Hone` (afiar/aprimorar uma habilidade prática com repetição curta). Curto (7 letras), fácil de pronunciar nos EUA.
- **App Store EUA:** `https://itunes.apple.com/search?term=RadHone&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadHone%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadHone`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radhone.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 4. `RadGrasp` — Subtítulo: `Radiology Concepts & Practice` (29/30 chars)
- **Ideia do nome:** `Rad` + `Grasp` (dominar/compreender conceitos difíceis — física, posicionamento e proteção).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadGrasp&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadGrasp%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadGrasp`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radgrasp.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 5. `RadCues` — Subtítulo: `Radiologic Tech Study Guide` (27/30 chars)
- **Ideia do nome:** `Rad` + `Cues` (pistas visuais, marcos anatômicos e lembretes rápidos de posicionamento e proteção).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadCues&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadCues%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadCues`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radcues.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 6. `IsoTrail` — Subtítulo: `Radiology Study & Positioning` (29/30 chars)
- **Ideia do nome:** `Iso` (de *isocenter* / *isotope*, termos nativos de radiologia e radioterapia) + `Trail` (trilha guiada). Única opção do conjunto sem o prefixo `Rad-`, diferenciando-se em listas de busca saturadas por "Rad*".
- **App Store EUA:** `https://itunes.apple.com/search?term=IsoTrail&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22IsoTrail%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `IsoTrail`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/isotrail.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 7. `RadAnchor` — Subtítulo: `Radiology Study & Retention` (27/30 chars)
- **Ideia do nome:** `Rad` + `Anchor` (fixação de memória por revisão espaçada e fundamentos sólidos).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadAnchor&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadAnchor%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadAnchor`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radanchor.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 8. `RadTally` — Subtítulo: `Daily Radiology Quiz & Review` (29/30 chars)
- **Ideia do nome:** `Rad` + `Tally` (contagem diária, sequência, pontos e revisão). Evoca a mecânica de hábitos curtos.
- **App Store EUA:** `https://itunes.apple.com/search?term=RadTally&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadTally%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro ou pedido federal exato para `RadTally`. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radtally.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 9. `RadPacing` — Subtítulo: `Spaced Radiology Study Path` (27/30 chars) *(Grupo 2)*
- **Ideia do nome:** `Rad` + `Pacing` (ritmo de estudo constante).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadPacing&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadPacing%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro exato para `RadPacing`, mas apontou a marca existente **`RADPAC`** (Reg. `#2515167`, *American College of Radiology Association*) no setor de radiologia, além de uso comum de *"Radpacing"* em língua alemã no triatlo/ciclismo. Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radpacing.com` (acesso `2026-11-29`) → **HTTP 404** (sem registro ativo no RDAP Verisign).

### 10. `RadTrail` — Subtítulo: `Guided Radiology Study Path` (27/30 chars) *(Grupo 2)*
- **Ideia do nome:** `Rad` + `Trail` (direto e memorável, mas com domínio `.com` já ocupado).
- **App Store EUA:** `https://itunes.apple.com/search?term=RadTrail&country=us&entity=software&limit=10` (acesso `2026-11-29`) → `resultCount: 0`.
- **Google Play EUA:** `https://play.google.com/store/search?q=%22RadTrail%22&c=apps&gl=US&hl=en` (acesso `2026-11-29`) → `0` pacotes exatos (`quoted_pkgs=0`).
- **USPTO (Classes 9, 41 e 42):** triagem web em `2026-11-29` não localizou registro exato para `RadTrail` nas classes 9/41/42 (registrou-se apenas uso de *"Radster Trail"* por fabricante de bicicletas elétricas, setor distinto). Portal primário: `https://tmsearch.uspto.gov/` (busca exaustiva interativa e *common law*: **`não verificado`**).
- **Domínio `.com`:** `https://rdap.verisign.com/com/v1/domain/radtrail.com` (acesso `2026-11-29`) → **HTTP 200 (domínio já registrado)** — motivo de classificação no Grupo 2.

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
