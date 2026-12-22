# Plano de reversão por país — Nova Zelândia e Onda 1 (App Store, iOS)

> **Aviso obrigatório:** este documento **não é parecer jurídico** e **não substitui** orientação de advogado licenciado em cada jurisdição. Trata-se de runbook operacional elaborado em **2026-12-22** para os cinco países do ciclo atual da abertura internacional (**Nova Zelândia** + **Onda 1: Canadá, Reino Unido, Austrália e Filipinas**), complementando o [plano de reversão dos EUA](../../store/eua/plano-de-reversao.md) e o [roteiro de abertura](../../store/ROTEIRO_ABERTURA_PAISES.md).
>
> **Regra de evidência:** todo passo de console e todo efeito documentado cita a página oficial da Apple lida em **2026-12-22** (HTTP 200). Qualquer comportamento que não conste explicitamente em página pública da Apple aparece marcado como **`não verificado`**.

---

## 1. Governança — quem decide e o que nunca fazer

1. **Quem decide:** **exclusivamente o dono (`Anderson Melo`)**, titular da conta (*Account Holder*) na Apple.
2. **Nenhuma ação externa sem ordem explícita:** nenhum agente ou automação abre, fecha território, cancela preço ou altera disponibilidade no App Store Connect sem ordem expressa do dono no momento da execução.
3. **Permissão técnica da Apple:** segundo a documentação oficial da Apple lida em `2026-12-22`, **remover um país ou região da disponibilidade de uma assinatura auto-renovável exige obrigatoriamente a função `Account Holder`** (*"You must be the Account Holder in order to remove countries or regions, as this will impact existing subscribers"*).
4. **Cuidado crítico — nunca usar os botões globais de remoção ao fechar apenas um país:**
   - **NÃO clicar em `Remove App From Sale`** (*Pricing and Availability*, rodapé): isso retira o app de **todos os 175 países**, derrubando inclusive Brasil e Estados Unidos.
   - **NÃO clicar em `Removing from Sale`** na página da assinatura: isso retira a assinatura da venda **globalmente** (incluindo Brasil e Estados Unidos) e interrompe renovações globais.
   - Para fechar **um único país**, desmarque **apenas aquele território** nas listas de disponibilidade do app e de cada assinatura (Seção 3).

---

## 2. Estado operacional medido em `2026-12-22`

Identificadores no App Store Connect (lidos em `docs/store/ROTEIRO_ABERTURA_PAISES.md` e `radiant-app/eas.json:103`):
- **App (`RadTech Daily` / `Radiant — Radiologia`):** `6797078156`
- **Assinatura Mensal (`com.andersonmelo.radiant.ilimitado.mensal`):** `6812298965`
- **Assinatura Anual (`com.andersonmelo.radiant.ilimitado.anual`):** `6812340573`
- **Grupo de assinaturas:** `Radiant Ilimitado` (`RadTech Daily Unlimited` em `en-US`)

| Onda | País (`ISO`) | Estado em `2026-12-22` | Preço aprovado (mensal / anual) | Preço antigo (se aberto antes da vigência) | Limiar Apple de consentimento em aumento de preço (lido `2026-12-22`) |
| --- | --- | --- | --- | --- | --- |
| 0 (sonda) | **Nova Zelândia** (`NZL`) | **Aberta** desde `2026-12-21` (ficha em inglês) | `NZD 49.99` / `NZD 249.99` (em vigor desde `2026-12-21`) | `NZD 4.99` / `NZD 39.99` | `NZD 10` (não anual) / `NZD 100` (anual) |
| 1 | **Canadá** (`CAN`) | **Fechada** (preço agendado para `2026-12-23`) | `CAD 39.99` / `CAD 199.99` | `CAD 3.99` / `CAD 29.99` | `CAD 7` (não anual) / `CAD 70` (anual) |
| 1 | **Reino Unido** (`GBR`) | **Fechada** (preço agendado para `2026-12-23`) | `GBP 29.99` / `GBP 149.99` | `GBP 2.99` / `GBP 22.99` | `GBP 5` (não anual) / `GBP 50` (anual) |
| 1 | **Austrália** (`AUS`) | **Fechada** (preço agendado para `2026-12-23`) | `AUD 49.99` / `AUD 249.99` | `AUD 4.99` / `AUD 39.99` | `AUD 8` (não anual) / `AUD 80` (anual) |
| 1 | **Filipinas** (`PHL`) | **Fechada** (preço agendado para `2026-12-23`) | `PHP 1,490` / `PHP 7,490` | `PHP 199` / `PHP 1,490` | `PHP 300` (não anual) / `PHP 3,000` (anual) |

