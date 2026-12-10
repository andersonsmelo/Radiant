# Plano de reversão — lançamento nos EUA (`en-US`, iOS)

> **EUA-B11p · Elaborado em 2026-12-05.** Cobre as cinco camadas de reversão caso o lançamento nos Estados Unidos apresente defeito grave, rejeição legal/de marca, anomalia de cobrança ou incidente de estabilidade.
>
> **Regra de evidência:** toda afirmação sobre comportamento do App Store Connect ou do EAS Update cita a documentação oficial consultada em 2026-12-05. O que não foi confirmado em página oficial aparece marcado como **não verificado**.

---

## 1. Visão rápida — qual camada acionar

| Situação | Camada a acionar primeiro | Escopo do efeito |
| --- | --- | --- |
| Problema jurídico, de marca (D2) ou de conformidade nos EUA | **Camada 1** (tirar disponibilidade nos EUA) | Interrompe novos downloads nos EUA; Brasil continua intacto |
| Erro no preço em dólar antes de entrar em vigor | **Camada 2** (cancelar alteração agendada) | Cancela antes da vigência; Brasil intacto |
| Erro na ficha `en-US` (texto, captura, URL legal) | **Camada 3** (remover ou corrigir localização `en-US`) | Volta vitrine ao idioma principal ou corrige na próxima versão |
| Crash grave ou bug bloqueante na versão `1.8.0` em liberação | **Camada 4** (pausar *Phased Release* ou retirar da venda) | Contém propagação para novos usuários; não rebaixa quem já instalou |
| Erro grave de texto/fluxo exclusivo do inglês no app já instalado | **Camada 5** (desligar `en-US` via EAS Update OTA) | Força `pt-BR` na próxima abertura a frio sem depender de revisão da Apple (se o `runtimeVersion` for compatível) |

---

## 2. Reversão por camada

### Camada 1 — Tirar a disponibilidade nos Estados Unidos

- **Onde se faz:** App Store Connect → **Apps** → `[US APP NAME]` → **Preços e disponibilidade** (*Pricing and Availability*) → **Disponibilidade do app** (*App Availability*) → **Gerenciar / Editar** → desmarcar **Estados Unidos** → **Concluir / Salvar**. Manter **Brasil** marcado.
- **Quanto tempo leva para valer:** até **24 horas** segundo a documentação oficial da Apple (na prática costuma refletir em menos tempo, mas o prazo documentado é até 24 h).
- **O que não volta atrás:**
  - Downloads já realizados nos EUA não são removidos dos aparelhos dos usuários.
  - Assinaturas já contratadas por usuários dos EUA continuam ativas até o fim do ciclo ou cancelamento pelo usuário; cobranças já feitas pela Apple não são estornadas automaticamente (reembolsos continuam sendo tratados pela Apple via `reportaproblem.apple.com`).
  - Avaliações e resenhas já publicadas na loja dos EUA permanecem associadas ao app — **não verificado** em página oficial se ficam ocultas ao público durante a retirada e reaparecem ao republicar.
- **O que continua visível para quem já baixou:**
  - O app instalado continua funcionando normalmente no aparelho (modo local-first/offline).
  - Usuários que já baixaram o app nos EUA **continuam recebendo atualizações** e podem **baixar novamente** pelo histórico de compras da Apple (desde que os contratos legais da conta permaneçam ativos).
- **Fonte oficial (acessada em 2026-12-05):** Apple Developer — *Manage availability for your app on the App Store* (`https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store`).

---

### Camada 2 — Voltar preço em dólar das assinaturas

- **Onde se faz:** App Store Connect → **Apps** → `[US APP NAME]` → **Monetização → Assinaturas** → grupo `Radiant Ilimitado` → selecionar a assinatura (mensal e/ou anual) → **Preços da assinatura** (*Subscription Pricing*) → **Ver todos os preços** / **Planejar alteração de preço** → território **Estados Unidos**.
- **Quanto tempo leva para valer:**
  - **Alteração ainda agendada (antes da data de início):** o cancelamento ou sobrescrita (agendar outra alteração substitui a anterior) vale imediatamente no console antes da vigência.
  - **Alteração já em vigor:** exige agendar uma **nova alteração de preço** para os Estados Unidos. O prazo mínimo de antecedência e o aviso prévio aos assinantes existentes em caso de aumento (consentimento / notificação da Apple) dependem da regra vigente da Apple para aumento de preço — **não verificado** o prazo exato em dias na página consultada em 2026-12-05.
- **O que não volta atrás:**
  - Uma alteração de preço **já em vigor não pode ser desfeita** diretamente: se o preço foi reduzido, a redução vale para assinantes existentes e voltar ao valor anterior exige agendar um **novo aumento de preço**.
  - Faturas já cobradas no período anterior não são ajustadas retroativamente.
- **O que continua visível para quem já baixou:**
  - Quem já assinou mantém o preço contratado (ou o preço preservado, se a opção de preservar preço para assinantes existentes tiver sido escolhida num aumento) até a próxima renovação aplicável.
  - Novos assinantes veem o preço vigente retornado pelo StoreKit para a loja dos EUA.
