# EUA-B1 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — EUA-B1 entrega a matriz e a checagem de marca prontas para a Porta P1, mas avançar para EUA-B2/EUA-B3/EUA-B4 depende de o dono fechar D1, D2 (com advogado de marcas dos EUA), D3, D7 e D9, e validar com advogado dos EUA a obrigação imediata de TX SB 2420 / CA AB 1043.
- **Branch e PR:** `eua/b1-matriz-conformidade` (saída de `origin/claude/lancamento-eua` em `e21c355c`, pois a PR #100 permanecia `OPEN` em 2026-11-29; PR aberta após o push desta branch).
- **Run do Loop:** `run-1795952069936-e9625e40` (worktree `../Radiant-eua-b`, escopo restrito aos dois arquivos abaixo; fechado com `loop validate` -> `step finish` -> `run close`).

## Feito

- Criada a worktree isolada `../Radiant-eua-b` na branch `eua/b1-matriz-conformidade` a partir de `origin/claude/lancamento-eua` (`e21c355c`, com `--no-track`), provisionada com `npm ci` em Node `v20.20.2` (`radiant-app` e `radiant-api`) e cópia dos 4 subprodutos locais de extração (`pages.json`/`excerpts.json`) exigidos pelo validador `content-foundation`, sem tocar no checkout principal nem em `docs/evidence/2026-11-29-lancamento-eua/` ou `docs/adr/`.
- Auditado o código-fonte atual (`radiant-app/app.json`, `eas.json`, `package.json`, `src/config.ts`, `src/config/legal.ts`, `src/features/telemetry/*`, `src/features/conversion/ConversionService.ts`, `src/features/subscription/screens/SubscriptionScreen.tsx`, `src/features/settings/screens/ImageCreditsScreen.tsx`, `src/services/RatingPromptService.ts`, `modules/radiant-gamecenter/ios/RadiantGameCenterModule.swift`, `assets/sounds/README.md`, `content-manifest/rtg-2026/figuras.json`, `imagens.json` e `aulas/*.json`) contra `docs/legal/CONTRATO_TELEMETRIA.md`, `docs/legal/politica-de-privacidade.md`, `docs/store/DATA_SAFETY_E_CLASSIFICACAO.md` e `docs/adr/ADR-2026-11-19-figuras-por-tipo.md`.
- Entregue [`docs/legal/eua/matriz-de-conformidade.md`](../../legal/eua/matriz-de-conformidade.md), cobrindo todos os 9 blocos exigidos com fontes primárias verificadas em `2026-11-29` (e marcação explícita de `não verificado` onde não houve confirmação primária direta):
  - **Crianças e idade:** COPPA e emendas da COPPA Rule (prazo geral 2026-04-22); leis estaduais de verificação de idade em loja — Texas SB 2420 (liminar suspensa pelo 5º Circuito, em vigor), Utah SB 142 / HB 498 (prazo 2027-05-06), Louisiana HB 570 / HB 977 (prazo 2027-07-01) e Califórnia AB 1043 (vigência 2027-01-01); APIs da Apple (`DeclaredAgeRange`, `PermissionKit`) e do Google (`Play Age Signals API`); classificação etária na App Store (`4+`/`9+`/`13+`/`16+`/`18+`, impacto de `Medical or Treatment Information` e revisão do Game Center) e IARC no Google Play.
  - **Privacidade:** CCPA/CPRA (limiar de receita atualizado pela CPPA para US$ 26.625.000 em 2025/2026), CalOPPA (sem piso; exigência de cláusula Do Not Track), outras leis estaduais (ex.: Texas TDPSA e isenção SBA), leis de dados de saúde do consumidor (Washington MHMDA `RCW 19.373` e Nevada SB 370 `NRS Ch. 603A`), FTC Seção 5 (`15 U.S.C. § 45`) e auditoria ponto a ponto de "Dados não coletados" no código e em `CONTRATO_TELEMETRIA.md`.
  - **Assinatura:** ROSCA (`15 U.S.C. §§ 8401–8405`), anulação (*vacatur*) da regra de opção negativa da FTC (`16 CFR Part 425`) pelo 8º Circuito em 2025-07-08 (*Custom Communications, Inc. v. FTC*), Califórnia ARL emendada pela AB 2863 (vigente desde 2025-07-01), Diretriz 3.1.2 da Apple e Política de Assinaturas do Google Play.
  - **Saúde:** critério da FDA para software educacional (*Non-Device*, Apêndice A) e HIPAA (`45 CFR § 164.514`, Safe Harbor 18 identificadores) aplicado às 21 imagens reais de `imagens.json` (incluindo as 5 do acervo clínico próprio anonimizadas em 2026-11-22).
  - **Publicidade e marcas de terceiros:** FTC Endorsement Guides (`16 CFR Part 255`) e Consumer Reviews Rule (`16 CFR Part 465`, vigente desde 2024-10-21), auditando `RatingPromptService.ts`; Lanham Act e políticas de `ARRT` e `ASRT` (*nominative fair use*).
  - **Acessibilidade:** ADA Título III e benchmark WCAG 2.1 Nível AA (codificado no Título II pelo DOJ) cruzado com `ACCESSIBILITY_QA_V1.md` e as lacunas medidas em `STATUS.md`.
  - **Propriedade intelectual:** validade territorial nos EUA das 459 fontes editoriais (`17 U.S.C. § 102(b)` + `validate-no-verbatim.mjs`), 48 figuras (`figuras.json`), 21 imagens reais (`imagens.json`), 11 sons (6 Kenney CC0 + 5 autorais), fonte `Sora` (**SIL OFL 1.1**, exigindo inclusão do aviso de copyright e texto da licença na distribuição) e ícones; DMCA (`17 U.S.C. § 512`, sem exigência de agente registrado enquanto não houver UGC).
  - **Marca:** registro estritamente factual (sem conclusão jurídica de risco) das consultas sobre "Radiant" e "RadiAnt" no USPTO (Serial `79236586` de `RADIANT DICOM VIEWER`/Medixant abandonado em 2019-07-01; existência de `Epic Radiant` RIS da Epic Systems) e nas lojas dos EUA (consulta direta à API pública iTunes US encontrando `Radiant`, `Radiant: Speaking Challenges` em Education, `Radiant Radiology Patient` em Medical e `Radiant: AI Photo&Video Editor`; ausência de app `RadiAnt DICOM Viewer` nas duas lojas).
  - **Impostos e exportação:** W-8BEN vs W-8BEN-E (vinculado à D3), ausência confirmada de tratado de bitributação Brasil–EUA no IRS, recolhimento de *US sales tax* por Apple e Google como *Marketplace Facilitators*, e criptografia isenta sob EAR `15 CFR § 740.17` (`ITSAppUsesNonExemptEncryption: false` já declarado em `app.json`).
  - **Aviso e fechamento:** aviso explícito na abertura de que o documento não é parecer jurídico e lista curta final do que exige advogado dos EUA e contador EUA/BR.

## Arquivos alterados

- `docs/legal/eua/matriz-de-conformidade.md` (criado)
- `docs/handoff/lancamento-eua/EUA-B1-retorno.md` (criado)

## Documentação atualizada

- Apenas os dois arquivos acima, respeitando os limites da task (sem edição em `docs/STATUS.md`, `docs/FILA.md`, `docs/legal/politica-de-privacidade.md`, `docs/legal/pagina-de-suporte.md`, `docs/evidence/2026-11-29-lancamento-eua/` ou `docs/adr/`).

## Verificação (comando e resultado, com números)

- Auditoria de código e licenças na worktree `../Radiant-eua-b` (`e21c355c`): 48 entradas em `content-manifest/rtg-2026/figuras.json` (22 próprias, 18 CC BY 4.0, 4 Domínio público, 1 CC BY 2.5, 3 ISC), 21 entradas em `content-manifest/rtg-2026/imagens.json` (7 CC0 1.0, 1 Domínio público, 1 CC BY 3.0, 1 CC BY 2.0, 11 CC BY 4.0 sendo 5 do acervo próprio), 459 referências em 40 arquivos `aulas/*.json`, 11 arquivos de som (6 CC0 + 5 autorais), 0 ocorrências de `ARRT` no código/conteúdo, 0 chamadas a `getExpoPushTokenAsync`/`getDevicePushTokenAsync`, 0 chamadas de produção a `registerProductAnalyticsAdapter`, e `GKLocalPlayer.local.gamePlayerID` escopado em `RadiantGameCenterModule.swift`.
- Consulta direta à API pública da App Store EUA (`https://itunes.apple.com/search?term=Radiant&country=us&entity=software&limit=15` e variantes `Radiant radiology` / `RadiAnt DICOM`): HTTP 200, 14 resultados para `Radiant` (incluindo `id=335989815`, `id=6751936053`, `id=6450561634`, `id=1570650665`), 0 apps `RadiAnt DICOM Viewer`.
- Verificação HTTP direta das URLs primárias citadas na matriz: todas as URLs federais/Apple/Google/licenças usadas retornaram HTTP 200 (exceções de bloqueio automatizado `403`/`URLError` em portais legislativos estaduais e `hhs.gov` anotadas na própria linha; URLs com 404 foram descartadas ou marcadas `não verificado`).
- Validação completa do Loop (`loop validate --run run-1795952069936-e9625e40`, 15 validadores configurados) e fechamento (`step finish` -> `run close`): executados na sequência imediatamente anterior ao commit e reportados com os números completos na PR e na resposta final.

## Problemas encontrados

- **Inconsistência na tela de assinatura (`SubscriptionScreen.tsx`):** a tela hoje apresenta apenas "vidas ilimitadas", mas desde a 1.6 a assinatura também desbloqueia 3 decorações exclusivas do perfil (`textos-loja-pt-BR.md` e `catalog.test.ts`). Relevante para FTC § 5 e Apple 3.1.2(c); deve ser corrigido na localização da EUA-A2/EUA-B3.
- **Defasagens documentais encontradas (não editadas por limite de escopo da B1):** `docs/legal/CONTRATO_TELEMETRIA.md` (de 2026-09-23) ainda não documenta Game Center (1.6) nem `ConversionService` local (1.6); `docs/legal/politica-de-privacidade.md` ainda cita as trilhas antigas "Fundamentos, Tórax, Abdome" na seção 3.1.
- **Condição 2 da SIL OFL 1.1 (`@expo-google-fonts/sora`):** a licença da fonte exige que a cópia distribuída com o software inclua o aviso de copyright e o texto da OFL 1.1; hoje o app não exibe esses avisos em tela de licenças.
- **Colisões nominais reais na App Store EUA e no ecossistema de radiologia:** além do `RadiAnt DICOM Viewer` (Medixant) e de `Epic Radiant` (RIS hospitalar da Epic Systems), existem na App Store EUA `Radiant` (Games), `Radiant: Speaking Challenges` (Education) e `Radiant Radiology Patient` (Medical).

## Desvios do pedido e por quê

- A branch saiu de `origin/claude/lancamento-eua` (`e21c355c`, com `--no-track`) em vez de `origin/main` porque `gh pr view 100` confirmou a PR #100 em estado `OPEN` (`mergedAt: null`), exatamente conforme a instrução condicional do prompt.
- Nenhum outro desvio.

## Não feito ou não verificado

- **Busca exaustiva no banco interativo do USPTO (`tmsearch.uspto.gov`) e busca de marcas *common law* nos EUA:** `não verificado` nesta sessão (incluindo o número exato de registro/série USPTO de `Radiant` da Epic Systems e eventuais depósitos recentes além do Serial `79236586` abandonado da Medixant). Exige advogado de marcas dos EUA.
- **Vitrine Google Play EUA ao vivo para 3 apps listados em índices web (`au.com.zedtechnologies.radiant.patient`, `co.iron.vppjf`, `co.lazarus.oxqji`):** requisições diretas com `gl=US` retornaram HTTP 404; disponibilidade efetiva nos EUA marcada como `não verificado`.
- **Texto oficial da HB 977 (2026) no portal `legis.la.gov` e página dedicada de política de marca em `asrt.org`:** marcados como `não verificado` por falha de acesso direto/404.
- **Questionário vivo do App Store Connect (Game Center em App Privacy Details e classificação `13+` vs `16+` com as 40 unidades e 21 imagens da 1.7):** `não verificado` (console externo fora do escopo da B1; conferir na EUA-B10).
- **Alíquota exata de retenção na fonte dos EUA (0% vs 30%) aplicada por Apple (Schedule 2) e Google Play sobre assinaturas de usuários nos EUA pagas a desenvolvedor brasileiro com W-8BEN/W-8BEN-E válido (sem tratado fiscal Brasil–EUA):** `não verificado` em fonte primária; exige contador/tributarista EUA–BR.
- **Nenhuma ação externa executada** (sem edição de política/suporte, sem publicação, sem mexer em consoles, sem e-mail).

## Decisões que esperam o dono

- **D1 (Porta P1):** confirmar não prometer preparo para o exame ARRT nem usar `ARRT`/`ASRT` em nome, subtítulo, keywords ou descrição da 1ª versão.
- **D2 (Porta P1):** contratar advogado de marcas dos EUA para busca completa USPTO/*common law* cobrindo `RadiAnt` (Medixant), `Epic Radiant` (Epic Systems) e os apps `Radiant` na App Store EUA (`Radiant Radiology Patient`, `Radiant: Speaking Challenges`), e decidir entre manter `Radiant + subtítulo distintivo` ou adotar outro nome nos EUA.
- **D3 (antes de EUA-B3/EUA-B10):** decidir se converte as contas de loja para empresa antes do lançamento nos EUA (define **W-8BEN-E** vs **W-8BEN** e o nome do controlador/vendedor nos documentos legais).
- **D4 (Porta P1 / Porta P3):** contratar revisão por advogado dos EUA para: (1) obrigatoriedade imediata de `DeclaredAgeRange`/`PermissionKit` sob **Texas SB 2420** e **Califórnia AB 1043** (`2027-01-01`); (2) Política de Privacidade en-US, Termos de Uso en-US e tela de assinatura (ROSCA, CA ARL AB 2863, CalOPPA, FTC § 5, WA MHMDA/NV SB 370); (3) base documental/consentimento das 5 imagens clínicas próprias anonimizadas em CC BY 4.0.
- **Tributação (antes de D6):** consultar contador EUA–BR sobre a retenção efetiva sem tratado fiscal Brasil–EUA antes de fechar o preço em dólar.
- **D7 e D9:** confirmar lançamento inicial só iOS (D7) e e-mail público próprio do produto em inglês (D9).

## O que a próxima task precisa saber

- **EUA-A2 (camada de idiomas e assinatura):** ao localizar `SubscriptionScreen.tsx`, listar **todos os benefícios** da assinatura (vidas ilimitadas + 3 decorações exclusivas), manter o preço total cobrado (principalmente anual) mais proeminente que a equivalência mensal, deixar o aviso de renovação automática e cancelamento próximo ao botão de compra, e prever URLs localizadas em `radiant-app/src/config/legal.ts` (sem hardcode de "Ajustes do iOS" caso haja caminho Android futuro). Aguardar decisão da P1 sobre eventual integração de `DeclaredAgeRange` (iOS) para TX/CA.
- **EUA-A3 e EUA-B7a (interface e créditos):** localizar `ImageCreditsScreen.tsx` + `alt`/`modification` das 21 imagens e 48 figuras; adicionar seção de licenças abertas com copyright + texto da **SIL OFL 1.1** (fonte `Sora`) e licenças **ISC** (Lucide) / **MIT** (vendor `anatomy`, se aplicável); incluir disclaimer educacional curto em inglês em local visível do app; traduzir rótulos de acessibilidade para o VoiceOver em en-US (EUA-A9).
- **EUA-B3 (documentos legais en-US):** Política de Privacidade en-US deve incluir data efetiva, cláusula **Do Not Track (CalOPPA)**, declaração de não venda/compartilhamento, cláusula `<13` (COPPA), ausência de coleta de dados de saúde do usuário (WA MHMDA / NV SB 370) e lista exata de terceiros técnicos (Expo Updates, Apple Game Center/StoreKit/iCloud, Sentry desligado); atualizar na versão pt-BR as trilhas antigas da seção 3.1; redigir Termos de Uso en-US (ou formalizar Apple Standard EULA) com aviso educacional FDA-safe, termos de assinatura e contato de direitos autorais (DMCA/IP).
- **EUA-B4 (textos de loja en-US):** categoria **Education**, disclaimer educacional explícito, zero uso de `ARRT`/`ASRT` (se D1 confirmada), zero depoimento/métrica sem prova (FTC 16 CFR 465), links de Privacidade e Termos/EULA na descrição iOS (Apple 3.1.2), sem menção a assinatura/Game Center/widgets na ficha Android, e nome público condicionado à D2.
- **EUA-B10 (consoles):** conferir no App Store Connect a classificação etária (Game Center e `Medical or Treatment Information` com 40 unidades/21 imagens) e se o Game Center exige marcação de `Gameplay Content` na ficha de privacidade; atualizar `docs/legal/CONTRATO_TELEMETRIA.md` em task dedicada se ainda não estiver atualizado.