*(Fonte dos limiares: Apple Developer Help — `Auto-renewable subscription price increase thresholds`, lida em `2026-12-22`. Nenhum dos cinco países está na lista de "Consent required" para qualquer aumento, como Áustria e Alemanha — nesses cinco países o consentimento dispara quando o aumento supera 50% **e** o limiar da tabela, ou se houve aumento nos últimos 12 meses.)*

---

## 3. Procedimento padrão no App Store Connect para tirar um país da venda

Execute sempre nesta ordem, sob decisão e clique do **dono (`Account Holder`)**, mantendo **Brasil** e **Estados Unidos** marcados em todas as telas.

### Passo A — Tirar o aplicativo da venda no país

1. Abrir **App Store Connect → Apps → `RadTech Daily` (`6797078156`)**.
2. Na barra lateral, clicar em **Pricing and Availability** (*Preços e disponibilidade*) e rolar até **App Availability** (*Disponibilidade do app*).
3. Em **App Availability**, clicar em **Manage** (*Gerenciar*).
4. Em **Availability**, clicar em **Manage Availability** (*Gerenciar disponibilidade*).
5. No diálogo exibido, **desmarcar apenas o país-alvo** (ex.: `New Zealand`, `Canada`, `United Kingdom`, `Australia` ou `Philippines`). Confirmar que a caixa inferior *"make available in all future countries or regions"* segue **desmarcada** e que **Brazil** e **United States** seguem **marcados**.
6. Clicar em **Next** e depois em **Confirm**.
7. **Prazo documentado pela Apple:** tem efeito imediato, mas pode levar **até 24 horas** para propagar a todos os usuários.
8. **Conferência somente leitura (GET, com a sessão do dono):**
   - API interna: `GET /iris/v2/appAvailabilities/6797078156?include=territoryAvailabilities` — confirmar `available: false` apenas no código ISO do país removido (`NZL`, `CAN`, `GBR`, `AUS` ou `PHL`) e `available: true` em `BRA` e `USA`.
   - Vitrine pública (após propagação): `https://apps.apple.com/<cc>/app/id6797078156` (`nz`, `ca`, `gb`, `au`, `ph`).

**Fonte primária Apple (lida em `2026-12-22`):** *Manage availability for your app on the App Store* (`https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store/`).

---

### Passo B — Tirar as duas assinaturas da venda no país

> **Atenção:** a disponibilidade de cada assinatura é uma **lista separada** da disponibilidade do app (`AGENTS.md`, lição de `2026-12-17 a 19`). Remover o app no Passo A não desmarca automaticamente o país nas assinaturas — quem já instalou o app naquele país ainda poderia iniciar uma nova assinatura se o Passo B não for executado.

Repetir os passos abaixo para **ambas** as assinaturas — **Mensal (`6812298965`)** e **Anual (`6812340573`)**:

1. Abrir **App Store Connect → Apps → `RadTech Daily` (`6797078156`)**.
2. Na barra lateral, em **Monetization**, clicar em **Subscriptions** (*Assinaturas*).
3. Clicar no grupo de assinaturas (`Radiant Ilimitado` / `RadTech Daily Unlimited`).
4. Clicar na assinatura (**Mensal** primeiro; depois repetir para a **Anual**).
5. Na seção **Availability** (*Disponibilidade*; na assinatura anual o diálogo apareceu no console em `2026-12-21` como *"Disponibilidade de cobrança antecipada"*, mesma lista de países), clicar em **Edit** (*Editar*).
6. No diálogo exibido (logado como **Account Holder**), **desmarcar apenas o país-alvo**, ler atentamente o aviso do diálogo sobre assinantes existentes e confirmar que **Brazil** e **United States** permanecem marcados.
7. Clicar em **Done** (*Concluir*).
8. No canto superior direito, clicar em **Save** (*Salvar*).
9. **Conferência somente leitura (GET, com a sessão do dono):**
   - `GET /iris/v1/subscriptions/6812298965/subscriptionAvailability?include=availableTerritories`
   - `GET /iris/v1/subscriptions/6812340573/subscriptionAvailability?include=availableTerritories`
   - Confirmar ausência do código ISO removido e permanência de `BRA` e `USA`.

