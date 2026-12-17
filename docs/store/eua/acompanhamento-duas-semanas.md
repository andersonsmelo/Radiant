# Acompanhamento das duas primeiras semanas — lançamento nos EUA (`en-US`, iOS)

> **EUA-B11p · Elaborado em 2026-12-05.** Define o que conferir a cada dia nos primeiros 14 dias após a abertura nos Estados Unidos, usando **apenas fontes que o projeto já possui**, deixando explícito o que **não é medido hoje**, e ligando cada sinal aos limites objetivos do [`plano-de-reversao.md`](plano-de-reversao.md).

---

## 1. Fontes reais disponíveis no projeto (e o que NÃO é medido hoje)

### 1.1 O que o projeto TEM hoje (verificado em 2026-12-05)

| Fonte | Onde acessar | O que entrega | Limitação real |
| --- | --- | --- | --- |
| **App Store Connect — Avaliações e resenhas** | Apps → `RadTech Daily` → **Avaliações e resenhas** (*Ratings and Reviews*), filtrando território `Estados Unidos` e versão `1.8.0` | Nota média, texto de cada resenha, versão e território; permite responder ou denunciar resenha imprópria | Resenhas são voluntárias; pode levar horas para aparecer |
| **App Store Connect — App Analytics (Crashes)** | **App Analytics** → `RadTech Daily` → **Métricas → Falhas** (*Crashes*), filtrado por território `Estados Unidos` e versão `1.8.0` | Contagem agregada de falhas por versão e aparelho | Só agrega usuários que **aceitaram compartilhar diagnóstico** com desenvolvedores e exige limiar mínimo (~5 usuários únicos) para exibir dados |
| **Xcode Organizer (Crashes)** | Xcode → **Window → Organizer → Crashes** | Pilhas de execução simbolicadas (*stack traces*) das falhas reportadas pela Apple | Também depende do opt-in de diagnóstico do usuário no iOS |
| **App Store Connect — App Analytics (Assinaturas) e Vendas e Tendências** | **App Analytics** → Assinaturas / **Vendas e Tendências** (*Sales and Trends*) → Assinaturas / **Relatórios financeiros** | Downloads nos EUA, novas assinaturas (`monthly` / `annual`), renovações, cancelamentos e reembolsos | Vendas e Tendências têm defasagem de ~24 h; reembolsos aparecem nos relatórios de vendas/financeiros com atraso adicional |
| **Caixa de entrada de suporte (`anderson.smelo94@gmail.com`)** | E-mail público definido na D9 | Bugs relatados por usuários, problemas de restauração/cobrança, acessibilidade, pedidos de privacidade e avisos legais/de marca | Depende da leitura diária do dono; usar [`suporte-respostas-en-US.md`](suporte-respostas-en-US.md) |

### 1.2 O que o projeto NÃO mede hoje (confirmado em `docs/legal/CONTRATO_TELEMETRIA.md` e `radiant-app/eas.json`)

- **Sentry / crash reporting em tempo real:** **desligado** no perfil `production` (`eas.json` sem `SENTRY_DSN` e `SENTRY_DISABLE_AUTO_UPLOAD: "true"`). Falhas de usuários sem opt-in da Apple ou abaixo do limiar de ~5 usuários **não aparecem em lugar nenhum**.
- **Product analytics remoto:** **não existe** (proibido pelo teste `telemetry-privacy-contract.test.ts`).
- **Funil de conversão de assinatura dentro do app:** o `ConversionService` grava os 6 eventos (`invite_seen_hearts_empty`, `invite_seen_unit_complete`, `screen_opened`, `purchase_started`, `purchase_completed`, `sample_taken`) **exclusivamente em `AsyncStorage` local** — nunca sai do aparelho.
- **Taxa de conclusão por aula/unidade, erro por questão e uso da 30-Minute Preview:** **não são medidos remotamente**.
- **Retenção D1/D7 completa:** só existe a parcela opt-in do App Store Connect (*App Analytics → Retention*), que exige volume mínimo para exibir.
- **API pública / backend:** inativa (HTTP 502, `EXPO_PUBLIC_ENABLE_REMOTE_SYNC: "false"`).

