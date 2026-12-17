# Lista final de lançamento nos EUA (`en-US`) e estado das PRs

> **EUA-B11n · Remedido em 2026-12-10** *(na `main` em `594cb9b0`, após o merge das PRs #100 a #123; base anterior: EUA-B11p, 2026-12-05)*. Nenhuma publicação, build ou alteração em console foi executada.
>
> **Regra de leitura:** cada linha tem o estado medido hoje na `main` (`594cb9b0`) e nos documentos desta branch (`eua/b11n-nome-nos-documentos`), com evidência verificável. Item sem evidência entra como **NÃO VERIFICADO**; item travado por decisão ou parecer externo entra como **BLOQUEADO por <pendência>** (`parecer do advogado de marcas`, `D4`, `D5`, `D6`, `D9`, `D10`, `D11`). Em `2026-12-10`, o dono escolheu **`RadTech Daily`** (subtítulo `Radiography Study & Review`) — o marcador foi trocado nos documentos, mas o nome ainda é escolha do dono e **não um nome liberado** até o parecer do advogado de marcas. Os marcadores `Anderson Melo`, `anderson.smelo94@gmail.com` e `December 17, 2026` permanecem até o fechamento das decisões.
>
> **Primeira onda:** somente iOS nos Estados Unidos (D7). O Android (Google Play) permanece na segunda onda por falta de acesso de produção (5 de 12 testadores no teste fechado, `docs/STATUS.md`).

---

## 1. Resumo executivo dos bloqueios (medido em 2026-12-10)

| Decisão / Bloqueio | O que trava | Quem destrava |
| --- | --- | --- |
| **Parecer do advogado de marcas** *(D2 — escolha feita em `2026-12-10`: `RadTech Daily`)* | Liberação jurídica definitiva de `RadTech Daily`, compra de `radtechdaily.com`, publicação das páginas legais em `/radtech-daily/en/...`, cadastro definitivo de nome/grupo/assinaturas no App Store Connect e arte de destaque do Play (2ª onda) | Advogado de marcas dos EUA (`docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`, reservas `RadCues` e `IsoTrail`) |
| **D4** (Advogado EUA — Porta P3) | Publicação da Política de Privacidade, Termos de Uso e página de suporte em inglês; cláusula de lei aplicável/foro nos Termos; aviso da assinatura e amostra de 30 min; resposta de garantia de idade | Advogado dos EUA contratado pelo dono (`01-us-counsel-brief.md`) |
| **D5** (Tecnólogo EUA — Porta P2) | Validação humana da amostra de conteúdo (`m01` + 10%); 23 divergências terminológicas entre faixas; escolha `exam room` vs. `imaging room`; título da `m09` (*Exam Prep*) | Tecnólogo registrado nos EUA (`04-us-radtech-reviewer-brief.md`) |
| **D6** (Preço em dólar) | Preço mensal e anual nos EUA no App Store Connect; configuração StoreKit dos EUA com preço real; captura de revisão da assinatura | Dono, após parecer do contador sobre retenção na fonte Brasil–EUA (`03-us-br-tax-accountant-brief.md`) |
| **D9** (E-mail público en-US) | Contato público nas páginas legais, suporte e ficha da App Store (`anderson.smelo94@gmail.com`) | Dono |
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

| Item | Estado (2026-12-10) | Evidência / Observação |
| --- | --- | --- |
| Saldo da guarda de textos em português | **PRONTO** | `radiant-app/src/localization/copyBoundaryPending.json` remedido com `0` entradas em `main` (`594cb9b0`). |
| QA visual de telas em inglês no simulador iOS | **PRONTO** | 147 telas em 10 pranchas em `docs/evidence/2026-11-29-lancamento-eua/a9/` (PR #121) + 5 telas restantes e acabamento em `docs/evidence/2026-11-29-lancamento-eua/a10p/` (PR #122, mesclada em `2026-12-10`). |
| Troca de idioma preservando progresso (PT ↔ EN) | **PRONTO** | Roteiros `progresso-pt-br.yaml` e `progresso-en-us.yaml` passaram na PR #121 (`docs/evidence/2026-11-29-lancamento-eua/a9/progresso-troca-de-idioma.jpg`). |
| Acabamento de interface (`Gold Card`, maiúsculas, seta dos links legais, botão `Close quiz`) | **PRONTO** | Entregue na PR #122 (`EUA-A10p`, mesclada em `2026-12-10`), evidência em `docs/evidence/2026-11-29-lancamento-eua/a10p/decoracoes-e-planos-gold-card.jpg`, `ajustes-links-antes-depois.jpg` e `a11y-aula-fechar.txt`. |
| Telas anteriormente não percorridas (folha de vidas, conquista, lembrete diário, falas do Pixel) | **PRONTO (parcial)** | Percorridas na PR #122 (`docs/evidence/2026-11-29-lancamento-eua/a10p/`). Liga com dados reais do Game Center e tela de planos com preço real em USD seguem **NÃO VERIFICADO**. |
| Resolução automática de idioma pelo aparelho (sem `radiantLocale`) | **PRONTO** | Medido na PR #122 (`docs/evidence/2026-11-29-lancamento-eua/a10p/idioma-do-aparelho.jpg`). Ajuste de fallback para inglês em aparelhos sem PT nem EN em andamento na `EUA-A11n`. |
| Nome do app em inglês (`appName` e `native/en-US.json`) | **EM ANDAMENTO (`EUA-A11n`) / BLOQUEADO por parecer do advogado de marcas** | Medido hoje em `main` (`594cb9b0`, `radiant-app/src/localization/catalog.ts:59`): ainda traz `'Radiant'`; a faixa A está aplicando `RadTech Daily` em paralelo na `EUA-A11n` (mantendo o nome como parâmetro único, fácil de trocar caso o parecer do advogado de marcas indique reserva). |

### 2.3 Acessibilidade

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Árvore de acessibilidade em inglês (4 telas amostradas) | **PRONTO (amostra)** | 4 leituras em `docs/evidence/2026-11-29-lancamento-eua/a9/a11y-*.txt` (trilha, abertura, comparação com TC real, créditos de imagens; PR #121). |
| Textos alternativos de imagens e diagramas em `en-US` | **PRONTO** | 22 imagens em `rtgImageAlt.ts` (corrigidos 6 achados na PR #119) e 89 diagramas em `diagramCopy.ts` (9 corrigidos na PR #118). |
| Suporte a Reduce Motion e Dynamic Type no código | **PRONTO** | `useReducedMotionPreference` e `maxFontSizeMultiplier` presentes nos componentes (`AppButton.tsx`, `ChoiceOption.tsx`, `AnimatedProgressBar.tsx`, `Confetti.tsx`, `ProgressRing.tsx`, `SpeechBubble.tsx`). |
| Áudio real do VoiceOver e texto no tamanho máximo em `en-US` | **NÃO VERIFICADO** | Não executado em simulador nem aparelho físico (`EUA-A9-retorno.md`). |
| Unificação de `rtgImageAlt.ts` vs. `creditsMetadata.ts` | **NÃO VERIFICADO** | Dois textos em inglês por imagem permanecem separados; decisão pendente do dono (`EUA-A9-retorno.md`). |

### 2.4 Loja (App Store — 1ª onda; Play — 2ª onda)

| Item | Estado (2026-12-10) | Evidência / Observação |
| --- | --- | --- |
| Ficha da loja `en-US` conferida contra o código | **PRONTO (aguarda parecer de marcas e D5)** | `docs/store/textos-loja-en-US.md` atualizado na `EUA-B11n` com `RadTech Daily`, subtítulo `Radiography Study & Review`, `RadTech Daily Unlimited` e keywords ajustadas (`97/100`), 16/16 limites `OK`, 0 termos proibidos. Publicação **BLOQUEADA por parecer do advogado de marcas** e pendência de `exam room` (D5). |
| Roteiro do App Store Connect (13 passos) | **BLOQUEADO por parecer do advogado de marcas, D4, D6, D9, D10, D11** | `docs/store/eua/roteiro-app-store-connect.md` atualizado com `RadTech Daily`: 2 passos prontos (passos 1 e 8), 1 parcial (passo 3), 10 bloqueados. |
| Capturas de tela `en-US` (6,5" e captura de revisão da assinatura em dólar) | **PARCIAL / BLOQUEADO por parecer do advogado de marcas, D6, D5** | 6 capturas em `docs/store/assets/en-US/01-path.png`–`06-profile.png` entregues na PR #122 (`EUA-A10p`, na `main`), porém tiradas antes de `RadTech Daily` (`EUA-A11n`); falta recapturar o que mostrar o nome antigo e gerar `subscription-review.png` com preço real em USD (D6). |
| Roteiro do Google Play Console e arte de destaque (1024×500) | **FORA DA 1ª ONDA (D7)** | Documentado em `docs/store/eua/roteiro-play-console.md`. **Arte de destaque do Play:** a versão em inglês precisa ser refeita com o nome novo **`RadTech Daily`** (`scripts/assets/build-feature-graphic.py:72` ainda desenha "Radiant"); Android permanece na **segunda onda** (5/12 testadores). |

### 2.5 Legal

| Item | Estado (2026-12-10) | Evidência / Observação |
| --- | --- | --- |
| Matriz de conformidade dos EUA | **PRONTO** | `docs/legal/eua/matriz-de-conformidade.md` (na `main`), incluindo leis estaduais de idade, privacidade, ROSCA/ARL, FDA/HIPAA, FTC, ADA, IP e impostos. |
| 4 textos legais limpos em inglês (Política, Termos, Suporte, Divulgação de Assinatura) | **PRONTO (rascunho com `RadTech Daily`)** | `docs/legal/eua/publicacao/*.md` atualizados com `RadTech Daily`; mantêm `Anderson Melo`, `anderson.smelo94@gmail.com`, `December 17, 2026` e cláusula de lei aplicável/foro pendente. |
| Revisão jurídica por advogado dos EUA (Porta P3) | **BLOQUEADO por D4** | Pacote pronto em `docs/handoff/lancamento-eua/pacotes/01-us-counsel-brief.md` (atualizado com `RadTech Daily`); ainda não enviado. |
| Publicação das páginas legais `en-US` com HTTP 200 | **BLOQUEADO por parecer do advogado de marcas, D4, D9** | Caminhos definidos em `docs/legal/eua/publicacao/README.md` (`https://saudediagnostica.com/radtech-daily/en/privacy/`, `/terms/`, `/support/`). Hoje apenas as páginas `pt-BR` respondem HTTP 200 (`/radiant/privacidade/` e `/suporte/`). |
| Troca de URLs `en-US` em `radiant-app/src/config/legal.ts` | **BLOQUEADO por parecer do advogado de marcas, D4, D9** | Medido hoje em `main` (`radiant-app/src/config/legal.ts:12`): `'en-US': { ...currentUrls }` (aponta para páginas em português e EULA padrão da Apple). Snippet exato com `/radtech-daily/en/...` pronto para a faixa A em `docs/legal/eua/publicacao/README.md` § 5. |

### 2.6 Preço e impostos

| Item | Estado (2026-12-05) | Evidência / Observação |
| --- | --- | --- |
| Pesquisa de concorrentes e recomendação de preço | **PRONTO** | `docs/store/textos-loja-en-US.md` §3 (PR #107/#120): concorrentes de US$ 8,99 a US$ 49,99/mês; recomendação US$ 4,99/mês e US$ 39,99/ano. |
| Definição final do preço em dólar e parecer tributário (retenção Brasil–EUA) | **BLOQUEADO por D6** | Pacote do contador pronto em `docs/handoff/lancamento-eua/pacotes/03-us-br-tax-accountant-brief.md` (PR #109). Alíquota de retenção na fonte sem tratado Brasil–EUA não verificada. |
| Formulário fiscal W-8BEN e acordo de apps pagos no App Store Connect | **BLOQUEADO por D6 / contador** | Pessoa física (D3). Conferência no menu **Negócios** (passo 0 de `roteiro-app-store-connect.md`) depende do contador e de ação direta do dono. |
| Tela de planos exibindo preço em dólar em sandbox / StoreKit EUA | **BLOQUEADO por D6** | `radiant-app/ios/RadiantIlimitado.storekit` segue configurado para `BRA` (`pt_BR`, R$ 19,90 e R$ 149,90); tela de planos em inglês mostrou `"The store isn't responding"` na PR #121 (`EUA-A9-retorno.md`). |

### 2.7 Marca

| Item | Estado (2026-12-10) | Evidência / Observação |
| --- | --- | --- |
| Checagem inicial de colisão ("RadiAnt" DICOM) e lista de candidatos | **PRONTO** | `docs/legal/eua/matriz-de-conformidade.md` e `docs/store/eua/nomes-candidatos.md`. |
| Escolha do nome nos EUA pelo dono (D2) e reconferência preliminar | **PRONTO (escolha do dono)** | Em `2026-12-10`, o dono escolheu **`RadTech Daily`** (subtítulo `Radiography Study & Review`). Reconferido pelo controlador no mesmo dia: nenhum app de título igual na App Store dos EUA e `radtechdaily.com` sem registro (`docs/store/eua/nomes-candidatos.md`). |
| Busca formal no USPTO (Classes 9, 41, 42) e *common law* — liberação da marca | **BLOQUEADO por parecer do advogado de marcas** | Pacote reescrito para **`RadTech Daily`** (com reservas `RadCues` e `IsoTrail`) em `docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`. Nenhum domínio comprado nem pedido de marca protocolado antes do parecer. |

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

| Item | Estado (2026-12-10) | Evidência / Observação |
| --- | --- | --- |
| Página de suporte limpa em inglês | **PRONTO (rascunho com `RadTech Daily`)** | `docs/legal/eua/publicacao/support-page-en-US.md` atualizado com `RadTech Daily`; aguarda parecer do advogado de marcas, D4, D9 e publicação. |
| Banco de respostas às 10 dúvidas mais prováveis em inglês | **PRONTO (rascunho com `RadTech Daily`)** | `docs/store/eua/suporte-respostas-en-US.md` atualizado com `RadTech Daily`, cada resposta conferida contra código e documentos legais; aguarda D9 (`anderson.smelo94@gmail.com`) e parecer do advogado de marcas. |
| Caixa de entrada pública `anderson.smelo94@gmail.com` operacional | **BLOQUEADO por D9 e parecer do advogado de marcas** | Endereço próprio do produto em inglês depende da liberação do domínio/nome e criação da caixa pelo dono. |

---

## 3. Estado das PRs do lançamento nos EUA (atualizado em 2026-12-10)

### 3.1 PRs #100 a #123 — **MESCLADAS na `main` em 2026-12-10**

> **Merge concluído em `2026-12-10`:** todas as **24 PRs da pilha inicial (#100 a #123)** — incluindo as 22 PRs (#100–#121) inventariadas na `EUA-B11p`, a PR #122 (`EUA-A10p`) e a PR #123 (`EUA-B11p`) — foram mescladas na `main` em `594cb9b0` (*Merge pull request #100 from andersonsmelo/claude/lancamento-eua*), com verificação automática verde antes e depois. A ordem de merge proposta na `EUA-B11p` já foi executada e encerrada.

| PR | Branch (head) | Estado (`2026-12-10`) | O que entregou na `main` |
| ---: | --- | --- | --- |
| **#100** | `claude/lancamento-eua` | **MESCLADA (`594cb9b0`)** | Plano `docs/plans/2026-11-29-lancamento-eua.md` atualizado até a rodada 10/11p |
| **#101** | `eua/a1-inventario-localizacao` | **MESCLADA** | Inventário de localização (EUA-A1) e ADR de localização (`ADR-2026-11-29`) |
| **#102** | `eua/b1-matriz-conformidade` | **MESCLADA** | Matriz de conformidade dos EUA e checagem inicial de marca (EUA-B1) |
| **#103** | `eua/a2-camada-de-idiomas` | **MESCLADA** | Camada `src/localization/` (`catalog.ts`, `useCopy`, `copyBoundary.test.ts`), piloto primeiro uso/assinatura |
| **#104** | `eua/b2-glossario-e-nome` | **MESCLADA** | Glossário pt-en, guia de estilo `en-US`, nomes candidatos e adendo legal (EUA-B2) |
| **#105** | `eua/b3-documentos-legais` | **MESCLADA** | Rascunhos legais `en-US` em `docs/legal/eua/`, ajustes `pt-BR` e adendo B2 (EUA-B3) |
| **#106** | `eua/a3-interface-en-us` | **MESCLADA** | Catálogos por área em `src/localization/` e saldo em `copyBoundaryPending.json` (EUA-A3) |
| **#107** | `eua/b4-textos-de-loja` | **MESCLADA** | `docs/store/textos-loja-en-US.md`, pesquisa D6 e roteiro de capturas (EUA-B4) |
| **#108** | `eua/a4-conteudo-por-idioma` | **MESCLADA** | Canal de conteúdo por idioma, piloto `m01`, caderno lado a lado e correções A4b/A4c |
| **#109** | `eua/b4b-pacotes-de-revisao` | **MESCLADA** | 4 pacotes de revisão (advogado, marcas, contador, tecnólogo), 4 versões legais limpas e guia do dono |
| **#110** | `eua/a5-traducao-m02-m09` | **MESCLADA** | Tradução `en-US` de `m02` a `m09` e lotes correspondentes (EUA-A5) |
| **#111** | `eua/b5-traducao-m17-m24` | **MESCLADA** | Tradução `en-US` de `m17` a `m24`, lotes e atualização do glossário (EUA-B5) |
| **#112** | `eua/a6-traducao-m10-m16` | **MESCLADA** | Junção de #111, tradução `en-US` de `m10` a `m16` e validação A6b (EUA-A6) |
| **#113** | `eua/b6-traducao-m25-m32` | **MESCLADA** | Tradução `en-US` de `m25` a `m32`, lotes e glossário (EUA-B6) |
| **#114** | `eua/a7-especialidades-e-figuras` | **MESCLADA** | Junção de #113, `s-ir`/`s-md`/`s-mn`/`s-od`, `rtgImageAlt.ts` e `diagramCopy.ts` (EUA-A7) |
| **#115** | `eua/b7a-especialidades-e-creditos` | **MESCLADA** | `s-rm`/`s-rt`/`s-tc`/`s-us`, créditos de imagens em inglês e linhas de idade na matriz (EUA-B7a) |
| **#116** | `eua/a8-juncao-e-revisao` | **MESCLADA** | Junção de #115 (40 unidades), timeout dos gates para 300 s e revisão da faixa B (EUA-A8) |
| **#117** | `eua/b8r-revisao-faixa-a` | **MESCLADA** | Revisão das 20 unidades da faixa A e tabela de 23 divergências (EUA-B8r) |
| **#118** | `eua/a9c-correcoes-faixa-a` | **MESCLADA** | Junção de #117, correção dos 233 achados da faixa A e `diagramCopy.ts` (EUA-A9c) |
| **#119** | `eua/b9c-correcoes-faixa-b` | **MESCLADA** | Correção dos 96 achados da faixa B e 6 textos alternativos em `rtgImageAlt.ts` (EUA-B9c) |
| **#120** | `eua/b10-roteiro-dos-consoles` | **MESCLADA** | Junção de #109 (que inclui #107), ficha conferida, roteiros Apple/Play e `DATA_SAFETY` §6 (EUA-B10) |
| **#121** | `eua/a9-qa-do-app-em-ingles` | **MESCLADA** | Junção de #119, mapa=aula com guarda, saldo `copyBoundaryPending` = 0, QA no simulador (EUA-A9) |
| **#122** | `eua/a10p-acabamento-e-capturas` | **MESCLADA** | Acabamento do inglês, 5 telas restantes, idioma pelo aparelho, StoreKit EUA de teste e 6 capturas em `docs/store/assets/en-US/` (EUA-A10p) |
| **#123** | `eua/b11p-lista-final-e-paginas` | **MESCLADA** | Lista final de lançamento, plano de reversão, guia de publicação legal, 10 respostas de suporte e acompanhamento de 2 semanas (EUA-B11p) |

### 3.2 Branches novas sobre `main` (`594cb9b0`) após a decisão D2 (`2026-12-10`)

- `claude/eua-d2-nome` — registro da decisão D2 (`RadTech Daily`) no plano `docs/plans/2026-11-29-lancamento-eua.md`.
- `EUA-A11n` (Faixa A, em paralelo) — aplica `RadTech Daily` no app em inglês, ajusta idioma padrão para inglês quando o aparelho não está em português nem inglês, e confere `CFBundleLocalizations`.
- `eua/b11n-nome-nos-documentos` (esta branch, PR em rascunho contra `main`) — aplica `RadTech Daily` nos documentos de loja, legais, pacotes, roteiros e nesta lista final.

As três branches saem diretamente de `main` (`594cb9b0`) sem arquivos em comum (plano × código × documentos de loja/legais/pacotes) e podem ser mescladas na `main` em qualquer ordem após a aceitação do controlador e ordem do dono. Conferência após cada merge: `git fetch origin && node scripts/qa/docs-contract.mjs` (e `(cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality)` no Node 20 após a `EUA-A11n`).