**Fonte primária Apple (lida em `2026-12-22`):** *Set availability for an auto-renewable subscription* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-availability-for-an-auto-renewable-subscription/`).

---

### Passo C — Correção ou cancelamento em caso de erro de preço

Use este passo **junto com os Passos A e B** se o país já estiver aberto com preço errado, ou **isoladamente** se o país ainda estiver fechado (caso da Onda 1 antes da abertura):

1. **Se o preço errado ainda estiver agendado (antes da data de vigência, ex.: antes de `2026-12-23`):**
   - Em **Apps → `RadTech Daily` → Subscriptions → [Grupo] → [Assinatura]** → seção **Subscription Prices** → clicar em **View all Subscription Pricing**.
   - Localizar a linha da alteração planejada, passar o cursor sobre o lado direito até aparecer o botão de exclusão **`—` (Delete)**, clicar nele e confirmar **Delete** no diálogo *(alternativa documentada: agendar uma nova alteração de preço para o mesmo território sobrescreve a anterior, pois a Apple permite apenas uma alteração futura por país e plano)*.
   - **Nota da Apple:** em certos casos (ex.: ajuste de imposto/câmbio ou quando um preço ajustado manualmente está iniciando), o console pode impedir a exclusão da linha agendada — nesse caso, **manter o país fechado** nos Passos A e B até agendar o valor correto.
2. **Se o preço errado já estiver em vigor:**
   - **A Apple não permite "desfazer" uma alteração já em vigor** (nem aumento nem redução).
   - Se o erro for grave (por exemplo, país aberto com preço antigo 10× menor ou com degrau multiplicado errado): executar primeiro os **Passos A e B** para interromper novas vendas no país, e então em **Subscription Prices → `+` → Plan Subscription Price Change** agendar o preço corrigido para o território (a Apple exige geralmente **1 a 2 dias de antecedência**; clicar em **See Additional Prices** para valores fora da lista curta, como `249.99` ou `7,490`).
   - **Conferência somente leitura (GET):** `GET /iris/v1/subscriptions/<id>/prices?filter[territory]=<ISO>&include=subscriptionPricePoint` em `6812298965` e `6812340573`.
   - Só reabrir o país (se o dono decidir) **após** a data em que o preço correto estiver efetivamente em vigor.

**Fontes primárias Apple (lidas em `2026-12-22`):** *Manage pricing for auto-renewable subscriptions* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/`) e *App Store pricing and availability start times by country or region* (`https://developer.apple.com/help/app-store-connect/reference/app-store-pricing-and-availability-start-times-by-country-or-region/`).

---

### Passo D — O que acontece com quem já baixou e com quem já assina

