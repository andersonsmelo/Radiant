# Acompanhamento das duas primeiras semanas — abertura internacional (12 países, iOS)

> **INT-C4 · Elaborado em 2026-12-24.** Define o que conferir a cada dia nos primeiros 14 dias após a abertura dos 12 países novos na App Store (somente iOS), usando **apenas fontes que o projeto já possui**, deixando explícito o que **não é medido**, e ligando cada sinal aos limites objetivos de reversão por país (complementando [`plano-de-reversao-por-pais.md`](../../legal/internacional/plano-de-reversao-por-pais.md) e [`plano-de-reversao.md`](../eua/plano-de-reversao.md)).
>
> **Aviso operacional:** este documento **não é parecer jurídico**. Nenhuma alteração no App Store Connect (fechar assinatura, fechar país ou agendar preço) é executada sem ordem explícita do dono (`Anderson Melo`, *Account Holder*).

---

## Contexto medido na partida (2026-12-21 a 2026-12-24)

Fatos conferidos em [`docs/STATUS.md`](../../STATUS.md), [`docs/store/ROTEIRO_ABERTURA_PAISES.md`](../ROTEIRO_ABERTURA_PAISES.md), [`ADR-2026-12-23`](../../adr/ADR-2026-12-23-abertura-internacional-ondas-2-e-3.md) e [`k-envio-1-9-1-e-ondas-2-3.md`](../../evidence/2026-12-19-abertura-internacional/k-envio-1-9-1-e-ondas-2-3.md):

- **Onda 0 (sonda) — aberta em `2026-12-21`** (antes de `2026-12-24`): **Nova Zelândia** (`NZL`).
- **Onda 1 — aberta em `2026-12-23`** (antes de `2026-12-24`, com a versão `1.9.0`): **Canadá** (`CAN`), **Reino Unido** (`GBR`), **Austrália** (`AUS`) e **Filipinas** (`PHL`).
- **Ondas 2 e 3 — abertas em `2026-12-24` com a versão `1.9.1 (26)`**: **África do Sul** (`ZAF`), **Índia** (`IND`), **Nigéria** (`NGA`), **Irlanda** (`IRL`), **Portugal** (`PRT`), **Angola** (`AGO`) e **Moçambique** (`MOZ`).
- **Idioma das fichas em países lusófonos (medido em `2026-12-24`, às 09h55):** **Portugal** exibe a ficha `pt-PT` (`RadTech Daily`, subtítulo `Radiologia em aulas curtas`); **Angola e Moçambique** exibem a ficha **em inglês** (`en-GB`, subtítulo `Radiography Study & Review`), e não a ficha `pt-PT`.
- **Correção de preço de Angola e Moçambique (agendada e lida de volta em `2026-12-24`):** os dois países abriram em `2026-12-24` a `USD 29,99` (mensal) / `USD 149,99` (anual) e mudam para **`USD 1,99` / `USD 14,99` a partir de `2026-12-25`**.
- **União Europeia (`IRL` e `PRT`):** abertas sob declaração de **não comerciante** no DSA ([`ADR-2026-12-23`](../../adr/ADR-2026-12-23-abertura-internacional-ondas-2-e-3.md), decisão I5).
- **Ainda não medido em `2026-12-24`:** preço novo (`USD 1,99` / `USD 14,99`) na página pública de Angola e Moçambique (entra em `2026-12-25`); conta equivalente de renda para Índia e Nigéria; nome sob o ícone e widget em português fora do Brasil num iPhone físico (medido apenas no macOS na `INT-A4`); compra real em conta de qualquer um dos 12 países. As capturas de tela exibidas em Portugal, Angola e Moçambique ainda são as do Brasil (mostram `"Radiant"`).

---

## 1. Fontes reais disponíveis no projeto (e o que NÃO é medido hoje)

### 1.1 O que o projeto TEM hoje (reconferido em 2026-12-24)