- **Fonte oficial (acessada em 2026-12-05):** Apple Developer — *Manage pricing for auto-renewable subscriptions* (`https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions`).

---

### Camada 3 — Remover a localização `English (U.S.)` da ficha

- **Onde se faz:**
  - **Informações do app:** App Store Connect → **Apps** → `[US APP NAME]` → **Informações do app** (*App Information*) → seção **Localizações da App Store** (*App Store Localizations*) → passar o cursor sobre **English (U.S.)** → clicar no botão **–** (remover) e confirmar. O idioma principal (`Português (Brasil)`) não é afetado e não pode ser removido sem antes trocar o idioma principal.
  - **Assinaturas, grupo e placar:** remover ou editar a localização `English (U.S.)` em cada assinatura, no grupo de assinaturas e no placar `radiant.liga.semanal.xp` (Game Center).
- **Quanto tempo leva para valer:**
  - Só pode ser editado quando o app está em **estado editável** (ou em nova versão).
  - Alterações de **nome, subtítulo, URL da política de privacidade, descrição, palavras-chave e capturas** só entram no ar **com uma nova versão aprovada** pela Apple. Apenas o **texto promocional** muda sem nova versão.
  - **Não verificado** em página oficial se a exclusão da localização de assinatura/grupo entra em vigor sem nova submissão de revisão ou se exige envio junto a uma versão.
- **O que não volta atrás:**
  - Os textos e capturas da localização `English (U.S.)` excluídos são apagados do console (mas permanecem versionados no repositório em `docs/store/textos-loja-en-US.md`).
  - Se a disponibilidade nos EUA continuar ligada sem a localização `English (U.S.)`, a loja dos EUA passa a exibir o **idioma principal (`pt-BR`)** — o que reintroduz o nome `"Radiant"` nos EUA (contra a D2). **Nunca remova a localização `English (U.S.)` deixando os EUA marcados na Camada 1.**
- **O que continua visível para quem já baixou:**
  - O app instalado no aparelho **não muda de idioma** nem de nome na tela inicial por causa da ficha da loja; o nome na tela inicial (`CFBundleDisplayName` / `native/en-US.json`) e os textos internos vêm do binário/bundle (Camadas 4 e 5).
- **Fonte oficial (acessada em 2026-12-05):** Apple Developer — *Localize app information* (`https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information`) e *Platform version information* (`https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information`).

---

### Camada 4 — Retirar a versão ou conter a distribuição

- **Onde se faz (conforme o estado da versão):**
  1. **Antes da aprovação (em rascunho ou *Waiting for Review*):** App Store Connect → **App iOS** → versão `1.8.0` → **Cancelar envio** (*Cancel Submission*) ou remover a build na seção **Build** (ícone `–`). *(Atenção à lição de 2026-10-10 em `AGENTS.md`: remover itens individuais de uma submissão reprovada pode deixar assinaturas presas com erro 409; cancelar a submissão inteira libera todos os itens.)*
  2. **Durante liberação gradual (*Phased Release*, 7 dias):** App Store Connect → página da versão → **Pausar lançamento gradual** (*Pause Phased Release*). Pode pausar por até **30 dias** por vez, sem limite de pausas. *(Recomendação operacional: usar **liberação manual** na aprovação e, ao liberar, considerar **Phased Release** se o objetivo for conter risco na primeira semana.)*
  3. **Já liberada para todos (*Ready for Distribution*):** **não existe botão de "voltar para a versão anterior" (downgrade)** na App Store. As únicas ações possíveis são:
     - **Conter novos downloads nos EUA:** desmarcar Estados Unidos na Camada 1 (ou remover de todos os países, o que também encerra qualquer *Phased Release* ativo); **e**
     - **Corrigir e subir nova versão (`1.8.1`):** enviar nova build para revisão da Apple (com pedido de revisão acelerada / *Expedited App Review* se houver falha crítica — o tempo de resposta da revisão acelerada é **não verificado**, pois depende de avaliação discricionária da Apple).
- **Quanto tempo leva para valer:**
  - Cancelar envio antes da aprovação: **imediato**.
  - Pausar *Phased Release*: **imediato** para novos lotes automáticos (usuários que abrirem manualmente a página da App Store ainda podem atualizar — comportamento padrão do *Phased Release*, **não verificado** se mudou em 2026).
  - Tirar da venda: **até 24 horas**.
  - Nova versão corretiva (`1.8.1`): depende da fila de revisão da Apple (na 1.6.0 levou ~3 horas; prazo não garantido).
- **O que não volta atrás:**
  - Nenhuma versão já instalada no iPhone do usuário é desinstalada ou rebaixada para a `1.7.0` pela Apple.
  - O número de versão (`1.8.0`) e o número de build já usados não podem ser reutilizados após envio/aprovação.
- **O que continua visível para quem já baixou:**
  - Quem já instalou a `1.8.0` continua rodando a `1.8.0` até que uma atualização OTA (Camada 5) ou uma nova versão (`1.8.1`) seja instalada.