| Situação | O que acontece na prática | Fonte primária Apple (lida em `2026-12-22`) / Código |
| --- | --- | --- |
| **Usuários que já baixaram o app no país fechado** | O app **não é removido** do iPhone e continua funcionando normalmente offline/local-first. Quem já baixou **continua recebendo atualizações** e pode **baixar novamente** pelo histórico de compras da Apple enquanto o contrato da conta permanecer ativo. | *Manage availability for your app on the App Store* (`https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store/`) |
| **Acesso ao conteúdo pago durante o ciclo já pago** | Pelo *Paid Apps Agreement*, o desenvolvedor é obrigado a entregar o conteúdo completo até o fim da duração paga. Clientes que já compraram mantêm acesso e suas transações continuam legíveis pelo StoreKit. No `RadTech Daily`, isso funciona automaticamente porque o app lê `Transaction.currentEntitlements` localmente, sem servidor próprio. | *Set availability for an auto-renewable subscription* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-availability-for-an-auto-renewable-subscription/`); *In-App Purchase statuses* (`https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-statuses/`); `radiant-app/modules/radiant-storekit/ios/RadiantStoreKitModule.swift:91-97` |
| **Novas compras e renovações futuras ao desmarcar UM único país (Passo B)** | A Apple exige a função **Account Holder** para remover países da disponibilidade da assinatura *"as this will impact existing subscribers"*. Novos usuários daquele país não conseguem assinar. **Ponto `não verificado` em página pública da Apple em `2026-12-22`:** a documentação pública não explicita textualmente se desmarcar um único território em *Availability → Edit* cancela automaticamente as renovações futuras só daquele território no fim do ciclo atual ou apenas impede novas assinaturas (ao contrário do botão global `Removing from Sale`, que a Apple documenta explicitamente como interrompendo novas adesões **e** renovações). **Ação obrigatória no momento do clique:** ler e registrar a mensagem exata do diálogo de confirmação do App Store Connect ao desmarcar o país. | *Set availability for an auto-renewable subscription* (lido em `2026-12-22` — efeito exato sobre auto-renovação de território único: **`não verificado`**) |
| **Descontinuação global da assinatura (`Removing from Sale` — só em emergência global, NUNCA para 1 país)** | Interrompe novas adesões e renovações globalmente; a Apple exige prazo mínimo de **31 dias** entre retirar da venda e encerrar o serviço para mensais, recomenda avisar assinantes com pelo menos 31 dias de antecedência e exige **contatar a Apple** caso não seja possível entregar o conteúdo até o fim de assinaturas com duração maior que 1 mês (como o plano anual). | *Set availability for an auto-renewable subscription* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-availability-for-an-auto-renewable-subscription/`) |
| **Reembolsos e cobranças já feitas** | Fechar o país **não estorna** cobranças já processadas. Assinantes continuam podendo cancelar em *iOS Settings → [Nome] → Subscriptions* e solicitar reembolso ou desistência diretamente à Apple em `https://reportaproblem.apple.com`. Quando a Apple aprova um reembolso, o app recebe o evento via `Transaction.updates` e reverte as vidas para 5 recarregáveis sem apagar o progresso. | Apple Support `118223` (`https://support.apple.com/en-us/118223`); Apple Support `118428` (`https://support.apple.com/en-us/118428`); `radiant-app/src/features/subscription/SubscriptionService.ts:168-175,291-298` |
| **Assinantes existentes quando há ajuste de preço (Passo C)** | **Redução de preço:** assinantes existentes renovam automaticamente pelo preço mais baixo (não há opção de preservar preço maior). **Aumento de preço:** o dono escolhe entre **preservar** o preço atual para assinantes existentes ou **aplicar** o aumento (o que gera aviso prévio da Apple — 27 dias por e-mail / 7 dias push — ou pedido de consentimento expresso 60 dias antes no anual / 27 dias no mensal quando ultrapassa 50% + limiar do país ou houve aumento nos últimos 12 meses; sem consentimento, a assinatura expira no fim do ciclo atual). | *Manage pricing for auto-renewable subscriptions* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/`) |
| **Versão antiga com defeito legal ou de usabilidade** | Se uma versão já em `Ready for Distribution` apresentar problema legal ou de usabilidade, a Apple exige enviar atualização corretiva; não sendo possível enviar atualização, deve-se remover o app da App Store (no país afetado, via Passo A). Para versões anteriores ainda baixáveis em aparelhos antigos, usa-se *Pricing and Availability → Last-Compatible Version Settings*. | *Make a version unavailable for download* (`https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/make-a-version-unavailable-for-download/`) |

---

## 4. Plano de reversão detalhado por país

### 4.1 Nova Zelândia (`NZL`) — Onda 0 (aberta desde `2026-12-21`)

- **Estado em `2026-12-22`:** aberta na App Store com ficha em inglês (`RadTech Daily`, `NZD 49.99` mensal / `NZD 249.99` anual).
- **Sinais que justificam fechar o país:**
  1. **Reclamação ou notificação de autoridade:** notificação do *Office of the Privacy Commissioner* (**OPC NZ**, *Privacy Act 2020* / IPP 3A) ou da *Commerce Commission* (*Consumer Guarantees Act 1993* / *Fair Trading Act 1986*).
  2. **Exigência legal ou disputa de marca não atendida:** notificação de marca/conflito envolvendo `RadTech Daily` ou `"Radiant"` (lembrar da presença local de `Radiant Radiology Patient`, `id=6450561634`, na App Store NZ; busca no IPONZ não verificada), ou exibição indevida da ficha em português expondo `"Radiant"` na vitrine NZ.
  3. **Erro de preço ou cobrança:** detecção de cobrança em `NZD 4.99` / `NZD 39.99` (preço antigo) ou divergência grave entre a vitrine, a tela de planos e o recibo Apple.
  4. **Defeito grave específico da loja NZ:** falha sistemática de compra/restauração ou onda anormal de reembolsos reportada por usuários na NZ.
- **Passo exato no App Store Connect:**
  1. Executar **Passo A** desmarcando **`New Zealand`** em *Pricing and Availability → App Availability → Manage → Manage Availability* (manter Brasil e EUA).
  2. Executar **Passo B** (como `Account Holder`) desmarcando **`New Zealand`** nas assinaturas `6812298965` (Mensal) e `6812340573` (Anual).
  3. Se o gatilho for erro de preço: executar **Passo C** para `NZL` (agendar preço corrigido; lembrar que aumento > 50% e > `NZD 10` mensal / `NZD 100` anual exige consentimento se aplicado a assinantes ativos).
  4. Conferir por GET `/iris/v2/appAvailabilities/6797078156?include=territoryAvailabilities` e `/iris/v1/subscriptions/<id>/subscriptionAvailability?include=availableTerritories`.
- **O que acontece com quem já assina na NZ:** mantém acesso ao app e às vidas ilimitadas até o fim do período já pago (conteúdo local-first + StoreKit `currentEntitlements`), continua recebendo atualizações e pode pedir reembolso via `https://reportaproblem.apple.com` sem restrição aos direitos do CGA 1993. Efeito sobre renovação futura em desmarcação isolada de território: ler diálogo de confirmação da Apple (`não verificado` em página pública).
- **Quem decide:** **o dono (`Anderson Melo`, Account Holder).**
- **Fontes primárias Apple (lidas em `2026-12-22`):** *Manage availability for your app*, *Set availability for an auto-renewable subscription*, *Manage pricing for auto-renewable subscriptions*, *Auto-renewable subscription price increase thresholds*, *In-App Purchase statuses*, Apple Support `118223` / `118428` e Apple Media Services NZ (`https://www.apple.com/legal/internet-services/itunes/nz/terms.html`).