| Fonte | Onde acessar | O que entrega | Limitação real |
| --- | --- | --- | --- |
| **Páginas públicas da App Store (12 territórios)** | `curl -sL https://apps.apple.com/<cc>/app/id6797078156` (somente leitura pública; **nunca** `itunes.apple.com/lookup`) | Disponibilidade HTTP 200, nome, subtítulo, idioma da página, versão exibida (`1.9.0`/`1.9.1`) e preços listados das assinaturas | Mostra a vitrine web pública, não o StoreKit num iPhone com conta local; propagação leva até 24 h |
| **App Store Connect — Avaliações e resenhas** | Apps → `RadTech Daily` (`6797078156`) → **Avaliações e resenhas** (*Ratings and Reviews*), filtrando por território e versão (`1.9.0` / `1.9.1`) | Nota média, texto de cada resenha, versão e país; permite responder ou denunciar resenha imprópria | Resenhas são voluntárias; podem levar horas para aparecer; volume baixo em países recém-abertos |
| **App Store Connect — App Analytics (Crashes)** | **App Analytics** → `RadTech Daily` → **Métricas → Falhas** (*Crashes*), filtrado por território e versão (`1.9.0` / `1.9.1`) | Contagem agregada de falhas por versão, país e aparelho | Só agrega usuários que **aceitaram compartilhar diagnóstico** com desenvolvedores e exige limiar mínimo (~5 usuários únicos) para exibir dados |
| **Xcode Organizer (Crashes)** | Xcode → **Window → Organizer → Crashes** | Pilhas de execução simbolicadas (*stack traces*) das falhas reportadas pela Apple | Também depende do opt-in de diagnóstico do usuário no iOS |
| **App Store Connect — App Analytics (Assinaturas) e Vendas e Tendências** | **App Analytics** → Assinaturas / **Vendas e Tendências** (*Sales and Trends*) → Assinaturas / **Relatórios financeiros**, filtrando por território | Downloads por país, novas assinaturas (`6812298965` mensal / `6812340573` anual), renovações, cancelamentos e reembolsos | Vendas e Tendências têm defasagem de ~24 h; reembolsos aparecem com atraso adicional |
| **Caixa de entrada de suporte (`anderson.smelo94@gmail.com`)** | E-mail público de suporte | Relatos de bugs, cobrança/restauração, idioma/terminologia, privacidade e avisos jurídicos ou de marca | Depende da leitura diária do dono; usar [`respostas-de-suporte-por-pais.md`](../../legal/internacional/respostas-de-suporte-por-pais.md) e [`suporte-respostas-en-US.md`](../eua/suporte-respostas-en-US.md) |
| **Páginas legais públicas (HTTP 200)** | `https://saudediagnostica.com/radtech-daily/en/privacy/`, `/radtech-daily/en/support/`, `/radiant/privacidade/`, `/radiant/suporte/` e EULA padrão da Apple (`stdeula`) | Confirmação de que as páginas referenciadas no app (`radiant-app/src/config/legal.ts`) e nas fichas (`en-US`, `pt-BR`, `pt-PT`) estão no ar | Conferência manual ou por `curl`; não há monitor automático de disponibilidade |

### 1.2 O que o projeto NÃO mede hoje (reconferido em `docs/legal/CONTRATO_TELEMETRIA.md` e `radiant-app/eas.json` em 2026-12-24)

