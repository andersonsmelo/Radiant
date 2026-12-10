# EUA-A3 — retorno

- **Estado:** PARCIAL
- **Pode prosseguir?** COM RESSALVAS — a EUA-A4 pode usar os catálogos e os IDs existentes. A interface completa e a migração integral do Maestro seguem abertas.
- **Branch e PR:** `eua/a3-interface-en-us`, [PR #106 (rascunho)](https://github.com/andersonsmelo/Radiant/pull/106). Base `origin/eua/a2-camada-de-idiomas` em `49aec665`, com a PR #103 aberta na partida. O glossário e o guia da EUA-B2 foram lidos na branch da faixa B.
- **Run do Loop:** `run-1795957585804-e5d41cae`, encerrado em `closed`. Sessão do cérebro `brain-session-1795957479687-3634e886` encerrada.

## Feito

- Alinhei assinatura e amostra ao glossário, com `Unlimited Hearts` e `30-Minute Preview`. A reserva de plural para contagens inteiras ficou em um helper, testado com e sem `Intl.PluralRules`.
- Localizei navegação inicial, beta, vidas, HUD, notificações, Ajustes, créditos, Perfil, decorações, Liga, Missões e a interface principal da trilha e da revisão. Os rótulos curriculares continuam vindo do catálogo em pt-BR.
- Os Ajustes oferecem o copyright e o texto integral da SIL OFL 1.1 da Sora, ao lado dos créditos. Os 48 créditos têm alt e descrição de modificação em en-US. O widget iOS tem catálogo Swift próprio.
- URLs legais separadas por idioma em `legal.ts`. O en-US aponta para os endereços atuais até a faixa B entregar os destinos aprovados.
- A guarda AST cobre `src` e registra o saldo por arquivo e conteúdo. Migrei o subfluxo do primeiro uso para ID e acrescentei um roteiro por IDs para Missões, Perfil, Liga, Ajustes e licença Sora.

## Arquivos alterados

Catálogos, testes, telas, componentes e serviços em `radiant-app/src`, widget em `radiant-app/modules/radiant-widgets`, fluxos e contrato Maestro, documentação de voz e evidência. [Arquivos da PR #106](https://github.com/andersonsmelo/Radiant/pull/106/files).

## Documentação atualizada

`CHARACTER_COPY_VOICE.md` usa Pixel e o tratamento direto “Oi, vamos estudar?”. A evidência inclui as capturas, o comando de inventário e os textos para o Game Center. [Evidência da EUA-A3](https://github.com/andersonsmelo/Radiant/blob/eua/a3-interface-en-us/docs/evidence/2026-11-29-lancamento-eua/a3/README.md).

## Verificação (comando e resultado, com números)

- `loop validate --run run-1795957585804-e5d41cae` — **15 de 15 validadores aprovados** na segunda execução, incluindo `app-quality` e a suíte completa de `app-test`.
- `npm test -- --runInBand` no conjunto focado — **93 suítes e 1.268 testes aprovados**, incluindo a paridade de chaves e argumentos nos catálogos e a reprodução da reserva de plural.
- `npm test -- --runInBand --no-cache` nos testes de abertura, armazenamento e guarda de copy — **3 suítes e 35 testes aprovados** após a correção.
- `node --test scripts/maestro-contract.test.mjs` — **14 testes aprovados**.
- `swiftc -typecheck` com o SDK de iOS Simulator — código Swift do widget aprovado.
- Maestro em pt-BR e en-US no iPhone 17 Pro / iOS 26.5 — roteiro por IDs aprovado nos dois idiomas. **Cinco capturas** de 1206 × 2622 em en-US. A captura de revisão mostra o aviso de conteúdo atualizado.

## Problemas encontrados

- No primeiro gate, o Jest usou en-US no teste de abertura que esperava pt-BR. A guarda de armazenamento interpretou nomes de mapas de tradução como chaves de persistência. O teste agora fixa o idioma, e os mapas foram renomeados.
- A fila de revisão estava vazia e o manifesto geral declara `retired`. O fluxo confirmou o aviso localizado, enquanto a sessão ativa ficou sem prova nativa. Na Liga, o simulador mostrou o estado de Game Center indisponível. Os títulos curriculares em pt-BR ainda aparecem na trilha ao lado dos controles em inglês.

## Desvios do pedido e por quê

O restante da migração exigia alterações em renderizadores, fontes de textos legados e geradores de roteiros. A PR mantém os recortes entregues e registra as pendências para a continuação. O roteiro novo é explícito e a descoberta padrão do Maestro continua com o smoke existente. O checkout principal foi devolvido a `claude/lancamento-eua`.

## Não feito ou não verificado

- **965 ocorrências candidatas de texto em 165 arquivos.** Por área, aula 230, currículo V3 186, diagramas 90, telemetria 75, console de desenvolvimento 67, checkpoint 53, Home 44, quiz 42, prévia editorial 39, recompensas 38, progresso 27, serviços e cópia legada da trilha 24, bancada 10, rotas de desenvolvimento 6, personagens 6, checkpoints de estudante 6, revisão legada 4, constantes 4, ilustrações 3, componentes do app 2, componentes de UI 2, onboarding 2, laboratório 2, serviço de assinatura 2 e dados 1. A contagem inclui posições candidatas e repetições.
- **3.021 seletores por texto** nos YAMLs, dos quais 2.680 de app ou conteúdo em pt-BR. A migração dos geradores e a execução integral desses roteiros permanecem pendentes.
- Captura da aula, sessão de revisão ativa, placar autenticado e widget instalado permanecem sem prova nativa. As aulas e os textos dentro de figuras seguem para as rodadas de conteúdo.

## Decisões que esperam o dono

- Aprovar a copy nova em pt-BR da tela de licença — “Licenças de código aberto e fontes”, “Fonte Sora” e “A licença original está em inglês.” Os textos existentes em pt-BR foram preservados nos caminhos cobertos pelos testes.
- Escolher a marca dos EUA e decidir o merge da PR #106.

## O que a próxima task precisa saber

- Na D2, atualizar `enUS.appName` em `catalog.ts` e os três campos de marca em `native/en-US.json` — nome iOS, descrição da notificação e nome Android. Conferir `expo.name`, a descrição padrão iOS e o mapa `locales` em `app.json`. O widget lê o nome do bundle pai.
- Para `radiant.liga.semanal.xp`, os textos propostos em en-US são **Weekly League**, **Earn XP by studying this week to move up the leaderboard.** e **XP** como sufixo singular e plural. O cadastro fica a cargo da frente de loja. [Campos oficiais da Apple, consultados em 2026-11-29](https://developer.apple.com/help/app-store-connect/reference/game-center/leaderboards/).
- A B3 informa os novos destinos de privacidade, suporte e termos. A A4 pode manter os mesmos IDs de conteúdo e de progresso e entregar o texto curricular no idioma solicitado.
