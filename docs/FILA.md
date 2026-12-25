# Fila de trabalho contínuo

Criada em 2026-08-08 porque o custo real não era a dificuldade das tarefas: era
cada sessão gastar o orçamento **se orientando** — relendo status, roadmap e
cérebro para redescobrir o que já estava decidido — em vez de trabalhando.

Este arquivo existe para ser consumido, não lido de ponta a ponta. Um agente
pega o primeiro item `AGENTE` não concluído, executa ponta a ponta, marca, e
para.

**Não é substituto do roadmap.** O roadmap é o registro completo do lançamento;
esta fila é só o que está **executável agora**, ordenado.

**Só entra aqui o que está aberto.** Item concluído, caduco ou que virou só
histórico sai **no mesmo run que o fecha** e vai, sem edição, para o fim de
[`archive/FILA_concluidos.md`](archive/FILA_concluidos.md). Esta fila cresceu até
1.327 linhas porque nada saía; em 2026-09-23 ela voltou a caber numa leitura.
Todo run do Loop que edita esta fila declara também esse arquivo no
`abrir.mjs`: depois de aberto, o escopo não se amplia.

## Direção da trilha — atualizada em 2026-10-16

O dono pediu diagnóstico da trilha inteira, melhoria global de implementação e
produção escalável. Aulas piloto não são condição de avanço desta frente.
[Diagnóstico](trilha/avaliacoes/2026-10-16-diagnostico-estrutural-global-da-trilha.md),
[plano global](trilha/plano/2026-10-16-loop-global-de-evolucao-da-trilha.md) e
[decisão](adr/ADR-2026-10-16-evolucao-global-da-trilha-sem-pilotos.md).
G0/G1 já tem inventário, cobertura e contrato de composição multiunidade; a continuidade está no item 54.

**Atualizada em 2026-10-21:** o dono decidiu redesenhar a trilha e a aula e
recomeçar o conteúdo. A trilha vai para a direção Medalhão e a aula para o
formato bancada. O mundo visual novo vale para o app inteiro, e todas as aulas
atuais saem, com a fonte. A execução é o item 67
([ADR](adr/ADR-2026-10-21-trilha-medalhao-aula-bancada-e-recomeco.md),
[spec](superpowers/specs/2026-10-21-trilha-medalhao-e-aula-bancada-design.md)).

**Atualizada em 2026-11-07, às 16:45 (item 68):** o dono delegou ao Claude as
decisões de construção e ampliação e autorizou o conteúdo por pesquisa em fontes
gratuitas ([ADR](adr/ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla.md)). O
item 68 é a execução do
[plano de trilha ampla e engajamento](plans/2026-11-05-radiant-trilha-ampla-e-engajamento.md).
**Estado:** trilha inteira na branch (20 unidades, 132 aulas, motor, experiência da
aula e metas), prova da unidade M01 no simulador com oito achados não corrigidos, e
piloto de imagens com duas radiografias CC0, abaixo da meta de 6 a 10; a PR [#69](https://github.com/andersonsmelo/Radiant/pull/69) está em rascunho.
**Bloqueio:** decisões do dono: quais achados corrigir, como ampliar as imagens e quando
tirar a PR do rascunho. **Dono:** o dono decide; o agente continua pelo
[prompt de continuidade](superpowers/handoffs/2026-11-06-trilha-ampla-prompt-de-continuidade.md).
Build, loja e merge continuam com Anderson. As esperas do
[prompt do lote piloto](superpowers/handoffs/2026-11-05-conteudo-lote-piloto-prompt-de-continuidade.md)
(revisor independente e aceites por hash) foram substituídas pela revisão por IA da
ADR. Remede com `ls content-manifest/rtg-2026/aulas | wc -l` (14 em 2026-11-06).

A decisão de coordenação de 2026-10-18 está na
[ADR](adr/ADR-2026-10-18-claude-planejador-e-executor.md). A entrega da FILA 61
e sua documentação foram continuadas pelo Codex a pedido do dono; os gates do
dono permanecem. O levantamento de 16 a 18/10 está
[aqui](trilha/2026-10-18-levantamento-do-que-foi-feito.md), e a entrada atual é o
[prompt (25)](superpowers/handoffs/2026-10-19-radiant-prompt-de-continuidade-25.md).

## Política de decisão

O agente **decide por padrão** e executa. Escalam ao dono apenas:

1. dinheiro, contas e consoles — submissão, formulários de loja, chaves;
2. promessa nova ao usuário — destravar galáxia sem conteúdo, ligar nudge que
   hoje está em shadow mode, mudar o que o app diz que entrega;
3. texto que vai para a loja;
4. qualquer ação irreversível.

Executar decisão **já tomada** não escala. Se a dúvida é "o dono aprovaria?",
a resposta padrão é executar e reportar — o run reverte se estiver errado.

## Como cada item é escrito

Todo item declara **estado**, **bloqueio** e **dono** como afirmações separadas,
porque são independentes e têm sistemas de registro diferentes — este projeto já
perdeu dias com item vivo por bloqueio morto. E declara o **comando que o
remede**, porque contagem escrita envelhece e comando não.

---

## Ordem de prioridade, combinada em 2026-09-25

Combinada com o dono em 2026-09-25, às 21:10, e **atualizada em 2026-09-27**,
depois do merge de #35 a #37, de duas ADRs e das conferências no iPhone:
- a [ADR do "Gerenciar", do Ask to Buy e do cancelamento](adr/ADR-2026-09-25-storekit-gerenciar-ask-to-buy-e-cancelamento.md);
- a [ADR da amostra da L1, da D4 e dos planos](adr/ADR-2026-09-25-amostra-l1-d4-e-planos.md).

O critério é o que cada item destrava; no empate, vence o relógio mais longo. A
numeração preserva a fila histórica. **A ordem atual de execução está no
[prompt (25)](superpowers/handoffs/2026-10-19-radiant-prompt-de-continuidade-25.md),
atualizado em 2026-10-19 à noite:** as PRs #52 a #64 entraram na `main`, as
duas do G7 (#61 e #64) inclusive, a 59 e a 63 estão feitas e a FILA 61 aguarda
a decisão A2.

A `1.4.0 (12)` e os três itens da assinatura foram aprovados, e a
versão foi liberada para o Brasil em 2026-10-12, às 08:47 (America/Bahia),
com autorização do dono. O item 40 está encerrado; o console mostra
"Pronto para distribuição". A página pública brasileira confirmou `1.4.0`
às 08:50 de 2026-10-12
([evidência](evidence/2026-10-12-radiant-liberacao-1-4-0.md)).

**Cumpridos ou encerrados** e movidos para
[`archive/FILA_concluidos.md`](archive/FILA_concluidos.md):
- em 2026-09-25: o 1 (merge), o 2 (decisão do "Gerenciar"), o 8, o 9, o 10, o
  17 e o 18 (D4 superada) e o 11 (decisões do StoreKit);
- em 2026-09-26: o 19b (ordem dos planos) e o código do 19a;
- em 2026-09-27, no iPhone:
  - o 19a e o 4, com a build `c4eeeb44`
    ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md));
  - o 3 (VoiceOver), **encerrado pelo dono, que assumiu a responsabilidade**,
    com três achados, que são o 25, o 26 e o 27 ([evidência](../radiant-app/docs/evidence/2026-09-27-voiceover-iphone.md));
  - o 5 (Ask to Buy), pelo agente, no StoreKit Testing do Xcode, com o
    conserto da tela da assinatura que não atualizava com a aprovação
    ([evidência](../radiant-app/docs/evidence/2026-09-27-ask-to-buy-storekit-testing.md)).
- em 2026-09-28: o 25 (anúncio da perda de vida na lição), pelo agente
  ([relatório](superpowers/handoffs/2026-09-27-radiant-anuncio-perda-de-vida-relatorio.md)),
  e o 20 (bump para `1.4.0`), pelo agente, com o ok do dono
  ([relatório](superpowers/handoffs/2026-09-28-radiant-bump-1-4-0-relatorio.md)),
  e o 7a (variantes da L1), pelo agente, com a regra escolhida pelo dono
  ([ADR](adr/ADR-2026-09-28-variantes-da-l1-na-postura.md),
  [relatório](superpowers/handoffs/2026-09-28-radiant-variantes-l1-relatorio.md)),
  e o 31 (sons e vibração na lição do aluno), aberto e cumprido no mesmo dia
  a partir de um achado do dono
  ([ADR](adr/ADR-2026-09-28-sons-na-licao-da-1-4.md),
  [relatório](superpowers/handoffs/2026-09-28-radiant-sons-na-licao-relatorio.md)),
  e o 12 (conserto do aquecimento), pelo agente: o fundo animado para fora de
  foco ([evidência](../radiant-app/docs/evidence/2026-09-28-aquecimento-conserto-simulador.md),
  [relatório](superpowers/handoffs/2026-09-28-radiant-aquecimento-relatorio.md)),
  e o 33 (o ícone de sequência), pelo agente: com as abas cobertas, o custo
  foi de ~31 % para 0,1 % ([evidência](../radiant-app/docs/evidence/2026-09-28-aquecimento-conserto-simulador.md),
  [relatório](superpowers/handoffs/2026-09-28-radiant-icone-sequencia-relatorio.md)),
  e o 29 (o que fazer com o checkpoint), decidido pelo dono: saem os 15
  checkpoints de botão, e as 5 avaliações da V2 ficam ([ADR](adr/ADR-2026-09-28-checkpoints-de-botao-saem-da-trilha.md)),
  e o 34, a remoção, pelo agente, na 1.4 a pedido do dono
  ([relatório](superpowers/handoffs/2026-09-28-radiant-sem-checkpoints-de-botao-relatorio.md), [evidência](../radiant-app/docs/evidence/2026-09-28-e2e-sem-checkpoints-de-botao.md)).
- em 2026-10-09: o 13 (XP da aprovação das avaliações da V2), pelo agente, pela
  regra da lição, que o dono escolheu: na prática, +18 XP na primeira aprovação,
  com o ganho e o total novo na celebração
  ([ADR, revisão](adr/ADR-2026-09-28-checkpoints-de-botao-saem-da-trilha.md),
  [relatório](superpowers/handoffs/2026-10-09-radiant-xp-da-aprovacao-relatorio.md)),
  e o 35 (o anúncio da perda de vida nas avaliações da V2), pelo agente, com a
  frase da lição, agora numa função compartilhada pelas duas telas
  ([relatório](superpowers/handoffs/2026-10-09-radiant-anuncio-perda-de-vida-avaliacao-relatorio.md)),
  e o 16 (o caminho 3 do E2E afirma a L1 concluída e o cabeçalho em "1 de N"
  depois da folha), pelo agente, visto vermelho com o defeito 1 reinjetado e
  verde no simulador
  ([evidência](../radiant-app/docs/evidence/2026-10-09-e2e-caminho-3-estado-da-l1.md),
  [relatório](superpowers/handoffs/2026-10-09-radiant-caminho-3-estado-da-l1-relatorio.md)),
  e o 28 e o 30, pelo agente com o ok do dono: a PR #38 entrou às 16:18
  (`221e2ec`), e a `1.4.0 (12)` foi enviada à revisão às 17:17, com os dois
  produtos da assinatura, o grupo e a captura de revisão refeita
  ([relatório](superpowers/handoffs/2026-10-09-radiant-envio-1-4-0-relatorio.md)).
- em 2026-10-12: o **40** (liberação da `1.4.0 (12)` no Brasil), pelo
  agente com autorização do dono. Versão e os três itens da assinatura
  aprovados; console em "Pronto para distribuição"
  ([evidência](evidence/2026-10-12-radiant-liberacao-1-4-0.md)).

- em 2026-10-12: o **23** (decidir apagar ou manter o simulador `A5FA5443`),
  encerrado por ausência: o inventário inicial de dispositivos estava vazio.
  Nenhum simulador do dono foi apagado pelo agente.

- **P2 — relógio longo:**
  - **6.** dono: F2, faltam 7 aceites. Os 14 dias só começam com 12.