- **Sentry / crash reporting em tempo real:** **desligado** no perfil `production` (`radiant-app/eas.json` declara `"SENTRY_DISABLE_AUTO_UPLOAD": "true"` e não define `SENTRY_DSN` nem `EXPO_PUBLIC_ENABLE_CRASH_REPORTING`). Falhas de usuários sem opt-in da Apple ou abaixo do limiar de ~5 usuários **não aparecem em lugar nenhum**.
- **Product analytics remoto:** **não existe** — nenhum adaptador de analytics é registrado em produção, trava imposta por AST no teste `telemetry-privacy-contract.test.ts` (não depende de flag).
- **Funil de conversão de assinatura dentro do app:** o `ConversionService` está ativo em produção (`"EXPO_PUBLIC_ENABLE_CONVERSION_PROMPTS": "true"` em `eas.json`), mas grava `lastInviteDay`, `sampleTakenAt` e os contadores dos 6 eventos (`invite_seen_hearts_empty`, `invite_seen_unit_complete`, `screen_opened`, `purchase_started`, `purchase_completed`, `sample_taken`) **exclusivamente em `AsyncStorage` local** (`STORAGE_KEYS.CONVERSION`) — nada sai do aparelho.
- **Taxa de conclusão por aula/unidade, erro por questão, uso da amostra de 30 minutos, widgets, decorações e notificações:** **não são medidos remotamente** (mesmo com `EXPO_PUBLIC_ENABLE_WIDGETS`, `EXPO_PUBLIC_ENABLE_DECORATIONS`, `EXPO_PUBLIC_ENABLE_PERSONALIZED_NOTIFICATIONS` e `EXPO_PUBLIC_ENABLE_RICH_FEEDBACK` em `"true"` no `production`).
- **Métricas de país via Game Center (liga semanal):** `EXPO_PUBLIC_ENABLE_LEAGUE` está `"true"` em `production`, mas é opcional e envia à Apple apenas o XP semanal escopado (`GKLocalPlayer.local.gamePlayerID`) para o placar `radiant.liga.semanal.xp`; não entrega telemetria por país nem dados ao desenvolvedor.
- **Retenção D1/D7 completa por país:** só existe a parcela opt-in do App Store Connect (*App Analytics → Retention*), sujeita a volume mínimo por território.
- **API pública / backend:** **inativa** (HTTP 502 medido em `2026-10-14`; `"EXPO_PUBLIC_ENABLE_REMOTE_SYNC": "false"` no perfil `production` de `eas.json`).
- **Experiência real em iPhone com conta de cada território:** não há aparelho de teste com conta local de nenhum dos 12 países.

---

## 2. Rotina diária (Dias 0 a 14, contando o Dia 0 pela data de abertura de cada onda)

Cada onda tem o seu próprio relógio de 14 dias a partir da data em que abriu na App Store:

| Onda | Países | Dia 0 (abertura) | Dia 1 | Dia 3 | Dia 7 (balanço S1) | Dia 14 (fechamento) |
| --- | --- | --- | --- | --- | --- | --- |
| **Onda 0 (sonda)** | `NZL` | `2026-12-21` | `2026-12-22` | `2026-12-24` | `2026-12-28` | `2027-01-04` |
| **Onda 1** | `CAN`, `GBR`, `AUS`, `PHL` | `2026-12-23` | `2026-12-24` | `2026-12-26` | `2026-12-30` | `2027-01-06` |
| **Ondas 2 e 3** | `ZAF`, `IND`, `NGA`, `IRL`, `PRT`, `AGO`, `MOZ` | `2026-12-24` | `2026-12-25` *(virada de preço `AGO`/`MOZ`)* | `2026-12-27` | `2026-12-31` | `2027-01-07` |

### Dia 0 de cada onda (data de abertura — já executado em `2026-12-21`, `2026-12-23` e `2026-12-24`)
- Conferir cada página pública da onda com `curl -sL https://apps.apple.com/<cc>/app/id6797078156`: HTTP 200, nome `RadTech Daily`, idioma esperado da ficha, versão liberada (`1.9.0` na Onda 1; `1.9.1` nas Ondas 2 e 3) e preços da tabela (até 24 h de propagação).
- Confirmar HTTP 200 nas páginas legais públicas em inglês (`/radtech-daily/en/privacy/` e `/support/`) e em português (`/radiant/privacidade/` — já com seção RGPD/CNPD publicada em `2026-12-23` — e `/suporte/`).
- Confirmar que `anderson.smelo94@gmail.com` recebe e-mails normalmente.

### Dia 1 de cada onda (com checagem obrigatória em `2026-12-25` para Angola e Moçambique)
- **Marco específico de `2026-12-25` (Dia 1 das Ondas 2 e 3):** rodar `curl -sL` em `ao` e `mz` para confirmar que os preços exibidos viraram de `USD 29,99 / USD 149,99` para **`USD 1,99 / USD 14,99`** (propagação pode levar até 24 h a partir da virada do dia no território).
- Conferir também nas lojas da Onda 0 e Onda 1 (`nz`, `ca`, `gb`, `au`, `ph`) se a página pública já propagou da `1.9.0` para a `1.9.1`.
- Executar os 4 passos de checagem diária abaixo.