- **Fontes oficiais (acessadas em 2026-12-05):** Apple Developer — *Release a version update in phases* / *Pause a phased release* (`https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases`), *Remove a build* (`https://developer.apple.com/help/app-store-connect/manage-builds/manage-builds`) e *Manage availability* (Camada 1).

---

### Camada 5 — Desligar o inglês no app (sem esperar revisão da Apple)

- **Como o idioma funciona no código hoje (verificado em 2026-12-05):**
  - `radiant-app/src/localization/catalog.ts:75-82` (`resolveLocale`): lê os idiomas do aparelho; retorna `'pt-BR'` para `pt`, `'en-US'` para `en`, e `defaultLocale` (`'pt-BR'`) nos demais casos.
  - `radiant-app/app.json`: configurado com `updates.url = "https://u.expo.dev/9c56e062-b004-4c54-b646-8b9e90770103"` e `runtimeVersion.policy = "fingerprint"`. Hoje não há nenhuma atualização OTA publicada no canal `production` (`docs/STATUS.md`).
- **Onde se faz:**
  1. **Via EAS Update (OTA) — caminho rápido (somente JS, mesmo `runtimeVersion`):**
     - Em uma branch corretiva (via run do Loop, com ordem do dono), alterar `resolveLocale` em `radiant-app/src/localization/catalog.ts` para retornar `defaultLocale` (`'pt-BR'`) incondicionalmente (ou atrás de uma variável de kill switch se a faixa A adicionar uma na `EUA-A10`).
     - Publicar atualização OTA na branch/canal `production`: `cd radiant-app && npx eas update --branch production --message "Rollback: disable en-US locale"`.
     - Para desfazer uma OTA já publicada que causou regressão: `npx eas update:rollback` (ou republicar o grupo anterior).
  2. **Via nova build iOS (`1.8.1`) — caminho completo (também reverte recursos nativos):**
     - Necessário se o defeito estiver em código nativo, em `src/localization/native/en-US.json` (`CFBundleDisplayName`, permissão de notificação) ou em widgets Swift — OTA **não** altera arquivos nativos nem `Info.plist`.
- **Quanto tempo leva para valer:**
  - **No servidor da Expo:** imediato após o fim do `eas update`.
  - **No aparelho do usuário:** na **próxima abertura a frio** (*cold start*) após o app baixar a atualização em segundo plano (com conexão à internet). Em uso real, varia de **minutos a dias**, dependendo de quando cada usuário fecha e reabre o app. *(Obs.: não verificado em página oficial da `docs.expo.dev` o tempo exato de cache de CDN; comportamento de download em segundo plano + aplicação no próximo cold start confirmado na arquitetura padrão do `expo-updates`.)*
- **O que não volta atrás:**
  - Usuários **offline** (ou que nunca fecham o app) continuam vendo o inglês até reconectar e reiniciar o app.
  - Textos **nativos** já compilados no binário (`CFBundleDisplayName` na tela inicial, textos de permissão do iOS, widgets Swift e nomes de produtos retornados pelo StoreKit/App Store) **não mudam via OTA** — exigem nova build (Camada 4).
  - O progresso de estudo do usuário **não se perde**: os identificadores de unidades e aulas são idênticos entre `en-US` e `pt-BR` (`ADR-2026-11-29-localizacao-radiant.md`; comprovado na PR #121).
- **O que continua visível para quem já baixou:**
  - Após o *cold start* com a OTA aplicada, toda a interface JS e as 40 unidades voltam a exibir `pt-BR`, preservando XP, sequência, vidas e aulas concluídas.
  - **Risco colateral:** um usuário americano que já baixou o app verá o aplicativo mudar para português. Por isso, **a Camada 5 só deve ser acionada junto com a Camada 1** (retirada dos EUA) ou em caso de bug crítico exclusivo do `en-US` que impeça o uso do app.
- **Fontes:** `radiant-app/src/localization/catalog.ts`, `radiant-app/app.json`, `docs/adr/ADR-2026-11-29-localizacao-radiant.md` (verificados em 2026-12-05); comportamento de `eas update:rollback` / *cold start* baseado em fontes secundárias — **confirmar na página oficial `docs.expo.dev/eas-update/rollbacks/` antes de executar em produção** (**não verificado** diretamente na `docs.expo.dev` nesta sessão).

---

## 3. Regra de coordenação antes de qualquer reversão

1. **Nenhuma ação de reversão é executada sem ordem explícita do dono.**
2. **Ordem de contenção em incidente grave nos EUA:**
   1. Desmarcar **Estados Unidos** na disponibilidade (Camada 1) — estanca novos downloads sem afetar o Brasil.
   2. Se a versão estiver em *Phased Release*, **pausar** imediatamente (Camada 4).
   3. Avaliar se o defeito exige OTA emergencial (Camada 5) ou nova build `1.8.1` (Camada 4).
   4. Só remover a localização `English (U.S.)` (Camada 3) **depois** de os EUA estarem fora de venda.
3. Registrar o incidente, a hora da ação e a evidência no retorno da sessão e em `docs/STATUS.md` após o encerramento.
