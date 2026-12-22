# INT-B3 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — As respostas prontas de suporte em inglês para Nova Zelândia, Canadá, Reino Unido, Austrália e Filipinas (31 modelos no total, todos sustentados por arquivo e linha do código e alinhados às páginas publicadas em `2026-12-22`) e o plano de reversão por país (com sinais, passos exatos no App Store Connect para app, assinaturas e preço, impacto em assinantes, decisão exclusiva do dono e fontes primárias da Apple lidas em `2026-12-22`) foram entregues dentro dos limites de escopo, sem tocar em `STATUS.md`, plano, ficha da loja, código ou App Store Connect.
- **Branch e PR:** `int/b3-suporte-e-reversao-por-pais` (criada a partir de `origin/main` em `fc6eef9d` com `--no-track`, na worktree `../Radiant-int-b3`; número e link da PR informados na resposta final ao dono, pois a PR abre após o fechamento do run e o push).
- **Run do Loop:** `run-1797972041015-d5895edc` (3 arquivos declarados em `docs/`; resultado completo da validação e estado final relatados na PR e na resposta final ao dono).

> **Aviso obrigatório:** os documentos entregues nesta task **não constituem parecer jurídico** e não substituem orientação de advogado licenciado em cada jurisdição.

---

## Feito

1. **Respostas de suporte por país em inglês** ([`docs/legal/internacional/respostas-de-suporte-por-pais.md`](../../legal/internacional/respostas-de-suporte-por-pais.md)):
   - **31 modelos prontos em inglês** cobrindo **Nova Zelândia (`NZL`)**, **Canadá (`CAN`)**, **Reino Unido (`GBR`)**, **Austrália (`AUS`)** e **Filipinas (`PHL`)**:
     - **Reembolso e desistência** (5 países): sempre direcionados à Apple em `https://reportaproblem.apple.com`, sem nunca restringir reembolso nem limitar direitos legais obrigatórios do consumidor (CGA 1993 / FTA 1986 na NZ; leis provinciais incl. Quebec no CA; CRA 2015 / CCR 2013 14 dias / DMCC no UK; ACL na AU; RA 7394 / RA 11967 nas PH).
     - **Cancelamento** (5 países): caminho no app (`Profile → Settings → RadTech Daily Unlimited → Manage Subscription`) e no iOS (`iOS Settings → [Your Name] → Subscriptions`), aviso de 24 h antes da renovação, manutenção do acesso até o fim do período pago e retorno ao plano gratuito com 5 vidas recarregáveis e progresso intacto.
     - **Restauração de compra** (5 países): mesma Conta Apple → `Restore Purchases`, conferência em `iOS Settings → Subscriptions` e distinção clara entre restauração de assinatura e transferência de progresso via Backup no iCloud.
     - **Preço e moeda** (5 países — `NZD`, `CAD`, `GBP`, `AUD`, `PHP`): preços e moeda via StoreKit 2, equivalente mensal do plano anual, impostos indiretos recolhidos pela Apple, amostra única de 30 minutos sem conversão automática e atualização na troca de loja (`Storefront.updates`).
     - **Pedido de dados e exclusão** (5 países): arquitetura local-first ("Data Not Collected"), único dado pessoal detido diretamente pelo desenvolvedor são e-mails voluntários enviados a `anderson.smelo94@gmail.com`, exclusão local apagando o app, funcionamento exato do Backup opcional no iCloud (começa desligado, CloudKit privado inacessível ao desenvolvedor, desligar não apaga a cópia no iCloud, passo nos Ajustes do iOS) e autoridades locais alinhadas à política publicada (`OPC NZ`, `OPC Canada` / `CAI Quebec` com `Anderson Melo` como *Privacy Officer*, `ICO` UK + bases legais UK GDPR, `OAIC` AU + nota não prestador de saúde, `NPC` PH).
     - **Menor de idade** (5 países): classificação `13+`, público adulto/estudantil, sem anúncios/rastreamento/UGC, `DeclaredAgeRange` (iOS 26.2+, apenas em memória, sem gravar/enviar/bloquear), *Ask to Buy* da Apple e exclusão imediata de eventuais e-mails enviados por menores (incluindo idade `< 14` em Quebec e nota educacional não rede social na Austrália).
     - **Idioma no Canadá (modelo extra 4.7):** resposta pronta explicando por que o app está em inglês e não em francês (`pt-BR` e `en-US` apenas, sem versão em francês hoje, fallback de `fr-CA` para `en-US`, termos Apple CA disponíveis em francês no URL verificado `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html`, sem prometer data de tradução e preservando cancelamento/reembolso via Apple).
   - **Cada afirmação sobre o app leva arquivo e linha verificados** em `origin/main` (`fc6eef9d`), tanto abaixo de cada modelo quanto na tabela consolidada da Seção 8 (13 blocos de evidência no código).