---

## 2. Rotina diária (Dias 0 a 14)

### Dia 0 (dia da abertura nos EUA — após liberação da versão e Passo 12)
- Confirmar no navegador a página pública da App Store dos EUA (`apps.apple.com/us/...`) com o nome definitivo (D2), textos `en-US` e preço em dólar (até 24 h).
- Confirmar HTTP 200 nas três URLs legais `en-US` (`privacy`, `terms`, `support`) e que `anderson.smelo94@gmail.com` está recebendo e-mails de teste.
- Se a liberação for gradual (*Phased Release*), confirmar no App Store Connect que o lote do dia 1 iniciou sem alertas.

### Dias 1 a 3 — checagem diária (15 minutos, 2× ao dia se possível)
1. **Caixa de suporte (`anderson.smelo94@gmail.com`):** ler todas as mensagens; priorizar qualquer relato de crash, compra cobrada sem desbloquear Unlimited, texto em português visível, erro clínico/factual ou aviso jurídico/de marca. Responder usando [`suporte-respostas-en-US.md`](suporte-respostas-en-US.md).
2. **Avaliações e resenhas (filtro: `Estados Unidos`, versão `1.8.0`):** ler 100% das resenhas novas; anotar bugs citados e responder resenhas de 1–3 estrelas com clareza e sem promessas fora do escopo.
3. **Falhas (App Analytics → Crashes + Xcode Organizer):** verificar se surgiu qualquer assinatura de crash nova na `1.8.0` (tanto nos EUA quanto no Brasil — para garantir zero regressão em `pt-BR`).
4. **Assinaturas e downloads (Vendas e Tendências, território `Estados Unidos`):** conferir se compras `monthly` e `annual` estão registrando normalmente em dólar e se há reembolsos imediatos.

### Dias 4 a 7 — checagem diária (10 minutos, 1× ao dia)
- Repetir os 4 passos acima.
- Ao fim do **Dia 7** (se estiver em *Phased Release*, fim da janela de 7 dias): consolidar a tabela da Semana 1 (downloads EUA, assinaturas ativas, reembolsos, nota média EUA, crashes, total de e-mails de suporte por categoria) e decidir se algum defeito pede hotfix `1.8.1`.

### Dias 8 a 14 — checagem a cada 2 dias (e diária no e-mail de suporte)
- Manter leitura diária de `anderson.smelo94@gmail.com`.
- Conferir *Ratings and Reviews*, *Crashes* e *Sales and Trends* (incluindo cancelamentos antecipados de planos mensais e reembolsos defasados).
- Ao fim do **Dia 14**: registrar o fechamento das duas semanas no `docs/STATUS.md` (em run próprio do Loop) e listar pendências para a `1.8.1` e para a 2ª onda (Google Play, D7).

---

## 3. Limites objetivos que disparam cada camada do plano de reversão

Cada gatilho abaixo aponta diretamente para a ação correspondente em [`plano-de-reversao.md`](plano-de-reversao.md). **Toda execução depende de ordem explícita do dono.**