---

### 4.2 Canadá (`CAN`) — Onda 1 (preço em vigor em `2026-12-23`, ainda fechada)

- **Estado em `2026-12-22`:** fechada; preços aprovados (`CAD 39.99` mensal / `CAD 199.99` anual) agendados para `2026-12-23`.
- **Sinais que justificam fechar o país (ou cancelar a abertura):**
  1. **Reclamação ou notificação de autoridade:** notificação da **OQLF** (*Office québécois de la langue française*, *Charter of the French Language* / Lei 96, Arts. 52/55 sobre ficha e páginas web em inglês em Quebec — risco residual conhecido da decisão I8; a Apple não permite excluir Quebec isoladamente do território `CAN`), da **CAI** (Quebec Lei 25), do **OPC Canada** (PIPEDA) ou do **OPC Quebec** (*Consumer Protection Act*, renovação automática anual > 60 dias).
  2. **Exigência legal ou de marca não atendida:** exigência formal de disponibilização em francês que o projeto não atende hoje (ou criação futura de versão em francês em outro país sem oferta em Quebec, quebrando a exceção do Art. 52.1), ou notificação de marca (busca no CIPO não verificada).
  3. **Erro de preço:** território aberto antes da vigência de `2026-12-23` cobrando `CAD 3.99` / `CAD 29.99`, ou preço salvo fora da tabela aprovada (`CAD 39.99` / `CAD 199.99`).
  4. **Defeito de vitrine:** loja canadense exibindo ficha em português (`"Radiant"`) em vez de `RadTech Daily` em inglês.
- **Passo exato no App Store Connect:**
  - *Se ainda fechado e houver erro no preço agendado para `2026-12-23`:* executar **Passo C (item 1)** cancelando ou sobrescrevendo o preço agendado em `CAN` nas duas assinaturas **antes** de abrir o país.
  - *Se já aberto:*
    1. Executar **Passo A** desmarcando **`Canada`** em *App Availability → Manage → Manage Availability*.
    2. Executar **Passo B** (como `Account Holder`) desmarcando **`Canada`** nas assinaturas `6812298965` e `6812340573`.
    3. Se o gatilho for erro de preço em vigor: executar **Passo C (item 2)** para `CAN` (limiar Apple de consentimento em aumento: `CAD 7` mensal / `CAD 70` anual).
    4. Conferir por GET nas rotas `/iris/` com `territory=CAN`.
- **O que acontece com quem já assina no Canadá:** mantém acesso completo até o fim do período já pago (local-first + StoreKit), continua recebendo atualizações e pode cancelar/pedir reembolso pela Apple (`https://reportaproblem.apple.com`), preservando direitos provinciais de consumo (incl. Quebec). Efeito sobre renovação futura em desmarcação isolada de território: ler diálogo de confirmação da Apple (`não verificado` em página pública).
- **Quem decide:** **o dono (`Anderson Melo`, Account Holder).**
- **Fontes primárias Apple (lidas em `2026-12-22`):** *Manage availability for your app*, *Set availability for an auto-renewable subscription*, *Manage pricing for auto-renewable subscriptions*, *Auto-renewable subscription price increase thresholds*, *In-App Purchase statuses*, Apple Support `118223` / `118428` e Apple Media Services CA (`https://www.apple.com/legal/internet-services/itunes/ca/terms.html` e FR `https://www.apple.com/ca/fr/legal/internet-services/itunes/cafr/terms.html`).

---

### 4.3 Reino Unido (`GBR`) — Onda 1 (preço em vigor em `2026-12-23`, ainda fechada)