2. **Plano de reversão por país** ([`docs/legal/internacional/plano-de-reversao-por-pais.md`](../../legal/internacional/plano-de-reversao-por-pais.md)):
   - Cobre individualmente **Nova Zelândia (`NZL`)** e os quatro países da **Onda 1** (**Canadá `CAN`**, **Reino Unido `GBR`**, **Austrália `AUS`** e **Filipinas `PHL`**).
   - Para cada país detalha:
     - **Sinais que justificam fechar o país** (reclamação de autoridade local nomeada, exigência legal ou de marca não atendida, erro de preço — destacando os erros já observados no diálogo multi-país em `2026-12-21` para `AUD` e `PHP` — e defeito de vitrine/idioma).
     - **Passo exato no App Store Connect** para retirar o **app** (`6797078156`, *Pricing and Availability → App Availability → Manage → Manage Availability*, até 24 h) e **ambas as assinaturas** (`6812298965` Mensal e `6812340573` Anual, *Subscriptions → Grupo → Assinatura → Availability → Edit*, exigindo `Account Holder`), com alerta explícito para **nunca** usar `Remove App From Sale` nem `Removing from Sale` globais, além do passo exato para cancelar/corrigir preço agendado ou em vigor e conferência read-only nas rotas `/iris/`.
     - **O que acontece com quem já assina e quem já baixou** (acesso preservado durante o ciclo pago via local-first + StoreKit, atualizações e redownload mantidos, reembolsos via `reportaproblem.apple.com`, limiares exatos da Apple para consentimento em aumento de preço nos 5 países, e marcação explícita como `não verificado` do que a documentação pública da Apple não detalha sobre auto-renovação em desmarcação isolada de território).
     - **Quem decide:** exclusivamente o **dono (`Anderson Melo`, Account Holder)**; zero ação externa sem ordem dele.
   - **Fontes primárias da Apple lidas ao vivo em `2026-12-22`** (10 blocos, todos HTTP 200, listados com URL e data de leitura na Seção 6).

---

## Arquivos alterados

- `docs/legal/internacional/respostas-de-suporte-por-pais.md` (criado)
- `docs/legal/internacional/plano-de-reversao-por-pais.md` (criado)
- `docs/handoff/abertura-internacional/INT-B3-retorno.md` (criado)

## Documentação atualizada

- Apenas os 3 arquivos acima, dentro dos limites estritos da task (nenhuma edição em `docs/STATUS.md`, `docs/plans/`, `docs/store/`, `docs/README.md`, `docs/FILA.md`, páginas legais publicadas ou `radiant-app/`).

---

## Verificação (comando e resultado, com números)

- **Leitura direta de código (`origin/main` `fc6eef9d`, `2026-12-22`):**
  - Conferidas linhas exatas em 14 arquivos de `radiant-app/` (`catalog.ts`, `localization.tsx`, `legal.ts`, `SubscriptionScreen.tsx`, `StoreKit2Adapter.ts`, `SubscriptionService.ts`, `subscriptionProducts.ts`, `subscriptionCopy.ts`, `HeartsService.ts`, `ConversionService.ts`, `ProgressSyncService.ts`, `LocalProgressAdapter.ts`, `SettingsScreen.tsx`, `settingsCopy.ts`, `AgeAssuranceService.ts`, `_layout.tsx`, `TelemetryService.ts`, `bootstrap.ts`, `config.ts`, `app.json`, `eas.json`, `RadiantStoreKitModule.swift`, `RadiantCloudKitModule.swift`, `RadiantAgeRangeModule.swift`, `RadiantWidgets.swift`, `WidgetLanguage.swift`) e contagem em `content-manifest/rtg-2026/aulas/en-US/*.json` (`40` unidades, `253` lições).
- **Fontes primárias da Apple verificadas ao vivo em `2026-12-22` (Python `urllib.request`, HTTP 200):**
  - `developer.apple.com/help/app-store-connect/...`: `7/7` páginas oficiais lidas com HTTP 200 (`manage-availability-for-your-app-on-the-app-store`, `set-availability-for-an-auto-renewable-subscription`, `manage-pricing-for-auto-renewable-subscriptions`, `auto-renewable-subscription-price-increase-thresholds`, `in-app-purchase-statuses`, `app-store-pricing-and-availability-start-times-by-country-or-region`, `make-a-version-unavailable-for-download`).
  - Limiares de consentimento de aumento de preço confirmados na tabela da Apple (`2026-12-22`): `NZL: NZD 10 / 100`, `CAN: CAD 7 / 70`, `GBR: GBP 5 / 50`, `AUS: AUD 8 / 80`, `PHL: PHP 300 / 3,000`.
  - `support.apple.com`: `4/4` páginas lidas com HTTP 200 (`118223` reembolso, `118428` cancelamento, `105055` Ask to Buy, `108922` iCloud storage).
  - `apple.com/legal/internet-services/itunes/...`: `7/7` páginas lidas com HTTP 200 (`stdeula`, `nz`, `ca`, `ca/fr/.../cafr`, `uk`, `au`, `ph`).