| Métrica / Sinal | Onde aparece | Limite que dispara ação | Ação no [`plano-de-reversao.md`](plano-de-reversao.md) |
| --- | --- | --- | --- |
| **Notificação jurídica, de marca (D2) ou regulatória** (cease & desist, aviso da Apple, reclamação formal de privacidade/idade) | `anderson.smelo94@gmail.com` ou App Store Connect (*Resolution Center*) | **Qualquer ocorrência (≥ 1)** | **Camada 1 imediata** (desmarcar Estados Unidos na disponibilidade) + acionar advogado (D4/D2). |
| **Crash recorrente na `1.8.0`** (especialmente na abertura, na aula ou na tela de planos) | Xcode Organizer / App Analytics → Crashes / `anderson.smelo94@gmail.com` | **≥ 2 relatos independentes** no suporte ou **qualquer assinatura de crash acima de 1% das sessões opt-in** (ou ≥ 5 usuários únicos no Organizer) | Se em *Phased Release*, **Camada 4** (pausar liberação imediatamente). Se crash bloqueia abertura nos EUA, **Camada 1** + preparar hotfix `1.8.1`. |
| **Defeito exclusivo do inglês** (texto em português vazando em fluxo principal, chave crua ou tela quebrada só em `en-US`, sem afetar `pt-BR`) | `anderson.smelo94@gmail.com` ou resenhas EUA | **≥ 2 relatos confirmados** ou **1 defeito bloqueante reproduzido** no simulador | Se corrigível em JS puro, preparar OTA corretiva (ou **Camada 5** + **Camada 1** se o defeito impedir uso nos EUA e o hotfix `en-US` não sair no mesmo dia). |
| **Anomalia de preço ou cobrança em dólar** (valor exibido diverge do cobrado, ou Unlimited não desbloqueia após compra + Restore) | `anderson.smelo94@gmail.com`, resenhas EUA ou Vendas e Tendências | **≥ 2 relatos confirmados** de cobrança sem desbloqueio ou **qualquer erro no preço configurado** | **Camada 2** (se alteração agendada, cancelar; se já em vigor, agendar correção) + **Camada 1** se a compra estiver cobrando sem entregar acesso até sair hotfix `1.8.1`. |
| **Taxa anormal de reembolsos nos EUA** | App Store Connect → Vendas e Tendências / Relatórios financeiros | **≥ 3 reembolsos nos primeiros 7 dias** com taxa **> 15% das assinaturas novas dos EUA** (ou ≥ 2 acompanhados de reclamação de cobrança inesperada) | Auditar copy da tela de planos e descrição da loja; se houver falha de divulgação ou bug de compra, acionar **Camada 1** e corrigir antes de reabrir. |
| **Queda brusca de avaliações nos EUA** | App Store Connect → Avaliações e resenhas (filtro EUA) | **Nota média < 3,5** com **≥ 5 avaliações** nos EUA, ou **≥ 3 resenhas de 1 estrela** citando o mesmo defeito técnico/clínico | Triar a causa raiz em até 24 h; se for bug bloqueante ou erro factual grave de conteúdo, pausar *Phased Release* (**Camada 4**) ou retirar dos EUA (**Camada 1**) até correção. |
| **Páginas legais `en-US` fora do ar** (`privacy`, `terms` ou `support` != HTTP 200) | Conferência manual / relato de usuário | **Qualquer indisponibilidade > 1 h** | Restaurar o HTML estático em `sd-hostgator` (`docs/legal/eua/publicacao/README.md`). Não exige retirar o app da loja se restabelecido rapidamente. |
| **Conversão baixa sem defeito técnico** (downloads EUA > 100 em 14 dias com 0 assinaturas, sem crashes nem reclamações) | App Analytics / Vendas e Tendências | **Fim do Dia 14** | **Não dispara reversão.** Registrar no balanço das 2 semanas para revisão de preço (D6), capturas ou posicionamento da ficha na `1.8.1`. |

---

## 4. Modelo curto de registro diário (uso interno do dono)

```text
Data: YYYY-MM-DD (Dia N)
- Avaliações EUA (1.8.0): total / média / novas resenhas
- Suporte (anderson.smelo94@gmail.com): recebidas / respondidas / temas críticos
- Crashes (App Analytics / Xcode Organizer): ocorrências novas (EUA / BR)
- Assinaturas EUA (Vendas e Tendências): downloads / novas (M/A) / cancelamentos / reembolsos
- URLs legais en-US (HTTP 200): ok / incidente
- Gatilho disparado? NÃO | SIM (<camada>)
```
