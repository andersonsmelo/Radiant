# EUA-B2 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — EUA-B2 entrega o glossário medido contra as 40 aulas, o guia de estilo `en-US`, os 10 nomes candidatos com as 4 buscas registradas e o adendo legal (TX SB 2420 judicial, Apple D11 e W-8BEN D3). O avanço de EUA-B4/EUA-A3 e EUA-B5–B8 depende de o dono fechar na Porta P2: **D2** (escolha do nome nos EUA + busca completa por advogado de marcas), **D8** (unidades: SI + SID duplo em polegadas/cm + ponto decimal) e **D11** (com o advogado EUA em D4, se integra `DeclaredAgeRange`/`PermissionKit` para TX/CA na `1.8.0`).
- **Branch e PR:** `eua/b2-glossario-e-nome` — criada a partir de `origin/eua/b1-matriz-conformidade` (`074f1d74`) com `origin/claude/lancamento-eua` (`e6bfbda9`) mesclada no commit base `f4a08a9f` (PRs #100 e #102 permaneciam `OPEN` em `2026-11-29`); PR aberta contra `claude/lancamento-eua` após o push desta branch.
- **Run do Loop:** `run-1795953662484-b5763124` (worktree `../Radiant-eua-b`, escopo restrito exatamente aos 5 arquivos abaixo; fechado na sequência `loop validate` -> `step finish` -> `run close`).

## Feito

- **Alinhamento inicial:** ativado o projeto no Serena e lidas as memórias `core` e `lancamento-eua/estado`; relidas as decisões do dono em `docs/plans/2026-11-29-lancamento-eua.md` (§ 2 e achados da rodada 1 no fim da § 5: D1 sem ARRT/ASRT, D2 outro nome nos EUA, D3 pessoa física, D7 só iOS na 1ª onda, D11 Texas SB 2420 exigível); mantida sessão de leitura no cérebro Loop e aberto run de escrita isolado em `../Radiant-eua-b` sem tocar em `radiant-app/` nem em `docs/adr/`.
- **Entrega A1 — [`docs/content/eua/glossario-pt-en.md`](../../content/eua/glossario-pt-en.md):**
  - Glossário completo em 7 domínios (posicionamento e incidências; física e qualidade de imagem; proteção radiológica e dosimetria; equipamentos, modalidades e informática em imagem; anatomia e marcos anatômicos; fluxo clínico, contrastes e equipe; termos de interface e gamificação extraídos de `radiant-app/src/`, incluindo `vidas → Hearts`, `sequência → Streak`, `liga → Weekly League`, `revisão → Review`, `amostra 30 min → 30-Minute Preview`), com fontes primárias dos EUA verificadas em `2026-11-29` (ASRT, ACR, RadiologyInfo, FDA Radiography/CT/Fluoroscopy/MQSA/Ultrasound, NCRP, AAPM, NIST, OpenStax e livros-texto Bontrager, Merrill's, Bushong, Fauber).
  - Cobertura medida automaticamente por script Python reprodutível registrado no próprio documento sobre todas as **40 unidades** (`content-manifest/rtg-2026/aulas/*.json`): **218/218 termos técnicos recorrentes (≥ 5 ocorrências)** e **35/35 siglas técnicas** cobertos (`0` ausentes).
  - Tabela dedicada com **15 divergências entre referências dos EUA** (ex.: `SID` vs `FFD`, `image receptor` vs `cassette`, `upright` vs `erect`, `lateral` vs `profile`, `supine` vs `dorsal decubitus`, `radiologic technologist` vs `radiographer`, `DXA` vs `DEXA`, `DAP` vs `KAP`), registrando ambas as formas e recomendando uma.
  - Levantamento completo de **unidades e convenções para a Decisão D8** (sem decidir): recomenda SI principal (`mGy`, `mSv`, `MBq`), notação dupla para SID (`40 in (100 cm)`, `72 in (180 cm)`), métrico puro para cortes/anatomia/blindagem e ponto decimal `.` com vírgula de milhar `,`.
- **Entrega A2 — [`docs/content/eua/guia-de-estilo-en-US.md`](../../content/eua/guia-de-estilo-en-US.md):**
  - Regras de ortografia americana (`en-US`) e tabela de armadilhas `en-GB`/calques pt-BR em radiologia (`pediatric`, `esophagus`, `tumor`, `artifact`, `gray`, `lateral`, `upright`, `supine`, `dislocation`, `nonionizing`).
  - Voz em inglês de **Pixel** e de todo o elenco (**Prof. Lia**, **Caio**, **Duda** e pacientes fictícios **Ms. Marta** / **Mr. Jorge**) construída a partir de `radiant-app/docs/CHARACTER_COPY_VOICE.md` e `docs/design/2026-11-13-biblia-de-personagens.md`, com exemplos certos/errados e **alerta explícito contra os dois resíduos legados** de `CHARACTER_COPY_VOICE.md` (*"Lux"* e *"Olá, doutor(a)."*).
  - Tratamento do leitor (2ª pessoa direta `you`, neutro em gênero, ritmo mobile-first), tabela do que **não** se traduz vs o que se converte (`TC → CT`, `RM → MRI`, `MN → NM`, `CAE → AEC`, `CSR → HVL`, `CQ → QC`, `D/E → R/L`, `OAD/OAE/OPD/OPE → RAO/LAO/RPO/LPO`), e guardas editoriais de D1 (zero `ARRT`/`ASRT`), FDA, ROSCA/AB 2863, FTC e VoiceOver.
- **Entrega B — [`docs/store/eua/nomes-candidatos.md`](../../store/eua/nomes-candidatos.md):**
  - **10 candidatos** com subtítulos `en-US` verificados de **24 a 29 caracteres (todos ≤ 30)**, sem `ARRT`, `ASRT` ou marca de terceiro, abrindo com aviso explícito de que a escolha é do dono e a busca completa cabe a advogado de marcas dos EUA (sem conclusão de risco jurídico).
  - Ordenados por critério explícito de ausência de colisão encontrada: **Grupo 1 (8 nomes sem colisão encontrada e `.com` não registrado no RDAP Verisign):** `RadCadence`, `RadCairn`, `RadHone`, `RadGrasp`, `RadCues`, `IsoTrail`, `RadAnchor`, `RadTally`; **Grupo 2 (2 nomes com sinal lateral documentado):** `RadPacing` (proximidade de prefixo com `RADPAC` #2515167 do ACR em índice público; `.com` sem registro) e `RadTrail` (`radtrail.com` já registrado — HTTP 200).
  - Todas as 4 buscas registradas com URL primária e data `2026-11-29` para cada candidato (iTunes Search API US, Google Play US `gl=US`, triagem USPTO Classes 9/41/42 com marcação explícita de `não verificado` para o motor interativo `tmsearch.uspto.gov` / *common law*, e Verisign `.com` RDAP), além da tabela de 5 nomes descartados na triagem prévia (`RadStep`, `DosePath`, `RadShift`, `Collima`, `RadBench`).
- **Entrega C — Adendo em [`docs/legal/eua/matriz-de-conformidade.md`](../../legal/eua/matriz-de-conformidade.md):**
  - **Texas SB 2420:** estado processual atualizado com as fontes judiciais primárias verificadas em `2026-11-29` — decisão de *stay* do 5º Circuito de `2026-06-04` (*Students Engaged in Advancing Texas v. Paxton*, No. `25-51073`, PDF publicado em `ca5.uscourts.gov`, HTTP 200) e negativa da Suprema Corte de `2026-07-06` (Docket No. `25A1389` em `supremecourt.gov`, HTTP 200), além da checagem pós-outubro de 2026 (sustentação oral em `2026-08-04`; sem opinião publicada de mérito até `2026-11-29`, docket PACER marcado como `não verificado`).
  - **Linha D11 (Apple):** exigências atuais da Apple ao desenvolvedor (`DeclaredAgeRange`, `AgeRangeService`, entitlement `com.apple.developer.declared-age-range`, `PermissionKit`, `AskCenter`, `StoreKit AppStore`, `App Store Server Notifications`, classificação etária e prazos da Apple Developer News) documentadas exclusivamente com páginas `developer.apple.com` verificadas HTTP 200 em `2026-11-29`.
  - **Decisão D3 (pessoa física):** seção 1, linha fiscal da seção 2.9, seção 4 e seção 5 ajustadas para **`IRS Form W-8BEN`** como caminho ativo da 1ª onda (sem tratado fiscal Brasil–EUA, Parte II em branco; `W-8BEN-E` mantido apenas como nota caso haja conversão futura para PJ).

## Arquivos alterados

- `docs/content/eua/glossario-pt-en.md` (criado)
- `docs/content/eua/guia-de-estilo-en-US.md` (criado)
- `docs/store/eua/nomes-candidatos.md` (criado)
- `docs/legal/eua/matriz-de-conformidade.md` (editado — adendo EUA-B2)
- `docs/handoff/lancamento-eua/EUA-B2-retorno.md` (criado)

## Documentação atualizada

- Apenas os cinco arquivos acima, respeitando rigorosamente os limites da task (sem tocar em `radiant-app/`, `docs/adr/`, `docs/STATUS.md`, `docs/FILA.md`, consoles, domínios ou marcas).

## Verificação (comando e resultado, com números)

- **Cobertura do glossário (script registrado em `docs/content/eua/glossario-pt-en.md` § 4):** `40` unidades analisadas (`content-manifest/rtg-2026/aulas/*.json`), **`218/218` termos técnicos recorrentes (≥ 5 ocorrências)** e **`35/35` siglas técnicas** cobertos (`MISSING TERMS: []`, `MISSING ACRONYMS: []`).
- **Verificação dos 10 subtítulos e caminhos locais:** script Python validou os `10/10` subtítulos em `docs/store/eua/nomes-candidatos.md` com comprimentos entre `24` e `29` caracteres (`todos ≤ 30`), `0` ocorrências de `ARRT`/`ASRT` nos nomes/subtítulos e `0` caminhos absolutos locais de máquina nos documentos entregues.
- **Buscas diretas de fontes primárias (`2026-11-29`):**
  - Judiciais: `ca5.uscourts.gov/.../25-51073-CV0.pdf` (HTTP 200), `supremecourt.gov/.../25a1389.html` (HTTP 200, texto lido verbatim), `25-51073-CV1.pdf` (HTTP 404).
  - Apple (`developer.apple.com`): todas as 9 páginas citadas na linha D11 retornaram HTTP 200 em `2026-11-29` (URL `/permissionkit/significantchange` retornou 404 e foi excluída).
  - Nomes candidatos (10 candidatos × 4 fontes): iTunes US API (`10/10` com `resultCount: 0`), Google Play US `gl=US` (`10/10` com `quoted_pkgs=0`), Verisign `.com` RDAP (`9/10` HTTP 404 não registrados; `radtrail.com` HTTP 200 registrado), triagem web USPTO (`0` registros exatos encontrados; `RADPAC` #2515167 registrado como sinal lateral em `RadPacing`).
  - Referências EUA de radiologia (ASRT, ACR, RadiologyInfo, FDA Radiography/CT/Fluoroscopy/MQSA/Ultrasound, NCRP, AAPM, NIST, OpenStax): todas retornaram HTTP 200 em `2026-11-29`.
- **Contrato de documentação (Node `v20.20.2`):** `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **Validação completa do Loop (`loop validate --run run-1795953662484-b5763124`, 15 validadores configurados) e fechamento (`step finish` -> `run close`):** executados imediatamente antes do commit e reportados com os tempos e contagens na PR e na resposta final.

## Problemas encontrados

- **Resíduos legados em `radiant-app/docs/CHARACTER_COPY_VOICE.md`:** o arquivo ainda menciona *"Lux"* (nome antigo do mascote, substituído por **Pixel** em produção) e *"Olá, doutor(a)."* (inadequado para estudantes/tecnólogos em radiologia). Documentado como alerta crítico na seção 1 de `docs/content/eua/guia-de-estilo-en-US.md` (não editado em `radiant-app/` por limite de escopo da task).
- **URLs descartadas durante a checagem HTTP:** `developer.apple.com/documentation/permissionkit/significantchange`, `fda.gov/radiation-emitting-products/medical-imaging`, `fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging` e `ca5.uscourts.gov/.../25-51073-CV1.pdf` retornaram HTTP 404 e não foram citadas como fontes ativas.

## Desvios do pedido e por quê

- A branch `eua/b2-glossario-e-nome` saiu de `origin/eua/b1-matriz-conformidade` (`074f1d74`) com `origin/claude/lancamento-eua` (`e6bfbda9`) mesclada (`f4a08a9f`), em vez de `origin/main`, porque as PRs #100 e #102 seguiam `OPEN` em `2026-11-29` — exatamente conforme a regra condicional do prompt.
- Nenhum outro desvio.

## Não feito ou não verificado

- **Busca exaustiva no banco interativo `tmsearch.uspto.gov` / TSDR (incluindo buscas fonéticas, classes correlatas e direitos *common law* estaduais)** para os 10 nomes candidatos: **`não verificado`** (sem acesso autenticado ao motor completo; papel do advogado de marcas dos EUA).
- **Disponibilidade efetiva no ato de compra / eventual preço *premium* dos 9 domínios `.com` com HTTP 404 no RDAP Verisign:** não verificado em registrador e nenhum domínio foi registrado.
- **Conferência visual autenticada na vitrine do Google Play EUA em dispositivo/console:** apenas busca pública HTML com `gl=US` foi executada (Android está fora da 1ª onda por D7).
- **Docket PACER ao vivo do 5º Circuito após outubro de 2026** (além da verificação das opiniões publicadas em `ca5.uscourts.gov`) e **permalinks individuais `?id=` de comunicados específicos da Apple Developer News:** marcados como **`não verificado`**.
- **Alíquota exata de retenção na fonte dos EUA (0% vs 30%)** pela Apple (Schedule 2) sobre assinaturas pagas a **pessoa física** no Brasil com `W-8BEN` válido sem tratado fiscal: permanece **`não verificado`** em fonte primária (papel do contador EUA/BR).
- **Nenhuma ação externa executada** (sem publicação, sem console, sem registro de domínio ou marca, sem e-mail, sem alteração de `STATUS.md` ou `FILA.md`).

## Decisões que esperam o dono

- **D2 (Porta P2):** escolher 1 nome (ou top 2–3 finalistas) em [`docs/store/eua/nomes-candidatos.md`](../../store/eua/nomes-candidatos.md) e enviar para **busca completa de anterioridade por advogado de marcas dos EUA** antes de registrar marca, domínio ou publicar.
- **D8 (Porta P2):** aprovar ou ajustar a recomendação de unidades em [`docs/content/eua/glossario-pt-en.md`](../../content/eua/glossario-pt-en.md) § 2 (SI principal para dose/atividade; notação dupla `40 in (100 cm)` / `72 in (180 cm)` para SID; métrico para cortes/anatomia; ponto decimal `.` e vírgula de milhar `,`).
- **D11 (com D4 — advogado dos EUA):** com base na decisão do 5º Circuito (`2026-06-04`), na negativa da Suprema Corte (`2026-07-06`) e nas APIs atuais da Apple (`DeclaredAgeRange`, `PermissionKit`, `App Store Server Notifications`), decidir se a `1.8.0` precisa de implementação nativa de sinais de idade antes do lançamento nos EUA (TX em vigor; CA em `2027-01-01`).
- **D3 / D6 (contador EUA–BR):** confirmar no App Store Connect a validade do `IRS Form W-8BEN` de pessoa física (Parte II em branco) e a alíquota efetiva de retenção/IRPF antes de fechar o preço em dólar.

## O que a próxima task precisa saber

- **EUA-A3 (tradução de interface) e EUA-B5–B8 (tradução do currículo):** usar [`docs/content/eua/glossario-pt-en.md`](../../content/eua/glossario-pt-en.md) e [`docs/content/eua/guia-de-estilo-en-US.md`](../../content/eua/guia-de-estilo-en-US.md) como contrato único; aplicar a convenção de siglas que mudam (`TC → CT`, `RM → MRI`, `MN → NM`, `CAE → AEC`, `CSR → HVL`, `CQ → QC`, `D/E → R/L`, `OAD/OAE/OPD/OPE → RAO/LAO/RPO/LPO`), nunca usar `"Lux"` nem `"doctor"`, chamar a amostra de 30 min de `30-Minute Preview` (nunca `"Free Trial"`), manter o nome do app nos EUA parametrizado até a D2 fechar, e aguardar confirmação de D8 para congelar a notação de SID.
- **EUA-B3 (documentos legais en-US):** refletir **D3 = pessoa física** como vendedora/controladora, **D2 = novo nome nos EUA** (com placeholder até P2), **D7 = iOS na 1ª onda**, zero menção a `ARRT`/`ASRT` (D1), e manter a política/termos alinhados com `matriz-de-conformidade.md` atualizada.
- **EUA-B4 (textos de loja en-US):** usar o subtítulo (≤ 30 chars) e o nome escolhidos pelo dono na Porta P2; seguir estritamente as guardas da seção 7 do guia de estilo (zero `ARRT`/`ASRT`, disclaimer educacional FDA-safe, todos os benefícios da assinatura incluindo as 3 decorações exclusivas do Pixel, links de Privacidade e Termos/EULA na descrição iOS).
- **EUA-A2 / Faixa A (eventual task de idade):** se D11 concluir pela obrigatoriedade de `DeclaredAgeRange`/`PermissionKit`, será necessário adicionar o entitlement `com.apple.developer.declared-age-range`, módulo nativo iOS expondo `AgeRangeService` (e `AskCenter`, se aplicável) e avaliar o impacto da arquitetura sem servidor em `App Store Server Notifications`.