- **Conferência de conteúdo dos novos arquivos (executada antes da validação do Loop):**
  - `0` ocorrências de marcadores brutos entre colchetes, `0` ocorrências de caminhos absolutos locais de máquina e `0` ocorrências de frases restritivas de reembolso nos dois documentos entregues (`respostas-de-suporte-por-pais.md` e `plano-de-reversao-por-pais.md`).
- **Validação completa do Loop (`node scripts/loop/fechar.mjs run-1797972041015-d5895edc` sob `caffeinate -i`):**
  - Executada imediatamente após a escrita deste arquivo na worktree `../Radiant-int-b3`; resultado dos validadores, estado final do run e estado da sessão cerebral informados na PR e na resposta final ao dono.

---

## Problemas encontrados

- **URL dos Termos Apple Media Services Canadá em francês:** o caminho `https://www.apple.com/ca/fr/legal/internet-services/itunes/ca/terms.html` (citado na `matriz-de-conformidade.md` da `INT-B1`) retornou **HTTP 404** em `2026-12-22`. O URL oficial ativo encontrado e verificado com **HTTP 200** em `2026-12-22` é `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html` — usado nas respostas do Canadá e no plano de reversão. (A matriz não foi editada porque está fora dos limites desta task.)
- **Lacuna na documentação pública da Apple sobre desmarcação de território único em assinatura:** Apple confirma que desmarcar país em *Availability → Edit* exige `Account Holder` *"as this will impact existing subscribers"*, e confirma para `Removing from Sale` (global) que interrompe novas adesões e renovações, mas não explicita em página pública aberta se a desmarcação de um único território interrompe renovações futuras só daquele país ou apenas novas compras. Registrado explicitamente como `não verificado` no plano de reversão.

---

## Desvios do pedido e por quê

- Nenhum desvio de escopo ou limites.

---

## Não feito ou não verificado

- **Nenhuma ação externa executada:** nada publicado, nada editado no App Store Connect, nenhum e-mail enviado, nenhum merge realizado.
- **Nenhuma edição fora do escopo:** `docs/STATUS.md`, `docs/plans/2026-12-19-abertura-internacional.md`, `docs/legal/internacional/matriz-de-conformidade.md`, ficha da loja e `radiant-app/` permaneceram intocados.
- **Efeito exato sobre auto-renovação em desmarcação isolada de território na assinatura:** `não verificado` em página pública aberta da Apple (conferir no diálogo do console se/quando o dono executar).
- **Revisão jurídica por advogado licenciado em cada país:** não realizada (mantido o aviso obrigatório em todos os documentos).

---

## Decisões que esperam o dono

1. **Revisar e aprovar os dois documentos** (especialmente os textos das respostas prontas em inglês e os gatilhos de fechamento por país) antes de realizar o merge da PR.
2. **Ao disparar a `INT-K2` (Onda 1 em `2026-12-23` ou após):** conferir novamente por GET os preços efetivos de `CAN`, `GBR`, `AUS` e `PHL` antes de marcar cada território na disponibilidade, dado o erro de cálculo automático observado no diálogo multi-país em `2026-12-21` (`AUD` e `PHP`).
3. **Nenhuma decisão nova bloqueia a Onda 1.**

---

## O que a próxima task precisa saber

- **Controlador / `INT-K2` (Onda 1):**
  - Os 31 modelos de suporte em inglês e o plano de reversão por país (NZ + Onda 1) estão prontos em `docs/legal/internacional/`.
  - **Lembrete de verificação de preço:** na `INT-K2`, confirmar os valores em vigor em `2026-12-23` (`CAD 39.99/199.99`, `GBP 29.99/149.99`, `AUD 49.99/249.99`, `PHP 1,490/7,490`) via `GET /iris/v1/subscriptions/<id>/prices?filter[territory]=<ISO>&include=subscriptionPricePoint` antes de abrir cada território.
  - **Atualização menor futura na matriz (`INT-B1`):** o URL dos Termos Apple Media Services CA em francês responde HTTP 200 em `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html` (não `.../ca/terms.html`).
- **Quando a `1.9.0` for publicada:** as duas notas operacionais internas em `respostas-de-suporte-por-pais.md` (formato de data `MM/DD/YYYY` em `1.8.0` e fallback do widget em aparelho só `fr-CA` na `1.8.0`) deixarão de ser necessárias.