- **P1 — trilha, avaliação de 2026-10-16** ([relatório](trilha/avaliacoes/2026-10-16-avaliacao-completa-da-trilha.md)).
  O dono definiu a trilha como o investimento principal. O foco foi escolhido
  em 2026-10-16 e está no
  [plano de melhoria da trilha](trilha/plano/2026-10-16-plano-de-melhoria-da-trilha.md),
  com base na [reavaliação da tarde](trilha/avaliacoes/2026-10-16-reavaliacao-da-trilha.md):
  - **49.** ✅ **Feito em 2026-10-18**, pelo agente, na branch
    `feat/e1-animacao-desligavel`: o argumento de lançamento
    `-radiantReduceMotion 1` liga "Reduzir movimento" no app, e os 24
    `launchApp` dos 18 roteiros o passam (contagem do YAML depois do merge da
    #48, com o roteiro do G4). O `reward-unlock` caiu de 18 min 10 s
    para 3 min 48 s, e a tentativa de rolagem caiu de 8–11 s para 2,3–3,7 s.
    **O critério de menos de 2 s não foi atingido.** O que resta é a
    desaceleração da própria lista. O E1 também revelou um toque que caía sob
    o HUD depois do centramento, consertado nos três roteiros que tocam a
    recomendação. Só iOS. A [evidência](evidence/2026-10-18-e1-animacao-desligavel-em-teste.md)
    traz o vermelho, as injeções e os tempos. No mesmo dia, a bateria padrão
    passou 7 de 7 com o argumento. Não rodaram:
    - o `radiant-1-4-segundo-dia`, que já leva o argumento e roda no dia 2 da
      FILA 59;
    - os roteiros que exigem preparo prévio dos dados.

    Integrado na `main` em 2026-10-18 pela
    [PR #49](https://github.com/andersonsmelo/Radiant/pull/49) (`e2e0524`);
  - **50.** agente: **P1, a lição legada honesta — parcial, na
    [PR #40](https://github.com/andersonsmelo/Radiant/pull/40), em 2026-10-17.**
    Já feito (Argon, com correções do Claude):
    - sem "Quiz:" nos nós da trilha (o passo 1 da lição mantém o prefixo, por
      causa de `reward-unlock.yaml`);
    - pergunta e gabarito acima da explicação no passo de reforço;
    - resumo de 0 estrela sem celebração, com faixa neutra e Pixel de orientação.
      O subtítulo continua "A lição foi concluída", porque a lição de 0 estrela
      conta como concluída na trilha.
    **Atualização de 2026-10-18:** o D1, uma só pergunta por lição, foi
    resolvido com o conteúdo que existe pelo motor híbrido (FILA 58): a lição
    usa as 2 ou 3 perguntas que tem. Os 10 a 15 itens dependem da FILA 45.
    **Ainda aberto:** o viés de comprimento: a certa é a mais longa em
    18/32 perguntas do `AI_LESSONS`, 19 com empates. Na tela, só o título da
    trilha foi visto no simulador; o reforço e o resumo de 0 estrela, não.
    [Avaliação](trilha/avaliacoes/2026-10-17-avaliacao-argon-licao-revisao-e-contratos.md) ·
    [Evidência](evidence/2026-10-17-trilha-licao-honesta-e-revisao-g4.md);
  - **51.** agente propõe e dono aprova: **E2**, o hook que protege testes e as
    skills e MCPs só do domínio do app;
  - **52.** agente: **P6 — pesquisa entregue pelo Argon em 2026-10-17; a saída
    do P6 continua aberta.** A saída é pelo menos 3 imagens por trilha com
    licença, fonte e hash registrados e aprovadas pelo dono. A
    [pesquisa](trilha/pesquisas/2026-10-17-fontes-imagens-comerciais-e-mercado-br.md)
    aprova para uso comercial o IDC (cerca de 97% sob CC BY, conferido), o
    Open-i/PMC filtrado por CC BY ou CC0, o Wikimedia Commons por arquivo e o
    NIH ChestX-ray14 com atribuição. Reprova o MedPix, o Radiopaedia, o
    PhysioNet e o PadChest. Propõe 15 imagens iniciais: 6 SVG autorais e 9
    exames. **Dono:** aprovar a seleção antes de qualquer mídia entrar no
    repositório;
  - **54.** agente: evolução global — validar G4 nativamente e avançar G6/G7.
    **Atualização de 2026-10-19, à tarde (Claude, G7 nas outras stores):** a
    regra da jornada vale agora para toda store de aprendizagem e economia que
    declara `schemaVersion`. Uma versão antiga não grava por cima de um store
    com `schemaVersion` que não conhece. Os consertos entraram na `main` pela
    [PR #61](https://github.com/andersonsmelo/Radiant/pull/61) (`d2ec52c`), em 2026-10-19:
    - passaram a recusar as tentativas, o domínio e a assinatura, que gravavam
      por cima, e os dois checkpoints, que **apagavam** o store futuro;
    - a mescla do backup do iCloud escrevia na jornada por fora da guarda, e
      agora recusa;
    - a migração da 1.4 zerava as vidas diante do marcador de uma versão mais
      nova, e não zera mais;
    - os 8 testes do defeito foram vistos falhando no código antigo.
    A tabela, os vermelhos e duas erratas estão na
    [evidência](evidence/2026-10-19-g7-schema-desconhecido.md).
    **Próximo:**
    - **feito pelo agente em 2026-10-19 à noite e integrado na `main` pela
      [PR #64](https://github.com/andersonsmelo/Radiant/pull/64), às 20:00:** o dono escolheu a saída 1 (ler
      `schemaVersion` sem mudar o formato) para as vidas e a meta diária, e a
      saída 2 (deixar como está) para a agenda SM-2, a gamificação e o ledger.
      As vidas, a mescla do iCloud nas vidas e a meta diária recusam agora
      gravar por cima de versão desconhecida; 7 testes vistos falhando
      ([evidência](evidence/2026-10-19-g7-vidas-e-meta-diaria.md));
    - **dono:** republicar as duas páginas legais e só então enviar a build
      com a chave de backup. A mesma build leva a guarda das stores;
    - **G6, caminho de dados, medido em 2026-10-19** no emulador
      `radiant-entrada-api34`, com 1.000 cartões e duas passadas de 30 rodadas.
      Abrir a revisão (`loadQueue`) teve p50 de 211 a 215 ms e p95 de 371 a
      386 ms a frio. Confirmar uma resposta (`recordAnswer`) teve p50 de 31 a
      56 ms e p95 de 74 a 81 ms. Emulador e Debug: não prova aparelho de
      entrada, Release nem o tempo da tela
      ([evidência](evidence/2026-10-19-g6-caminho-de-dados.md)). Falta o G6 em
      aparelho e na tela inteira;
    - VoiceOver e TalkBack audíveis (dono, no aparelho).
    O cartão invisível em `motion.ts` saiu da lista: a FILA 64 entrou na `main`
    pela [PR #55](https://github.com/andersonsmelo/Radiant/pull/55).
    **Atualização de 2026-10-19 (Claude, partes 1–3 combinadas com Anderson):**
    - o G4 funciona no emulador Android de entrada: acerto, erro, ajuda e
      resumo "3 de 3" com "+4 XP", em seis capturas com hash;
    - o roteiro do G4 passou no iOS com o argumento do E1;
    - a árvore de acessibilidade foi lida nas duas plataformas. A revisão passou
      a anunciar o resultado ao leitor de tela, que antes só o Android recebia;
    - o inventário G7 lista 65 chaves, com uma guarda de AST vista falhando.
    **Defeito novo:** no Android, com "Remover animações" ligado, o cartão da
    revisão não aparece. A causa provável está no `useCardEnter`
    (`src/ui/motion.ts`), que também serve a `HomeScreen` e `QuizQuestion`.
    ([evidência](evidence/2026-10-19-fila54-g4-android-g7.md)).
    **Decisões G7 de 2026-10-19 (Anderson), já executadas**
    ([ADR](adr/ADR-2026-10-19-recuperacao-local-backup-schema-e-reset.md),
    [evidência](evidence/2026-10-19-g7-decisoes-de-recuperacao.md)):
    - a jornada não grava mais por cima de um store com schema desconhecido;
      o teste foi visto falhando;
    - o iOS passa a incluir o progresso no backup. No simulador, a chave do
      `app.json` liga e desliga o atributo de exclusão;
    - não haverá reset dentro do app. A política e a página de suporte agora
      explicam o backup e como zerar em cada plataforma.
    **Próximo:** ver a atualização da tarde, acima.
    **Atualização de 2026-10-18 (Claude, R6, A2 e A3):** o store de revisão foi
    medido no Node com 1.000 cartões (1,09 MiB, leitura fria de 18 ms) e com
    5.000 (4,01 MiB, 67% dos 6 MB do Android, leitura fria de 61 ms). O A2
    continua aberto: trocar o storage é decisão do dono, e o tempo no aparelho
    é do G6. O A3 foi consertado: com o envelope válido, o registro inválido vai
    para a quarentena `@radiant:item_review_quarantine_v1`, e a revisão segue
    com o resto. O cartão em quarentena sai da agenda, por decisão do dono
    ([evidência](evidence/2026-10-18-r6-store-de-revisao.md)).
    **Atualização de 2026-10-18 (Claude, A4):** o cartão legado da lição avança
    uma vez por sessão, no último item dela na fila e com o resultado agregado,
    e não mais uma vez por item. A decisão foi do dono
    ([evidência](evidence/2026-10-18-a4-agregado-legado.md)).
    **Atualização de 2026-10-18 (Claude, R8 e A7):** o README da trilha caiu
    de 2.344 para 796 palavras, com mapa dos 28 arquivos da pasta e o texto
    antigo num anexo. O `docs-contract` agora reprova arquivo da pasta fora do
    mapa ([evidência](evidence/2026-10-18-r8-readme-da-trilha.md)).
    **Atualização de 2026-10-18 (Claude, FILA 59):** a prova nativa do G4 foi
    feita no simulador iOS. Foram exercitados seleção, confirmação, acerto,
    erro, ajuda e o resumo, com seis capturas versionadas com hash
    ([relatório](evidence/2026-10-18-main-pronta-para-build.md#as-capturas-do-g4)).
    O R5 fica cumprido no iOS. Seguem abertos Android, VoiceOver, G6 e G7.
    **Atualização de 2026-10-18 (Codex, FILA 61, passo 1):** capacidade medida
    no emulador Android; 5.000 cartões excedem a janela de leitura por valor.
    [Evidência](evidence/2026-10-18-fila61-android-emulador.md). A2 volta à decisão
    do dono; isso não fecha performance em aparelho físico nem G6 inteiro.
    **Atualização de 2026-10-17 (Argon, PR #40):** dois defeitos de copy e cor
    da revisão foram corrigidos. O texto de formato ainda descrevia a
    autoavaliação, e o rótulo do feedback ficava verde também no erro e na
    ajuda. Entrou também um cache que pula o parse e a validação do
    `ItemReviewRepository` quando a string não muda: **reduz CPU, mas não resolve
    o A2**. Nos tetos, o store continua com cerca de 12 MiB, acima dos 6 MB do
    Android. **Prova nativa:** no simulador iOS foram vistas só três telas (a
    trilha, a tela inicial da revisão e o passo 1 de uma lição). Nenhuma
    seleção, confirmação, ajuda ou feedback do G4 foi exercitada; a prova
    nativa do G4 segue pendente (R5).
    **Estado anterior (Codex):** revisão ativa exige resposta antes do gabarito em
    2026-10-17; correção pelo catálogo, journal antes do feedback, ajuda explícita
    sem XP, retry estável e referência temporal validada.
    [Evidências G4](evidence/2026-10-17-trilha-g4-resposta-antes-do-gabarito.md).
    **Bloqueio:** nenhum piloto. Sinal após intervalo não promove evidência a
    `delayed-retention`; esse critério requer validação pedagógica e decisão.
    **Dono:** agente na implementação/QA; Anderson no currículo, governança e release.
    **Visto no simulador iOS em 2026-10-18 (Claude), sem capturas
    versionadas:** com 7 itens vencidos, a revisão mostrou a seleção, a
    confirmação, o feedback do erro em rosa, "Ver resposta com ajuda" com o
    feedback âmbar e a passagem ao item seguinte. Faltam capturas versionadas.
    Próximo: capturas versionadas do G4, Android, performance G6,
    recuperação/backup/reset G7 e capacidade do store (A2 e A3).
    **Remedir:** comandos dos relatórios; gate/estado no run
    `run-1792269695725-1c4f438c`.
  - **55.** ✅ **Feito em 2026-10-18**: PR #45 mergeada na `main` a pedido de
    Anderson. Agente + dono: **corrigir o A1 do G4 antes de qualquer lote G3 real.**
    Corrigido pelo Claude
    ([relatório](evidence/2026-10-18-a1-preserva-data.md)). A versão nova
    preserva a data de cada item, sem herdar evidência; o item removido sai e o
    item novo é semeado.
    Antes da correção, uma `contentVersion` nova tira a lição da revisão para sempre: a
    sonda mostrou fila e agenda vazias 60 dias depois. O teste da linha 71
    fixa esse defeito como comportamento esperado.
    **Correção:** reconciliar por `(lessonId, itemId)`. O item herda só a
    agenda, nunca a evidência. O teste novo exige diferença **e** validade e
    precisa ser visto falhando no código atual.
    **Decidido por Anderson em 2026-10-18: preserva a data**
    ([ADR](adr/ADR-2026-10-18-a1-nova-versao-preserva-a-data.md)). Está
    pronto para execução e pode correr em paralelo com o 58. A análise de 2026-10-17 que atribuía o A1 a um
    `CompletionLedgerService` foi retirada: esse arquivo não existe
    ([revisão do Argon, B2/B3](trilha/avaliacoes/2026-10-17-revisao-do-trabalho-do-argon.md)).
    [Revisão, A1](trilha/avaliacoes/2026-10-17-revisao-do-trabalho-do-codex.md);
    [proposta, R3](trilha/plano/2026-10-17-avancos-e-coordenacao-multi-ia.md).
  - **58.** ✅ **Feito em 2026-10-18**: PRs #42 (Codex) e #43 (ajustes do
    Claude) mergeadas na `main` a pedido de Anderson. Agente (Codex, com
    revisão do Claude): **motor da lição híbrida nas
    lições legadas**, com o conteúdo que já existe. Escolhido por Anderson em
    2026-10-18 ([ADR](adr/ADR-2026-10-18-motor-hibrido-nas-licoes-legadas.md)).
    **Revisado pelo Claude em 2026-10-18: aprovado com ajustes**
    ([revisão](trilha/avaliacoes/2026-10-18-revisao-da-pr-42.md)). O dono
    aprovou a régua de estrelas e decidiu que a última vida perdida no último
    retorno conclui a lição
    ([ADR](adr/ADR-2026-10-18-regua-de-estrelas-e-ultima-vida.md)). Entrega do
    Codex na PR #42; ajustes do Claude na PR #43. O que tinha ficado de fora,
    tirar `questionIndex` e `reinforceBody` do contrato de conteúdo na API e no
    app (C1), foi feito em 2026-10-18
    ([evidência](evidence/2026-10-18-c1-contrato-de-conteudo.md)).
    O escopo:
    - todas as 2 ou 3 perguntas de cada lição, em vez de uma;
    - feedback com a opção marcada logo após cada resposta;
    - o item errado volta no fim;
    - primeiro contato sem custo de vida;
    - sem o passo "Ideia-chave" de molde;
    - "Refazer" no resumo;
    - régua de estrelas para N perguntas, proposta pelo Codex e aprovada pelo
      dono.

    Especificação, quem é afetado (8 roteiros Maestro) e critérios de pronto no
    [plano](trilha/plano/2026-10-18-pacote-motor-hibrido-na-licao.md). O prompt
    está em [`trilha/PROMPT-CODEX-2026-10-18.md`](trilha/PROMPT-CODEX-2026-10-18.md).
    **Fora:** conteúdo novo, variantes e imagens. Os 10 a 15 itens da ADR de
    2026-09-23 dependem da FILA 45;
  - **59.** ✅ **Feito em 2026-10-19: o dia 2 do caminho 2 passou com relógio
    real**, no simulador `5FD8C926`, sem `clearState` desde o dia 1, servido pela
    `main` em `cb0bedc`. A primeira tentativa reprovou: o toque no nó da revisão
    caiu na barra de abas. O roteiro passou a centrar o nó antes do toque, como
    a recomendação já fazia, e uma guarda nova do contrato exige isso; ela foi
    vista vermelha. Com o dia 2, 6 dos 7 roteiros passaram em 2026-10-18 e o
    7º hoje, todos em Debug no simulador
    ([evidência](evidence/2026-10-19-fila59-dia-2.md)). **A build e o envio
    são de Anderson,** depois de republicar a política e o suporte;
  - **65.** ✅ **Encerrado em 2026-10-19, sem código: no Android, os glifos de
    ícone ficam fora da árvore que o leitor de tela lê.** Achado da FILA 54,
    que leu a árvore com `maestro hierarchy` e viu o `` do "Fechar" como
    `TextView`. O `DecorativeIcon` já os esconde desde 2026-07-26. No emulador
    `radiant-entrada-api34`, a mesma tela foi lida de três jeitos:
    - o `maestro hierarchy` e o `uiautomator dump` completo mostram 1 glifo na
      revisão e 5 na Home;
    - o `uiautomator dump --compressed`, que exclui os nós não importantes para
      acessibilidade, mostra 0, e mantém todos os controles conferidos.

    O Maestro lista o que o leitor ignora
    ([evidência](evidence/2026-10-19-fila65-glifos-android.md)).
    **Resta, com o dono:** ouvir com TalkBack num Android físico, porque a
    imagem do emulador não traz o leitor. Na mesma escuta, conferir se o "5" do
    HUD é lido depois de "5 de 5 vidas": ele continua na árvore nas duas
    plataformas;
  - **56.** ✅ **Feito em 2026-10-17**, com autorização de Anderson: o
    trabalho G0–G4 do Codex está em cinco commits na branch
    `feat/trilha-evolucao-global-g0-g4`, com a
    [PR #39](https://github.com/andersonsmelo/Radiant/pull/39). Cada fatia
    passou o quality sozinha. A PR #39 entrou na `main` em 2026-10-18;
  - **57.** ✅ **Decidido em 2026-10-18 por Anderson: integrar.** O run de
    2026-10-16 foi fechado sem gravar nada, e o trabalho foi refeito a partir
    da `origin/main` (`cc67243`). Os conflitos com a árvore principal sumiram.
    Ver o 49;
  - **60.** dono decide: **aceitar os 3,3 s por tentativa de rolagem do E1 ou
    ir atrás dos menos de 2 s do plano.** O resto é a desaceleração da lista
    depois de cada deslize, ~2,5 s. Os dois caminhos têm custo:
    - `waitToSettleTimeoutMs` nos roteiros arrisca ler a posição antes de a
      lista parar;
    - `decelerationRate` muda o app para o aluno.

    Ver a [evidência](evidence/2026-10-18-e1-animacao-desligavel-em-teste.md);
  - **61.** **dono decide:** o storage da revisão por item (A2).
    **Passo 1 do agente concluído em emulador em 2026-10-18, às 18:57:**
    Android 14 / API 34 / arm64, 2 GB de RAM, num Mac M5. Valor de 1,9 MiB
    voltou íntegro; de 2,0 MiB em diante, a leitura falhou na CursorWindow.
    O store de 1.000 cartões (1.143.057 bytes) foi legível, com mediana de
    leitura fria de 137,5 ms; 5.000 (4.203.057 bytes) gravaram, mas não puderam
    ser lidos. Os tempos **não representam aparelho de entrada**. O build
    manteve a cota padrão de 6 MiB. `getCards()` esconde falha de leitura como
    `[]`; o medidor usa `inspect()`, que reconheceu o store ilegível.
    [Evidência, log nativo e guardas](evidence/2026-10-18-fila61-android-emulador.md).
    **Integrada em 2026-10-19 pela [PR #52](https://github.com/andersonsmelo/Radiant/pull/52)**
    (`cb0bedc`), com a `main` combinada e os checks verdes no `313ca8b`.
    **Escolha pendente do dono:** particionar por lição no AsyncStorage,
    aumentar a cota total no Android e migrar com cópia de segurança,
    conferência e preservação da chave antiga por uma ou duas versões
    (recomendação do agente); SQLite só se ainda necessário. **Aumentar só a
    cota não resolve o limite por valor observado.** Nenhuma troca, migração ou
    alteração de cota foi implementada. Aparelho físico permanece fora da prova.
    **No merge com a #54, em 2026-10-19:** as chaves `@radiant:bench:` do
    medidor entraram no `STORAGE_INVENTORY` como telemetria. Sem a linha, a
    guarda `storageInventory.test.ts` reprovava na árvore combinada, e com ela
    passa 5 de 5;
  - **63.** ✅ **Consertada em 2026-10-18 e integrada em 2026-10-19 pela
    [PR #53](https://github.com/andersonsmelo/Radiant/pull/53) (`ef82969`).** A falha não era de
    tempo. O log completo da tentativa que reprovou no CI da PR #51 (`0cb5441`)
    mostra a tela no erro "Nao foi possivel registrar o checkpoint agora." e um
    `assessment-journal-unavailable` que o reenvio aprovado do mesmo commit não
    tem ([comparação](evidence/2026-10-18-fila63-id-recusado-pelo-detector/ci-falha-vs-reenvio.txt)). O
    [extrato anterior](evidence/2026-10-18-fila62-guardas-de-rolagem/ci-instavel.txt)
    omitia essa árvore, e a hipótese da cadeia acima de 1000 ms foi refutada.
    **Causa:** o `attemptId` da avaliação e o id de estudo da lição terminavam
    num sorteio em base 36. Quando ele compunha "rg", "cpf" ou "pacs" entre
    dígitos, o detector de dado sensível do validador de evidência reprovava o
    id, e o journal por item recusava a tentativa. Medido em 2 milhões de
    sorteios: ~1 em 1.613 avaliações e ~1 em 1.061 lições. A nova tentativa
    reaproveita o mesmo id [inferido do código, não medido no app].
    **Conserto, escolhido pelo dono:** `attemptIds.ts` sorteia em hexadecimal,
    que não compõe nenhuma sigla do detector, com a mesma entropia; o detector
    ficou intacto. As guardas foram vistas falhando contra o gerador antigo
    ([vermelho](evidence/2026-10-18-fila63-id-recusado-pelo-detector/vermelho.txt), [verde](evidence/2026-10-18-fila63-id-recusado-pelo-detector/verde.txt),
    [evidência](evidence/2026-10-18-fila63-id-recusado-pelo-detector.md)). Só a `main` tem o defeito, desde `a1f26f6`
    (2026-10-17): o journal não existe no `221e2ec` da `1.4.0`. A `main` tem o
    conserto desde `ef82969`;
  - **64.** agente: **"Remover animações" escondia o cartão da revisão no
    Android — consertado e integrado em 2026-10-19 pela
    [PR #55](https://github.com/andersonsmelo/Radiant/pull/55) (`59e69e5`).** Achado na FILA 54.
    O `useCardEnter` começava a animação nativa antes de saber a preferência de
    movimento. Com a resposta `true`, a animação era interrompida e o cartão
    recebia opacidade 1, mas o retorno nativo atrasado gravava 0 por cima.
    O hook agora espera a preferência, e o vermelho do teste está registrado.
    No emulador `radiant-entrada-api34`, revisão, quiz e início legado mostram
    o cartão com escala 0 e com escala 1
    ([evidência](evidence/2026-10-19-fila64-cartao-sem-animacao.md)).
    **Resta, pequeno:**
    - o `useFadeInUp` tem o mesmo padrão no código. Não falhou nos dois usos
      medidos;
    - falta medir o resumo da revisão com escala 0.

    **Remede:** `cd radiant-app && npx jest src/ui/__tests__/useCardEnter.test.tsx`;
  - **43.** dono: escolher o provedor de analytics e o contrato de privacidade;
    agente liga as métricas mínimas da seção 7 do relatório (P1-4);
  - **66.** ✅ **Feito e integrado em 2026-10-19 pela
    [PR #57](https://github.com/andersonsmelo/Radiant/pull/57) (`c1b1719`): a guarda dos glifos
    de ícone lê a AST.** A FILA 65 depende do `DecorativeIcon` esconder os
    glifos, e a guarda `keeps icon glyphs out of the accessibility tree` lia
    texto. Sobre 13 defeitos injetados, ela ficou verde em 9, entre eles cada
    atributo fora do JSX e citado num comentário. Ficou vermelha com o módulo
    só citado num comentário. A guarda nova lê o elemento que o
    `DecorativeIcon` devolve e os imports de `@expo/vector-icons` em todo
    `.ts` e `.tsx` de `components` e `src`. Cada asserção foi vista falhando
    com o seu defeito
    ([evidência](evidence/2026-10-19-fila66-guarda-glifos-ast.md)).
    **Remede com** o `injetar.mjs` da evidência, que termina com código 1 se
    alguma injeção sair do esperado;
  - **67.** agente, aberto em 2026-10-21: **trilha Medalhão e aula-bancada**, em
    duas fases. **Ordem atual, decidida pelo dono em 2026-10-25:** avançar no
    restante do layout e deixar a conferência de segundo dia para o fechamento,
    preservando a preparação. O [plano integrador](plans/2026-10-25-medalhao-pendencias-e-fechamento.md)
    cobre as pendências, os gates humanos e o inventário/recomeço; esta entrega
    apenas planeja, sem implementar produto ou autorizar retirada/build/merge.
    **Plano revisado pelo dono em 25/10:** o
    [roteiro de execução por subagentes](plans/2026-10-25-medalhao-execucao-subagentes.md)
    define recursos, papéis e revisão por tarefa; sua escrita não inicia as
    tarefas nem consome os gates específicos ainda pendentes.
    **Execução iniciada em 25/10 por autorização posterior do dono:** T00
    reconciliado/revisado; T01 guarda AST e CTA revisados e validados (15/15 Loop).
    T02 HUD implementada/revisada em 26/10, Loop15/15 e prova visual finito5
    na trilha/aula em iOS/Android; T03 boas-vindas implementada/revisada em
    26/10, Loop15/15 e prova nativa de texto ampliado. T04 implementada/revisada em 27/10, com prova nativa de texto ampliado e
    Loop final 15/15 aprovado. Commit `e522984` publicado; CI App Quality242 e
    Content Scripts147 aprovados no mesmo SHA, conferidos em 27/10. T04a
    implementada/revisada em 27/10: import estático, dublê global observável,
    7 suítes/184 testes e sete mutações detectadas; Loop final15/15 em ciclo único.
    [Evidência T04a](evidence/2026-10-27-medalhao-t04a.md). T05 resultado
    implementado/revisado em 27/10; contexto real, neutralidade de zero estrela,
    sem prêmio repetido. P2 de texto ampliado corrigido e aprovado no iOS R5;
    Android aula/revisão fonte2 legíveis. Loop final15/15 após fix3 de mock aprovado em R7;
    primeira validação do writer substituto/segunda do objetivo.
    [Evidência T05](evidence/2026-10-27-medalhao-t05.md). Commit `d033433`
    publicado, CI245/150SUCCESS no mesmo SHA confirmado em 27/10. T06 encerrada em 28/10: Loop15/15, commit `c694f95`, CI246/151 SUCCESS e
    writer/cérebro CLOSED confirmados. T07 encerrada no núcleo em 28/10:
    Loop15/15, commit `85ebf01` publicado, CI247/152 SUCCESS no mesmo SHA e
    writer/cérebro CLOSED. T08 implementada/revisada/validada no núcleo em 28/10: R2 código PASS após correção de P2, R3 nativo BOUNDED e Loop final15/15 em um ciclo;61 focais/45 sob CPU limitada; fechamento original reprovado por arquivo gerado fora do escopo; regularização autorizada fechada com sucesso, commit1b987c1 publicado/CI249154SUCCESS; P2 PushOptIn antecipado e corrigido localmente (R1 código PASS/R2 nativo BOUNDED,29/10; Loop final15/15 em um ciclo); Review atual/Android ao vivo/T17 sem aceite; T09 núcleo implementado/revisado em29/10 (60focais/163consumidores/105contratos, código R1 PASS/nativo R2 BOUNDED; Loop15/15 após fix1/dois ciclos; G5 preservado); T10 núcleo implementado/revisado em29/10 (R2 FIX1 PASS após2P2;374focais/consumidores+CPU40/105contratos;R3nativoBOUNDED, gesto iOS pendente e P3legal→T17; Loop final15/15 em um ciclo; commit6266495/CI252157SUCCESS; writer/cérebro CLOSED); P2 compartilhado
    para T17 e aceite global bloqueado. Limites no STATUS.
    T11/Task13 validada estaticamente em29/10: R3 SpecPASS/APPROVED,48 fluxo final,17 mutações e Loop15/15 no segundo ciclo após correção dos raios. G6/binário novo seguem pendentes. Próxima frente: [T12 Vidas](superpowers/handoffs/2026-10-29-medalhao-t12-prompt-de-continuidade.md).
    Gates G1–G8 preservados.
    A primeira fase tem tokens, DESIGN.md, a trilha, o motor da bancada
    e duas ou três aulas de exemplo; a segunda, as demais telas no mundo novo.
    Os dois gates do dono vêm antes de apagar qualquer coisa e de qualquer
    build: o **inventário do que sai** e a **revisão do conteúdo** das aulas de
    exemplo. Nenhuma build de loja sai sem o primeiro lote do currículo novo.
    Os cinco planos e as dependências entre eles estão no
    [índice](superpowers/plans/2026-10-21-trilha-medalhao-indice.md). O primeiro,
    a [fundação visual](superpowers/plans/2026-10-21-fundacao-visual-medalhao.md),
    teve as sete tarefas executadas em 2026-10-21 na branch
    `claude/trilha-medalhao-design`: tokens, botões com lábio, fundo grafite,
    HUD e abas desenhados, Skia com as cinco ilustrações e o
    [DESIGN.md](DESIGN.md) novo
    ([spec](superpowers/specs/2026-10-21-trilha-medalhao-e-aula-bancada-design.md),
    [evidência](evidence/2026-10-21-fundacao-medalhao.md)). **A rodada de
    correção da revisão final foi feita em 2026-10-21**, na mesma branch: o
    lábio do botão passou para trás da face, o `ghost` ganhou retorno de
    pressão e rótulo que passa AA, o desabilitado compõe em grupo no Android,
    o coração e os números do HUD foram para os tons do Medalhão e a mesa da
    ressonância voltou para dentro do quadro
    ([evidência](evidence/2026-10-21-fundacao-medalhao.md#rodada-de-correção-final)).
    Dos achados da evidência, o 1 (rótulo do `ghost` reprovando AA) foi
    corrigido nessa rodada. O 2 (cartão laranja do Missions), o 3 (Perfil no
    maior texto) e o 4 (`PushOptInCard`) vão para o plano 5 (R21). A
    remedição de quadros **com rolagem**, no AVD e com a tela do Mac
    desbloqueada, vai para o plano 2 (R22). **Falta, em 2026-10-21:** o olhar
    do dono sobre as ilustrações e as capturas, e o merge. A PR é aberta pelo
    agente quando a frente fica pronta, sem esperar o dono; **só o merge é do
    dono**. **Em 2026-10-21, à noite, o dono aprovou o Pixel redesenhado e a
    prancheta do app inteiro sem cara de IA**
    ([Pixel](design/2026-10-21-pixel-medalhao.html),
    [app](design/2026-10-21-app-medalhao.html), seção 11 da spec, decisões 8 e
    9 da ADR). Os planos 2, 3, 5 e o novo 6 (Pixel) estão escritos; o 4 é
    escrito quando o 3 terminar. Ordem sugerida: 6, depois 2 e 3, depois 5,
    depois 4. **Gates do dono pela frente:** a política de versão nativa
    (tarefa 0 do plano 2), a revisão do conteúdo das aulas-bancada (plano 3) e
    o inventário (plano 4). **Em 2026-10-22:**
    - o dono escolheu `fingerprint` para a versão nativa, e isso já foi
      aplicado;
    - o plano 6 (Pixel) está concluído e revisado;
    - o plano 2 está com as tarefas 0 a 6 implementadas e revisadas;
    - a retomada da 6 (`7615827`) passou os 15 validadores no segundo run,
      após corrigir o mock consumidor; a revisão independente aprovou a
      correção;
    - em 2026-10-23, o dono pediu pausa, e a retomada do mesmo dia executou
      a tarefa 7, menos o segundo dia iOS, que vence em 30/10/2026
      ([evidência](evidence/2026-10-23-trilha-medalhao-retomada.md)):
      - o segundo dia Android passou inteiro, em relógio real;
      - o momento Android foi demonstrado com gravação densa;
      - o quadro do estado final antes do percurso teve um conserto parcial,
        com teste vermelho, mas continua em 1 de 4 gravações. A causa restante
        não foi observada. **Remedido em 2026-10-23 à noite:** 0 de 13 rodadas
        válidas, 9 com rastreamento nativo e 4 sem instrumentação, ainda sem
        causa e sem segundo conserto ([evidência](evidence/2026-10-23-trilha-medalhao-quadro.md)).
        Se isso basta para o aceite é decisão do dono;
      - as 40 concluídas foram medidas, com prova nativa de que só as medalhas
        visíveis tocam;
    - **dono:** decidir o texto máximo da coluna. No AX5 e no Android a 200%, o
      texto quebra no meio da palavra, com os corredores de 64 pt preservados.
      Sem essa decisão, o Plano 2 não é aceito;
    - **resolvido em 2026-10-23, na branch:** o bundle do Storybook não
      montava porque duas stories importavam `lesson-xray-panel.png`, removido
      de propósito em `b06c7eb`. Elas deixaram de usá-lo, sem arte nova, e uma
      guarda AST reprova qualquer imagem pedida que não exista
      ([evidência](evidence/2026-10-23-trilha-medalhao-storybook.md)). Na `main`, continua até o merge;
    - **resolvido em 2026-10-23:** os testes de fluxo do momento em
      `JourneyHomeScreen.flow.test.tsx` estouravam o prazo com a CPU limitada,
      e o CI da PR #66 reprovou por isso em `ef40365`. O `37e7688` deu a eles
      um prazo que cobre as próprias esperas, e o CI ficou verde;
    - em 2026-10-24, o plano 3 (aula-bancada) foi feito e revisado, com as
      duas aulas de exemplo, que abrem só em build de desenvolvimento
      ([evidência](evidence/2026-10-24-aula-bancada.md)). **Pendem:** a revisão do conteúdo pelo
      **dono** ([documento](https://github.com/andersonsmelo/Radiant/blob/34147e114de338a73a02ec68e8079c6bf3296c1d/docs/conteudo-bancada/2026-10-24-aulas-de-exemplo.md)), e o VoiceOver e o AVD de
      entrada pelo **agente**. As decisões de produto do plano estão na
      [ADR de 2026-10-24](adr/ADR-2026-10-24-aula-bancada-fisica-digital-e-colimacao.md). Plano 5 não iniciado; o 4 pode ser
      escrito;
    - **T04a implementada/revisada em 27/10:** o registro agora usa import
      estático de `BenchStepRenderer`; os seis testes compartilham o dublê
      Skia mapeado no Jest, preservando uniformes, Skottie e falhas de fallback.
      A validação final e seus limites estão na evidência T04a acima.

    - **T12 Vidas,30/10:** núcleo implementado/revisado após corrigir P2 de
      consulta persistente. [Evidência](evidence/2026-10-30-medalhao-t12.md).
      Prova nativa normal/AX5 pendente por GUI ausente; E2E integral sóT18.

    - **T13/Task15,30/10:** Anderson escolheuA+Q1 do
      [pacote concreto](plans/2026-10-30-medalhao-t13-pacote-de-decisao.md).
      [ADR](adr/ADR-2026-10-30-t13-texto-maximo-e-risco-residual-do-quadro.md).
      [A implementada/revisada estaticamente](evidence/2026-10-30-medalhao-t13-a.md):
      dois64 e rota preservados, hifenização/data e footer; RF PASS/APPROVED,
      336/7focais e43contratos. Nativo0/7NOT_VERIFIED por shell iOS/disco
      Android, sem limpeza/instalação. Aceite visual integral pendente.
      Q1 aceita somente risco residual do quadro, sem conserto declarado;
      observaçãoT18/arte/G3global separados, sem avançoT14.
      Publicado em `19fbde5`; CI Quality41127437509/Content41127437415 SUCCESS
      no mesmo SHA (207suítes/2.833testes), Loop15/15; writer e cérebro CLOSED,
      memória da decisão gravada pela CLI. Falta a prova nativa, não nova G1/Q1.

    - **Conteúdo,02/11/2026:** retirada local implementada e validada15/15,
      incluindo o exemplo embutido no primeiro uso; motores/biblioteca/UI ficam.
      Pesquisa e proposta entregues. O onboarding residual foi encontrado depois
      do início da pesquisa; desvio e correção estão na auditoria.
      Plano revisado pelo Claude em 02/11 (proposta 2); a retirada está na branch
      `claude/conteudo-reinicio-tecnologo` (local/remota em `dcb6810`), fora da
      PR #66, e só entra na `main` com o primeiro lote aprovado.
      **PC03-A aprovado por Anderson em 02/11:** seis decisões de produto
      registradas; Claude indicado para revisão técnica/editorial por IA,
      executada no PC03-B em 03/11. **PC05 base técnica implementada em 03/11:**
      contrato opt-in Q1–Q5, IDs inéditos, ativos autorais CC BY 4.0 e metadados
      vinculados a hash/gates; transição especificada, sem UI ou migração.
      **PC04 rascunho para revisão em 03/11:** cinco briefs e M01.01 completa
      no Google Docs, quatro diagramas autorais e fontes verificadas;
      [pacote de revisão](evidence/2026-11-03-pc04-pacote-piloto.md). Direitos
      dos ativos aprovados por Anderson no recorte de 03/11. **PC03-B aceito por Claude:** mapa,
      briefs, M01.01 e quatro PNGs; três ajustes menores corrigidos e conferidos,
      sem novos achados. [Parecer](evidence/2026-11-03-pc03b-revisao-claude.md).
      Anderson aprovou crédito/CC BY 4.0 delimitados dos diagramas e o uso
      didático delimitado da bancada; PC04 concluído nesse recorte.
      **Primeira conferência PC05 feita em 03/11:**
      M01.01 serializada, quatro práticas, variante e recuperação; cinco famílias
      aceitas na extensão, quatro coberturas de checkpoint ainda ausentes no
      lote. Nenhuma promoção/ativação. [Payloads e limites](evidence/2026-11-03-pc05-payloads.md).
      Integração local de retornos/recuperação, cena abstrata e transição entregue
      nos recortes PC06-A/B/C abaixo; prova nativa/offline permanece pendente.
      As outras quatro aulas e seus itens foram escritos em 05/11, ver abaixo. VoiceOver é prova de saída do protótipo; offline fica no primeiro lote promovido.
      **PC06-A implementado localmente em 03/11:** prévia M01.01 injetada,
      ajuda/retornos/recuperação integrados ao motor, 20 testes novos; sem rota,
      catálogo, persistência ou prova nativa. [Evidência](evidence/2026-11-03-pc06a-previa-editorial.md).
      PC06-B registrado abaixo, com cena abstrata nova e ativos locais conferidos.
      **PC06-B implementado localmente em 03/11:** cena abstrata nova e quatro
      diagramas por módulos estáticos, com hashes/dimensões/imports conferidos
      e renderers proporcionais. Sem build ou prova offline em aparelho.
      [Evidência](evidence/2026-11-03-pc06b-cena-e-ativos-locais.md).
      **PC06-C implementado localmente em 03/11:** aviso e ação para trilha em
      entradas retiradas, retomada sem invalidar checkpoint e histórico preservado;
      contador/fila de revisão exigem conteúdo atual. Sem prova nativa.
      [Evidência PC06-C](evidence/2026-11-03-pc06c-transicao-conteudo-retirado.md).
      **PC06-D implementado localmente em 03/11:** renderer textual Q6 com
      capítulos explícitos, confirmação e feedback antes da conclusão; oito
      suítes/318 testes focados passaram. Contrato editorial ainda recusa Q6.
      [Evidência PC06-D](evidence/2026-11-03-pc06d-renderer-case-decision.md).
      PC06-D fechado com memória validada; gate final 15/15.
      **PC06-E integrado localmente em 04/11:** rota opt-in de desenvolvimento,
      exclusão pelo Metro em release, pacote PC05 único e cenário Q6 separado.
      Bloqueio da ordenação, anúncio/foco e remedição de texto corrigidos.
      Menu normal/AX5 e aviso retirado observados no E262 com cliente existente;
      interações nativas, leitores de tela e offline autônomo ainda pendentes.
      Nenhum driver/build/instalação autorizado por inferência.
      [Evidência PC06-E](evidence/2026-11-04-pc06e-integracao-e-provas.md).
      [Prompt atual: lote do piloto](superpowers/handoffs/2026-11-05-conteudo-lote-piloto-prompt-de-continuidade.md).
      **Segunda passagem em 04/11:** toque nativo no E262 passou em M01.01 e Q2–Q6;
      quatro defeitos de renderer corrigidos (Q3 cortada, índice do hotspot, setas
      da ordenação, coluna em AX5); bundle de release sem material do laboratório.
      Offline autônomo adiado para o primeiro lote promovido, por decisão de Anderson
      em 04/11; VoiceOver/TalkBack seguem sem prova e dependem do dono.
      **05/11 — aviso em texto ampliado corrigido:** troca de escala remede título
      e corpo sem remontar o botão/tela ou repetir o anúncio. Quatro suítes/30
      testes focados; prova de altura nativa no E262, sem build/instalação.
      [Evidência do aviso](evidence/2026-11-05-pc06e-aviso-texto-ampliado.md).
      Práticas do pacote PC05 expõem texto de brief ao aluno: resolver na autoria.
      **Passagem física de 05/11:** iPhone 16/iOS 27.2 inventariado e cliente de
      desenvolvimento informado por Anderson; versão/build e menu não confirmados.
      VoiceOver NÃO EXECUTADO, sem aceite. Metro próprio encerrado; retomar a conexão
      com o cliente existente, sem build/instalação.
      **Medido às 11:41 de 05/11:** o Radiant 1.4.0 (11) do iPhone não carrega o
      Metro nem tem a rota da prévia, então o cliente existente não serve. VoiceOver
      NÃO EXECUTADO, prova física bloqueada; Anderson escolheu registrar e encerrar.
      Retomar exige autorização de build e instalação de cliente de desenvolvimento.
      [Evidência do bloqueio](evidence/2026-11-05-pc06e-iphone-cliente-sem-metro.md).
      **PC04, 05/11:** quatro aulas, oito itens de checkpoint e recuperações escritos
      como rascunho de IA, sem revisão, em [Google Doc próprio](https://docs.google.com/document/d/1g7JAN5szNx4qBogWupp363i3HHOgCMSMew6dUA46iwY); o lote deixa de ter recusa
      de cobertura, e a promoção segue recusada. Texto de brief corrigido. Passada de
      revisão por subagente aplicada; o Doc ficou atrás do repositório.
      [Evidência e texto das aulas](evidence/2026-11-05-pc04-quatro-aulas.md).
      PC06 permanece aberto. Entregas publicadas na branch em 05/11, sem PR.
      **Próximo passo do agente só com o dono:** revisão independente e as decisões do [STATUS](STATUS.md).
      [Evidência PC05](evidence/2026-11-03-pc05-contrato-editorial.md).
      [Plano único](plans/2026-11-02-planejamento-conteudo-radiant.md)
      e [ADR](adr/ADR-2026-11-02-reinicio-conteudo-e-foco-tecnologo.md).
      G4 permanece aprovado. T14/G2 das amostras antigas foram superados;
      gates editoriais do conteúdo novo serão próprios. Sem migração de dados,
      build, publicação ou aceite nativo inferido.

    O estado detalhado está no STATUS ("Execução dos planos da trilha
    Medalhão") e nos registros de execução de cada plano;
  - **45.** dono: decisões curriculares e de governança da produção em série,
    com revisão de conteúdo e banco de imagens de licença verificada. A direção
    global de 2026-10-16 retirou o piloto/7b desta dependência; ver FILA 54;
  - **48.** dono: o `store-capture` passa a mostrar o convite do lembrete em
    Estude depois da 1ª lição. Decidir se a captura de loja fica com ele ou se
    o roteiro o dispensa antes de fotografar
    ([evidência](evidence/2026-10-16-e2e-ancora-de-estude.md));
  - **47.** agente: **a parte da frase e do Pixel foi resolvida em 2026-10-17
    (PR #40).** As frases de 0 estrela não supõem mais quase acerto: saíram
    "pela metade" e "Faltou pouco para o corte". Um teste barra "metade",
    "faltou pouco", "quase" e "não fechou". O Pixel orienta em vez de
    comemorar, e a faixa fica neutra
    ([evidência](evidence/2026-10-17-trilha-licao-honesta-e-revisao-g4.md)).
    **Resta:** o `LearningAttemptRecorder` resolve o tópico pela trilha ativa.
- **P4 — agente, destravado:**
  - **38.** agente, **parcial, medido em 2026-10-14**: fixture de revisão
    devida e navegação por `/review` implementadas em `13ee173`. Diálogo nativo
    iOS passou com 12 aberturas reais e um primeiro valor, em wrapper Debug
    com JS de produção isolado. **Resta:** prova nativa negativa antes de três
    aberturas e positiva no limiar, com estado inicial controlado; a passagem
    positiva com 12 aberturas e os testes unitários de limiar são evidências
    distintas. Preservar asserção do diálogo e não restaurar prompt no quiz.
    Release/Android continuam nos gates próprios. [Relatório](evidence/2026-10-14-qa-remediacao.md).
  - **QA posterior a `13ee173`:** reproduzir o roteiro integral de revisão em
    AX5 até resultado/retorno; investigar a origem dos pequenos leaks constantes
    sem confundi-los com o acúmulo de telas já corrigido; diagnosticar a API em
    502 antes de propor alteração externa. Aparelho físico, VoiceOver audível,
    compras/CloudKit autenticados e distribuição exigem os gates respectivos.
    Não refazer revisão, primeiro valor, navegação ou metadados já entregues.
- **P5 — esperando outra coisa:**
  - **14.** dono, com o agente: aquecimento no aparelho. **Não espera mais
    nada:** o 12 e o 33 foram feitos em 2026-09-28. No simulador, a tela em
    foco ainda custa ~39 %, e as telas escondidas, quase nada;
- **Implementação local dos itens 36, 39 e 27 em `a366295`, 2026-10-12:** reforço
  persistente, conquista recomendada e data da revisão. Testes focados verdes;
  validação final aprovada (14/14), com E2E da conquista passed. Run fechado.
  Ainda fora do binário publicado; integração e distribuição seguem pendentes.
  [Evidência](evidence/2026-10-12-itens-36-39-27.md).
- **Primeiro pacote visual local, 2026-10-13:** Estude, atividade e conclusão
  implementadas/revisadas até `c9169ee`, testes focados, 4 flows iOS, AX2,
  zero vidas, retomada e repetição sem XP aprovados; gate integral 14/14. Sem release;
  não encerra piloto L1/editorial ou os gates físicos/acessibilidade audível.
  [Evidência](evidence/2026-10-12-study-experience-implementation.md).
- **Decisões de produto e implementações aprovadas, sem prazo:**
  - **26.** animação visual da perda de vida. Hoje só o coração do HUD muda.
    **Desde 2026-09-28, o som e a vibração do coração dependem dela:** o dono
    ouviu no iPhone que o som do coração não se distinguia, e o log do
    simulador mediu que ele começava 2 ms depois do erro. Sem uma animação em
    primeiro plano que o justifique, o dono tirou o som e a vibração do coração
    da lição. Quando a animação for desenhada, eles voltam **tocando depois do
    erro**, e não colados nele
    ([ADR](adr/ADR-2026-09-28-sons-na-licao-da-1-4.md), revisão);
  - **37.** **a vitrine da loja perdeu duas capturas.** O `store-capture`
    fotografava o checkpoint de botão (`04-checkpoint`) e a celebração
    (`05-conquista`), e o `APP_STORE_LISTING_MATRIX.md` descreve a vitrine com
    elas. Sem o checkpoint no começo da trilha, as duas saíram do fluxo, e os
    números das outras não foram mudados. Se a matriz e as capturas publicadas
    mudam é decisão do dono ([relatório](superpowers/handoffs/2026-09-28-radiant-sem-checkpoints-de-botao-relatorio.md));
- **Depois da 1.4, ou sem prazo:**
  - **21.** agente: SDK 58 com `UIScene`, até abril de 2027;
  - **22.** agente: dívida editorial da L2, replanejada dentro do programa global; sem dependência de teste de piloto. Não é a próxima entrega.
  - **24.** dono: as ações de um passo da seção 7, abaixo;

## PRIORIDADE — a 1.4, desenhada em 2026-09-14

**Estado:** spec aprovada pelo dono
([`2026-09-14-radiant-1-4-fluxo-do-usuario-design.md`](superpowers/specs/2026-09-14-radiant-1-4-fluxo-do-usuario-design.md)).
**Execução atualizada em 2026-10-18:** build de distribuição, envio e merge
continuam com o dono; push e abertura de PR da frente concluída estão autorizados.
A ordem e os gates atuais estão no
[prompt (25)](superpowers/handoffs/2026-10-19-radiant-prompt-de-continuidade-25.md);
esta seção preserva o detalhamento das pendências da 1.4.

### AGENTE — depois da 1.4: atualizar o SDK para adotar `UIScene` (prazo: abril de 2027)

**Estado:** decidido pelo dono em 2026-09-24
([ADR](adr/ADR-2026-09-24-ios27-imagem-xcode-26.md)). A 1.4 compila no Xcode
26.0, fixado nos perfis de iOS do `eas.json`. **Bloqueio:** a publicação da
1.4 foi cumprida em 2026-10-12; esta frente está desbloqueada para planejamento e migração local. **Dono:** agente,
com build e E2E autorizados pelo dono.

A partir de abril de 2027, a Apple só aceita envio compilado com o SDK do iOS
27, e nesse SDK o app sem `UIScene` fecha na abertura. O SDK 54 não tem
`UIScene` oficial. O destino preferido é o **SDK 58**, onde o `UIScene` é o
padrão; o 57.0.23+ só o traz como opção (`ios.enableSceneSupport`). A frente
inclui:
- o salto do React Native 0.81 para 0.88, com os módulos Swift próprios, o
  Sentry, o `expo-audio` e o `expo-notifications`;
- o E2E de deep link, notificação, splash e retorno do segundo plano no iOS 26
  e no 27;
- tirar a linha `image` do `eas.json`.

Custo e risco em
[`release/2026-09-24-ios27-decisao-xcode-uiscene.md`](release/2026-09-24-ios27-decisao-xcode-uiscene.md).

**Pré-requisito já cumprido:** o primeiro build `development` da 1.4
(StoreKit) compilou e abriu num iPhone com iOS 27.2 em 2026-09-24, conforme
a evidência da seção seguinte. Não repetir essa task como pendente.

### DONO — aberto em 2026-09-23: o que fecha a fatia 2 (StoreKit)

O código está pronto e testado; **nenhum teste da suíte fecha estes itens**.

1. ✅ **Build interno `development`** com `modules/radiant-storekit` —
   **compilado e aberto num iPhone com iOS 27.2 em 2026-09-24**
   (build `ac4b49df`, commit `fd0c630`, imagem do Xcode 26). É a primeira
   compilação real do Swift. A primeira tentativa reprovou no `sentry-cli`,
   e não no Swift, e foi corrigida no `eas.json`, com contrato
   ([evidência](../radiant-app/docs/evidence/2026-09-24-storekit-development-iphone.md)).
2. **Sandbox, parcial em 2026-09-24,** com uma conta de testador do Brasil e
   renovação a cada 5 minutos
   ([evidência](../radiant-app/docs/evidence/2026-09-24-storekit-development-iphone.md)):
   - **medido:**
     - planos e preços da Apple (R$ 19,90 e R$ 149,90);
     - compra mensal, tela e cartão de assinante, e ∞ no HUD;
     - renovação acelerada e expiração sozinha, voltando a 5 vidas;
     - reinstalar o app e reconhecer a assinatura sem Restaurar;
     - **compra anual, em 2026-09-25**: a folha dizia "R$ 149,90 por ano", e
       depois apareceram o ∞ e o cartão de assinante.
   - **falta:**
     - ✅ **cancelamento: feito em 2026-09-27, pela folha da Apple dentro do
       app** ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md)). O texto a seguir é o registro de antes:
       os Ajustes do iOS 27.2 (`24B5089g`) fecham ao abrir o
       gerenciamento do sandbox. **Decidido em 2026-09-25** ([ADR](adr/ADR-2026-09-25-storekit-gerenciar-ask-to-buy-e-cancelamento.md)):
       testar pela folha da Apple dentro do app, depois do item 19a; se ela
       também fechar, passa ao StoreKit Testing do Xcode;
     - tocar em **Restaurar compras**, que importa para quem troca de
       aparelho.
   - **reembolso:** o app não tem a entrada `beginRefundRequest`, que é a
     única forma de pedir reembolso no sandbox. **Decidido pelo dono em
     2026-09-25: o reembolso sai do roteiro no aparelho**, e o app não ganha
     o botão. A perda de acesso depois de um reembolso passa a ser testada pelo
     StoreKit Testing do Xcode
     ([ADR](adr/ADR-2026-09-25-defeito-1-reembolso-e-renovacao-desconhecida.md)).
   - **modo avião:** saiu do roteiro por decisão do dono em 2026-09-24
     ([ADR](adr/ADR-2026-09-24-storekit-roteiro-no-aparelho.md)).
4. ✅ **Ask to Buy: visto em 2026-09-27 pelo agente, no StoreKit Testing do
   Xcode**: pendente, recusado e aprovado, com o aprovado chegando por
   `Transaction.updates` ([evidência](../radiant-app/docs/evidence/2026-09-27-ask-to-buy-storekit-testing.md)).
   O texto a seguir é o registro de antes.
   ✅ **Ask to Buy pendente: decidido e implementado em 2026-09-23**
   ([ADR](adr/ADR-2026-09-23-decisoes-l2-l1-kill-switches.md), item 5). Planos e
   Restaurar ficam sempre visíveis; o aviso de pedido pendente dura **24 h**,
   o prazo oficial da Apple, e some sozinho; o cartão do Perfil nunca fica sem
   botão. Falta só o que o aparelho mede: ver no sandbox um pedido recusado e
   um aprovado dentro das 24 h. **Decidido em 2026-09-25** ([ADR](adr/ADR-2026-09-25-storekit-gerenciar-ask-to-buy-e-cancelamento.md)): sai
   do aparelho e passa ao **agente, no StoreKit Testing do Xcode**, no
   simulador (item 5 da ordem de prioridade). Se o módulo Swift não funcionar
   ali, volta ao dono, pelo grupo familiar no sandbox (App Store Connect →
   Sandbox → Compartilhamento Familiar).
5. ✅ **VoiceOver: encerrado pelo dono em 2026-09-27**, assumindo a
   responsabilidade, com três achados ([evidência](../radiant-app/docs/evidence/2026-09-27-voiceover-iphone.md)). O texto a seguir é
   o registro de antes. **VoiceOver no aparelho, no mesmo build** (decidido em 2026-09-24,
   [ADR](adr/ADR-2026-09-24-h4-fechamento-e-vida-no-checkpoint.md)): percorrer
   com o leitor de tela uma avaliação do checkpoint (alternativas, envio,
   reforço, aprovação) e o HUD da trilha com vidas em recarga. Saiu da H4 porque
   o simulador não roda VoiceOver; a árvore medida está na
   [evidência da H4](../radiant-app/docs/evidence/2026-09-24-gate-h4-simulador.md).

### AGENTE — achados do StoreKit no aparelho (2026-09-24)

Nenhum bloqueia a 1.4. Os detalhes estão na
[evidência](../radiant-app/docs/evidence/2026-09-24-storekit-development-iphone.md).
Cada conserto é um run, com teste vermelho antes.

1. ✅ **Estado de renovação desconhecido aparecia como "Cancelada"** —
   corrigido em 2026-09-25, na PR #37 (`fix/renovacao-desconhecida`), **na `main`
   desde a mesma data** (merge `e992686`), e sem build, pela opção 2A da
   [ADR](adr/ADR-2026-09-25-defeito-1-reembolso-e-renovacao-desconhecida.md)
   ([relatório](superpowers/handoffs/2026-09-25-radiant-renovacao-desconhecida-relatorio.md)).
   - **O estado:** `willRenew` passou a ser `boolean | null`. O adaptador e a
     releitura do armazenamento preservam o desconhecido, inclusive quando o
     Swift omite a chave.
   - **O que o aluno vê:** "Ativa · acesso até DD/MM/AAAA" no cartão e
     "Ativa — acesso até …" na tela, nunca "Cancelada".
   - **Testes:** 5 novos, todos vistos vermelhos.
   - **Não visto na tela,** porque o sandbox não produz a renovação
     desconhecida sob comando.
2. **Preço de outra loja até o app recarregar** (medido) — **não
   reproduzível no aparelho em 2026-09-27:** sem a conta de sandbox, os preços
   continuaram em R$. Exercitar exigiria um testador de outro país, e o dono
   decidiu não criar ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md)). O conserto segue coberto por teste.
   **Decidido em
   2026-09-25: consertar com `Storefront.updates`, junto com o 19a** —
   **implementado em 2026-09-26, sem aparelho** ([relatório](superpowers/handoffs/2026-09-26-radiant-gerenciar-e-loja-relatorio.md))
   ([ADR](adr/ADR-2026-09-25-amostra-l1-d4-e-planos.md), item 4):
   - os preços carregados antes do login ficaram em dólar, enquanto a Apple
     cobrava em reais;
   - o módulo não observa a troca de loja (`Storefront.updates`);
   - afeta só quem troca a conta da App Store com o app aberto.
3. ✅ **"Gerenciar" não gerencia — resolvido e visto no iPhone em
   2026-09-27:** a folha abre, cancela e oferece "Ver todos os planos", que é a
   troca de plano ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md)). **Decidido em 2026-09-25: opção A, a folha
   da Apple dentro do app** ([ADR](adr/ADR-2026-09-25-storekit-gerenciar-ask-to-buy-e-cancelamento.md)),
   **implementada em 2026-09-26 e ainda não vista em aparelho**
   ([relatório](superpowers/handoffs/2026-09-26-radiant-gerenciar-e-loja-relatorio.md)). É o item 19a da ordem de
   prioridade, acima. O texto abaixo é o achado original: o botão do
   cartão do Perfil abre a tela interna, que só manda o aluno aos Ajustes. A
   alternativa é a folha da Apple dentro do app, `showManageSubscriptions`.
   **Medido em 2026-09-24:** quem já assina **não consegue trocar de plano**
   dentro do app, porque a tela de assinante não mostra os planos. A troca
   pela Apple passa pelos Ajustes, que fecham no iOS 27.2. A mesma folha
   resolveria a troca e o cancelamento.
4. **A ordem dos planos muda de um dia para o outro** — **decidido em
   2026-09-25: o mensal primeiro, numa ordem fixa com teste (19b)** —
   **implementado em 2026-09-26** ([relatório](superpowers/handoffs/2026-09-26-radiant-gerenciar-e-loja-relatorio.md))
   ([ADR](adr/ADR-2026-09-25-amostra-l1-d4-e-planos.md), item 3). Medido em 2026-09-24 e
   2026-09-25): num dia o mensal veio primeiro, e no outro, o anual. O app não
   ordena a lista e usa a ordem em que `Product.products(for:)` devolve os
   produtos, que a Apple não garante (`RadiantStoreKitModule.swift:65`). O
   conserto candidato é uma ordem fixa no adaptador, com teste. A ordem certa
   é decisão do dono.
5. **Aquecimento com a build `development`** (relatado; medido só de forma
   indireta em 2026-09-25):
   - **no simulador, com a trilha parada:** ~94 % de um núcleo com as
     animações e **0,4 %** com Reduzir Movimento. Voltou a ~95 % ao desligar de
     novo. Na trilha, só o `StarfieldBackground` tem animação infinita que
     obedece a essa preferência
     ([medição](../radiant-app/docs/evidence/2026-09-25-aquecimento-simulador.md));
   - **isolado no simulador em 2026-09-25, às 18:06** (segunda passagem da
     [medição](../radiant-app/docs/evidence/2026-09-25-aquecimento-simulador.md)):
     - uma estrela só já custa 28 %; as 120 estrelas custam 39 %, e as 3
       nebulosas, 30 %. O custo é quase todo um **piso por fundo animado**, e
       não o número de estrelas;
     - **a aba visitada continua montada e animando.** O log mostrou o
       segundo fundo montar e nenhum desmontar, e a CPU foi de ~42 % para
       ~66 % depois de passar pelo Perfil;
     - a primeira passagem deu ~94 % e esta ~42 %, na mesma tela. Compare só
       dentro da mesma passagem;
   - **falta, com o dono:** o aparelho, fora do carregador, 5 minutos com e
     sem Reduzir Movimento, idealmente numa build `preview`, anotando por
     quais abas e telas passou antes;
   - ✅ **conserto feito em 2026-09-28** (item 12): o `StarfieldBackground`
     para a animação fora de foco. No simulador, na mesma passagem, o Perfil
     depois da Estude foi de 63,6 % para 43,9 %, e a tela da assinatura
     empilhada sobre as abas, de 65,3 % para 31,4 %. A tela em foco custa o
     mesmo, ~39 %. O resto, com as abas cobertas, é o item 33
     ([evidência](../radiant-app/docs/evidence/2026-09-28-aquecimento-conserto-simulador.md)).
   - ✅ **o 33 também, em 2026-09-28:** com o ícone de sequência pausado fora
     de foco, a assinatura sobre as abas foi de 30,7 % para 0,1 %.
6. ✅ **eas-cli atualizado em 2026-09-25**, de 16.32 para **24.8.0**, no
   branch `feat/d4-decisoes-de-revisao`. Em 2026-09-24 ele tinha impresso
   "Build request failed" com a build já criada no EAS.
   - **A trava:** `cli.version` no `eas.json` passou a `>= 24.8.0`. Conferido:
     o 16.32.0 é recusado com saída 1.
   - **Conferido com o 24.8.0:** o `eas config` do perfil `production` lê o
     `eas.json` e as variáveis do EAS sem erro.
   - **O lock também moveu cinco pacotes que não são só de desenvolvimento,**
     por deduplicação e dentro das faixas declaradas:
     `@babel/helper-validator-identifier` 7.28.5 → 7.29.7, `tar`, `tinyglobby`,
     `picomatch` e `node-forge`.
   - **Das mudanças incompatíveis de 16 a 24,** só uma encosta no uso daqui: o
     `--json` de `eas build:list` e `build:view` troca `project`, `channel` e
     `runtimeVersion` por `app`, `updateChannel` e `runtime`. Nenhum script do
     repositório lê esse formato.
   - ✅ **Verificado numa build real em 2026-09-27:** a `c4eeeb44` foi criada e
     terminou sem o falso "Build request failed" ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md)). A regra
     continua: diante de falha, confira o `eas build:list` antes de tentar de
     novo.

### AGENTE — o que sobrou da Task 8

**Um por run.** Ordem por dependência, não pela ordem em que foram escritas:

4. ✅ **E2E dos três caminhos dourados** — **escritos, no contrato e rodados em
   2026-09-24** no simulador iOS 26.5, build Debug local sobre `ab121ad`
   ([evidência](../radiant-app/docs/evidence/2026-09-24-e2e-caminhos-dourados-1-4.md),
   [relatório](superpowers/handoffs/2026-09-24-radiant-e2e-caminhos-dourados-relatorio.md)).
   **Os três caminhos estão `passed` no iOS 26.5 desde 2026-09-25.** O dia 2
   do caminho 2 rodou às 13:20 de 2026-09-25, com relógio real, no simulador
   `E3C547AE`, sem `clearState` desde o dia 1, e com o JS da `main` `c9062da`.
   Terminou com exit 0. Android não foi executado. Rodar o dia 2 de novo exige
   repetir o `radiant-1-4-primeira-execucao.yaml` e esperar 24 h. Não validar
   durante um flow E2E: a desaceleração medida é de 2,3×.

   **Defeitos do app que o E2E expôs (2026-09-24)** — um run cada, com teste
   vermelho antes:
   - ✅ **Lição concluída volta como "Continuar de onde parou"** — corrigido
     em 2026-09-25, na PR #36 (`fix/defeito-1-licao-concluida`), **na `main` desde a
     mesma data** (merge `cab01c0`), sem build, pela opção A da
     [ADR](adr/ADR-2026-09-25-defeito-1-reembolso-e-renovacao-desconhecida.md)
     ([relatório](superpowers/handoffs/2026-09-25-radiant-defeito-1-relatorio.md)).
     - **Na leitura:** um nó concluído e sem pendência
       (`isSettledCompletion`) vence o retomável e o atual, no status, na
       recomendação e na unidade em foco. Uma revisão devida de novo não está
       assentada e continua retomável.
     - **Na escrita:** `setResumableNode` não grava a retomada de um nó
       assentado, e com isso não apaga a de outra lição em andamento.
     - **Testes:** 7 novos, cada um visto vermelho pelo defeito que nomeia.
     - **Na tela:** o caminho 3 e um flow avulso no simulador `E3C547AE`
       mostraram `Concluído`, o cabeçalho em "1 de N" e nenhum "Continuar de
       onde parou".
     - **Pendente:** o `radiant-1-4-vidas-esgotadas.yaml` pode passar a
       afirmar o estado da L1. Hoje ele não afirma de propósito, por causa
       deste defeito. Fica para um run próprio.
   - ✅ **"Próxima revisão em 2 dias" para revisão a 24 h** — corrigido em
     2026-09-24, no branch `fix/e2e-defeitos-2-e-3`, que está na `main` desde 2026-09-25 (PR #34), sem build: a contagem
     parte do carimbo do cartão quando esta resposta o carimbou
     (`lesson-flow/services/nextReviewInDays.ts`). Teste visto vermelho pelo
     defeito (esperado 1, recebido 2). Conferido na tela em 2026-09-24, num
     segundo simulador, durante o gate H4: "Próxima revisão em 1 dia"
     ([evidência](../radiant-app/docs/evidence/2026-09-24-gate-h4-simulador.md)).
   - ✅ **Resumo de vidas cortado na trilha** — corrigido em 2026-09-24, no
     branch `fix/e2e-defeitos-2-e-3`, que está na `main` desde 2026-09-25 (PR #34), sem build: o resumo vai sob os corações,
     não ao lado (`HUD.tsx`, `heartsControlContent` em coluna). Teste visto
     vermelho pelo defeito (esperado `column`, recebido `row`). Conferido na
     tela em 2026-09-24, num segundo simulador, durante o gate H4: o botão de
     vidas vai de x 206 a 382 em 402 pt ([evidência](../radiant-app/docs/evidence/2026-09-24-gate-h4-simulador.md)). **Vale até o
     AX1; no AX5 o HUD volta a sair da tela** (achado 2 da H4, abaixo).

   ✅ **Achado da fatia 3 (item 3): o `HUD` mostrava ∞ ao lado dos
   corações** — corrigido em **2026-09-23**, **sem build**, na `main` pelo
   PR #18 (`8972cbc`); originalmente no branch
   `fix/hud-infinito` (sobre `0b0283e`)
   ([relatório](superpowers/handoffs/2026-09-23-radiant-hud-infinito-relatorio.md),
   [vermelhos](superpowers/handoffs/2026-09-23-radiant-hud-infinito-vermelhos.md)).
   No estado `unlimited` o cabeçalho mostra só o ∞, rotulado "Vidas
   ilimitadas" com ou sem botão — Checkpoint e Revisão, que não têm botão,
   anunciavam "5 de 5 vidas" ao assinante. Gate `quality` exit 0, **133
   suítes / 1189 testes**, Node `v20.20.2`. **Falta:** olhar o ∞ num aparelho
   com assinante real, que espera o sandbox.
6. **Bump para `1.4.0`** — por último, quando as outras fecharem. Regra 8 da
   ADR: os produtos de assinatura não sobem sozinhos, viajam com a versão.

Não faz build, envio nem push sem autorização datada.

---

## AGENTE — conteúdo e pipeline

### Direção atual — evolução global, 2026-10-16

A revisão da amostra e o teste de piloto saíram da ordem de avanço desta frente
por decisão explícita de Anderson
([ADR](adr/ADR-2026-10-16-evolucao-global-da-trilha-sem-pilotos.md)).
Os itens 7b, 15 e 53 e o antigo roteiro imediato foram preservados no
[histórico](archive/FILA_concluidos.md). Isso não aprova a L1 nem ativa V3.
O próximo trabalho de expansão é o item 54; o detalhamento anterior da L2
abaixo é dívida existente a replanejar, não uma exigência de aula piloto.

### AGENTE — J3: produzir o Arco 1 — corrigir a L2, que reprovou em v6

> ⏸️ **v7 pausada em 2026-09-23** pela
> [ADR da lição híbrida](adr/ADR-2026-09-23-licao-hibrida-e-custo-de-vida.md),
> item 6, até o resultado do piloto acima. Se o formato híbrido passar, a L2 é
> refeita com modelos de exercício; o roteiro da v7 abaixo fica como registro.

**Estado:** em andamento; L1 e L2 entregues localmente e versionadas em
2026-09-16. **Bloqueio:** a **L2 reprovou nas seis revisões** — v1 a v6, a
última em 2026-09-22; publicação continua dependendo de J4/J5.
**Dono:** agente, com subagente auditor independente por pacote.

> **Esta seção afirmou "pendente de produção, começar pela L1" até 2026-09-16,
> com L1 e L2 já prontas em disco e não commitadas.** O `STATUS.md` e o roadmap
> haviam sido atualizados; esta fila não — e ela é o arquivo que manda o agente
> pegar o primeiro item. Quem obedecesse ao texto antigo refaria a L1. É a
> mesma falha de 2026-08-25, registrada mais abaixo nesta fila: **atualizar o
> estado sem atualizar a fila deixa o documento acionável mentindo.**

**L1 — O corpo como referência:** entregue, com auditoria independente
**aprovada no parecer v4**. **L2 — Cortando o espaço:** entregue, 4 suítes da
lição verdes, e **reprovada no parecer v3** em 2026-09-22
([registro](content/2026-09-22-l2-parecer-v3.md)). Nenhuma das duas está ligada a
startup, rota, catálogo ou manifesto, e `prepareV3()` não é chamado.

> ⚠️ **Não use a suíte verde como sinal de pronto nesta lição.** Os 22 testes
> passam e não detectam nenhum dos 18 achados do parecer v3: nenhuma asserção
> toca as geometrias candidatas, três incidem sobre um espelho das props
> embarcado no componente só para os testes, e o mock do hook de Reduce Motion
> esconde uma violação real. Mesma classe de falha de 2026-09-08.

> ✅ **Os seis críticos foram corrigidos em 2026-09-22 e o parecer v4 confirmou
> os seis resolvidos no código.** O v4 reprovou por dois críticos **novos**
> (N1, N2), ambos consequência da correção do C4, mais o N4 — guardas que não
> observavam o componente. Os três foram corrigidos na mesma data e a **revisão
> v5 está pendente**. Registro em
> [`2026-09-22-l2-parecer-v4.md`](content/2026-09-22-l2-parecer-v4.md).

~~Obter o parecer v6~~ — **concluído em 2026-09-22: reprovado**
([registro](content/2026-09-22-l2-parecer-v6.md)). O P1 do v5 está resolvido no
quadro; o crítico novo, **Q1**, foi criado pela correção dele: os candidatos
ligados a nível são desenhados **uma banda abaixo** da região que o enunciado
nomeia, porque `candidatePathFor` supõe base no tórax e três dos quatro já estão
no abdome. Mais quatro importantes (Q2–Q5) e o N4 regredido no candidato.

**Próximo item executável: a v7, nesta ordem — e não em outra.**

1. **Escrever primeiro a guarda única de validade semântica** proposta no
   registro do v6: para **todo** item, a resposta correta tem `d` não vazio,
   bounding box dentro da banda da região que o enunciado nomeia e dentro do
   tronco, nenhum `transform` em ancestral além do grupo declarado, e não
   coincide com o outro candidato. Rodá-la **contra `949a5f0` sem mexer em
   nada** e **registrar a execução vermelha em arquivo versionado**: ela tem que
   falhar com o Q1. Se passar, a guarda está errada, não o código.
2. Só então corrigir **Q1 e Q2** (e o `index` morto), enumerando antes e depois
   os oito pares candidato × região — a mudança na conta do delta mexe em todo
   cenário, inclusive nos de tórax, que hoje não se movem.
3. Na mesma passagem, **Q3** (restaurar a asserção sobre a `matrix` e cobrir o
   caminho vazio) e **Q4** (a frase depende de o próximo item ser novo para o
   objetivo, com guarda sobre a **tela**, não sobre a função).
4. Obter o parecer v7 com o mesmo brief do v6: descrição do autor como hipótese,
   e as mutações reaplicadas pelo revisor.

> 🔴 **Pare e leia antes de abrir o próximo run desta lição.** São **três
> passagens seguidas** em que a correção produziu o achado seguinte, e em que a
> guarda escrita junto com a correção foi cega justamente a ele. Antes de
> corrigir qualquer achado aqui, responda por escrito: **que regra ou invariante
> passa a ser encontrada por uma população que não a encontrava antes?** Foi a
> pergunta não feita que gerou N1, N2 e P1.
>
> E toda guarda nova precisa afirmar **validade**, não só diferença. A guarda que
> autorizou o P1 exigia que duas matrizes diferissem — o que uma translação para
> fora do quadro satisfaz com folga.

Q5 (congruência do N5 de volta em 4 itens) e Q6 (desenho da recuperação igual
ao do inicial) **não** entram na v7: Q5 é da mesma família de P2/N5 e Q6 é
decisão editorial junto do P4. Quando um parecer aprovar, os importantes e
menores ainda abertos (P2–P9, N3, N5, Q5, Q6, I1, I3, I4, I5.3, N7–N10, M4–M6)
entram num run próprio, e só então a P1 do currículo.

📌 **Aprovação do parecer não é autorização de publicação.** J4 e J5 continuam
pendentes, mais a revisão técnica especializada da §8/§12.3.

⚠️ **Item novo para o dono, achado pelo v4 fora do escopo da L2:** a **L1, já
aprovada**, carrega o defeito exato do C6 — rótulo preso à identidade da
alternativa renderizado ao lado do número por posição. A correção da L2 não foi
propagada, e quem decorar o rótulo acerta a recuperação da L1 sem ler o mapa.

### AGENTE — Gate operacional H4: checkpoint, reforço, retomada e acessibilidade

✅ **Estado (2026-09-24): fechado**, conforme a
[ADR](adr/ADR-2026-09-24-h4-fechamento-e-vida-no-checkpoint.md). Os defeitos 1
e 2 foram corrigidos e reconferidos no simulador no mesmo dia (seção
"Reconferência" da evidência). Na `main`, o fechamento só vale depois do merge
do branch `fix/e2e-defeitos-2-e-3`. **Primeira passagem:** a engenharia
está na `main` desde o PR #3 (2026-08-13). O gate foi percorrido num segundo
iPhone 17 (iOS 26.5), com o progresso das trilhas anteriores pré-montado por
decisão do dono ([evidência](../radiant-app/docs/evidence/2026-09-24-gate-h4-simulador.md)):

- **Aprovação e reforço:** medidos. A tentativa com 1 de 2 certas abre o reforço
  do ciclo 1; depois dele, 2 de 2 aprova ("Conquista desbloqueada").
- **Retomada sem persistir respostas:** medida no modo `off` (o de produção).
  Nenhuma resposta fica no armazenamento, e a avaliação recomeça do zero. O
  kernel de retomada no ponto (`active`) não foi exercitado.
- **Texto grande:** reprovado na primeira passagem (achado 2) e corrigido; a
  reconferência passou em AX5, AX1 e no padrão.
- **Leitor de tela:** árvore de acessibilidade medida. O VoiceOver real
  **não** foi exercitado, porque o simulador não o roda.

`UnitCheckpointService` calcula tentativa imutável, plano e intent: aprovação com
pelo menos 80% e zero erro crítico, reforço somente de competências frágeis e
desbloqueio independente de XP. O runtime ativo encaminha o intent pelo
`CheckpointCoordinator` ao commit recuperável, sem segunda transação na tela.
Conteúdo `legacy` e `competency:legacy:*` falham fechado.

`ProductionBatchV1` promove as 12 atividades v2, checkpoint 2×5/80% e reforços
sob hash material, seis decisões independentes e publicação atômica com lock
exclusivo. O player e a jornada consomem o lote nativo; a primeira atividade já
passou no smoke local.

`support-required` só ocorre depois de tentativa inicial reprovada, ciclo 1,
nova tentativa reprovada, ciclo 2 e terceira tentativa ainda não aprovada.

**Defeitos abertos pela H4, um run cada, com teste vermelho antes:**
1. ✅ **O texto do checkpoint prometia a avaliação antiga** — corrigido em
   2026-09-24, no branch `fix/e2e-defeitos-2-e-3`, que está na `main` desde 2026-09-25 (PR #34), sem build. O texto sai dos
   itens e do limiar reais (`checkpoint/checkpointRuleCopy.ts`, com a mesma
   conta de `UnitCheckpointService`): "Responda as 2 questões. Para avançar,
   acerte todas." e "A aprovação exige 2 acertos." Teste de tela visto vermelho
   pelo defeito: a árvore mostrava "Responda 10 questões" e "exige 8 acertos".
2. ✅ **Tamanhos de acessibilidade quebravam a trilha e o checkpoint** —
   corrigido em 2026-09-24, no branch `fix/e2e-defeitos-2-e-3`, que está na `main` desde 2026-09-25 (PR #34), sem build.
   Acima de `fontScale` 1,3 (`ui/accessibility/useLargeTextLayout.ts`):
   - a trilha vira uma coluna, com a linha à esquerda e os cartões a 85%, sem
     limite de linhas;
   - o título do estágio fica com a contagem embaixo e sem corte;
   - o balão do Pixel vai para baixo do personagem;
   - o botão tem altura mínima, e não fixa;
   - os textos do HUD param no XXXL (1,35), porque são cromo.

   Sete testes vistos vermelhos pelo defeito.

   **Segunda parte, achada ao conferir no AX5:**
   - o título fixo acima da trilha tomava a tela, e o CTA ia para baixo da
     barra de abas. Agora, com texto grande, o cabeçalho rola dentro da
     trilha (`ListHeaderComponent`);
   - o título do estágio e o rótulo de botão crescem até 2×
     (`LABEL_MAX_FONT_SCALE`).

   Quatro testes vistos vermelhos. **Conferido no simulador em 2026-09-24**
   no AX5, no AX1 e no padrão:
   - o HUD fica em x 206–382;
   - o CTA fica acima das abas;
   - o checkpoint mostra o balão sob o Pixel e o "Iniciar checkpoint"
     alcançável.

   **Resíduo:** no AX4/AX5, uma palavra mais larga que o cartão ainda se
   parte ("Fundame / ntos"), como no texto nativo do iOS.

3. ✅ **Pergunta cobrada duas vezes na mesma tentativa** — corrigido em
   2026-09-24, no branch `fix/e2e-defeitos-2-e-3`, que está na `main` desde 2026-09-25 (PR #34), sem build, depois do ok do
   dono na ADR dado na própria conversa. O `Set` em memória da tela virou
   `checkpoint/checkpointChargeLedger.ts`:
   - grava, por nó de checkpoint, só os ids das perguntas já cobradas, na chave
     `@radiant:checkpoint_charged_items_v1`, e nunca a alternativa;
   - a reserva é gravada antes da cobrança;
   - a lista se apaga quando o envio é registrado, com aprovação ou
     reprovação.

   Três testes de tela vistos vermelhos pelo defeito: 2 cobranças em vez de 1
   ao remontar; 2 em vez de 3 depois de reprovar; e a lista ainda gravada
   depois de aprovar. Na entrega não foi conferido no simulador, por decisão
   do dono sobre a condição de pronto
   ([relatório](superpowers/handoffs/2026-09-24-radiant-vida-por-tentativa-relatorio.md)).
   **Conferido no simulador em 2026-09-25**, nos cinco cenários, pela tela e
   pelo AsyncStorage
   ([evidência](../radiant-app/docs/evidence/2026-09-25-regra-de-vidas-simulador.md)).

**Decidido pelo dono em 2026-09-24 ([ADR](adr/ADR-2026-09-24-h4-fechamento-e-vida-no-checkpoint.md)):** a H4 fecha
com os defeitos 1 e 2 corrigidos e o checkpoint conferido de novo no simulador.
O defeito 3 é a regra de vidas da mesma ADR. O **VoiceOver num iPhone físico**
sai da H4 e vira item próprio da 1.4, junto com o build `development` no
aparelho.

---

### AGENTE — o que sobrou da auditoria de 2026-11-10

- **Estado:** aberto. Na branch `claude/conteudo-reinicio-tecnologo`, 17 achados
  corrigidos (1 a 14, e 16 a 18: 12 e 13 em `c6a5c23`, 14 em `41c58d0`, 16 a 18 em
  `26e9f60`) e o 19 e o 20 em parte (`992b1b8`). O 15 estava errado: `curriculum-v3`
  está em uso, e só o `ProgressScreen` era órfão (apagado em `6b13074`). Sobra, do mais pesado ao mais leve
  ([auditoria](evidence/2026-11-10-auditoria.md)):
  1. **20, resto.** A tabela `user_profiles`, que nada lê. Apagar tabela é mudança de
     banco: decisão do dono.
  2. **19, resto.** `radiant-app/hooks/` e `radiant-app/constants/theme.ts` só eram
     usados pelos componentes do modelo apagados, mas estão fora do `writePolicy`.
  3. **14, resto.** `radiant-app/.env.example` ainda lista `EXPO_PUBLIC_ENABLE_PAYWALL`,
     que nada lê; também fora do `writePolicy`.
- **Bloqueio:** apagar `hooks/` e `constants/` e mudar os dois `.env.example` exige
  ampliar o `writePolicy`, decisão do dono.
- **Dono:** agente. **Do dono:** nada envia e-mail; com o token de redefinição
  escondido em produção, a redefinição de senha não se completa quando a API voltar.
- **Remede:** `npm test` em `radiant-api/` e `npm test` em `radiant-app/`.

---

## DONO — nada que o agente faça encurta

### 5. F2 — os opt-ins do closed test. **É o caminho crítico inteiro.**

**Estado:** release `Ativo` no track `alpha`, build `1.3.0 (4)`; a `1.6.0 (7)`
está em revisão desde 2026-11-18. **Bloqueio:** humano. **Dono:** dono.

> **Remedido em 2026-11-18**, pelo agente, lendo o painel do app no Play Console:
> **5 testadores participando**, de 12; "Solicitar a produção" indisponível;
> produção inativa. É o mesmo número de 2026-09-25: **o relógio de 14 dias segue
> parado e faltam 7 aceites.**

> **Remedido em 2026-09-25**, por capturas do Play Console, pelo dono na
> sessão na nuvem
> ([relatório](superpowers/handoffs/2026-09-25-radiant-relatorio-sessao-nuvem.md),
> §2.4):
> - **5 participando** e **14 vinculados**, na lista de e-mails "Radiant
>   Alpha" do Teste fechado · Alpha;
> - a track está ativa, com a versão 1.3.0 (4);
> - **os 14 dias não começaram**, inferido da tela;
> - **faltam 7 aceites** para chegar a 12, e mesmo com os 14 vinculados a
>   margem é de só 2.
>
> Na medição anterior, de 2026-08-03, eram 2 participando.
>
> **Este item continua sem comando que o remeça**: depende de abrir o Play
> Console. Onde olhar: **Play Console → Teste → Teste fechado → track `alpha`
> → Testadores**. O que importa é o número de **participando**.

O Play exige **12 testadores participando por 14 dias corridos**. Vincular não
é participar — falta cada pessoa aceitar o convite e instalar, e só quem
participa conta para o relógio.

Na medição de 2026-09-25, o relógio **ainda não começou** (ver o aviso
acima).

**A premissa foi reconferida em 2026-08-08 e o bloqueio é real:** a A1 decidiu
conta Play **pessoal** ([ADR](adr/ADR-2026-07-27-store-account-strategy.md)), e
a exigência 12×14 vale para conta pessoal. Numa conta de organização não
valeria. Não há atalho de engenharia.

Enquanto isso não fecha, **F3**, **F4** e **F5** não podem começar. Só o dono
mede o número atual, no Console.

### 6. E3 e E4/IARC — dois formulários, e o bloqueio de um deles morreu

**Estado:** E3 aberta; E4 com o lado Apple concluído em 2026-08-05 e **IARC/Play
pendente**. **Bloqueio:** *morto*. **Dono:** dono.

A E3 estava registrada como dependente da D1. Medido em 2026-08-08:

```bash
grep -n "EXPO_PUBLIC_API_BASE_URL" radiant-app/eas.json || echo "ausente nos 5 perfis"
```

A variável **não existe em nenhum dos cinco perfis**, então o binário da v1.3 não
alcança API alguma e as labels são "não coleta" sob qualquer desfecho da D1. O
único coletor é o Sentry, que independe dessa decisão. **A E3 pode ser
respondida hoje.**

### 7. Ações de um passo, todas do dono

- **A5** — gerar a service-account key no Play Console e pôr em
  `radiant-app/credentials/`; não bloqueia publicar, o AAB sobe à mão;
- enviar o pedido ao INCA — rascunho pronto, destinatário em branco de propósito;
- apagar `~/.lmstudio` (8,7 GB órfãos) e instalar o Ollama — destrava a Task 3;
- **`checkHeuristics`** — ligar os nudges ou manter shadow mode. A decisão ficou
  decidível em 2026-08-07, quando a H3 parou de medir o próprio lançamento.

---

### 8. Atualização 1.6 — depois do envio

**Estado em 2026-11-18:** a `1.6.0 (18)` foi **aprovada pela Apple** nesse dia, com
o placar da liga no mesmo envio; lançamento automático, chegada à loja **não
confirmada**. A `1.6.0 (7)` do Android foi **enviada à revisão do teste fechado**
do Play. Decisões e como foi feito:
[ADR](adr/ADR-2026-11-18-envio-da-1-6-e-decisoes-do-refinamento.md) e
[preparo do envio](store/2026-11-17-preparo-envio-1-6.md). **Bloqueio:** humano.
**Dono:** dono, salvo onde diz AGENTE.

Falta:

1. **Dono:** confirmar a 1.6.0 no ar e abrir no iPhone: aulas novas, sons, liga
   (o placar começa em 2026-11-23, 00:00 UTC), widgets, notificação e decorações.
   **Ninguém viu a build 18 em aparelho antes do envio.**
2. **Dono:** compra em sandbox com os convites de assinatura ligados. Também não
   foi feita antes do envio.
3. **Dono:** acompanhar a revisão do Play (até 7 dias, pelo console). Aprovada,
   a 1.6.0 vai direto aos testadores do `alpha`.
4. **AGENTE, antes da build que for à produção do Play:** marcar
   `android.hardware.screen.portrait` como opcional no manifesto. O problema foi
   dispensado no console com "Vou resolver esse problema em breve".
5. **AGENTE:** conferir a fonte dos títulos no Android. Nas capturas do emulador
   de 2026-11-17 os títulos grandes parecem sair na fonte do sistema, não na Sora.
   Não investigado.
6. **Dono decide, agente executa:** a imagem de abertura (segue com o Pixel
   antigo) e se a tela de assinatura deve citar as três decorações exclusivas,
   que a descrição da loja já cita.
7. **Dono, declarações legais:** status de comerciante no Play (até fevereiro de
   2027, senão os apps saem do ar) e na Apple para a União Europeia; avaliação de
   segurança e declaração de conteúdo gerado por IA para a China continental
   (até 2027-01-31).

```bash
curl -s 'https://itunes.apple.com/lookup?id=6797078156&country=br' | python3 -c "import json,sys;print([(r['version'],r['currentVersionReleaseDate']) for r in json.load(sys.stdin)['results']])"
cd radiant-app && npx eas build:list --limit 2 --non-interactive
```

O estado do Play só se mede abrindo o console: **Teste → Teste fechado → Alpha** e
**Visão geral da publicação**.

### 9. Revisão das animações no padrão Blender — o que sobrou

**Estado em 2026-12-25:** duas levas na `main` pela PR #197, aprovadas pelo dono no simulador: 16 cenas novas em
conceitos de aula, o `inverso-do-quadrado` na m21-05 e o vídeo no conceito. Avaliação e lista completa:
[evidência](evidence/2026-12-24-revisao-blender/README.md). Ainda não está no app publicado: falta uma build.
**Bloqueio:** humano. **Dono:** dono, salvo onde diz AGENTE.

- **Pessoas em cena:** robôs nos papéis ou malha humana licenciada. Destrava cerca de dez diagramas em uso (sala com
  riscos, transferência maca-mesa, fluoroscopia, contenção pediátrica).
- **Texto de aula:** a fala da m19-02 cita "três traçados empilhados" e o vídeo mostra uma onda só. Três cenas prontas
  não entram sem mudar texto: m26-03 (uma frase), m32-02 e m32-03 (conceito acima de 80 palavras).
- **Medalha e Pixel em 3D:** mexem em marca; há amostra da medalha fora do app. Toda medalha de aula mostra hoje o
  mesmo átomo.
- **Vídeo do conceito abaixo da dobra:** ao entrar no passo é preciso rolar para ver a cena inteira.
- **Exames e fantoma desenhados por código** que seguem em uso: `artefatos-do-detector`, `artefatos-de-rm` e o joelho
  da bancada (m23-04 e m23-05). Pela regra do dono, só imagem real licenciada.
- **AGENTE:** trazer `render.sh`, `registrar.mjs` e `roteiros.mjs` para `scripts/content/animacoes/`, sem caminho
  fixo de máquina. Hoje só existem na pasta de saída do Mac do dono.
- **AGENTE, precisa de aparelho:** no Android o `explainer` não anima e o vídeo do conceito mostra o quadro parado;
  nada desta frente foi visto em aparelho nem com VoiceOver.

## Precisa de aparelho ou janela de host

**B5 Android**, **C4** (flows em device físico), **C5** (TalkBack no Android),
**C6** (baseline de performance). **Não valide nem gere durante um flow E2E** —
2,3× de desaceleração medida no emulador, e o flow morre em timeout que parece
defeito do app.

## Decidido e não implantado

**D1** — opção B assinada em 2026-08-07, catálogo remoto. Nada implantado, o
domínio segue em 502. Endpoint morto degrada para o conteúdo da última release,
porque o fallback já existe em `RemoteCatalogService`. Não está no caminho
crítico da F2 nem da submissão.