- **Estado em `2026-12-22`:** fechada; preços aprovados (`GBP 29.99` mensal / `GBP 149.99` anual) agendados para `2026-12-23`.
- **Sinais que justificam fechar o país (ou cancelar a abertura):**
  1. **Reclamação ou notificação de autoridade:** notificação do **ICO** (*UK GDPR* Art. 27 — exigência de representante no Reino Unido caso a exceção do Art. 27(2)(a) seja questionada — ou *UK Children's Code* / Padrão 13) ou da **CMA** / *Trading Standards* (*Consumer Rights Act 2015*, *Consumer Contracts Regulations 2013* ou novo regime de assinaturas do **DMCC Act 2024**, em vigor em **`2027-01-01`**).
  2. **Exigência legal ou de marca não atendida:** descoberta em `2027-01-01` de obrigação dentro do app sob o *DMCC Act 2024* que o StoreKit UK não cubra sozinho, ou notificação de marca envolvendo `Radiant Radiology Patient` (`id=6450561634`, presente na App Store GB), `Radiant Notes eLibrary` (`id=6754548485`) ou possível clone pós-Brexit da EUTM `011826963` no UKIPO (não verificado).
  3. **Erro de preço:** abertura com `GBP 2.99` / `GBP 22.99` (preço antigo) ou divergência em relação a `GBP 29.99` / `GBP 149.99`.
  4. **Defeito de vitrine:** loja britânica exibindo ficha em português (`"Radiant"`).
- **Passo exato no App Store Connect:**
  - *Se ainda fechado e houver erro no preço agendado para `2026-12-23`:* executar **Passo C (item 1)** em `GBR` antes de abrir.
  - *Se já aberto:*
    1. Executar **Passo A** desmarcando **`United Kingdom`** em *App Availability → Manage → Manage Availability*.
    2. Executar **Passo B** (como `Account Holder`) desmarcando **`United Kingdom`** nas assinaturas `6812298965` e `6812340573`.
    3. Se o gatilho for erro de preço em vigor: executar **Passo C (item 2)** para `GBR` (limiar Apple de consentimento em aumento: `GBP 5` mensal / `GBP 50` anual).
    4. Conferir por GET nas rotas `/iris/` com `territory=GBR`.
- **O que acontece com quem já assina no Reino Unido:** mantém acesso integral até o fim do período já pago (local-first + StoreKit), continua recebendo atualizações e mantém direito de cancelamento e reembolso/desistência de 14 dias via Apple (`https://reportaproblem.apple.com`) sob o *Consumer Rights Act 2015* / termos Apple UK. Efeito sobre renovação futura em desmarcação isolada de território: ler diálogo de confirmação da Apple (`não verificado` em página pública).
- **Quem decide:** **o dono (`Anderson Melo`, Account Holder).**
- **Fontes primárias Apple (lidas em `2026-12-22`):** *Manage availability for your app*, *Set availability for an auto-renewable subscription*, *Manage pricing for auto-renewable subscriptions*, *Auto-renewable subscription price increase thresholds*, *In-App Purchase statuses*, Apple Support `118223` / `118428` e Apple Media Services UK (`https://www.apple.com/legal/internet-services/itunes/uk/terms.html`).

---

### 4.4 Austrália (`AUS`) — Onda 1 (preço em vigor em `2026-12-23`, ainda fechada)

- **Estado em `2026-12-22`:** fechada; preços aprovados (`AUD 49.99` mensal / `AUD 249.99` anual) agendados para `2026-12-23`.
- **Sinais que justificam fechar o país (ou cancelar a abertura):**
  1. **Reclamação ou notificação de autoridade:** notificação da **ACCC** (*Australian Consumer Law* — garantias estatutárias, alegação enganosa ou prática de assinatura) ou do **OAIC** (*Privacy Act 1988* — por exemplo, questionamento sobre enquadramento educacional vs. serviço de saúde ou eventual fim da isenção de pequena empresa ≤ AUD 3M).
  2. **Exigência legal ou de marca não atendida:** notificação da clínica australiana *Radiant Radiology* (`Radiant Radiology Patient`, `id=6450561634`, Queensland) ou disputa no IP Australia (busca interativa não verificada), especialmente se houver qualquer exibição residual de `"Radiant"` em vez de `RadTech Daily`.
  3. **Erro de preço:** abertura com `AUD 4.99` / `AUD 39.99` (preço antigo) ou com o valor errado que o console da Apple chegou a sugerir automaticamente em `2026-12-21` (`AUD 229.99` no anual, corrigido manualmente para `AUD 249.99`).
  4. **Defeito de vitrine ou classificação:** loja australiana exibindo ficha em português ou questionamento de classificação etária.
- **Passo exato no App Store Connect:**
  - *Se ainda fechado e houver erro no preço agendado para `2026-12-23`:* executar **Passo C (item 1)** em `AUS` antes de abrir.
  - *Se já aberto:*
    1. Executar **Passo A** desmarcando **`Australia`** em *App Availability → Manage → Manage Availability*.
    2. Executar **Passo B** (como `Account Holder`) desmarcando **`Australia`** nas assinaturas `6812298965` e `6812340573`.
    3. Se o gatilho for erro de preço em vigor: executar **Passo C (item 2)** para `AUS` (limiar Apple de consentimento em aumento: `AUD 8` mensal / `AUD 80` anual).
    4. Conferir por GET nas rotas `/iris/` com `territory=AUS`.
- **O que acontece com quem já assina na Austrália:** mantém acesso integral até o fim do período já pago (local-first + StoreKit), continua recebendo atualizações e mantém todas as garantias estatutárias não renunciáveis da *Australian Consumer Law* e pedidos de reembolso pela Apple (`https://reportaproblem.apple.com`). Efeito sobre renovação futura em desmarcação isolada de território: ler diálogo de confirmação da Apple (`não verificado` em página pública).
- **Quem decide:** **o dono (`Anderson Melo`, Account Holder).**
- **Fontes primárias Apple (lidas em `2026-12-22`):** *Manage availability for your app*, *Set availability for an auto-renewable subscription*, *Manage pricing for auto-renewable subscriptions*, *Auto-renewable subscription price increase thresholds*, *In-App Purchase statuses*, Apple Support `118223` / `118428` e Apple Media Services AU (`https://www.apple.com/legal/internet-services/itunes/au/terms.html`).

---

### 4.5 Filipinas (`PHL`) — Onda 1 (preço em vigor em `2026-12-23`, ainda fechada)

- **Estado em `2026-12-22`:** fechada; preços aprovados (`PHP 1,490` mensal / `PHP 7,490` anual) agendados para `2026-12-23`.
- **Sinais que justificam fechar o país (ou cancelar a abertura):**
  1. **Reclamação ou notificação de autoridade:** notificação da **NPC** (*National Privacy Commission*, *Data Privacy Act* RA 10173 / NPC Circular 2022-04) ou do **DTI / E-Commerce Bureau** (*Consumer Act* RA 7394 / *Internet Transactions Act* RA 11967).
  2. **Erro de preço (risco alto já observado no console):** em `2026-12-21`, o diálogo multi-país da Apple propôs automaticamente `PHP 1,990` no mensal e `PHP 9,990` no anual (corrigidos manualmente para `PHP 1,490` e `PHP 7,490`). Qualquer divergência para cima (`1,990` / `9,990`) ou abertura com o preço antigo (`PHP 199` / `PHP 1,490`) justifica segurar ou fechar o território imediatamente.
  3. **Exigência legal ou de marca não atendida:** notificação de marca na IPOPHL (busca interativa não verificada) ou obrigação fiscal/regulatória local nova não coberta pela Apple.
  4. **Defeito de vitrine ou cobrança:** loja filipina exibindo ficha em português ou falha recorrente em pagamentos locais da App Store PH.
- **Passo exato no App Store Connect:**
  - *Se ainda fechado e houver erro no preço agendado para `2026-12-23`:* executar **Passo C (item 1)** em `PHL` antes de abrir.
  - *Se já aberto:*
    1. Executar **Passo A** desmarcando **`Philippines`** em *App Availability → Manage → Manage Availability*.
    2. Executar **Passo B** (como `Account Holder`) desmarcando **`Philippines`** nas assinaturas `6812298965` e `6812340573`.
    3. Se o gatilho for erro de preço em vigor: executar **Passo C (item 2)** para `PHL` (limiar Apple de consentimento em aumento: `PHP 300` mensal / `PHP 3,000` anual).
    4. Conferir por GET nas rotas `/iris/` com `territory=PHL`.
- **O que acontece com quem já assina nas Filipinas:** mantém acesso integral até o fim do período já pago (local-first + StoreKit), continua recebendo atualizações e pode cancelar ou pedir reembolso pela Apple (`https://reportaproblem.apple.com`), preservando os direitos do consumidor sob a legislação filipina. Efeito sobre renovação futura em desmarcação isolada de território: ler diálogo de confirmação da Apple (`não verificado` em página pública).
- **Quem decide:** **o dono (`Anderson Melo`, Account Holder).**
- **Fontes primárias Apple (lidas em `2026-12-22`):** *Manage availability for your app*, *Set availability for an auto-renewable subscription*, *Manage pricing for auto-renewable subscriptions*, *Auto-renewable subscription price increase thresholds*, *In-App Purchase statuses*, Apple Support `118223` / `118428` e Apple Media Services PH (`https://www.apple.com/legal/internet-services/itunes/ph/terms.html`).

---

## 5. Ação transversal que bloqueia novos envios se não cumprida (`2027-01-12`)

Independentemente de reversão por país, permanece o prazo oficial da Apple de **`2027-01-12`** para responder **"Não"** às duas perguntas novas do questionário de classificação etária (`Shared Location` e `Dating and Relationships`, conferido na `INT-B2` em `https://developer.apple.com/news/?id=yxkh08us`). O não preenchimento até o prazo impede atualizações futuras do app (incluindo eventuais correções emergenciais).

---

## 6. Índice de fontes primárias da Apple (todas lidas em `2026-12-22`)

| # | Passo / tema coberto | Documento oficial Apple | URL | Status HTTP e data de leitura |
| ---: | --- | --- | --- | --- |
| 1 | Tirar app da venda em país específico (Passo A), prazo de 24 h, atualizações e redownload para quem já baixou, alerta sobre `Remove App From Sale` | *Manage availability for your app on the App Store* | `https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store/` | HTTP 200 · `2026-12-22` |
| 2 | Remover assinatura de país específico (Passo B), exigência de `Account Holder`, impacto em assinantes, regra de 31 dias e entrega do período pago em `Removing from Sale` | *Set availability for an auto-renewable subscription* | `https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-availability-for-an-auto-renewable-subscription/` | HTTP 200 · `2026-12-22` |
| 3 | Cancelar preço agendado (`—` Delete), irreversibilidade de preço em vigor, redução vs. aumento, prazos de aviso (27/60 dias) e preservação de preço (Passo C) | *Manage pricing for auto-renewable subscriptions* | `https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/` | HTTP 200 · `2026-12-22` |
| 4 | Limiares exatos de consentimento em aumento de preço para NZL, CAN, GBR, AUS e PHL | *Auto-renewable subscription price increase thresholds* | `https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/auto-renewable-subscription-price-increase-thresholds/` | HTTP 200 · `2026-12-22` |
| 5 | Acesso preservado e disponibilidade de transações no StoreKit quando IAP/assinatura sai de venda | *In-App Purchase statuses* | `https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/in-app-purchase-statuses/` | HTTP 200 · `2026-12-22` |
| 6 | Horários de vigência e janela de até 24 h por país/região | *App Store pricing and availability start times by country or region* | `https://developer.apple.com/help/app-store-connect/reference/app-store-pricing-and-availability-start-times-by-country-or-region/` | HTTP 200 · `2026-12-22` |
| 7 | Remover versão anterior de download / obrigação de atualização ou retirada para versão `Ready for Distribution` com questão legal | *Make a version unavailable for download* | `https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/make-a-version-unavailable-for-download/` | HTTP 200 · `2026-12-22` |
| 8 | Pedido de reembolso pelo usuário (`reportaproblem.apple.com`, atualização em 24–48 h) | *Request a refund for apps or content that you bought from Apple* (`118223`) | `https://support.apple.com/en-us/118223` | HTTP 200 · `2026-12-22` |
| 9 | Cancelamento de assinatura pelo usuário no iPhone | *Cancel a subscription from Apple* (`118428`) | `https://support.apple.com/en-us/118428` | HTTP 200 · `2026-12-22` |
| 10 | Termos Apple Media Services por loja (NZ, CA EN, CA FR, UK, AU, PH) | *Apple Media Services Terms and Conditions* | `nz`, `ca`, `ca/fr/.../cafr`, `uk`, `au`, `ph` (URLs completas na Seção 4) | HTTP 200 (6/6) · `2026-12-22` |

### O que permanece `não verificado` em fonte pública aberta da Apple (`2026-12-22`)

- **Auto-renovação de assinantes existentes ao desmarcar apenas UM país em *Availability → Edit*:** a Apple documenta que a ação exige `Account Holder` porque impacta assinantes existentes e documenta explicitamente a interrupção de renovações para `Removing from Sale` (global), mas não detalha em página pública aberta se a desmarcação de um único território cancela automaticamente renovações futuras só daquele território ao fim do ciclo atual ou apenas impede novas adesões. Confirmar na tela de confirmação do console no momento de uma eventual execução.
- **Visibilidade pública de avaliações/resenhas durante a retirada de um país:** mantido como `não verificado` (como no plano dos EUA).
