# Roteiro do Play Console — EUA (en-US) — **SEGUNDA ONDA**

> **EUA-B10, escrito em 2026-12-04. Segunda onda:** a decisão D7 pôs o iOS
> primeiro, porque o Android segue sem acesso de produção. Este roteiro fica
> pronto para quando o Play abrir, **sem data**. Nenhum passo daqui foi
> executado: nada foi clicado, salvo ou enviado no Play Console.
>
> **Quem executa:** o dono. Procedimento geral do console, armadilhas de upload e
> de formulário: [`RUNBOOK_PLAY_CONSOLE.md`](../RUNBOOK_PLAY_CONSOLE.md). As
> pendências (D2, D4, D6, D9, D10, D11, URL, exam room, capturas) são as da
> [tabela do roteiro da Apple](roteiro-app-store-connect.md#1-pendências-que-travam-os-passos);
> este roteiro acrescenta só as do Android.

## Como ler

Mesmas regras do [roteiro da Apple](roteiro-app-store-connect.md#como-ler):
**PRONTO** ou **BLOQUEADO por <pendência>**; texto sempre de arquivo do
repositório, e a fonte vence; vale o que a tela mostra; todo campo é lido de
volta depois de salvar e depois de recarregar.

Duas armadilhas do Play que custaram tempo (`AGENTS.md`, lições de 2026-11-17 e
18): `cmd+a` não seleciona o texto de um `textarea`, então se preenche com o
valor inteiro e uma tecla real para o formulário notar; e página que trava
depois de um upload se recarrega.

## 1. Pendências próprias do Android

| Id | O que ainda não existe | Quem resolve | Passos que trava |
| --- | --- | --- | --- |
| **PROD** | Acesso de produção: a conta pessoal exige 12 testadores por 14 dias no teste fechado `alpha`; a leitura de 2026-11-18 deu 5 de 12 ([`RUNBOOK_PLAY_CONSOLE.md`](../RUNBOOK_PLAY_CONSOLE.md), "Medição de 2026-11-18") | Dono (convites em [`TESTER_INVITE_KIT.md`](../TESTER_INVITE_KIT.md)) | 6, 7 |
| **IARC** | O questionário de classificação do Play nunca foi respondido (runbook, "O que este runbook NÃO destrava", item 3) | Dono | 4 |
| **URL-1** | O Play aceita **uma** URL de política de privacidade por app, e não uma por idioma. Hoje ela é a página em português. Falta decidir: uma página bilíngue, uma que escolha o idioma, ou a en-US como URL única | Dono, com o advogado (D4) | 3 |
| **CONTATO** | O e-mail de contato da ficha é **um por app**. Trocar pelo endereço do produto (D9) troca também o que o Brasil vê | Dono (D9) | 3 |
| **BUILD-A** | Build Android de produção com a camada de idiomas e o conteúdo en-US. A última build Android de produção conhecida é anterior à 1.6 ([`2026-11-17-preparo-envio-1-6.md`](../2026-11-17-preparo-envio-1-6.md)) | Faixa A, com ordem do dono (D10) | 7 |

## 2. Passo a passo

### Passo 1 — Idioma en-US na ficha da loja

| | |
| --- | --- |
| **Onde** | **Crescer usuários → Traduções → Fichas da loja e produtos** → adicionar **Inglês (Estados Unidos) – en-US**. Se a tela pedir, o idioma se acrescenta antes em "Idiomas → Adicionar ou remover idiomas" |
| **O que colar** | Da [ficha, seção 2](../textos-loja-en-US.md): **Título** `RadTech Daily: Radiology Study` (27/30); **Descrição breve** (§ 2.2, 79/80); **Descrição completa** (§ 2.3, 2049/4000, já em texto puro). Usar a tradução própria; **não** pedir a tradução automática nem a paga do console |
| **O que o texto não tem, de propósito** | Assinatura, Game Center, liga, widgets e EULA da Apple: o Android não tem nenhum deles (ficha, § 2; script da § 6 confere) |
| **Conferir depois** | Recarregar com en-US selecionado e ler os três campos; o título tem de bater com o `appName` en-US do app |
| **Reversível?** | Sim; a tradução se edita ou se remove. Quem tem o Play em inglês e sem tradução vê a ficha principal traduzida automaticamente |
| **Estado** | **BLOQUEADO por parecer do advogado de marcas e exam room** |

### Passo 2 — Recursos gráficos en-US

| | |
| --- | --- |
| **Onde** | Mesma ficha en-US → Recursos gráficos |
| **O que subir** | **Ícone** 512×512 (`docs/store/assets/play-icon-512.png`, sem texto: serve como está). **Arte de destaque** 1024×500: a atual traz o nome "Radiant" desenhado (`scripts/assets/build-feature-graphic.py:72`), então a versão em inglês precisa ser refeita com o nome novo **`RadTech Daily`** quando o Android entrar na **segunda onda** (D7). **Capturas de telefone en-US**: seis em 1080×1920, as mesmas telas do iOS ([seção 4 do roteiro da Apple](roteiro-app-store-connect.md#4-capturas-em-inglês-necessárias)), com `normalize-screenshots.py --spec play` |
| **Conferir depois** | Proporção ≤ 2:1 e lado entre 320 e 3840 (o normalizador recusa o resto) |
| **Reversível?** | Sim |
| **Estado** | Ícone **PRONTO**; arte de destaque **FORA DA 1ª ONDA (D7)** — precisa de versão en-US com `RadTech Daily` (e **BLOQUEADA por parecer do advogado de marcas**); capturas **BLOQUEADAS por CAP** (faixa A, depois do QA Android, que não está no plano desta onda) |

### Passo 3 — Conteúdo do app: política, contato e público-alvo

| | |
| --- | --- |
| **Onde** | **Monitorar e melhorar → Políticas e programas → Conteúdo do app** |
| **Política de privacidade** | Uma URL para o app inteiro (pendência **URL-1**) |
| **Detalhes de contato da ficha** | E-mail `anderson.smelo94@gmail.com` (pendência **CONTATO**). O runbook atual traz o endereço pessoal do dono; ele não entra neste roteiro |
| **Público-alvo** | Faixa de adultos; o app não é dirigido a crianças. Mesma premissa da matriz (`docs/legal/eua/matriz-de-conformidade.md`, linha 36, COPPA) |
| **Anúncios** | Não contém anúncios |
| **Reversível?** | Sim, edita-se |
| **Estado** | **BLOQUEADO por URL-1, CONTATO (D9) e URL** |

### Passo 4 — Classificação de conteúdo (IARC)

| | |
| --- | --- |
| **Onde** | Conteúdo do app → **Classificação de conteúdo** → Iniciar (ou "Iniciar novo questionário") |
| **O que fazer** | Responder com as definições que o Play mostrar; **não copiar** a resposta da Apple ([`DATA_SAFETY_E_CLASSIFICACAO.md`](../DATA_SAFETY_E_CLASSIFICACAO.md), seções 3 e 6). O IARC gera a classificação ESRB para os EUA. O questionário pede um e-mail de correspondência do IARC: o dono digita |
| **Conferir depois** | Página de resumo com as classificações por território antes de enviar; anotar o resultado dos EUA no documento de dados |
| **Reversível?** | Refaz-se com "Iniciar novo questionário". Se uma autoridade alterar a classificação, o Play exige responder de novo |
| **Estado** | **BLOQUEADO por IARC** (nunca respondido) e pela leitura da liga, que **não existe no Android** (não marcar competição entre usuários por causa do iOS) |

### Passo 5 — Segurança dos dados

| | |
| --- | --- |
| **Onde** | Conteúdo do app → **Segurança dos dados** |
| **O que fazer** | **Nada muda** para os EUA: "Nenhum dado coletado" ([`DATA_SAFETY_E_CLASSIFICACAO.md`](../DATA_SAFETY_E_CLASSIFICACAO.md), seções 1 e 6). Reconferir só se a build Android de produção trouxer algo que a seção 3 da matriz não cobre |
| **Fonte** | Página de ajuda do formulário **não verificada** nesta task: a URL consultada levou a outra página (política de pagamentos) |
| **Reversível?** | Sim |
| **Estado** | **PRONTO** (sem ação) |

### Passo 6 — Países: Estados Unidos

| | |
| --- | --- |
| **Onde** | **Testar e lançar → Produção → Países / regiões** → Adicionar → **Estados Unidos** → Salvar |
| **O que saber** | A segmentação da produção vale para todas as versões de produção, atuais e futuras. Os testes acompanham a produção, salvo se forem dessincronizados. O país é o do cadastro da conta Google do usuário, não onde ele está |
| **Reversível?** | Sim, edita-se a lista |
| **Estado** | **BLOQUEADO por PROD** e pela ordem de lançamento do dono |

### Passo 7 — Preço e versão de produção

| | |
| --- | --- |
| **Preço do app** | **Gratuito**, já definido (runbook, Parte 1). Não há o que fazer nos EUA |
| **Assinatura** | O Android **não vende** a assinatura ([`2026-11-17-preparo-envio-1-6.md`](../2026-11-17-preparo-envio-1-6.md); matriz, § 2.3, Google Play — Política de Assinaturas). Se um dia vender, o preço por país vai no plano base, em **Monetizar com o Play → Produtos → Assinaturas**, e a ficha § 2 deixa de ser verdadeira |
| **Versão** | Versão de produção com a build en-US (D10), notas em `<en-US>…</en-US>` com até 500 caracteres (runbook, "Medição de 2026-11-18") |
| **Estado** | Preço **PRONTO** (sem ação); versão **BLOQUEADA por PROD, BUILD-A e D10** |

### Passo 8 — API de sinais de idade do Play (D11)

| | |
| --- | --- |
| **O que é** | O equivalente Android da pergunta D11: a *Play Age Signals API* (matriz, linha 42) |
| **Estado** | **BLOQUEADO por D11 e D4**; só se aplica quando o Android entrar nos EUA |

## 3. Resumo dos estados

| Passo | Estado |
| --- | --- |
| 1 Ficha en-US | BLOQUEADO (parecer do advogado de marcas, exam room) |
| 2 Gráficos en-US | Ícone PRONTO; arte de destaque precisa de `RadTech Daily` na 2ª onda (D7 / parecer do advogado de marcas); capturas BLOQUEADAS (CAP) |
| 3 Conteúdo do app | BLOQUEADO (URL-1, CONTATO, URL) |
| 4 Classificação IARC | BLOQUEADO (IARC) |
| 5 Segurança dos dados | PRONTO (sem ação) |
| 6 País | BLOQUEADO (PROD) |
| 7 Preço e versão | Preço PRONTO (sem ação); versão BLOQUEADA (PROD, BUILD-A, D10) |
| 8 Sinais de idade | BLOQUEADO (D11, D4) |

## 4. Fontes

Páginas de ajuda do Google Play lidas em 2026-12-04, sem data de atualização
visível:

- Traduções da ficha — `https://support.google.com/googleplay/android-developer/answer/9844778`
- Países e regiões — `https://support.google.com/googleplay/android-developer/answer/7550024`
- Classificação de conteúdo (IARC) — `https://support.google.com/googleplay/android-developer/answer/9859655`
- Assinaturas e preço por país — `https://support.google.com/googleplay/android-developer/answer/140504`
- Segurança dos dados: **não verificada** (a URL consultada era outra página)

Os rótulos em português são a tradução da interface; na tela, procure o
equivalente.