### Dias 1 a 3 de cada onda — checagem diária (15 a 20 minutos)
1. **Caixa de suporte (`anderson.smelo94@gmail.com`):** ler 100% das mensagens; priorizar relatos de crash, compra cobrada sem desbloquear Unlimited, cobrança em preço errado (especialmente `AGO`/`MOZ`, `PHL` e `AUS`), idioma/nome incorreto, erro clínico/factual ou aviso jurídico/de marca/DSA. Responder com [`respostas-de-suporte-por-pais.md`](../../legal/internacional/respostas-de-suporte-por-pais.md) (Onda 0 e Onda 1) e [`suporte-respostas-en-US.md`](../eua/suporte-respostas-en-US.md).
2. **Avaliações e resenhas (App Store Connect, por território, versões `1.9.0` e `1.9.1`):** ler 100% das resenhas novas nos 12 países (e conferir Brasil e EUA para garantir zero regressão).
3. **Falhas (App Analytics → Crashes + Xcode Organizer):** verificar se surgiu assinatura de crash nova na `1.9.0` ou `1.9.1` (nos 12 países, no Brasil e nos EUA).
4. **Assinaturas e downloads (Vendas e Tendências, filtrado por território):** conferir se compras mensais e anuais registram na moeda esperada e se há reembolsos imediatos.
5. **Páginas públicas (`curl -sL`):** rechecar qualquer loja que ainda não tenha mostrado `1.9.1` ou o preço corrigido (`ao`/`mz`).

### Dias 4 a 7 de cada onda — checagem diária (10 a 15 minutos)
- Repetir os passos 1 a 4 acima.
- No **Dia 7 de cada onda** (`2026-12-28` para Onda 0; `2026-12-30` para Onda 1; `2026-12-31` para Ondas 2 e 3): consolidar a tabela da Semana 1 por país (downloads, assinaturas novas mensal/anual, cancelamentos, reembolsos, nota média, crashes opt-in, e-mails de suporte por tema) e decidir se algum defeito pede hotfix `1.9.2`.

### Dias 8 a 14 de cada onda — checagem a cada 2 dias no console (e diária no e-mail de suporte)
- Manter leitura **diária** de `anderson.smelo94@gmail.com`.
- A cada 2 dias, conferir *Ratings and Reviews*, *Crashes* e *Sales and Trends* (incluindo cancelamentos antecipados e reembolsos defasados).
- **Marco de `2027-01-01` (dentro da janela da Onda 1):** entrada em vigor do novo regime de assinaturas do *DMCC Act 2024* no Reino Unido (`GBR`) — vigiar qualquer comunicado da Apple no *Resolution Center* ou relato de usuário britânico.
- No **Dia 14 de cada onda** (`2027-01-04` Onda 0; `2027-01-06` Onda 1; **fechamento geral em `2027-01-07`**): registrar o balanço consolidado dos 12 países em [`docs/STATUS.md`](../../STATUS.md) (em run próprio do Loop) e listar pendências para a próxima versão (por exemplo: capturas `pt-PT` sem `"Radiant"`, conta de renda de Índia e Nigéria, e revisão de preços onde não houver conversão).

---

## 3. O que olhar por país (conferência de página pública)

**Regra obrigatória de leitura:** usar **sempre** a página pública com redirecionamento (`curl -sL https://apps.apple.com/<cc>/app/id6797078156`). **Nunca** usar `itunes.apple.com/lookup` para medir disponibilidade, versão ou classificação — já foi medido em `2026-12-21` e `2026-12-23` que o `lookup` fica atrás da página ou devolve vazio nos territórios novos.

```bash
for cc in nz ca gb au ph za in ng ie pt ao mz; do
  html=$(curl -sL -w "\n%{http_code}" "https://apps.apple.com/${cc}/app/id6797078156")
  code=$(printf "%s" "$html" | tail -n1)
  printf "%s -> HTTP %s\n" "$cc" "$code"
done
```

### Tabela de referência dos 12 países (o que a página pública precisa mostrar)

Fontes dos valores esperados: [`ROTEIRO_ABERTURA_PAISES.md`](../ROTEIRO_ABERTURA_PAISES.md) (medições de `2026-12-21` e `2026-12-23`), [`ADR-2026-12-23`](../../adr/ADR-2026-12-23-abertura-internacional-ondas-2-e-3.md) e [`k-envio-1-9-1-e-ondas-2-3.md`](../../evidence/2026-12-19-abertura-internacional/k-envio-1-9-1-e-ondas-2-3.md) (medição de `2026-12-24`, às 09h55).

