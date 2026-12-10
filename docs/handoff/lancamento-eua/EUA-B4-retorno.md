# EUA-B4 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — EUA-B4 entrega os textos completos da App Store e do Google Play em `en-US` conferidos por script contra todos os limites de caracteres e contra a matriz de conformidade, o placar do Game Center alinhado ao glossário, a pesquisa de preços de 12 concorrentes nos EUA com fontes primárias e recomendação para D6, e o roteiro das capturas de tela em inglês. O cadastro nos consoles (EUA-B10) segue condicionado às decisões pendentes do dono: **D2** (substituir `[US APP NAME]` pelo nome escolhido), **D6** (definir o preço final em USD após parecer do contador sobre retenção EUA sem tratado fiscal), **P3 / D4** (URLs reais HTTP 200 de Privacidade e Termos revisados por advogado dos EUA) e conclusão da tradução das 40 unidades (rodadas 5–8).
- **Branch e PR:** `eua/b4-textos-de-loja` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/b3-documentos-legais` (`2bfd47de`) com `origin/claude/lancamento-eua` mesclada no commit base `41ccaf02` (PRs #100, #102, #104 e #105 permaneciam `OPEN` em `2026-11-29`); PR aberta contra `claude/lancamento-eua` após o push desta branch.
- **Run do Loop:** `run-1795980817415-67eab589` (worktree `../Radiant-eua-b`, escopo restrito exclusivamente aos 2 arquivos abaixo; fechado na sequência `loop validate` -> `step finish` -> `run close`).

## Feito

- **Alinhamento inicial:** ativado o projeto no Serena e lidas as memórias `core` e `lancamento-eua/estado`; relidas as decisões da seção 2 e os achados das rodadas 1 a 3 no fim da seção 5 de `docs/plans/2026-11-29-lancamento-eua.md`; consultados `docs/store/textos-loja-pt-BR.md`, `docs/store/ASSETS_DE_LOJA.md`, `docs/legal/eua/subscription-and-educational-notices-en-US.md`, `docs/legal/eua/matriz-de-conformidade.md`, `docs/content/eua/glossario-pt-en.md`, `docs/store/eua/nomes-candidatos.md`, `radiant-app/ios/RadiantIlimitado.storekit` e `origin/eua/a3-interface-en-us:docs/handoff/lancamento-eua/EUA-A3-retorno.md` (somente leitura). Contagem real de conteúdo remedida diretamente em `content-manifest/rtg-2026/aulas/*.json`: **40 unidades e 253 aulas**.
- **Entregue [`docs/store/textos-loja-en-US.md`](../../store/textos-loja-en-US.md) cobrindo integralmente as entregas A, B, C e D:**
  - **A) App Store (`en-US`):**
    - Nome (`[US APP NAME]`, 10/30 chars com o candidato mais longo `RadCadence`), Subtítulo (`Radiology Study & Practice`, 26/30), Keywords (`radiography,x-ray,positioning,anatomy,ct,mri,fluoroscopy,dosimetry,ultrasound,alara,radiation,quiz`, 98/100, **0 palavras repetidas** do Nome/Subtítulo e **0 marcas de terceiros**), Texto promocional (166/170), Descrição em texto puro sem Markdown (3.056/4.000, incorporando literalmente o bloco de assinatura da § 1.6 e o aviso educacional da § 2.2 de `subscription-and-educational-notices-en-US.md`) e Novidades da `1.8.0` (639/4.000).
    - Assinaturas e grupo (`[US APP NAME] Unlimited` — 20/30; `[US APP NAME] Unlimited Monthly` — 28/30; `[US APP NAME] Unlimited Annual` — 27/30; descrições de 53/55 listando `Unlimited Hearts` e as 3 decorações exclusivas; nota de manter imagens promocionais em branco pela lição da 1.4.0 / Diretriz 2.3.2).
    - Placar do Game Center (`radiant.liga.semanal.xp`): partiu da proposta do Codex na EUA-A3 (`Weekly League`, 13/30; `Earn XP by studying this week to move up the leaderboard.`, 57 chars; sufixo singular/plural ` XP`) e validou 100% de aderência ao glossário (`§ 5.7`) e à documentação oficial da Apple (`2026-11-29`).
    - Notas ao revisor da Apple (2.079/4.000): como testar sem conta/offline, fluxo das assinaturas e das 3 decorações exclusivas (`Gold Frame`, `Comet Badge`, `Gold Card`), teste da `30-Minute Preview` (sem conversão paga), localização de Privacy Policy, Terms of Use, Image Credits e licença SIL OFL 1.1 da Sora, Game Center/Widgets opcionais e escopo estritamente educacional.
  - **B) Google Play (`en-US`, somente texto, sem data de lançamento):** Título (`[US APP NAME]: Radiology Study`, 27/30 com `RadCadence`), Descrição curta (79/80) e Descrição longa em texto puro (2.049/4.000), omitindo completamente assinatura, EULA da Apple, Game Center e widgets iOS (conferido por script com `0` vazamentos).
  - **C) Pesquisa de preços nos EUA (Decisão D6):**
    - Tabela com **12 concorrentes reais** de estudo de radiografia e tecnologia radiológica na App Store dos EUA, todos com preços e modelos extraídos diretamente das páginas primárias `apps.apple.com/us/app/...` e da API `itunes.apple.com/lookup?country=us` em `2026-11-29` (e marcação explícita de `não verificado na página da loja` onde a duração de trial ou ciclo não consta na ficha).
    - Preços atuais do Radiant no Brasil (`R$ 19,90/mês` e `R$ 149,90/ano`, de `RadiantIlimitado.storekit`), conversão cambial de referência via BCE/Frankfurter (`1 BRL = 0.18187 USD` em `2026-11-27` → `US$ 3.62` e `US$ 27.26`) e pontos de preço mais próximos no sistema de 900 faixas da Apple (`developer.apple.com`, acesso `2026-11-29`).
    - Recomendação fundamentada sem decidir (quem decide é o dono): **`$4.99/month`** e **`$39.99/year`** (33% de desconto anual), com alternativas `$3.99 / $29.99` (paridade cambial) e `$6.99 / $49.99` (caso o contador confirme retenção de 30% sem tratado Brasil–EUA).
  - **D) Roteiro de capturas de tela em inglês:** 6 telas em ordem (`01-path.png` a `06-profile.png`) com estado obrigatório na tela e legendas `en-US` alinhadas ao glossário (mais 1 captura pura `subscription-review.png` apenas para App Review), seguindo as resoluções e regras de `ASSETS_DE_LOJA.md`.
  - **Auditoria separada:** Seção 5 mapeia cada alegação da descrição lado a lado com o comportamento real no código e a linha exata de `docs/legal/eua/matriz-de-conformidade.md`; Seção 6 documenta o script reprodutível de limites, sobreposição de keywords e termos proibidos.

## Arquivos alterados

- `docs/store/textos-loja-en-US.md` (criado)
- `docs/handoff/lancamento-eua/EUA-B4-retorno.md` (criado)

## Documentação atualizada

- Apenas os dois arquivos acima em `docs/store/` e `docs/handoff/lancamento-eua/`, respeitando os limites da task (sem tocar em `radiant-app/`, `content-manifest/`, `docs/adr/`, `docs/STATUS.md`, `docs/FILA.md`, consoles ou publicações).

## Verificação (comando e resultado, com números)

- **Script de conferência de limites de caracteres, sobreposição de keywords, marcas de terceiros e vazamento iOS no Play** (substituindo `[US APP NAME]` por `RadCadence`, o candidato mais longo com 10 chars, e URLs de 34/32 chars):
  ```text
  [OK] App Store Name                  :   10 /   30
  [OK] App Store Subtitle              :   26 /   30
  [OK] App Store Keywords              :   98 /  100
  [OK] App Store Promo Text            :  166 /  170
  [OK] App Store Description           : 3056 / 4000
  [OK] App Store What's New (1.8.0)    :  639 / 4000
  [OK] App Store Review Notes          : 2079 / 4000
  [OK] Google Play Title               :   27 /   30
  [OK] Google Play Short Description   :   79 /   80
  [OK] Google Play Long Description    : 2049 / 4000
  [OK] Sub Group Display Name          :   20 /   30
  [OK] Sub Monthly Display Name        :   28 /   30
  [OK] Sub Monthly Description         :   53 /   55
  [OK] Sub Annual Display Name         :   27 /   30
  [OK] Sub Annual Description          :   53 /   55
  [OK] Game Center Leaderboard Name    :   13 /   30
  [OK] Keyword overlap with Name+Subtitle: []
  [OK] Forbidden terms/trademarks in store copy: []
  [OK] iOS-only leakage in Google Play copy: []
  ALL STORE COPY CHECKS PASSED.
  ```
- **Auditoria de dados pessoais e caminhos locais:** `0` ocorrências de nome/e-mail/endereço do dono e `0` caminhos absolutos locais de máquina em ambos os arquivos.
- **Fontes primárias verificadas HTTP 200 em `2026-11-29`:** 12 páginas de concorrentes em `apps.apple.com/us/app/...` + `itunes.apple.com/lookup?country=us`, 6 páginas oficiais da Apple (`developer.apple.com/help/app-store-connect/...` e `product-page/`) + 1 página oficial do Google Play (`support.google.com/.../answer/9859152`) + taxa cambial de referência BCE (`api.frankfurter.app`).
- **Contagem real de conteúdo (`content-manifest/rtg-2026/aulas/*.json`):** `40` unidades e `253` aulas.
- **Contrato de documentação (Node `v20.20.2`):** `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **Validação completa do Loop (`loop validate --run run-1795980817415-67eab589`, 15 validadores) e fechamento (`step finish` -> `run close`):** executados imediatamente antes do commit e reportados com tempos e contagens na PR e na resposta final.

## Problemas encontrados

- **Contagens antigas em `textos-loja-pt-BR.md`:** a ficha da 1.6 citava "24 unidades e 157 aulas"; a contagem real medida na árvore atual (`content-manifest/rtg-2026/aulas/*.json`) é **40 unidades e 253 aulas**, usada na ficha `en-US` (com nota de que só deve ser publicada quando a tradução das 40 unidades concluir nas rodadas 5–8).
- **Falso positivo de menção a "free trial" no HTML de páginas da App Store:** a página web da App Store mistura sugestões de apps vizinhos ("You Might Also Like") no mesmo HTML; cruzar cada app contra a sua própria descrição na API `itunes.apple.com/lookup?country=us` evitou atribuir trial inexistente a apps de compra única (como `X-Ray Positioning & Anatomy`, `$9.99` único).

## Desvios do pedido e por quê

- A branch `eua/b4-textos-de-loja` saiu de `origin/eua/b3-documentos-legais` (`2bfd47de`) com `origin/claude/lancamento-eua` mesclada (`41ccaf02`), em vez de `origin/main`, porque as PRs #100, #102, #104 e #105 seguiam `OPEN` em `2026-11-29` — exatamente conforme a regra condicional do prompt.
- Nenhum outro desvio.

## Não feito ou não verificado

- **Duração exata de período grátis (trial)** dos apps concorrentes por assinatura cuja página da App Store não exibe a oferta introdutória na descrição nem na tabela pública de IAPs (ex.: Prepry, StudyBucky, RadReady, Exam Prep OU, Edu Prep, FLY SKY, Radiology Board Review 2026) e **ciclo exato por IAP do MHE RADReview:** marcados explicitamente como **`não verificado na página da loja`**.
- **Retenção efetiva na fonte dos EUA (0% vs 30%)** aplicada pela Apple sobre repasses a pessoa física no Brasil sem tratado fiscal: continua **`não verificado`** (aguarda contador EUA/BR antes de fechar D6).
- **Substituição dos marcadores `[US APP NAME]`, `[EN-US PRIVACY URL]` e `[EN-US TERMS URL]`:** aguarda D2 e P3/D4 (substituir na EUA-B10 antes de colar no App Store Connect).
- **Nenhuma ação externa executada** (nada cadastrado em console, nenhuma captura gerada, nada publicado, nenhum e-mail).

## Decisões que esperam o dono

1. **D6 (Porta P2):** definir os preços em dólar do plano Mensal e Anual no App Store Connect (recomendação da EUA-B4: **`$4.99/month`** e **`$39.99/year`**; alternativas `$3.99 / $29.99` ou `$6.99 / $49.99`, a validar junto ao contador EUA/BR quanto à retenção na fonte sem tratado Brasil–EUA).
2. **D2 (Porta P2):** escolher o nome oficial nos EUA (`docs/store/eua/nomes-candidatos.md`) para substituir `[US APP NAME]` em todos os campos de `docs/store/textos-loja-en-US.md`.
3. **D4 / P3:** concluir revisão jurídica dos documentos da EUA-B3 e definir as URLs reais (HTTP 200) para `[EN-US PRIVACY URL]` e `[EN-US TERMS URL]` na descrição da App Store.

## O que a próxima task precisa saber

- **EUA-A9 e EUA-B9 (capturas de tela em inglês):** usar o roteiro da seção 4 de [`docs/store/textos-loja-en-US.md`](../../store/textos-loja-en-US.md) (`01-path.png` a `06-profile.png` + `subscription-review.png` em USD via StoreKit Sandbox), garantindo barra de status `9:41`, bateria cheia, `XP > 0` / `Streak` não zerados e os buckets exatos de iPhone (`1290×2796` e `1242×2688`).
- **EUA-B10 (roteiro dos consoles):** colar literalmente os blocos de texto puro das seções 1.1–1.9 de `docs/store/textos-loja-en-US.md` somente após trocar `[US APP NAME]`, `[EN-US PRIVACY URL]` e `[EN-US TERMS URL]` e reexecutar o script da seção 6 com o nome real escolhido na D2; manter as imagens promocionais das assinaturas **em branco** (evita reprovação 2.3.2); cadastrar o placar `radiant.liga.semanal.xp` em `en-US` com os valores exatos da seção 1.8.
- **Rodadas 5 a 8 (tradução do currículo):** a descrição da `1.8.0` afirma **40 unidades e 253 aulas** — manter paridade exata de contagem de unidades/aulas em `en-US` antes de liberar o texto na EUA-B10.
