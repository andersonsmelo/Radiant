# Questionários de Loja, Classificação Etária por Região e Prazo da Apple (`INT-B2`)

> **Aviso obrigatório:** este documento **não é parecer jurídico** e **não substitui** revisão por advogado licenciado em cada jurisdição. As respostas abaixo derivam do comportamento real da versão **`1.8.0 (24)`** (somente iOS) e de fontes primárias da Apple consultadas diretamente via HTTP 200 em **`2026-12-21`**. Qualquer ponto sem fonte primária aberta está marcado como **`não verificado`**. Nenhum formulário do App Store Connect foi aberto ou preenchido nesta task.

---

## 1. Prazo oficial da Apple para as duas perguntas novas de classificação etária

Havia divergência entre `docs/legal/internacional/matriz-de-conformidade.md` (`2027-01-12`) e `docs/STATUS.md` (`2027-01-15`). Conferência direta na fonte primária da Apple em **`2026-12-21`**:

- **Prazo oficial confirmado:** **`2027-01-12` (`January 12, 2027`)** — *três dias antes da data `2027-01-15` registrada em `docs/STATUS.md`*.
- **Fonte primária:** [Apple Developer News — *Upcoming: New age rating content descriptors in App Store Connect*](https://developer.apple.com/news/?id=yxkh08us) (publicado em `2026-11-02`; acessado diretamente em **`2026-12-21`**, HTTP 200).
- **Trecho oficial verificado:**
  > *"Starting November 16, 2026, App Store Connect will include new content descriptors to help ensure your app's age ratings accurately reflect its features and are in accordance with local regulations. When completing the age rating questionnaire in App Store Connect, you'll need to declare whether your app includes: **Shared Location** [...] **Dating and Relationships** [...] You must provide these declarations when submitting an app update or making changes to your age rating questionnaire. **All apps must have these declarations completed by January 12, 2027.**"*
- **Definições vigentes no catálogo da Apple:** [Apple — *Age ratings values and definitions*](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/) (acessado em **`2026-12-21`**, HTTP 200):
  - **`Shared Location`:** compartilhamento da localização física real do usuário com outra pessoa ou grupo (ao vivo, em segundo plano, precisa ou aproximada). No Brasil (MJSP), exige no mínimo `A16`.
  - **`Dating and Relationships`:** recursos que permitem conexões de namoro/relacionamento entre pessoas reais ou companheiro virtual/IA com conteúdo romântico ou sexual. Exige no mínimo **`18+`** global (`A18` no Brasil).
- **Respostas do Radiant (`1.8.0`) antes de `2027-01-12`:**
  - **`Shared Location`:** **`Não`** (`No`) — o app não declara permissões nem pacotes de localização (`radiant-app/app.json:25-29`, `radiant-app/package.json:50-97`).
  - **`Dating and Relationships`:** **`Não`** (`No`) — app educacional de radiologia sem chat, perfis de encontro ou companheiro romântico/sexual.
- **Efeito na classificação:** manter ambas em **`Não`** preserva a classificação atual **`13+`** global (`12+` em OS < 26) e **`A12`** no Brasil.

---

## 2. Questionário completo de classificação etária no App Store Connect (`1.8.0`, iOS)

O questionário da App Store é **único por app** e gera automaticamente a classificação global (`4+`, `9+`, `13+`, `16+`, `18+`) e as eventuais sobreposições regionais nos 175 territórios. Fonte primária: [Apple — *Age ratings values and definitions*](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/) e [Apple — *Set an app age rating*](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) (HTTP 200 em `2026-12-21`).

| Grupo | Descritor no App Store Connect | Resposta recomendada | Base no código / decisão | Impacto na faixa etária |
| --- | --- | --- | --- | --- |
| **In-App Controls** | `Parental Controls` | **Não** | O app não tem controles parentais próprios (compras de menores passam pelo *Ask to Buy* da Apple). | `4+` (neutro) |
| **In-App Controls** | `Age Assurance` | **Decisão do dono ao reabrir o questionário** *(ver nota 1 abaixo)* | Em `2026-08-05` era `Não`; em `2026-12-17` entrou o módulo `radiant-agerange` (`DeclaredAgeRange`, `RadiantAgeRangeModule.swift:28-48`), que consulta a faixa quando a Apple sinaliza `isEligibleForAgeFeatures` mas **não restringe conteúdo**. A definição da Apple cita `declared age range API` como exemplo de `Age Assurance`. | `4+` (neutro — **`Sim` ou `Não` mantêm `13+`**) |
| **Capabilities** | `Unrestricted Web Access` | **Não** | Apenas links fixos para Privacidade, Suporte, Termos (EULA) e origem de créditos (`src/config/legal.ts:3-17`). | `16+` se Sim |
| **Capabilities** | `User-Generated Content` | **Não** | Sem postagens, comentários, fórum ou envio público de mídia. | `4+` (`A6` BR) |
| **Capabilities** | `Social Media` *(obrigatória desde set/2026; [Apple News `tlur8uvi`](https://developer.apple.com/news/?id=tlur8uvi), acesso `2026-12-21`)* | **Não** | Sem feed social nem redistribuição de UGC. | `13+` (`A16` BR) se Sim |
| **Capabilities** | `Messaging and Chat` | **Não** | Sem mensagens diretas, chat de texto, voz ou vídeo. | `4+` (`A12` BR) |
| **Capabilities** | **`Shared Location`** *(nova — prazo **`2027-01-12`**)* | **Não** | Sem GPS nem compartilhamento de localização (`app.json:25-29`, `package.json`). | `4+` (`A16` BR) se Sim |
| **Capabilities** | `Advertising` | **Não** | Sem SDK de anúncios (`package.json:50-97`). | `4+` (`A12` BR) |
| **Mature Themes** | `Profanity or Crude Humor` | **Nenhum** (`None`) | Conteúdo educacional técnico de radiologia. | `9+`/`13+` |
| **Mature Themes** | `Horror/Fear Themes` | **Nenhum** (`None`) | Não aplicável. | `9+`/`13+` |
| **Mature Themes** | `Alcohol, Tobacco, or Drug Use or References` | **Nenhum** (`None`) | Não aplicável (sem referência a consumo recreativo). | `13+`/`18+` |
| **Mature Themes** | **`Dating and Relationships`** *(nova — prazo **`2027-01-12`**)* | **Não** | Sem recursos de relacionamento nem companheiro romântico/sexual. | **`18+` (`A18` BR)** se Sim |
| **Medical or Wellness** | **`Medical or Treatment Information`** | **Pouco frequente** (`Infrequent`) | Atestado pelo dono em `2026-08-05` (`DATA_SAFETY_E_CLASSIFICACAO.md`): app educacional de radiologia com referências técnicas clínicas/exames, sem diagnóstico nem prescrição. | **`13+` global / `A12` Brasil** *(define a faixa atual)* |
| **Medical or Wellness** | `Health or Wellness Topics` | **Não** | Não oferece autocuidado, dieta, exercício ou recomendações de estilo de vida. | `9+` (`A10` BR) |
| **Sexuality or Nudity** | `Mature or Suggestive Themes` / `Sexual Content or Nudity` / `Graphic Sexual Content` | **Nenhum** (`None`) | Não aplicável (anatomia estritamente educacional). | `9+`/`13+`/`16+`/`Unrated` |
| **Violence** | `Cartoon/Fantasy`, `Realistic`, `Guns/Weapons`, `Prolonged Graphic` | **Nenhum** (`None`) | Não aplicável. | `9+`/`13+`/`18+`/`Unrated` |
| **Chance-Based Activities** | `Gambling` / `Simulated Gambling` / `Loot Boxes` | **Não / Nenhum** | Sem apostas, sem simulação de jogos de azar, sem *loot boxes*. | `13+`/`16+`/`18+` |
| **Chance-Based Activities** | `Contests` | **Rever pelo dono** *(ver nota 2 abaixo)* | Era `Nenhum` antes da Liga semanal no Game Center (`ENABLE_LEAGUE=true` desde `1.6.0`). | `4+` (Infrequent) ou `13+` (Frequent) — **não sobe acima de `13+`** |
| **Categoria / Infantil** | `Made for Kids` | **Não marcar** | Público adulto/estudantes de radiologia; marcar trava a ficha após aprovação. | — |

**Notas de decisão para o dono ao reabrir o questionário (antes de `2027-01-12`):**
1. **`Age Assurance`:** A página da Apple (`age-ratings-values-and-definitions`, lida em `2026-12-21`) define `Age Assurance` como *"Mechanism to confirm an individual's age meets the age requirement for accessing specific content or services. May include: declared age range API..."*. O Radiant chama a API `DeclaredAgeRange` apenas quando `isEligibleForAgeFeatures == true`, mas não restringe conteúdo nem serviços porque não possui conteúdo restrito. Cabe ao dono confirmar na tela do App Store Connect se a pergunta pede declarar a presença da API (`Sim`) ou apenas o uso para restringir acesso (`Não`); **ambas ficam na faixa `4+` e não alteram a classificação `13+`**.
2. **`Contests`:** Como registrado em `docs/store/DATA_SAFETY_E_CLASSIFICACAO.md` (§ 3 e § 6.2), a Liga semanal compara XP no Game Center sem prêmios monetários. Mesmo que marcada como `Infrequent` (`4+`) ou `Frequent` (`13+`), **não eleva a classificação `13+`**.

---

## 3. Questionários de loja e regras regionais por país (12 países + EUA/Brasil)

| País / Região (Onda) | Classificação etária na loja (iOS 26+ / OS < 26) | Sobreposição regional de idade aplicável? | App Privacy Details | Regulated Medical Device *(EEA/UK/US — `news/?id=nyqbfz1y`)* | DSA Trader Status (UE) | Formulário fiscal novo na Apple? | Outros questionários / observações |
| --- | :---: | --- | --- | --- | --- | --- | --- |
| **Nova Zelândia** (Onda 0 — `NZL`) | `13+` / `12+` | Não (segue escala global da Apple) | **Data Not Collected** (global) | Não se aplica | Não se aplica | Não (`W-8BEN` + Brasil bastam) | Content Rights = Sim (global); Export Compliance = Não (`usesNonExemptEncryption: false`). |
| **Canadá** (Onda 1 — `CAN`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não (`GST506`/`FP-2506-V` só para quem tem registro local) | Decisão I8: abre em inglês; sem questionário de idioma no console. |
| **Filipinas** (Onda 1 — `PHL`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não | Sem cadastro adicional na loja. |
| **Reino Unido** (Onda 1 — `GBR`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | **Não disparado** *(ver nota A abaixo)* | Não se aplica (UK fora da UE) | Não | Ver Seção 4 (nota interna sobre o UK Children's Code). |
| **Austrália** (Onda 1 — `AUS`) | `13+` / `12+` | **Não disparada** *(ver nota B abaixo)* | **Data Not Collected** | Não se aplica | Não se aplica | Não (ABN só para sediados na AU) | Bloqueio `18+` da Apple em AU (`news/?id=f5zj08ey`) não afeta app `13+`. |
| **Irlanda** (Onda 2 — `IRL`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | **Não disparado** *(ver nota A abaixo)* | **SIM — OBRIGATÓRIO (bloqueado por I5 / Porta P2)** | Não (Irish VAT ID só para sediados na IE) | Sem declaração DSA no console, a Apple impede distribuir na UE. |
| **Portugal** (Onda 2 — `PRT`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | **Não disparado** *(ver nota A abaixo)* | **SIM — OBRIGATÓRIO (bloqueado por I5 / Porta P2)** | Não | Também pendente de Decisão I6 (marca) e seção RGPD/CNPD na política `pt-BR` antes da Onda 2. |
| **África do Sul** (Onda 3 — `ZAF`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não *(conferir Exhibit B no console)* | — |
| **Índia** (Onda 3 — `IND`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não (GSTIN só para sediados na IN) | Acompanhar entrada em vigor das DPDP Rules 2025 (`~2027-05`). |
| **Nigéria** (Onda 3 — `NGA`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não *(conferir Exhibit B no console)* | — |
| **Angola** (Onda 3 — `AGO`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não *(conferir Exhibit B no console)* | Preço em USD na loja. |
| **Moçambique** (Onda 3 — `MOZ`) | `13+` / `12+` | Não (escala global) | **Data Not Collected** | Não se aplica | Não se aplica | Não *(conferir Exhibit B no console)* | Preço em USD na loja. |
| **EUA / Brasil** *(referência no ar)* | EUA: `13+`/`12+` · Brasil: **`A12`** (MJSP) | Brasil: MJSP (`A12`); EUA: `DeclaredAgeRange` (TX/UT/LA) | **Data Not Collected** | EUA: **Não disparado** *(nota A)* | Não se aplica | Ativos (`W-8BEN` + Brasil) | Prazo `2027-01-12` (`Shared Location` e `Dating`) vale para todos os territórios, inclusive EUA e Brasil. |

**Notas verificadas em fontes primárias da Apple em `2026-12-21`:**

- **Nota A — *Regulated Medical Device* (EEA, Reino Unido e EUA):** conforme [Apple Developer News (`nyqbfz1y`, `2026-03-26`)](https://developer.apple.com/news/?id=nyqbfz1y) (HTTP 200 em `2026-12-21`), a declaração de dispositivo médico regulado no App Store Connect (prazo *"early 2027"* para apps existentes) é exigida **apenas** quando o app tem categoria primária ou secundária `Health & Fitness` ou `Medical`, **ou** quando é marcado como contendo referências **frequentes** (`Frequent`) a `Medical or Treatment Information`. O Radiant é categoria **`Education`** com `Medical or Treatment Information = Infrequent` — portanto **não dispara** a obrigação (e, se o campo eventualmente aparecer no console, a resposta é **`No`**).
- **Nota B — Austrália (`AUS`):** conforme [Apple — *Australia age rating values*](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/) e [Apple Developer News (`yrrb45pw`, `2026-05-21`)](https://developer.apple.com/news/?id=yrrb45pw) (ambos HTTP 200 em `2026-12-21`):
  1. A classificação regional da Austrália sob as *guidelines for the classification of computer games* só altera apps com **`Loot boxes`** (`16+`) ou **`Infrequent simulated gambling`** (`R 18+`) — nenhum se aplica ao Radiant.
  2. Desde `2026-06-18`, a Apple descontinuou a faixa `15+` na Austrália (migrando para `16+` apps que tinham `Unrestricted web access`, `Frequent medical or treatment information` ou `Loot boxes`). O Radiant tem `Infrequent` e fica em **`13+`**.
  3. Desde `2026-02-24` ([Apple Developer News `f5zj08ey`](https://developer.apple.com/news/?id=f5zj08ey), HTTP 200 em `2026-12-21`), a Apple bloqueia downloads de apps **`18+`** na Austrália, Brasil e Singapura sem confirmação de maioridade — não afeta o Radiant (`13+`).
- **Nota C — França, Coreia do Sul, Vietnã e China continental:** nenhum desses quatro territórios está entre os 12 países do plano (`NZL, CAN, PHL, GBR, AUS, IRL, PRT, ZAF, IND, NGA, AGO, MOZ`), logo os avisos de China continental (ICP), Coreia do Sul (GRAC), França (ANFR `17+ → 18+`) e Vietnã (Decreto 147) não se aplicam.
- **Nota D — Declarações globais inalteradas:**
  - **App Privacy Details:** `Data Not Collected` ([Apple — *Manage app privacy*](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/), HTTP 200 em `2026-12-21`).
  - **Content Rights:** `Yes` (contém conteúdo de terceiros com direitos detidos — atestado em `2026-08-08`).
  - **Export Compliance:** `ITSAppUsesNonExemptEncryption: false` (`radiant-app/app.json:15,26`) → `No`.
  - **Google Play (IARC / Data Safety):** fora deste plano (somente iOS).

---

## 4. Nota interna curta — Avaliação preliminar do UK Children's Code (ICO)

> **Natureza desta nota:** registro interno de conformidade de produto previsto na Seção 5 de [`matriz-de-conformidade.md`](./matriz-de-conformidade.md). **Não é parecer jurídico nem DPIA formal**; serve como documentação inicial antes da abertura do Reino Unido na Onda 1.

- **Referência normativa:** UK *Age Appropriate Design Code* (*Children's Code*), emitido pelo ICO sob a Sec. 123 do *Data Protection Act 2018* (fontes registradas em `matriz-de-conformidade.md` § 2.2: `https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/` e `https://www.legislation.gov.uk/ukpga/2018/12/section/123` — leitura direta automatizada retornou HTTP 403/202 em `2026-12-19`, texto normativo detalhado dos 15 padrões não baixado em acesso direto nesta sessão).
- **Avaliação factual do app (`RadTech Daily` / `Radiant` 1.8.0):**
  1. **Público-alvo e ausência de apelo infantil:** aplicativo técnico de estudo de radiologia voltado a estudantes universitários e profissionais de imagem diagnóstica (`13+` na App Store; não marcado como *Made for Kids*). Não utiliza apelo voltado a crianças.
  2. **Privacidade máxima por padrão (sem coleta de dados pessoais):** o app opera 100% local-first (`Data Not Collected`), sem conta, sem login, sem anúncios, sem profiling, sem geolocalização (`Shared Location = No`), sem UGC/chat e com Sentry desativado em produção.
  3. **Recursos opcionais desligados por padrão:** o **Backup no iCloud** começa desligado (`ProgressSyncService.ts:27`) e grava apenas no banco privado da conta Apple do usuário; lembretes locais exigem permissão do iOS; a **Liga da semana** é opcional via Game Center.
  4. **Ponto para monitoramento / revisão jurídica se o UK ganhar tração:** caso estudantes de 16–17 anos no Reino Unido passem a usar o app em volume relevante e o serviço venha a ser enquadrado como *"likely to be accessed by children"*, validar com advogado do Reino Unido se os mecânicos de engajamento (sequência diária, vidas e convite de assinatura/amostra de 30 minutos) atendem ao Padrão 13 (*nudge techniques*) e se seria necessária uma DPIA formal.

---

## 5. Pendência registrada para antes da Onda 2 (Portugal)

- A política de privacidade em português (`docs/legal/politica-de-privacidade.md` / `.html`) **não foi alterada na `INT-B2`** (fora do escopo da Onda 1; Portugal depende das decisões **I5** e **I6** na Porta P2). Antes de abrir Portugal na Onda 2, acrescentar na política `pt-BR` seção breve sobre o **RGPD** (Regulamento (UE) 2016/679), a **Lei n.º 58/2019** (idade digital de 13 anos) e o direito de reclamação à **CNPD** (*Comissão Nacional de Proteção de Dados*), mantendo a seção LGPD para o Brasil.
