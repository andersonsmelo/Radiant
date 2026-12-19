# Roteiro do App Store Connect — lançamento nos EUA (en-US)

> **EUA-B10, escrito em 2026-12-04; executado inteiro entre 2026-12-17 e
> 2026-12-19.** Todos os passos foram feitos no console pelo agente, com a sessão
> e a ordem do dono a cada passo, e lidos de volta depois de recarregar. A versão
> 1.8.0 foi aprovada em 2026-12-18 e o app está nos Estados Unidos desde
> 2026-12-19. O estado de cada passo está na [seção 3](#3-resumo-dos-estados).
>
> **Trava de 2026-12-17, resolvida no mesmo dia:** a 1.7.0 estava aprovada e em
> "Liberação do desenvolvedor pendente", e o console não criava versão nova nem
> deixava editar nome, subtítulo ou URL de privacidade. O dono mandou liberar, a
> 1.7.0 saiu no Brasil e a **1.8.0** foi criada. Os passos 2, 4, 9 e 10 foram
> feitos em seguida, pelo navegador embutido do app do Claude.
>
> **Em 2026-12-17 os cliques do agente no console funcionaram** (extensão do
> Chrome), ao contrário de 2026-10-10 e 11.
>
> **Quem executou:** o agente, pelo navegador embutido do app do Claude, com o
> login feito pelo dono e uma ordem dele por passo. Em outubro de 2026 o
> classificador do modo automático tinha bloqueado os cliques do agente no
> console (`AGENTS.md`, lições de 2026-10-10 e 11); em dezembro eles passaram. A
> leitura pela API interna da página, só com GET, continuou sendo a conferência.
>
> **Primeira onda: só iOS (D7).** O Play está em
> [`roteiro-play-console.md`](roteiro-play-console.md), marcado como segunda onda.

## Como ler

- **Estado** de cada passo: **PRONTO** (pode ser feito com ordem do dono hoje) ou
  **BLOQUEADO por <pendência>** (a pendência está na [tabela da seção 1](#1-pendências-que-travam-os-passos)).
  Passo que depende de pendência aberta não é pronto, mesmo que só falte colar.
- **Texto a colar:** sempre de um arquivo do repositório. Se o roteiro divergir da
  fonte, **a fonte vence**. O nome `RadTech Daily` já foi aplicado aos textos (escolha
  do dono em 2026-12-10; ainda aguarda parecer do advogado de marcas). Os marcadores
  `Anderson Melo`, `anderson.smelo94@gmail.com` e `December 17, 2026` são trocados só quando a
  pendência que os define fechar; nunca cole um marcador no console.
- **Descrição da tela:** vem das páginas de ajuda da Apple lidas em 2026-12-04
  (lista na [seção 5](#5-fontes)). A Apple muda a tela sem avisar: onde este
  roteiro disser que um campo está em tal lugar, **vale o que você vê**. Nenhuma
  página consultada trazia data de atualização.
- **Conferir depois:** o preenchimento pelo navegador **mente** (lição de
  2026-10-09: a ferramenta respondeu "valor definido" e o campo continuou com o
  texto anterior). Todo campo é lido de volta depois de salvar e **de novo depois
  de recarregar** a página.

## 1. Pendências que travam os passos

| Id | O que ainda não existe | Quem resolve | Passos que trava |
| --- | --- | --- | --- |
| **D2 / Marcas** | Nome escolhido pelo dono em `2026-12-10`: **`RadTech Daily`** (subtítulo `Radiography Study & Review`). A busca completa de marcas no USPTO e *common law* segue pendente com o advogado de marcas (`docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`, reservas `RadCues` e `IsoTrail`) | Advogado de marcas (parecer formal) | 2, 5, 6, 9, 10, 12; arte de destaque do Play |
| **D9** | E-mail público do produto em inglês (`anderson.smelo94@gmail.com`) | Dono | 4 (página de suporte e política citam o contato), 9 |
| **D6** | Preço em dólar do mensal e do anual. Recomendação da EUA-B4: US$ 4,99 e US$ 39,99 ([`textos-loja-en-US.md`](../textos-loja-en-US.md), seção 3.3); espera o contador confirmar a retenção na fonte | Dono, depois do contador (pacote `03-us-br-tax-accountant-brief.md`) | 7 |
| **URL** | Política de privacidade, Termos de Uso e página de suporte **em inglês, publicadas e com HTTP 200**. Os textos limpos estão em `docs/legal/eua/publicacao/`; nada foi publicado. Depois de publicadas, a faixa A troca os destinos en-US em `radiant-app/src/config/legal.ts:12`, que hoje manda o inglês para as páginas em português e para o EULA padrão da Apple | Dono publica; faixa A troca `legal.ts` | 4, 9, 10 |
| **D4** | Parecer do advogado dos EUA sobre Política, Termos, aviso da assinatura e a amostra de 30 minutos (porta P3) | Advogado, contratado pelo dono | URL (nada se publica antes), 3 (pergunta de garantia de idade), 9 (bloco da assinatura na descrição) |
| **D11** | Decisão sobre integrar a API de faixa etária da Apple (`DeclaredAgeRange`) por causa das leis do Texas, de Utah e da Louisiana | Dono, com o advogado (D4) | 3 |
| **D10** | Número da versão de lançamento (recomendado 1.8.0) e a build en-US no App Store Connect | Dono; build e TestFlight na EUA-A10, só com ordem | 9, 10, 11, 12 |
| **D5 / exam room** | Escolha entre manter `exam room` e trocar por `imaging room` ([topo da ficha](../textos-loja-en-US.md)) | Tecnólogo dos EUA (pacote `04-us-radtech-reviewer-brief.md`) | 9 (promocional e descrição), capturas |
| **CAP** | Capturas em inglês ([seção 4](#4-capturas-em-inglês-necessárias)) | Faixa A, depois do QA (EUA-A9); normalização na EUA-B9 | 9 |
| **W-8BEN** | Formulário fiscal dos EUA de pessoa física (D3) conferido no console, com a alíquota de retenção que o contador confirmar | Dono, com o contador | 0 |

**Ordem de destravar que menos custa:** D2 e D9 primeiro (o nome entra em quase
todo campo), depois D4 → publicação das URLs → troca de `legal.ts`; D6 corre em
paralelo com o contador; D10 e as capturas fecham por último, porque dependem da
build.

## 2. Passo a passo, na ordem em que as telas pedem

Antes de começar: entre no App Store Connect, abra **Apps → (o app)** e confira
que a versão em revisão ou à venda não está num estado que trave edição. A ajuda
da Apple diz que nome, URL de privacidade e localizações só se editam com o app
num estado editável.

### Passo 0 — Pré-requisitos da conta (Negócios)

| | |
| --- | --- |
| **Onde** | Menu da conta → **Negócios** (Business): Acordos, Impostos e Bancos |
| **O que conferir** | (a) Acordo de apps pagos **ativo**: em 2026-11-17 a Apple recusou criar versão com o contrato pendente, e a tela de erro não dizia isso (`AGENTS.md`, lições de 2026-11-17 e 18). (b) Formulário fiscal dos EUA de pessoa física (W-8BEN, D3) preenchido, com o que o contador orientar sobre a retenção |
| **O que colar** | Nada. Dado fiscal e bancário é do dono, digitado por ele; nenhum agente preenche |
| **Conferir depois** | Status "Ativo" no acordo; formulário fiscal sem pendência |
| **Reversível?** | O formulário fiscal se refaz; o aceite do acordo, não |
| **Estado** | **BLOQUEADO por W-8BEN** (alíquota espera o contador) |

### Passo 1 — Idioma principal: não mexer

| | |
| --- | --- |
| **Onde** | Apps → app → **Informações do app** (App Information) → Informações gerais → Idioma principal |
| **O que fazer** | **Nada.** O idioma principal continua português (Brasil). Inglês (EUA) entra como **localização adicional** no passo 2. Trocar o idioma principal exige que o idioma novo já tenha passado pela revisão (ajuda da Apple, página 1 da seção 5) e mudaria o que o Brasil vê por padrão |
| **Reversível?** | — |
| **Estado** | **PRONTO** (decisão: não tocar) |

### Passo 2 — Localização English (U.S.) nas Informações do app

| | |
| --- | --- |
| **Onde** | Informações do app → seletor de idioma no alto, à direita → **+** → **English (U.S.)** |
| **O que colar** | **Nome:** `RadTech Daily` ([ficha, § 1.1](../textos-loja-en-US.md)). **Subtítulo:** `Radiography Study & Review` (§ 1.2). **URL da política de privacidade:** `https://saudediagnostica.com/radtech-daily/en/privacy/` (após publicação) |
| **Conferir depois** | Recarregar a página com English (U.S.) selecionado e ler os três campos. O nome tem de ser idêntico ao `appName` en-US do app (`radiant-app/src/localization/native/en-US.json`, atualizado na `EUA-A11n`) |
| **Reversível?** | Sim. A localização se apaga pelo **−** na lista de localizadas, e os países voltam ao idioma principal. Nome e URL de privacidade saem com a **próxima versão**, não na hora |
| **Estado** | **FEITO em 2026-12-17**: nome e subtítulo salvos e lidos de volta; o console aceitou o nome. A localização já existia, criada junto com a da página da versão. A URL de privacidade fica no passo 4 |

### Passo 3 — Classificação etária: reler o questionário

| | |
| --- | --- |
| **Onde** | Informações do app → **Classificações etárias** (Age Ratings) → **Editar** |
| **O que fazer** | Reler cada resposta contra [`DATA_SAFETY_E_CLASSIFICACAO.md`](../DATA_SAFETY_E_CLASSIFICACAO.md), seção 6 (EUA). O questionário é **um só para todos os países**; o resultado atual é `13+` (informação médica ou de tratamento "pouco frequente"). Pontos a decidir: a linha de **competições** (a liga semanal compara XP entre alunos; a nota de 2026-11-16 do documento manda rever) e a pergunta de **garantia de idade / controles** (D11). Em "Categorias de idade e substituição", manter **Não se aplica**: o app não é "Feito para crianças" |
| **O que colar** | Nada; são escolhas. O dono responde |
| **Conferir depois** | Resultado calculado mostrado no fim do questionário; anotar o valor para o `DATA_SAFETY_E_CLASSIFICACAO.md` na task seguinte |
| **Reversível?** | Sim, edita-se depois. "Feito para crianças", se marcado, **trava depois da aprovação**: não marcar |
| **Estado** | **PRONTO** para reler a linha de competições; **BLOQUEADO por D11 e D4** na pergunta de garantia de idade |

### Passo 4 — Privacidade do app: URL en-US e respostas

| | |
| --- | --- |
| **Onde** | Barra lateral → **Privacidade do app** (App Privacy) → **Editar** ao lado de "Política de privacidade" (URL por idioma); "Tipos de dados" para as respostas |
| **O que colar** | URL en-US da política e, se houver, da página de escolhas de privacidade. **Respostas: não mudar.** "Dados não coletados" continua verdadeiro para o binário atual ([seção 6 do documento de dados](../DATA_SAFETY_E_CLASSIFICACAO.md)) |
| **Conferir depois** | Selecionar English (U.S.) e ler a URL; abrir a URL no navegador e ver HTTP 200 com a página em inglês |
| **Reversível?** | Sim. As **respostas** valem quando se clica em **Publicar**; a **URL** muda só com a próxima versão |
| **Estado** | **FEITO em 2026-12-17**: URL en-US salva e lida de volta depois de recarregar. Respostas sem mudança ("Dados não coletados") |

### Passo 5 — Grupo de assinaturas: localização en-US

| | |
| --- | --- |
| **Onde** | Barra lateral → **Monetização → Assinaturas** → grupo "Radiant Ilimitado" → **Nome de exibição e descrição** (localização do grupo) → **Adicionar** → English (U.S.) |
| **O que colar** | Da [ficha, § 1.7](../textos-loja-en-US.md): **Nome de exibição do grupo** `RadTech Daily Unlimited`; **Nome do app** `RadTech Daily`. O nome de referência (interno) **não muda** |
| **Conferir depois** | Recarregar e ler os dois campos em English (U.S.) |
| **Reversível?** | Sim, edita-se. Localização é revisada **à parte** da compra (ajuda da Apple), então entra no rascunho de envio do passo 11 |
| **Estado** | **FEITO em 2026-12-17.** Lido de volta: `RadTech Daily Unlimited` / nome personalizado `RadTech Daily`, "Preparar para envio". O limite do nome do grupo na tela é 35, não 30 |

### Passo 6 — Cada assinatura: localização en-US

Repetir para a **mensal** e para a **anual**. Os IDs de produto não mudam
(`radiant-app/ios/RadiantIlimitado.storekit`).

| | |
| --- | --- |
| **Onde** | Assinaturas → grupo → assinatura → **Localização** (Display Name and Description) → **Adicionar** → English (U.S.) |
| **O que colar** | Mensal: nome `Unlimited Monthly`, descrição `Unlimited Hearts and 3 exclusive profile decorations.` Anual: nome `Unlimited Annual`, mesma descrição. Fonte: ficha, § 1.7 (limites 30 e 55, conferidos por script) |
| **Imagem promocional** | **Deixar em branco.** A reprovação 2.3.2 da 1.4.0 veio da imagem (ficha, § 1.7). Enquanto a assinatura estiver numa submissão, o campo de imagem fica desativado (lição de 2026-10-10) |
| **Conferir depois** | Recarregar e ler nome e descrição de cada uma |
| **Reversível?** | Sim, edita-se; vai à revisão no passo 11 |
| **Estado** | **FEITO em 2026-12-17** nas duas. Lido de volta: `Unlimited Monthly` e `Unlimited Annual`, com a descrição acima, "Preparar para envio", sem imagem |

### Passo 7 — Preço em dólar das duas assinaturas

| | |
| --- | --- |
| **Onde** | Assinatura → **Preços da assinatura** → **Ver todos os preços** (conferir o preço que a Apple já calculou para os EUA a partir do preço base); para mudar: **Planejar alteração de preço** → Estados Unidos |
| **O que colar** | O preço da D6 escolhido pelo dono, por plano. Não há valor fixado neste roteiro |
| **Assinantes existentes** | Nos EUA não há nenhum (o app não está à venda lá). A tela pede assim mesmo opção A (manter o preço de quem já assina) ou B; com zero assinantes no país, a escolha não muda nada. Escolher A |
| **Conferir depois** | "Ver todos os preços" mostra o dólar novo nos EUA e **não mudou o Brasil**; data de início conferida. Na sandbox, a tela de planos do app mostra o preço em dólar (EUA-A9) |
| **Reversível?** | **Não, depois de em vigor:** a ajuda da Apple diz que aumento ou redução não se desfaz depois de valer. Antes da data de início, a alteração agendada pode ser cancelada. Há uma alteração agendada por país e plano: agendar outra sobrescreve a anterior |
| **Estado** | **FEITO em 2026-12-17**, com confirmação do dono antes de salvar: mensal US$ 2.99 → **US$ 6.99**, anual US$ 22.99 → **US$ 49.99**, só Estados Unidos, início em **2026-12-19** (a data mais cedo que o calendário oferecia), opção "manter o preço para assinantes ativos". Na tela: **+** ao lado de "Preços da assinatura" → **Nenhum** → marcar Estados Unidos → data e preço → confirmar. O diálogo abre com os 175 países marcados |

### Passo 7b — Disponibilidade das assinaturas nos EUA (achado em 2026-12-17)

| | |
| --- | --- |
| **Onde** | Assinatura → **Disponibilidade** → **Editar** (mensal e anual, uma de cada vez) |
| **O que fazer** | Marcar **Estados Unidos**. Em 2026-12-17 cada assinatura estava em "1 de 175 países ou regiões": só o Brasil. É uma lista **separada** da disponibilidade do app (passo 12) |
| **Quando** | Não foi decidido. Sem o app disponível nos EUA a assinatura não aparece para ninguém lá, mas a ordem em relação à revisão não foi conferida na ajuda da Apple |
| **Estado** | **FEITO em 2026-12-18**, com ordem do dono: as duas em "2 de 175". A tela de confirmação mostrou o preço em vigor no dia (US$ 2.99 e US$ 22.99); a mudança agendada para 2026-12-19 não foi afetada. Na anual a lista se chama "Disponibilidade de cobrança antecipada" |

### Passo 8 — Placar do Game Center: localização en-US

| | |
| --- | --- |
| **Onde** | Barra lateral → **Game Center** → **Placares** → `radiant.liga.semanal.xp` → **Localização do placar** → **Adicionar localização** → English (U.S.) |
| **O que colar** | Da [ficha, § 1.8](../textos-loja-en-US.md): nome `Weekly League`; formato inteiro; sufixo singular e plural ` XP` (com espaço). Imagem: a mesma da localização pt-BR, se houver |
| **Conferir depois** | Recarregar e ler nome e sufixo em English (U.S.); o ID do placar continua `radiant.liga.semanal.xp` (`radiant-app/src/config.ts:51`) |
| **Reversível?** | Sim, edita-se. Placar enviado não se apaga (só se arquiva), mas aqui não se cria placar novo |
| **Estado** | **FEITO em 2026-12-17.** Lido de volta: `Weekly League`, inteiro, sufixos ` XP`, com a descrição da ficha; "Preparar para envio". Em inglês a tela pede sufixo singular e plural em campos separados, e o diálogo se redesenha ao escolher o idioma: escolha o idioma antes de clicar nos campos. Entra na submissão do passo 11 junto com a versão |

### Passo 9 — Versão de lançamento: localização en-US da página da versão

| | |
| --- | --- |
| **Onde** | Barra lateral → **App iOS** → versão de lançamento (D10) → seletor de idioma → **English (U.S.)** |
| **O que colar** | Da [ficha](../textos-loja-en-US.md), trocando os marcadores pelos valores decididos: **Texto promocional** (§ 1.4, ≤ 170); **Descrição** (§ 1.5, ≤ 4000, texto puro, já com o bloco da assinatura e o aviso educacional); **Palavras-chave** (§ 1.3, ≤ 100); **Novidades da versão** (§ 1.6, ≤ 4000); **URL de suporte** (página de suporte en-US publicada); **URL de marketing**: deixar vazio, é opcional; **Capturas** de 6,5" en-US ([seção 4](#4-capturas-em-inglês-necessárias)) |
| **Conferir antes de colar** | Lição de 2026-11-17 e 18: cada afirmação sobre o que o app faz ou cobra leva um `grep` antes de salvar. A conferência de 2026-12-04 está na [seção 7 da ficha](../textos-loja-en-US.md); se a build tiver mudado depois dela, refazer as linhas afetadas |
| **Conferir depois** | Ler os campos de volta, recarregar, ler de novo. A descrição tem de conter os links de Privacy Policy e Terms of Use (diretriz 3.1.2; a 1.4.0 foi reprovada em 2026-10-10 pela falta do EULA na descrição) |
| **Reversível?** | Sim até o envio; o texto promocional muda depois sem nova versão (ajuda da Apple); os demais campos só com nova versão |
| **Estado** | **FEITO em 2026-12-17** na versão 1.8.0: os cinco campos e as seis capturas, lidos de volta depois de recarregar. As capturas subiram reduzidas para 1179×2556 ([seção 4](#4-capturas-em-inglês-necessárias)). **Build `1.8.0 (24)` anexado em 2026-12-18** |

### Passo 10 — Informações para a revisão da Apple

| | |
| --- | --- |
| **Onde** | Mesma página da versão → **Informações para revisão do app** (App Review Information) → **Notas** |
| **O que colar** | [Ficha, § 1.9](../textos-loja-en-US.md) (≤ 4000 bytes), com o nome e a versão trocados. As notas foram corrigidas em 2026-12-04: a assinatura se abre por *Profile → Settings → Unlimited card*, e os links legais ficam em Ajustes como *Privacy*, *Terms of Use* e *Support Center* (seção 7 da ficha, linhas 21 e 22). Contato da revisão: o do dono, que ele digita; **não** vai para nenhum arquivo. Sem conta de demonstração: o app não tem login |
| **Anexo** | Captura de revisão da assinatura en-US com preço em dólar ([seção 4](#4-capturas-em-inglês-necessárias)) |
| **Conferir depois** | Ler as notas de volta depois de recarregar. Elas são **um campo só por versão**, não por idioma: o texto em inglês substitui o português nessa versão |
| **Reversível?** | Sim; a seção se edita a qualquer momento (ajuda da Apple) |
| **Estado** | **Notas FEITAS em 2026-12-17** (2.154 caracteres). **Captura de revisão em dólar anexada em 2026-12-18** (`docs/store/assets/en-US/subscription-review.png`), lida de volta depois de recarregar. O contato da revisão ficou o que já estava no console |

### Passo 11 — Rascunho de envio: assinaturas primeiro, versão por último

Ordem que funcionou na 1.4.0 (`AGENTS.md`, lições de 2026-10-10 e 11, e
[`2026-11-17-preparo-envio-1-6.md`](../2026-11-17-preparo-envio-1-6.md)):

1. Na página de cada **assinatura** (mensal e anual) e na do **grupo**: botão
   **Adicionar para revisão** → escolher sempre **"Rascunho de envio (N)"**,
   **nunca "Criar novo envio"**.
2. Na página do **placar**: mesmo botão, mesmo rascunho.
3. **Por último**, a **versão** de lançamento, no mesmo rascunho.
4. Abrir o rascunho e conferir a lista de itens antes de enviar.

| | |
| --- | --- |
| **Por que esta ordem** | Em 2026-10-11 a versão foi adicionada primeiro, sem rascunho, e foi à revisão **sozinha em 10 segundos**; teve de ser cancelada. Com as assinaturas e o grupo já no rascunho, o diálogo avisa o que falta e mantém o envio desativado |
| **Conferir depois** | O agente lê, só com GET, `reviewSubmissions` e `reviewSubmissions/<id>/items` pela API interna da página. O `id` de cada item, decodificado de base64, diz o tipo: **6 versão, 18 assinatura, 19 grupo** (lição de 2026-10-10 e 11). O erro real de um botão se lê no `read_network_requests` |
| **Reversível?** | Parcialmente. Uma submissão reprovada **prende os itens**: tirar uma assinatura com o ⊖ a deixa "Removido" mas ainda ligada, e "Adicionar para revisão" devolve o 409 `ITEM_PART_OF_ANOTHER_SUBMISSION`. A saída é **Cancelar envio** da submissão inteira e montar outra |
| **Estado** | **FEITO em 2026-12-18**, com ordem do dono: submissão `3df20cbb`, cinco itens (versão, duas assinaturas, grupo, placar), `WAITING_FOR_REVIEW`. O primeiro "Adicionar para revisão" cria o rascunho; do segundo item em diante o menu oferece "Rascunho de envio (N)". Ao adicionar a versão, o console lista as mudanças nas informações compartilhadas e pede "Continuar"; isso ainda não envia |

### Passo 12 — Disponibilidade nos Estados Unidos (último passo)

| | |
| --- | --- |
| **Onde** | Barra lateral → **Preços e disponibilidade** → **Disponibilidade do app** → **Gerenciar** → marcar **Estados Unidos** → Avançar → Confirmar |
| **Quando** | **Só depois de a versão en-US estar aprovada**, e de preferência com a liberação da versão em **Manual** (Configurações de lançamento da versão). A ajuda da Apple diz que a mudança de disponibilidade **vale na hora** (até 24 h para aparecer). Abrir os EUA antes publicaria lá a versão atual: só em português e com o nome "Radiant", que a D2 tirou dos EUA |
| **O que marcar** | Só **Estados Unidos**. Outros países de língua inglesa estão fora desta onda (plano, seção 6). Não marcar "novos países automaticamente" |
| **Conferir depois** | A lista mostra Brasil e Estados Unidos; a página da loja dos EUA (`apps.apple.com/us/…`) abre em até 24 h com o nome e o texto en-US |
| **Reversível?** | Sim. Desmarcar o país tira o app de lá; quem já baixou mantém o app e as atualizações |
| **Estado** | **FEITO em 2026-12-19**, com ordem do dono: a 1.8.0 foi liberada primeiro e conferida na loja pública do Brasil; só então os Estados Unidos foram marcados. A confirmação lista o país e não mostra preço (app gratuito). Lido de volta: "2 países ou regiões", Estados Unidos em processamento |

## 3. Resumo dos estados

| Passo | Estado |
| --- | --- |
| 0 Negócios | **CONFERIDO em 2026-12-19**: acordo de apps pagos, conta bancária e W-8BEN ativos |
| 1 Idioma principal | PRONTO (não mexer) |
| 2 Localização das informações do app | **FEITO em 2026-12-17** |
| 3 Classificação etária | Sem mudança nesta onda. **PENDENTE até 2027-01-15:** duas perguntas novas da Apple (compartilhamento de localização e encontros), resposta "não"; o questionário só abre com uma versão em preparo |
| 4 Privacidade do app | **FEITO em 2026-12-17** (URL); respostas sem mudança |
| 5 Grupo de assinaturas | **FEITO em 2026-12-17** |
| 6 Localização das assinaturas | **FEITO em 2026-12-17** |
| 7 Preço em dólar | **FEITO em 2026-12-17**: US$ 6.99 e US$ 49.99, valendo em 2026-12-19 |
| 7b Disponibilidade das assinaturas nos EUA | **FEITO em 2026-12-18** |
| 8 Placar | **FEITO em 2026-12-17** (vai à revisão com a versão) |
| 9 Página da versão en-US | **FEITO**: textos e capturas em 2026-12-17, build 24 anexado em 2026-12-18 |
| 10 Notas ao revisor | **FEITO**: notas em 2026-12-17, captura de revisão em dólar anexada em 2026-12-18 |
| 11 Rascunho de envio | **APROVADO em 2026-12-18**; versão liberada em 2026-12-19 |
| 12 Disponibilidade nos EUA | **FEITO em 2026-12-19** (em processamento na Apple) |

## 4. Capturas em inglês necessárias

Lista a partir de [`ASSETS_DE_LOJA.md`](../ASSETS_DE_LOJA.md) e do roteiro de
telas da [ficha, § 4](../textos-loja-en-US.md). **Nenhuma foi gerada nesta task:**
saem depois do QA da faixa A (EUA-A9), com o aparelho em inglês dos EUA, as
variáveis do perfil `production`, barra de status `9:41` com bateria cheia e
progresso não zerado. Normalização com `scripts/assets/normalize-screenshots.py`
(`--spec ios-65` / `ios-67`), que **valida tamanho exato e não converte**: a
resolução tem de vir do simulador certo.

| Captura | Tela en-US | Tamanho | Simulador | Uso |
| --- | --- | --- | --- | --- |
| `01-path.png` | Aba **Study**, primeira aula concluída (XP, Streak, Hearts visíveis) | 1242×2688 (6,5") | iPhone 11 Pro Max | Galeria |
| `02-lesson.png` | Abertura de aula da Unidade 1 | 1242×2688 | idem | Galeria |
| `03-quiz.png` | Pergunta respondida com a folha de explicação | 1242×2688 | idem | Galeria |
| `04-formats.png` | Classificar, ordenar ou comparar imagens, conferido | 1242×2688 | idem | Galeria |
| `05-review.png` | Resumo da aula com estrelas e +XP | 1242×2688 | idem | Galeria |
| `06-profile.png` | Aba **Profile** com medalha, semana e Weekly League | 1242×2688 | idem | Galeria |
| As mesmas seis | Idem | 1290×2796 (6,7") | iPhone 16 Plus | **Só se** a ficha en-US tiver o conjunto de 6,7". Em 2026-11-18 a ficha pt-BR não tinha esse conjunto e só as de 6,5" subiram, no grupo "iPhone com Face ID (tela grande)" do Gerenciador de mídia; a tela média usa as mesmas reduzidas |
| `subscription-review.png` | Tela `RadTech Daily Unlimited` com os dois planos **em dólar** (StoreKit de teste com a loja dos EUA), Restore Purchases, Privacy Policy e Terms of Use | 1206×2622, como a pt-BR (`docs/store/assets/assinatura-revisao.png`) | App lançado pelo Xcode, para o StoreKit carregar preços (lição de 2026-10-09) | Só para a revisão, no passo 10 |

*(Nota `2026-12-10`: as 6 capturas `01-path.png`–`06-profile.png` já existem em `docs/store/assets/en-US/` desde a PR #122 / `EUA-A10p`, mas foram tiradas antes da aplicação de `RadTech Daily` na `EUA-A11n`; recapturar o que exibir o nome antigo após a `EUA-A11n` e gerar `subscription-review.png` após D6.)*

**Em 2026-12-17 o grupo obrigatório do console era "iPhone com Dynamic Island
(tela média)", que só aceita 1179×2556 ou 1206×2622.** As seis capturas subiram
como cópias reduzidas (`sips -z 2556 1179 <arquivo> --out <cópia>`), fora do
repositório; a redução aperta a largura em 2 px. Os grupos de tela grande passam
a usar essas mesmas. Quem recapturar deve tirar no tamanho do grupo obrigatório.

As capturas mostram o nome do app e o texto da interface: dependem da **D2**
(nome) e da decisão do **exam room**, se a alternativa B trocar texto do app.
Subir os arquivos é do dono, pela extensão do Chrome (até 10 MB por arquivo,
lição de 2026-11-17 e 18).

## 5. Fontes

Páginas de ajuda da Apple lidas em 2026-12-04, nenhuma com data de atualização
visível:

1. Localizar informações do app — `https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information`
2. Disponibilidade por país — `https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/manage-availability-for-your-app-on-the-app-store`
3. Preço de assinaturas auto-renováveis — `https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions`
4. Oferecer assinaturas e localizar nome e descrição — `https://developer.apple.com/help/app-store-connect/manage-subscriptions/offer-auto-renewable-subscriptions`
5. Placares — `https://developer.apple.com/help/app-store-connect/configure-game-center/manage-leaderboards`
6. Privacidade do app — `https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy`
7. Informações da versão (limites de campos, URL de suporte, notas) — `https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information`
8. Classificação etária — `https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating`

Parte do conteúdo dessas páginas veio truncado na leitura e foi resumido, não
citado. Os rótulos em português deste roteiro são a tradução da interface: na
tela, procure o equivalente.