| País (`<cc>` / `ISO`) | Onda (Dia 0) | Idioma da página e ficha esperada | Nome e subtítulo esperados | Preço esperado (mensal / anual) | Versão esperada | Pontos específicos a vigiar |
| --- | --- | --- | --- | --- | --- | --- |
| **Nova Zelândia** (`nz` / `NZL`) | 0 (`2026-12-21`) | Inglês (`en-AU`) | `RadTech Daily` · `Radiography Study & Review` | `NZD 49.99` / `NZD 249.99` | `1.9.1` *(propagando da `1.9.0`)* | Não voltar ao preço antigo (`NZD 4.99` / `39.99`); presença de `Radiant Radiology Patient` na loja |
| **Canadá** (`ca` / `CAN`) | 1 (`2026-12-23`) | Inglês (`en-CA`) | `RadTech Daily` · `Radiography Study & Review` | `CAD 39.99` / `CAD 199.99` | `1.9.1` *(abriu em `1.9.0`)* | E-mails de Quebec sobre ausência de francês (Lei 96 / OQLF, decisão I8) |
| **Reino Unido** (`gb` / `GBR`) | 1 (`2026-12-23`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `GBP 29.99` / `GBP 149.99` | `1.9.1` *(abriu em `1.9.0`)* | Marco de `2027-01-01` (*DMCC Act 2024*); marca (`Radiant Radiology Patient` / `RadiAnt`) |
| **Austrália** (`au` / `AUS`) | 1 (`2026-12-23`) | Inglês (`en-AU`) | `RadTech Daily` · `Radiography Study & Review` | `AUD 49.99` / `AUD 249.99` | `1.9.1` *(abriu em `1.9.0`)* | Confirmar anual em `AUD 249.99` (console chegou a sugerir `229.99`); clínica *Radiant Radiology* |
| **Filipinas** (`ph` / `PHL`) | 1 (`2026-12-23`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `PHP 1,490` / `PHP 7,490` | `1.9.1` *(abriu em `1.9.0`)* | Confirmar que não exibiu `PHP 1,990` / `9,990` (erro do console no agendamento) nem `199` / `1,490` |
| **África do Sul** (`za` / `ZAF`) | 3 (`2026-12-24`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `ZAR 599,99` / `ZAR 2.999,99` (`R 599,99` / `R 2.999,99`) | `1.9.1` | Formatação de `ZAR` na loja e relatos de cobrança/renovação anual (CPA) |
| **Índia** (`in` / `IND`) | 3 (`2026-12-24`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `INR 2.999` / `INR 14.999` (`₹ 2.999` / `₹ 14.999`) | `1.9.1` | Confirmar anual em `₹ 14.999` (console sugeriu `14.900`); relatos sobre preço vs. renda local (conta não feita) |
| **Nigéria** (`ng` / `NGA`) | 3 (`2026-12-24`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `NGN 49.900` / `NGN 249.900` (`₦ 49.900` / `₦ 249.900`) | `1.9.1` | Relatos sobre preço vs. renda local (conta não feita) ou falha em meio de pagamento local |
| **Irlanda** (`ie` / `IRL`) | 2 (`2026-12-24`) | Inglês (`en-GB`) | `RadTech Daily` · `Radiography Study & Review` | `EUR 34,99` / `EUR 169,99` (`€ 34,99` / `€ 169,99`) | `1.9.1` | Aviso de **não comerciante** (DSA / I5) no *Resolution Center* ou suporte; anual em `€ 169,99` |
| **Portugal** (`pt` / `PRT`) | 2 (`2026-12-24`) | **Português (`pt-PT`)** | `RadTech Daily` · `Radiologia em aulas curtas` | `EUR 34,99` / `EUR 169,99` (`34,99 €` / `169,99 €`) | `1.9.1` | Ficha em `pt-PT` sem voltar a `"Radiant"`; DSA (I5); marca europeia `RadiAnt` (`011826963`); capturas ainda do Brasil |
| **Angola** (`ao` / `AGO`) | 3 (`2026-12-24`) | **Inglês (`en-GB`)** | `RadTech Daily` · `Radiography Study & Review` | `2026-12-24`: `USD 29,99` / `USD 149,99`<br>**A partir de `2026-12-25`: `USD 1,99` / `USD 14,99`** | `1.9.1` | **Conferir virada de preço em `2026-12-25`**; ficha exibida é em inglês (não `pt-PT`); capturas ainda do Brasil |
| **Moçambique** (`mz` / `MOZ`) | 3 (`2026-12-24`) | **Inglês (`en-GB`)** | `RadTech Daily` · `Radiography Study & Review` | `2026-12-24`: `USD 29,99` / `USD 149,99`<br>**A partir de `2026-12-25`: `USD 1,99` / `USD 14,99`** | `1.9.1` | **Conferir virada de preço em `2026-12-25`**; ficha exibida é em inglês (não `pt-PT`); capturas ainda do Brasil |

*(Nota sobre o histórico de versões na página pública: nas sete lojas das Ondas 2 e 3, o histórico traz as notas antigas em `pt-BR` com `"Radiant"`; nota de versão publicada não se edita — não é regressão nova.)*

---

## 4. Limites objetivos que disparam cada camada de reversão, por país

### 4.1 As duas camadas de reversão por país (e a regra de não derrubar Brasil/EUA)

Toda execução depende de **ordem explícita e clique do dono (`Anderson Melo`, *Account Holder*)**, seguindo os passos exatos de [`plano-de-reversao-por-pais.md`](../../legal/internacional/plano-de-reversao-por-pais.md):

- **Camada A — Fechar a venda das assinaturas no país** (*Passo B* do plano de reversão por país): desmarcar **apenas** o território-alvo nas duas assinaturas (`6812298965` mensal e `6812340573` anual) em *Subscriptions → Availability → Edit*, mantendo Brasil, EUA e os demais países marcados. Mantém o app gratuito disponível enquanto corrige preço ou cobrança.
- **Camada B — Fechar o país (app + assinaturas)** (*Passos A + B* do plano de reversão por país): desmarcar **apenas** o território-alvo em *Pricing and Availability → App Availability → Manage* **e** nas duas assinaturas (`6812298965` e `6812340573`), mantendo Brasil, EUA e os demais países marcados. Prazo documentado pela Apple: até 24 h.
- **Ação complementar de preço** (*Passo C*): se houver erro de preço em vigor, fechar pela **Camada A** (ou **B**) antes de agendar o preço corrigido (1–2 dias de antecedência) e só reabrir após a vigência confirmada.
- **Proibição absoluta para incidente de país único:** **nunca** usar `Remove App From Sale` nem `Removing from Sale` (botões globais), pois retiram o app ou a assinatura de todos os 14 países, inclusive Brasil e Estados Unidos.

### 4.2 Gatilhos objetivos transversais (valem para qualquer um dos 12 países)

| Métrica / Sinal | Onde aparece | Limite objetivo que dispara ação | Camada a acionar (sob ordem do dono) |
| --- | --- | --- | --- |
| **Notificação jurídica, regulatória ou de marca** (cease & desist, aviso da Apple no *Resolution Center*, notificação de autoridade de privacidade/consumo/idioma ou questionamento DSA) | `anderson.smelo94@gmail.com` ou App Store Connect (*Resolution Center*) | **Qualquer ocorrência (`≥ 1`)** | **Camada B imediata** (fechar o país afetado: app + assinaturas) + consultar advogado. |
| **Erro de preço na vitrine ou na cobrança** (valor exibido diverge da tabela aprovada, ou Unlimited não desbloqueia após compra + Restore) | `curl -sL` na página pública, `anderson.smelo94@gmail.com`, resenhas ou Vendas e Tendências | **`≥ 1` preço errado confirmado** na vitrine/recibo **ou `≥ 2` relatos confirmados** de cobrança sem desbloqueio | **Camada A imediata** (fechar venda das assinaturas no país) + **Passo C** (agendar preço correto). Escalar para **Camada B** se houver cobrança indevida contínua sem entrega até sair hotfix `1.9.2`. |
| **Virada de preço de Angola/Moçambique atrasada (`2026-12-25`)** | `curl -sL` em `ao` e `mz` | `USD 29,99 / 149,99` ainda exibido **> 24 h após `2026-12-25`** | **Camada A** em `AGO` e/ou `MOZ` até o console confirmar e a página pública exibir `USD 1,99 / 14,99`. |
| **Ficha em idioma/nome errado expondo `"Radiant"`** em loja de risco de marca (ex.: Portugal, Reino Unido, Austrália, Nova Zelândia, Irlanda) | `curl -sL` na página pública ou relato de usuário | **Qualquer ocorrência confirmada (`≥ 1`)** | **Camada B** no país afetado até corrigir a ficha. |
| **Taxa anormal de reembolsos no país** | Vendas e Tendências / Relatórios financeiros (por território) | **`≥ 3` reembolsos em 7 dias** com taxa **`> 15%` das assinaturas novas do país** (ou **`≥ 2`** com reclamação de cobrança inesperada) | **Camada A** (fechar assinaturas no país) e auditar preço/copy da loja antes de reabrir. |
| **Crash recorrente na `1.9.0` / `1.9.1`** (abertura, aula, tela de planos ou widget) | App Analytics → Crashes / Xcode Organizer / `anderson.smelo94@gmail.com` | **`≥ 2` relatos independentes** no suporte **ou** assinatura de crash **`> 1%` das sessões opt-in** (ou **`≥ 5` usuários únicos** no Organizer) | Se restrito a locale/moeda de um país → **Camada B** nesse país + hotfix `1.9.2`. Se global → preparar hotfix `1.9.2` e avaliar **Camada B** nos territórios afetados. |
| **Queda brusca de avaliações no país** | App Store Connect → Avaliações e resenhas (filtro por país) | **Nota média `< 3,5`** com **`≥ 5` avaliações** no país, **ou `≥ 3` resenhas de 1 estrela** citando o mesmo defeito técnico, clínico ou de cobrança | Triar em até 24 h. Defeito de assinatura/preço → **Camada A**; bug bloqueante ou erro clínico grave → **Camada B**. |
| **Páginas legais fora do ar** (`!= HTTP 200` em `privacy` ou `support`, `en` ou `pt`) | Conferência manual / `curl` / relato de usuário | **Indisponibilidade `> 1 h`** | Restaurar o HTML estático no servidor. **Não exige fechar país** se restabelecido rapidamente. |
| **Conversão baixa ou zero vendas sem defeito técnico** | App Analytics / Vendas e Tendências | **Fim do Dia 14** de cada onda | **Não dispara reversão.** Registrar no balanço das 2 semanas em `docs/STATUS.md` para revisar preço (incluindo conta de renda de `IND`/`NGA`) ou posicionamento. |

### 4.3 Gatilhos específicos por país (12 países)

| País (`ISO`) | Sinal específico que dispara **Camada A** (fechar assinaturas no país) | Sinal específico que dispara **Camada B** (fechar o país: app + assinaturas) |
| --- | --- | --- |
| **Nova Zelândia** (`NZL`) | Preço voltar a `NZD 4.99` / `39.99`, erro de cobrança ou reembolsos acima do limite transversal | Notificação de **OPC NZ** (*Privacy Act 2020*), **Commerce Commission** (CGA 1993 / FTA 1986), disputa de marca (`Radiant Radiology Patient` / IPONZ) ou ficha em português |
| **Canadá** (`CAN`) | Preço divergir de `CAD 39.99` / `199.99`, erro de cobrança ou reclamação recorrente de renovação anual (Quebec CPA) | Notificação da **OQLF** (Lei 96 / francês em Quebec — a Apple não separa Quebec de `CAN`), **CAI** (Lei 25), **OPC Canada** (PIPEDA) ou disputa de marca (CIPO) |
| **Reino Unido** (`GBR`) | Preço divergir de `GBP 29.99` / `149.99`, falha de cobrança ou exigência nova do **DMCC Act 2024** (`2027-01-01`) sobre assinatura não coberta pelo StoreKit | Notificação do **ICO** (*UK GDPR* Art. 27 / *Children's Code*), **CMA** / *Trading Standards*, ou disputa de marca (`Radiant Radiology Patient`, `Radiant Notes eLibrary` ou clone UKIPO da EUTM `011826963`) |
| **Austrália** (`AUS`) | Preço divergir de `AUD 49.99` / `249.99` (ex.: `229.99` ou antigo `4.99` / `39.99`) ou erro de cobrança | Notificação da **ACCC** (ACL), **OAIC** (*Privacy Act 1988*) ou disputa de marca com *Radiant Radiology* (Queensland / IP Australia) |
| **Filipinas** (`PHL`) | Preço divergir de `PHP 1,490` / `7,490` (ex.: `1,990` / `9,990` sugeridos pelo console ou antigo `199` / `1,490`) ou falha recorrente em pagamento local | Notificação da **NPC** (RA 10173), **DTI / E-Commerce Bureau** (RA 7394 / RA 11967), disputa na IPOPHL ou ficha em português |
| **África do Sul** (`ZAF`) | Preço divergir de `ZAR 599,99` / `2.999,99`, erro de cobrança ou contestação formal sobre renovação anual (CPA Sec. 14) | Notificação do **Information Regulator** (POPIA), autoridade de consumo sul-africana ou disputa de marca |
| **Índia** (`IND`) | Preço divergir de `INR 2.999` / `14.999` (ex.: `14.900`), falha recorrente em UPI AutoPay / cobrança local ou reembolsos acima do limite | Notificação do **Data Protection Board of India** (DPDP Act 2023 / DPDP Rules 2025, com foco na entrada em vigor das regras centrais em `~2027-05`) ou disputa de marca |
| **Nigéria** (`NGA`) | Preço divergir de `NGN 49.900` / `249.900`, falha recorrente em cobrança local ou reembolsos acima do limite | Notificação da **NDPC** (NDPA 2023 / GAID 2025), **FCCPC** (FCCPA 2018) ou disputa de marca |
| **Irlanda** (`IRL`) | Preço divergir de `EUR 34,99` / `169,99` (ex.: `179,99`) ou erro de cobrança | Aviso da Apple ou autoridade da UE questionando a declaração de **não comerciante** no **DSA** (decisão I5), notificação da **DPC** (GDPR / Art. 27) ou disputa de marca na UE (`011826963`) |
| **Portugal** (`PRT`) | Preço divergir de `EUR 34,99` / `169,99` (ex.: `179,99`) ou erro de cobrança | Aviso da Apple/UE sobre **não comerciante** no **DSA** (I5), notificação da **CNPD** (RGPD / Lei n.º 58/2019), disputa de marca europeia **`RadiAnt DICOM Viewer` (EUTM `011826963`)** — inclusive provocada pelas capturas com `"Radiant"` — ou ficha voltar a `"Radiant"` |
| **Angola** (`AGO`) | Preço continuar em `USD 29,99` / `149,99` **> 24 h após `2026-12-25`** ou divergir de `USD 1,99` / `14,99` depois da virada | Notificação da **APD** (Lei 22/11), autoridade de consumo local ou disputa de marca (`Radiant Radiology Patient` na loja AO) |
| **Moçambique** (`MOZ`) | Preço continuar em `USD 29,99` / `149,99` **> 24 h após `2026-12-25`** ou divergir de `USD 1,99` / `14,99` depois da virada | Notificação de autoridade moçambicana (Lei n.º 3/2017, Lei n.º 22/2009 ou promulgação da nova Lei de Proteção de Dados) ou disputa de marca |

---

## 5. Modelo curto de registro diário (uso interno do dono)

```text
Data: YYYY-MM-DD | Onda 0 (NZL): Dia N | Onda 1 (CA/GB/AU/PH): Dia N | Ondas 2–3 (ZA/IN/NG/IE/PT/AO/MZ): Dia N
- Páginas públicas (curl -sL nos 12 <cc>): HTTP 200 ok? / versão (1.9.1) / idioma (PT=pt-PT, demais=en) / preços ok? (em 2026-12-25: AO/MZ em USD 1,99 / 14,99?)
- Avaliações e resenhas (12 países + BR/EUA): novas resenhas / país / nota / temas
- Suporte (anderson.smelo94@gmail.com): recebidas / respondidas / país e tema crítico
- Crashes (App Analytics / Xcode Organizer): novas assinaturas em 1.9.0 / 1.9.1 (país / BR / EUA)
- Assinaturas e vendas (Vendas e Tendências, por país): downloads / novas (M/A) / cancelamentos / reembolsos
- URLs legais (en e pt, HTTP 200): ok / incidente
- Gatilho disparado? NÃO | SIM (<ISO> — Camada A [fechar assinaturas] / Camada B [fechar país])
```
