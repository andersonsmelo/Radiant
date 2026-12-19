# Radiant

> Planejamento de conteúdo em reinício (02/11/2026): público inicial de graduação tecnológica em radiologia, seguido de especializações. [Entrada única](docs/plans/2026-11-02-planejamento-conteudo-radiant.md). A retirada do conteúdo antigo chegou à loja com a 1.5.0, em 2026-11-11.

> **Estado em 2026-12-19:** a versão 1.8.0 está no ar na App Store do Brasil (como Radiant) e dos Estados Unidos (como RadTech Daily, em inglês), com a trilha de 40 unidades e 253 aulas. O Android segue sem acesso de produção no Play. O que é verdade agora está no [`docs/STATUS.md`](docs/STATUS.md).

> **Estado anterior, de 2026-11-18:** a Apple aprovou a 1.6.0 nesse dia (lançamento automático; a chegada à loja não foi confirmada), e a 1.6.0 do Android está em revisão no teste fechado do Play, que ainda não tem produção. A 1.6 traz a trilha com 24 unidades e 157 aulas, quatro formatos novos de interação, elenco de personagens, sons e microinterações, liga semanal no Game Center, widgets do iOS, lembrete personalizado, decorações do perfil, convites de assinatura e o refinamento visual de 2026-11-17. O que é verdade agora está no [`docs/STATUS.md`](docs/STATUS.md).


Radiant é um aplicativo mobile educacional de radiologia, local-first, com
microaprendizagem, prática ativa, revisão espaçada e gamificação não punitiva.

## Documentação e validação

O [status canônico](docs/STATUS.md) concentra versões publicadas, estado dos
serviços, gates e bloqueios, com a data de cada medição. A
[fila](docs/FILA.md) registra o que está executável; o
[mapa da documentação](docs/README.md) aponta specs, pesquisas e evidências.

As correções locais de revisão, primeiro valor, navegação e QA foram entregues
em `13ee173` (2026-10-14). Consulte o
[relatório de remediação](docs/evidence/2026-10-14-qa-remediacao.md) para resultados
nativos, comparação de memória e limitações. Esse pacote não foi distribuído.
Os procedimentos de build/teste ficam no [README do app](radiant-app/README.md)
e no [runbook E2E](radiant-app/docs/E2E_RUNBOOK.md).

## Evolução educacional

A próxima fase transforma a jornada atual em uma trilha espiral por
competências, começando por **Fundamentos e Segurança Radiológica**. As sessões
terão 3–5 minutos, atividades visuais reutilizáveis, domínio por competência,
checkpoint e revisão posterior. Vidas não bloqueiam estudo e ranking global não
faz parte da primeira fase. (A 1.6 trouxe uma liga semanal opcional pelo Game
Center, atrás de `ENABLE_LEAGUE`; veja a
[ADR](docs/adr/ADR-2026-11-13-liga-semanal-no-game-center.md).)

Snapshot histórico das fundações em 2026-07-31:

- 41 PDFs inventariados e reduzidos logicamente a 36 fontes únicas;
- 5 arquivos duplicados detectados por SHA-256;
- direitos classificados em 4 fontes `authorized`, 15 `reference-only` e 17
  `blocked`;
- manifesto de mídia e validação de anonimização implementados;
- lote atual com 0 ativos aprovados e 5 candidatos rejeitados; o status é
  `awaiting-authorized-assets`.

Em 2026-08-01 entrou o **currículo por competências**: 30 competências em 6
unidades, com schema, grafo de pré-requisitos sem ciclos e validador próprio
ligado ao gate de conteúdo.

Em 2026-08-02 entrou o **motor de aprendizagem v2**, do contrato ao player:

- `LearningActivityV2`, união discriminada dos oito tipos de interação da
  biblioteca, em sessões de 3 a 6 passos;
- adaptador que converte o catálogo legado sem reescrevê-lo, preservando número e
  ordem das telas;
- evidência estruturada por interação, com contrato de privacidade sem campo para
  texto livre;
- domínio por competência, puro e determinístico, com `mastered` bloqueado sem
  retenção e gate crítico de segurança;
- player desacoplado dos tipos de atividade, por registro de renderizadores.

O corte vertical H4 e seus dados foram retirados desta branch em02/11/2026.
Os contratos do motor, do agendador, de evidência e de quarentena permanecem;
nenhuma aprovação antiga autoriza aulas futuras. Catálogos ativos estão vazios,
com estado explícito `retired`, e não importam remoto/cache ou migram histórico
no bootstrap. A apresentação inicial mantém Pixel/navegação, sem exercício de kV.

Isso descreve a branch em 2026-11-02. Desde a 1.5.0 o catálogo ativo é a trilha
`rtg-2026`, lida dos lotes promovidos em
`radiant-app/src/features/student-checkpoints/batches/`; na `main` de 2026-11-16
são 24 unidades e 157 aulas, e o tocador aceita 13 tipos de interação
(`radiant-app/src/types/learningActivity.ts`).

O [plano de conteúdo](docs/plans/2026-11-02-planejamento-conteudo-radiant.md) é a
única proposta curricular. O [pipeline](docs/CONTENT_PIPELINE.md) continua sendo
contrato técnico; o [STATUS](docs/STATUS.md) guarda o estado vivo. O
[README anterior no Git](https://github.com/andersonsmelo/Radiant/blob/34147e114de338a73a02ec68e8079c6bf3296c1d/README.md)
registra o corte vertical histórico, sem mantê-lo como catálogo atual.

## Estrutura

```text
radiant-app/       cliente Expo/React Native
radiant-api/       API Fastify/PostgreSQL para auth e sincronização
conteúdo/          fontes e pipeline editorial versionado
scripts/content/   geração, catálogo, promoção e validadores editoriais
scripts/qa/        contratos de documentação e smokes do repositório
docs/              estado, decisões, planos, specs e runbooks
```

O app usa `radiant-app/src/app` como única árvore oficial de rotas. O catálogo
local continua sendo a base de funcionamento; atualização remota nunca pode
bloquear o estudo.

## Documentação canônica

- mapa e precedência: [`docs/README.md`](docs/README.md)
- requisitos de produto: [`docs/PRD.md`](docs/PRD.md)
- arquitetura vigente: [`docs/ARCHITECTURE_STATE.md`](docs/ARCHITECTURE_STATE.md)
- status operacional e continuidade: [`docs/STATUS.md`](docs/STATUS.md)
- roadmap ativo: [`docs/plans/2026-07-27-radiant-launch-roadmap.md`](docs/plans/2026-07-27-radiant-launch-roadmap.md)
- pipeline editorial: [`docs/CONTENT_PIPELINE.md`](docs/CONTENT_PIPELINE.md)
- decisão educacional: [`docs/adr/ADR-2026-07-31-aprendizagem-por-competencias.md`](docs/adr/ADR-2026-07-31-aprendizagem-por-competencias.md)
- spec educacional: [`docs/superpowers/specs/2026-07-31-sistema-aprendizagem-competencias-design.md`](docs/superpowers/specs/2026-07-31-sistema-aprendizagem-competencias-design.md)

## Validação

Na raiz do repositório:

```bash
node scripts/content/validate-foundation.mjs
node scripts/content/validate-media-manifest.mjs
node --test scripts/qa/docs-contract.test.mjs
node scripts/qa/docs-contract.mjs
```

No app:

```bash
cd radiant-app
npm run quality
```

O gate integral e autorizado do projeto é `loop validate`; ele também valida
app, API, conteúdo, documentação e links do cérebro do projeto.
