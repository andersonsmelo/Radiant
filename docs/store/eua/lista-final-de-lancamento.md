# Lista final de lançamento nos EUA (`en-US`) e ordem de merge

> **EUA-B11p · Medido em 2026-12-05.** Nenhuma publicação, build, merge ou alteração em console foi executada.
>
> **Regra de leitura:** cada linha tem o estado medido hoje no repositório (comparando `origin/eua/a9-qa-do-app-em-ingles` — ponta da faixa A, PR #121 — e `origin/eua/b10-roteiro-dos-consoles` — ponta da faixa B, PR #120) e a evidência verificável. Item sem evidência entra como **NÃO VERIFICADO**; item travado por decisão em aberto entra como **BLOQUEADO por <decisão>** (`D2`, `D4`, `D5`, `D6`, `D9`, `D10`, `D11`). Os marcadores `[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]` e `[EFFECTIVE DATE]` permanecem até o fechamento das decisões.
>
> **Primeira onda:** somente iOS nos Estados Unidos (D7). O Android (Google Play) permanece na segunda onda por falta de acesso de produção (5 de 12 testadores no teste fechado, `docs/STATUS.md`).

---

## 1. Resumo executivo dos bloqueios (medido em 2026-12-05)

| Decisão / Bloqueio | O que trava | Quem destrava |
| --- | --- | --- |
| **D2** (Nome nos EUA) | `appName` e `native/en-US.json` no app; nome do app, grupo e assinaturas no App Store Connect; páginas legais; capturas finais | Dono, após parecer do advogado de marcas (`docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`) |
| **D4** (Advogado EUA — Porta P3) | Publicação da Política de Privacidade, Termos de Uso e página de suporte em inglês; cláusula de lei aplicável/foro nos Termos; aviso da assinatura e amostra de 30 min; resposta de garantia de idade | Advogado dos EUA contratado pelo dono (`01-us-attorney-legal-review-brief.md`) |
| **D5** (Tecnólogo EUA — Porta P2) | Validação humana da amostra de conteúdo (`m01` + 10%); 23 divergências terminológicas entre faixas; escolha `exam room` vs. `imaging room`; título da `m09` (*Exam Prep*) | Tecnólogo registrado nos EUA (`04-us-radtech-reviewer-brief.md`) |
| **D6** (Preço em dólar) | Preço mensal e anual nos EUA no App Store Connect; configuração StoreKit dos EUA com preço real; captura de revisão da assinatura | Dono, após parecer do contador sobre retenção na fonte Brasil–EUA (`03-us-br-tax-accountant-brief.md`) |
| **D9** (E-mail público en-US) | Contato público nas páginas legais, suporte e ficha da App Store (`[CONTACT EMAIL]`) | Dono |
| **D10** (Versão e build) | Número da versão (`1.8.0` recomendado), build de produção no EAS, TestFlight e envio à revisão | Dono (ordem explícita) + Faixa A (EUA-A10) |
| **D11** (Faixa etária / Texas SB 2420) | Decisão sobre integrar `DeclaredAgeRange` da Apple (Texas, Utah, Louisiana) e resposta de garantia de idade no questionário etário | Dono + advogado (D4) |

---

## 2. Lista final de lançamento por frente

### 2.1 Conteúdo

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| 40 unidades e 253 aulas traduzidas em `en-US` | **PRONTO** | Medido em `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` arquivos, `253` aulas) e 40 lotes em `radiant-app/src/features/student-checkpoints/batches/locales/en-US/` (PRs #108, #110–#116, #118, #119, #121). |
| Paridade estrutural PT × EN e mapa igual à aula | **PRONTO** | `node scripts/content/build-rtg-batches.mjs --check` verde na PR #121 (`EUA-A9-retorno.md`); guarda `rtg-en-US-unit-label-mismatch` implementada em `scripts/content/build-rtg-batches.mjs` com 17/17 testes. |
| Revisão cruzada por IA e correções aplicadas | **PRONTO** | Faixa A: 233 achados tratados na PR #118 (`EUA-A9c-retorno.md`). Faixa B: 96 achados + 6 `imageAlt` tratados na PR #119 (`EUA-B9c-retorno.md`). |
| Zero português nos 40 lotes gerados | **PRONTO** | Medido em `EUA-A8-retorno.md`, `EUA-A9c-retorno.md` e `EUA-B9c-retorno.md` (0 ocorrências nos 40 lotes e `presentations.ts`). |
| Revisão humana por tecnólogo registrado nos EUA | **BLOQUEADO por D5** | Conteúdo revisado apenas por IA. Caderno `docs/evidence/2026-11-29-lancamento-eua/a4/m01-lado-a-lado.md` (630 linhas) e pacote `docs/handoff/lancamento-eua/pacotes/04-us-radtech-reviewer-brief.md` prontos (PRs #109, #121). |
| 23 divergências terminológicas entre faixas + `exam room` + título `m09` (*Exam Prep*) | **BLOQUEADO por D5** | Tabela em `docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md` (PR #117); pendência de `exam room` no topo de `docs/store/textos-loja-en-US.md` (PR #120). |

### 2.2 Interface

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Saldo da guarda de textos em português | **PRONTO** | `radiant-app/src/localization/copyBoundaryPending.json` medido com `0` entradas em `origin/eua/a9-qa-do-app-em-ingles` (PR #121). |
| QA visual de telas em inglês no simulador iOS | **PRONTO (parcial)** | 147 telas em 10 pranchas em `docs/evidence/2026-11-29-lancamento-eua/a9/` (PR #121); OCR contra corpus en-US deu 0 palavras em português, 0 chaves cruas, 0 vírgula decimal. |
| Troca de idioma preservando progresso (PT ↔ EN) | **PRONTO** | Roteiros `progresso-pt-br.yaml` e `progresso-en-us.yaml` passaram na PR #121 (`docs/evidence/2026-11-29-lancamento-eua/a9/progresso-troca-de-idioma.jpg`). |
| Acabamento de interface (`Golden`/`Gold Card`, maiúsculas, seta dos links legais, botão `Close quiz`) | **NÃO VERIFICADO** | Apontado em `EUA-A9-retorno.md` e `EUA-B10-retorno.md`; delegado à task `EUA-A10p` (em andamento na faixa A, fora da PR #121). |
| Telas não percorridas no QA (folha de vidas, conquista, meta diária, lembrete, liga com dados, revisão com item devido, falas do Pixel) | **NÃO VERIFICADO** | Listado explicitamente em `docs/evidence/2026-11-29-lancamento-eua/a9/README.md` (PR #121); delegado à `EUA-A10p`. |
| Resolução automática de idioma pelo aparelho (sem `radiantLocale`) | **NÃO VERIFICADO** | QA da PR #121 usou argumento de lançamento `radiantLocale`; teste nativo pelo idioma do iOS delegado à `EUA-A10p`. |
| Nome do app em inglês (`appName` e `native/en-US.json`) | **BLOQUEADO por D2** | Medido em `origin/eua/a9-qa-do-app-em-ingles:radiant-app/src/localization/catalog.ts:47`: ainda traz `'Radiant'` como provisório. |

### 2.3 Acessibilidade

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Árvore de acessibilidade em inglês (4 telas amostradas) | **PRONTO (amostra)** | 4 leituras em `docs/evidence/2026-11-29-lancamento-eua/a9/a11y-*.txt` (trilha, abertura, comparação com TC real, créditos de imagens; PR #121). |
| Textos alternativos de imagens e diagramas em `en-US` | **PRONTO** | 22 imagens em `rtgImageAlt.ts` (corrigidos 6 achados na PR #119) e 89 diagramas em `diagramCopy.ts` (9 corrigidos na PR #118). |
| Suporte a Reduce Motion e Dynamic Type no código | **PRONTO** | `useReducedMotionPreference` e `maxFontSizeMultiplier` presentes nos componentes (`AppButton.tsx`, `ChoiceOption.tsx`, `AnimatedProgressBar.tsx`, `Confetti.tsx`, `ProgressRing.tsx`, `SpeechBubble.tsx`). |
| Áudio real do VoiceOver e texto no tamanho máximo em `en-US` | **NÃO VERIFICADO** | Não executado em simulador nem aparelho físico (`EUA-A9-retorno.md`). |
| Unificação de `rtgImageAlt.ts` vs. `creditsMetadata.ts` | **NÃO VERIFICADO** | Dois textos em inglês por imagem permanecem separados; decisão pendente do dono (`EUA-A9-retorno.md`). |

### 2.4 Loja (App Store — 1ª onda; Play — 2ª onda)

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Ficha da loja `en-US` conferida contra o código | **PRONTO (com marcadores)** | `docs/store/textos-loja-en-US.md` (PR #120): 23 afirmações conferidas, 16 limites de caracteres `OK`, 0 termos proibidos. Ainda usa `[US APP NAME]` e aguarda decisão de `exam room`. |
| Roteiro do App Store Connect (13 passos) | **BLOQUEADO por D2, D4, D6, D9, D10, D11** | `docs/store/eua/roteiro-app-store-connect.md` (PR #120): 2 passos prontos (passos 1 e 8), 1 parcial (passo 3), 10 bloqueados. |
| Capturas de tela `en-US` (6,5" e captura de revisão da assinatura em dólar) | **BLOQUEADO por D2, D6, D5** | Nenhuma captura de loja gerada. Lista em `docs/store/eua/roteiro-app-store-connect.md` §4; depende de `EUA-A10p`/StoreKit EUA, nome (D2) e `exam room` (D5). |
| Roteiro do Google Play Console | **FORA DA 1ª ONDA (D7)** | Documentado em `docs/store/eua/roteiro-play-console.md` (PR #120); Android segue sem acesso de produção (5/12 testadores). |

### 2.5 Legal

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Matriz de conformidade dos EUA | **PRONTO** | `docs/legal/eua/matriz-de-conformidade.md` (PRs #102, #104, #105, #115), incluindo leis estaduais de idade, privacidade, ROSCA/ARL, FDA/HIPAA, FTC, ADA, IP e impostos. |
| 4 textos legais limpos em inglês (Política, Termos, Suporte, Divulgação de Assinatura) | **PRONTO (rascunho)** | `docs/legal/eua/publicacao/*.md` (PR #109); mantêm marcadores `[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]` e cláusula de lei aplicável/foro pendente. |
| Revisão jurídica por advogado dos EUA (Porta P3) | **BLOQUEADO por D4** | Pacote pronto em `docs/handoff/lancamento-eua/pacotes/01-us-attorney-legal-review-brief.md` (PR #109); ainda não enviado. |
| Publicação das páginas legais `en-US` com HTTP 200 | **BLOQUEADO por D4, D2, D9** | Passo a passo pronto em `docs/legal/eua/publicacao/README.md` (esta PR). Hoje apenas as páginas `pt-BR` respondem HTTP 200 (`saudediagnostica.com/radiant/privacidade/` e `/suporte/`, medido em 2026-12-05). |
| Troca de URLs `en-US` em `radiant-app/src/config/legal.ts` | **BLOQUEADO por D4, D2, D9** | Medido hoje em `radiant-app/src/config/legal.ts:12`: `'en-US': { ...currentUrls }` (aponta para páginas em português e EULA padrão da Apple). Troca pertence à faixa A após publicação. |

### 2.6 Preço e impostos

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Pesquisa de concorrentes e recomendação de preço | **PRONTO** | `docs/store/textos-loja-en-US.md` §3 (PR #107/#120): concorrentes de US$ 8,99 a US$ 49,99/mês; recomendação US$ 4,99/mês e US$ 39,99/ano. |
| Definição final do preço em dólar e parecer tributário (retenção Brasil–EUA) | **BLOQUEADO por D6** | Pacote do contador pronto em `docs/handoff/lancamento-eua/pacotes/03-us-br-tax-accountant-brief.md` (PR #109). Alíquota de retenção na fonte sem tratado Brasil–EUA não verificada. |
| Formulário fiscal W-8BEN e acordo de apps pagos no App Store Connect | **BLOQUEADO por D6 / contador** | Pessoa física (D3). Conferência no menu **Negócios** (passo 0 de `roteiro-app-store-connect.md`) depende do contador e de ação direta do dono. |
| Tela de planos exibindo preço em dólar em sandbox / StoreKit EUA | **BLOQUEADO por D6** | `radiant-app/ios/RadiantIlimitado.storekit` segue configurado para `BRA` (`pt_BR`, R$ 19,90 e R$ 149,90); tela de planos em inglês mostrou `"The store isn't responding"` na PR #121 (`EUA-A9-retorno.md`). |

### 2.7 Marca

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Checagem inicial de colisão ("RadiAnt" DICOM) e lista de candidatos | **PRONTO** | `docs/legal/eua/matriz-de-conformidade.md` (PR #102) e `docs/store/eua/nomes-candidatos.md` (PR #104/#105). |
| Busca formal no USPTO e escolha do nome definitivo nos EUA | **BLOQUEADO por D2** | Pacote pronto em `docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md` (PR #109); nenhum nome escolhido ainda. |

### 2.8 Idade

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Mapeamento do questionário etário para os EUA (`13+`) | **PRONTO (com ressalva)** | `docs/store/DATA_SAFETY_E_CLASSIFICACAO.md` §6 (PR #120). Releitura da linha de **competições** (liga semanal) pronta para o dono executar (passo 3 do roteiro Apple). |
| Integração da API de faixa etária (`DeclaredAgeRange`) — Texas SB 2420 / Utah / Louisiana | **BLOQUEADO por D11 e D4** | Zero uso no código hoje. Decisão depende do parecer do advogado dos EUA (D4) sobre exigibilidade e escopo para o app. |

### 2.9 Privacidade

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Contrato local-first sem analytics remoto nem PII | **PRONTO** | `docs/legal/CONTRATO_TELEMETRIA.md` e `telemetry-privacy-contract.test.ts`; `eas.json` `production` medido hoje sem `SENTRY_DSN` e com `EXPO_PUBLIC_ENABLE_REMOTE_SYNC=false`. |
| Respostas *App Privacy* no App Store Connect ("Dados não coletados") | **PRONTO (com ressalva)** | Sem alteração necessária para o binário atual (`DATA_SAFETY_E_CLASSIFICACAO.md` §6). Ressalva obrigatória no envio: confirmar se o questionário vivo da Apple exige declarar `User Content → Gameplay Content` (não vinculado, sem tracking) pelo placar opcional do Game Center. |
| URL de privacidade `en-US` no *App Privacy* | **BLOQUEADO por D4, D9** | Depende da publicação da página em inglês (passo 4 de `roteiro-app-store-connect.md`). |

### 2.10 Versão e build

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Versão no repositório e configuração de idiomas em `app.json` | **BLOQUEADO por D10** | Medido em `origin/eua/a9-qa-do-app-em-ingles:radiant-app/app.json`: `version: "1.7.0"`, `ios.buildNumber: "3"`, `locales: { "pt-BR", "en-US" }`, `CFBundleLocalizations: None` (ausente em `ios.infoPlist` — confirmar se o prebuild Expo injeta ou se precisa declarar explicitamente na `EUA-A10`). |
| Configuração `production` em `eas.json` | **PRONTO** | Medido em `origin/eua/a9-qa-do-app-em-ingles:radiant-app/eas.json`: 6 chaves da 1.6 ligadas (`ENABLE_LEAGUE`, `ENABLE_WIDGETS`, `ENABLE_DECORATIONS`, `ENABLE_CONVERSION_PROMPTS`, `ENABLE_RICH_FEEDBACK`, `ENABLE_PERSONALIZED_NOTIFICATIONS`), `ENABLE_REMOTE_SYNC: "false"`, `SENTRY_DISABLE_AUTO_UPLOAD: "true"`. |
| Build candidata `1.8.0` no EAS e validação em TestFlight / aparelho físico | **BLOQUEADO por D10** | Nenhuma build en-US compilada; aparelho físico, compra em sandbox, widget na tela inicial, notificações locais e Game Center real **NÃO VERIFICADO**. |

### 2.11 Suporte

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Página de suporte limpa em inglês | **PRONTO (rascunho)** | `docs/legal/eua/publicacao/support-page-en-US.md` (PR #109); aguarda D2, D4, D9 e publicação. |
| Banco de respostas às 10 dúvidas mais prováveis em inglês | **PRONTO (rascunho)** | `docs/store/eua/suporte-respostas-en-US.md` (esta PR), cada resposta conferida contra código e documentos legais; aguarda D2 e D9 para trocar marcadores. |
| Caixa de entrada pública `[CONTACT EMAIL]` operacional | **BLOQUEADO por D9** | Endereço próprio do produto em inglês ainda não definido nem testado. |

---

## 3. Inventário e ordem de merge das 22 PRs (#100 a #121)

### 3.1 Estado medido das 22 PRs (API do GitHub e `git`, 2026-12-05)

> **Nota sobre a PR #99 (`codex/radiant-1-7-store-review` → `main`):** aberta, não é rascunho, fora das 22 PRs do lançamento nos EUA; toca `docs/STATUS.md` e `docs/FILA.md`. Nenhuma das 22 PRs abaixo toca esses dois arquivos.

| PR | Branch (head) | Base no GitHub | Rascunho? | SHA ponta | Ancestral de #121? | Ancestral de #120? | O que traz |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| **#100** | `claude/lancamento-eua` | `main` | Não | `401a499b` | Não | Não | Plano `docs/plans/2026-11-29-lancamento-eua.md` atualizado até a rodada 10 (quadro e achados) |
| **#101** | `eua/a1-inventario-localizacao` | `claude/lancamento-eua` | Não | `dae834ee` | Sim | Sim | Inventário de localização (EUA-A1) e ADR de localização (`ADR-2026-11-29`) |
| **#102** | `eua/b1-matriz-conformidade` | `claude/lancamento-eua` | Não | `074f1d74` | Sim | Sim | Matriz de conformidade dos EUA e checagem inicial de marca (EUA-B1) |
| **#103** | `eua/a2-camada-de-idiomas` | `eua/a1-inventario-localizacao` | Sim | `49aec665` | Sim | Sim | Camada `src/localization/` (`catalog.ts`, `useCopy`, `copyBoundary.test.ts`), piloto primeiro uso/assinatura |
| **#104** | `eua/b2-glossario-e-nome` | `claude/lancamento-eua` | Não | `a45498e1` | Sim | Sim | Glossário pt-en, guia de estilo `en-US`, nomes candidatos e adendo legal (EUA-B2) |
| **#105** | `eua/b3-documentos-legais` | `claude/lancamento-eua` | Não | `2bfd47de` | Sim | Sim | Rascunhos legais `en-US` em `docs/legal/eua/`, ajustes `pt-BR` e adendo B2 (EUA-B3) |
| **#106** | `eua/a3-interface-en-us` | `eua/a2-camada-de-idiomas` | Sim | `ad4bc627` | Sim | Sim | Catálogos por área em `src/localization/` e saldo em `copyBoundaryPending.json` (EUA-A3) |
| **#107** | `eua/b4-textos-de-loja` | `claude/lancamento-eua` | Não | `1b35f538` | Não | Sim | `docs/store/textos-loja-en-US.md`, pesquisa D6 e roteiro de capturas (EUA-B4) |
| **#108** | `eua/a4-conteudo-por-idioma` | `eua/a3-interface-en-us` | Sim | `12348f3e` | Sim | Sim | Canal de conteúdo por idioma, piloto `m01`, caderno lado a lado e correções A4b/A4c |
| **#109** | `eua/b4b-pacotes-de-revisao` | `claude/lancamento-eua` | Não | `15d2e16d` | Não | Sim | 4 pacotes de revisão (advogado, marcas, contador, tecnólogo), 4 versões legais limpas e guia do dono |
| **#110** | `eua/a5-traducao-m02-m09` | `eua/a4-conteudo-por-idioma` | Sim | `00057edb` | Sim | Sim | Tradução `en-US` de `m02` a `m09` e lotes correspondentes (EUA-A5) |
| **#111** | `eua/b5-traducao-m17-m24` | `eua/a4-conteudo-por-idioma` | Não | `94e82338` | Sim | Sim | Tradução `en-US` de `m17` a `m24`, lotes e atualização do glossário (EUA-B5) |
| **#112** | `eua/a6-traducao-m10-m16` | `eua/a5-traducao-m02-m09` | Sim | `36f688ab` | Sim | Sim | Junção de #111, tradução `en-US` de `m10` a `m16` e validação A6b (EUA-A6) |
| **#113** | `eua/b6-traducao-m25-m32` | `eua/b5-traducao-m17-m24` | Não | `150b0b56` | Sim | Sim | Tradução `en-US` de `m25` a `m32`, lotes e glossário (EUA-B6) |
| **#114** | `eua/a7-especialidades-e-figuras` | `eua/a6-traducao-m10-m16` | Sim | `3b5af28b` | Sim | Sim | Junção de #113, `s-ir`/`s-md`/`s-mn`/`s-od`, `rtgImageAlt.ts` e `diagramCopy.ts` (EUA-A7) |
| **#115** | `eua/b7a-especialidades-e-creditos` | `eua/b6-traducao-m25-m32` | Não | `8c2fee83` | Sim | Sim | `s-rm`/`s-rt`/`s-tc`/`s-us`, créditos de imagens em inglês e linhas de idade na matriz (EUA-B7a) |
| **#116** | `eua/a8-juncao-e-revisao` | `eua/a7-especialidades-e-figuras` | Sim | `8d4dc06f` | Sim | Sim | Junção de #115 (40 unidades), timeout dos gates para 300 s e revisão da faixa B (EUA-A8) |
| **#117** | `eua/b8r-revisao-faixa-a` | `eua/a7-especialidades-e-figuras` | Não | `435eb055` | Sim | Não | Revisão das 20 unidades da faixa A e tabela de 23 divergências (EUA-B8r) |
| **#118** | `eua/a9c-correcoes-faixa-a` | `eua/a8-juncao-e-revisao` | Sim | `23346a9b` | Sim | Não | Junção de #117, correção dos 233 achados da faixa A e `diagramCopy.ts` (EUA-A9c) |
| **#119** | `eua/b9c-correcoes-faixa-b` | `eua/a8-juncao-e-revisao` | Sim | `bd1505a2` | Sim | Sim | Correção dos 96 achados da faixa B e 6 textos alternativos em `rtgImageAlt.ts` (EUA-B9c) |
| **#120** | `eua/b10-roteiro-dos-consoles` | `eua/b9c-correcoes-faixa-b` | Sim | `f535ce5c` | Não | Sim | Junção de #109 (que inclui #107), ficha conferida, roteiros Apple/Play e `DATA_SAFETY` §6 (EUA-B10) |
| **#121** | `eua/a9-qa-do-app-em-ingles` | `eua/a9c-correcoes-faixa-a` | Sim | `6f3a003d` | Sim | Não | Junção de #119, mapa=aula com guarda, saldo `copyBoundaryPending` = 0, QA no simulador (EUA-A9) |

### 3.2 Verificação de conflitos (medido com `git merge-tree` em 2026-12-05)

Todas as combinações das pontas da pilha mesclam **sem conflito**:

- `origin/main` + `origin/claude/lancamento-eua` (#100) → **CLEAN**
- `origin/claude/lancamento-eua` (#100) + `origin/eua/a9-qa-do-app-em-ingles` (#121) → **CLEAN**
- `origin/eua/a9-qa-do-app-em-ingles` (#121) + `origin/eua/b10-roteiro-dos-consoles` (#120) → **CLEAN**
- `origin/claude/lancamento-eua` (#100) + `origin/eua/b10-roteiro-dos-consoles` (#120) → **CLEAN**

### 3.3 Ordem de merge proposta (sem quebrar a pilha)

> **Regra de ouro para pilhas no GitHub:** use **merge commit** (não *squash* nem *rebase*) nas PRs intermediárias que já foram mescladas por ramos descendentes, ou colapse diretamente pelas 3 pontas finais (**#100**, **#121**, **#120**) alterando a base de #121 e #120 para `main` depois de #100. Fazer *squash* de uma PR intermediária reescreve SHAs e cria conflitos artificiais em todas as PRs acima dela.

#### Caminho recomendado — colapso limpo em 3 merges na `main` (preserva 100% dos commits das 22 PRs)

Como `#121` já contém os commits de **17 PRs** (#101–#106, #108, #110–#119) e `#120` contém os commits das **2 PRs restantes** (#107, #109) mais #120, os três merges abaixo levam todas as 22 PRs à `main` sem conflito. Ao mesclar uma ponta em `main`, o GitHub fecha automaticamente como *merged* as PRs cujos SHAs entraram em `main` (ou, se a base apontar para outra branch, basta fechar após confirmar que `git merge-base --is-ancestor <branch> origin/main` retorna 0).

1. **Passo 1 — Mesclar PR #100 (`claude/lancamento-eua` → `main`)**
   - Traz o plano vivo atualizado (`docs/plans/2026-11-29-lancamento-eua.md`).
   - **Conferência após o passo 1:**
     ```bash
     git fetch origin && git merge-base --is-ancestor origin/claude/lancamento-eua origin/main && echo "OK #100"
     node scripts/qa/docs-contract.mjs
     ```

2. **Passo 2 — Tirar PR #121 (`eua/a9-qa-do-app-em-ingles`) de rascunho, mudar a base para `main` e mesclar com merge commit**
   - Entrega em um único passo atômico e já validado 15/15 na `main`: **#101, #102, #103, #104, #105, #106, #108, #110, #111, #112, #113, #114, #115, #116, #117, #118, #119 e #121** (18 PRs).
   - **Conferência após o passo 2 (Node 20):**
     ```bash
     git fetch origin
     for b in eua/a1-inventario-localizacao eua/b1-matriz-conformidade eua/a2-camada-de-idiomas eua/b2-glossario-e-nome eua/b3-documentos-legais eua/a3-interface-en-us eua/a4-conteudo-por-idioma eua/a5-traducao-m02-m09 eua/b5-traducao-m17-m24 eua/a6-traducao-m10-m16 eua/b6-traducao-m25-m32 eua/a7-especialidades-e-figuras eua/b7a-especialidades-e-creditos eua/a8-juncao-e-revisao eua/b8r-revisao-faixa-a eua/a9c-correcoes-faixa-a eua/b9c-correcoes-faixa-b eua/a9-qa-do-app-em-ingles; do
       git merge-base --is-ancestor "origin/$b" origin/main || echo "FALTA: $b"
     done
     node scripts/content/build-rtg-batches.mjs --check
     (cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality)
     ```

3. **Passo 3 — Tirar PR #120 (`eua/b10-roteiro-dos-consoles`) de rascunho, mudar a base para `main` e mesclar com merge commit**
   - Entrega na `main`: **#107, #109 e #120** (ficha de loja conferida, pacotes de revisão, textos legais limpos, roteiros Apple/Play e `DATA_SAFETY_E_CLASSIFICACAO.md` §6).
   - **Conferência após o passo 3 (Node 20):**
     ```bash
     git fetch origin
     for b in eua/b4-textos-de-loja eua/b4b-pacotes-de-revisao eua/b10-roteiro-dos-consoles; do
       git merge-base --is-ancestor "origin/$b" origin/main || echo "FALTA: $b"
     done
     node scripts/qa/docs-contract.mjs
     (cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality)
     ```

4. **Passo 4 (depois das 22 PRs) — Mesclar as duas PRs da rodada 10/11p (`eua/b11p-lista-final-e-paginas` e `EUA-A10p`)**
   - Mudar a base de `eua/b11p-lista-final-e-paginas` (esta PR) para `main` e mesclar; em seguida mesclar a PR da `EUA-A10p` (acabamento do app e capturas).
   - **Conferência após o passo 4:**
     ```bash
     git fetch origin && node scripts/qa/docs-contract.mjs
     node scripts/content/build-rtg-batches.mjs --check
     (cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality)
     ```

#### Alternativa (se o dono preferir mesclar PR por PR na ordem estrita da pilha)

Se o dono quiser ver cada PR marcada como *Merged* individualmente no GitHub (sempre com **merge commit**, nunca *squash*), a ordem topológica válida sem quebrar nenhuma base é:

1. `#100` → `main`
2. `#101`, `#102`, `#104`, `#105`, `#107`, `#109` → `main` (bases eram `claude/lancamento-eua`, agora em `main`)
3. `#103` → `#106` → `#108` (cadeia A2 → A3 → A4)
4. `#110` e `#111` (ambas sobre A4) → `#112` (A6, que já integra #111)
5. `#113` (B6, sobre B5) → `#114` (A7, que já integra #113)
6. `#115` (B7a, sobre B6) → `#116` (A8, que já integra #115) e `#117` (B8r, sobre A7)
7. `#118` (A9c, sobre A8 + #117) e `#119` (B9c, sobre A8)
8. `#121` (A9, sobre A9c + #119) e `#120` (B10, sobre B9c + #109)

Em cada etapa acima, rode `git fetch origin && node scripts/qa/docs-contract.mjs` para PRs de documentação e `node scripts/content/build-rtg-batches.mjs --check` + `(cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality)` para PRs de código/conteúdo.
