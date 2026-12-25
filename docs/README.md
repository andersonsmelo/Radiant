# Radiant — mapa da documentação

Este repositório usa Specification Driven Development (SDD) e o Loop como
contrato de execução. Código, testes e documentação versionada são a fonte
operacional primária; o cérebro do projeto registra contexto e aprendizados
validados.

## Regras de manutenção

- nenhuma feature material entra sem requisito ou spec correspondente;
- mudanças estruturais relevantes exigem ADR;
- snapshots datados permanecem históricos e não devem ser reescritos para
  parecer atuais;
- toda afirmação de conclusão deve apontar para validação executada;
- o app permanece local-first e uma falha remota não pode impedir estudo;
- fontes e mídia só podem ser promovidas após decisão explícita de direitos,
  proveniência e anonimização.

## Precedência

Quando documentos divergirem, use esta ordem:

1. [`STATUS.md`](STATUS.md) para estado operacional atual e bloqueios;
2. [`../radiant-app/README.md`](../radiant-app/README.md) e
   [`../radiant-api/README.md`](../radiant-api/README.md) para contratos de
   runtime;
3. [`plans/2026-07-27-radiant-launch-roadmap.md`](plans/2026-07-27-radiant-launch-roadmap.md)
   para o inventário ativo do lançamento; o
   [`roadmap mestre`](plans/2026-08-01-radiant-roadmap-mestre.md) preserva a
   ordem entre as três frentes e aponta os planos de cada uma —
   [lançamento](plans/2026-07-27-radiant-launch-roadmap.md),
   [recorte Android](plans/2026-07-29-android-closed-testing-plan.md),
   [sistema de aprendizagem](superpowers/plans/2026-07-31-sistema-aprendizagem-competencias.md)
   e [kernel de checkpoints](superpowers/plans/2026-08-09-checkpoints-e-loops-do-aluno.md);
4. [`ARCHITECTURE_STATE.md`](ARCHITECTURE_STATE.md) para arquitetura consolidada;
5. [`PRD.md`](PRD.md), specs e ADRs para intenção e decisões;
6. documentos datados substituídos, apenas como evidência histórica.

## Documentos atuais

### Produto e arquitetura

- [`PRD.md`](PRD.md)
- [`ARCHITECTURE_STATE.md`](ARCHITECTURE_STATE.md)
- [`CLIENT_FLOW.md`](CLIENT_FLOW.md) — o caminho da pessoa no app e a máquina de
  estados que decide se o próximo passo abre, em dois diagramas ancorados no
  código
- [`CONTENT_PIPELINE.md`](CONTENT_PIPELINE.md)
- [`STATUS.md`](STATUS.md) — estado vivo e handoff para a próxima sessão

### Lançamento nos Estados Unidos — concluído em 2026-12-19

- [Roteiro executado no App Store Connect](store/eua/roteiro-app-store-connect.md),
  com o estado de cada passo.

- [Plano por tasks](plans/2026-11-29-lancamento-eua.md), para duas IAs em
  paralelo, com decisões do dono, portas e quadro das tasks.

### Abertura internacional — aberto em 2026-12-19

- [Plano por tasks](plans/2026-12-19-abertura-internacional.md), para três IAs em
  paralelo, com decisões do dono, portas e quadro das tasks.

### Conteúdo — reinício de 2026-11-02

- [Plano único](plans/2026-11-02-planejamento-conteudo-radiant.md), com decisões
  aprovadas e sequência PC01–PC09; o estado vivo continua em [STATUS](STATUS.md).
- [Continuidade: lote do piloto](superpowers/handoffs/2026-11-05-conteudo-lote-piloto-prompt-de-continuidade.md) — entrada atual: quatro aulas escritas, o que
  falta e o que depende do dono.
- [Continuidade PC06-E: VoiceOver físico, histórico](superpowers/handoffs/2026-11-05-conteudo-pc06e-voiceover-prompt-de-continuidade.md) — roteiro da prova, bloqueada
  pelo cliente do iPhone.
- [Handoff após PC06-D, histórico](superpowers/handoffs/2026-11-03-conteudo-pc06-prompt-de-continuidade.md)
  — fotografia de 03/11; a integração prevista já foi entregue.

### Qualidade e evidências locais

- [Medalhão — pendências e fechamento](plans/2026-10-25-medalhao-pendencias-e-fechamento.md)
  — plano integrador de 2026-10-25: telas restantes, aula-bancada,
  inventário/recomeço e conferência de segundo dia no fechamento; sem execução
  das tarefas de produto nesta entrega.
- [Medalhão — execução por subagentes](plans/2026-10-25-medalhao-execucao-subagentes.md)
  — roteiro operacional do plano revisado: atribuições, despachos, revisão,
  skills, plugins, MCPs e fechamento; a implementação ainda não foi iniciada.
- [Remediação de QA de 2026-10-14](evidence/2026-10-14-qa-remediacao.md) —
  pacote `13ee173`, resultados nativos, comparação de memória e fechamento Loop;
  as pendências executáveis permanecem em [FILA](FILA.md).
- [Runbook E2E](../radiant-app/docs/E2E_RUNBOOK.md) — comandos, perfil, fixtures
  de revisão e limites da prova Debug.
- [Auditoria de 2026-10-13](evidence/2026-10-13-qa-ampla-simulador.md) e
  [memória anterior](evidence/2026-10-13-qa-memoria-simulador.md) — registros
  históricos preservados; não representam defeitos ainda abertos por si sós.

### Pesquisas para evolução do produto

- [`RESEARCH_DECISIONS.md`](RESEARCH_DECISIONS.md) — pesquisas consolidadas em
  2026-10-12: referências Duolingo/Brilliant/Clover, aprendizagem e trilhas,
  layout/usabilidade, retenção/assinatura, automação/escala e animação/voz do
  Pixel com IA. Contém fontes, limites da evidência e hipóteses de pilotos;
  não substitui decisões aprovadas, specs ou o estado vivo.
- [`Plano de evolução`](plans/2026-10-12-radiant-evolution-plan.md) — levantamento
  datado do código e programa proposto de melhorias, com foco escolhido em
  layout, Pixel e uma unidade piloto; dependências, critérios de saída,
  métricas e gates antes da expansão e da monetização.
- [Reavaliação da trilha de 2026-10-16](trilha/avaliacoes/2026-10-16-reavaliacao-da-trilha.md)
  — crítica com dois avaliadores isolados depois do pacote de confiança (22/40
  em Nielsen), com a comparação de mercado e os problemas priorizados.
- [Plano de melhoria da trilha](trilha/plano/2026-10-16-plano-de-melhoria-da-trilha.md)
  — três horizontes escolhidos pelo dono em 2026-10-16, com o
  [pacote P1 tarefa a tarefa](trilha/plano/2026-10-16-licao-legada-honesta.md).
- [Continuidade da trilha para outra IA](trilha/PROMPT-PARA-IAS.md) — passagem
  de 2026-10-17, após pedido de parar: decisões, evidências G0–G4, árvore suja,
  limites e pendências; estado vivo permanece em STATUS/FILA.
- [`trilha/`](trilha/README.md) — **ponto de entrada da melhoria da trilha**:
  pesquisas, avaliações, plano e um prompt de contexto para outras IAs. As
  pesquisas de 2026-10-16 que embasam o planejamento
  da trilha: o
  [benchmark de trilhas gamificadas e de educação em radiologia](trilha/pesquisas/2026-10-16-benchmark-trilhas-gamificadas.md)
  e as
  [práticas de desenvolvimento com agentes](trilha/pesquisas/2026-10-16-praticas-desenvolvimento-com-agentes.md),
  com MCPs, skills, plugins e fluxos. Cada uma traz grau de evidência e o que a
  sessão conferiu.

### 1.6 — oito frentes (2026-11-13 a 2026-11-16)

Estado e pendências no [`STATUS.md`](STATUS.md). Como a atualização foi
conduzida: [ADR da delegação e do merge](adr/ADR-2026-11-13-delegacao-da-atualizacao-1-6.md).

| Frente | Decisão | Plano | Evidência | Roteiro do dono |
| --- | --- | --- | --- | --- |
| F1, trilha ampliada | na ADR da delegação, item 4 | [plano](plans/2026-11-13-rtg-2026-expansao-pela-ementa.md) | [`evidence/2026-11-13-rtg-2026-expansao/`](evidence/2026-11-13-rtg-2026-expansao/) | |
| F2, formatos de interação | [ADR](adr/ADR-2026-11-13-familias-de-interacao-da-1-6.md) | | [`evidence/2026-11-13-f2-formatos/`](evidence/2026-11-13-f2-formatos/README.md) | |
| F3, sons e microinterações | [ADR](adr/ADR-2026-11-15-retorno-rico-da-aula.md) | [plano](plans/2026-11-15-f3-sons-e-microinteracoes.md) | [`evidence/2026-11-15-f3-sons/`](evidence/2026-11-15-f3-sons/) | |
| F4, liga semanal | [ADR](adr/ADR-2026-11-13-liga-semanal-no-game-center.md) | | [`evidence/2026-11-13-f4-liga-semanal.md`](evidence/2026-11-13-f4-liga-semanal.md) | [runbook](runbooks/2026-11-13-liga-game-center.md) |
| F5, widgets do iOS | [ADR](adr/ADR-2026-11-15-widgets-ios.md) | [plano](plans/2026-11-15-f5-widgets.md) | [`evidence/2026-11-15-f5-widgets/`](evidence/2026-11-15-f5-widgets/README.md) | [runbook](runbooks/2026-11-15-widgets-ios.md) |
| F6, lembrete e decorações | [ADR](adr/ADR-2026-11-15-notificacoes-personalizadas-e-decoracoes.md) | [plano](plans/2026-11-15-f6-notificacoes-e-decoracoes.md) | [`evidence/2026-11-15-f6-notificacoes-decoracoes/`](evidence/2026-11-15-f6-notificacoes-decoracoes/README.md) | |
| F7, personagens | [bíblia de personagens](design/2026-11-13-biblia-de-personagens.md) e [candidatos](design/2026-11-13-candidatos-de-personagens.md) | | [`evidence/2026-11-13-f7-personagens/`](evidence/2026-11-13-f7-personagens/) | |
| F8, convites de assinatura | [ADR](adr/ADR-2026-11-15-convites-de-assinatura.md) | [plano](plans/2026-11-15-f8-conversao.md) | [`evidence/2026-11-15-f8-conversao/`](evidence/2026-11-15-f8-conversao/README.md) | |

### 1.6 — refinamento visual e envio às lojas (2026-11-16 a 2026-11-18)

| O quê | Onde |
| --- | --- |
| Desenho aprovado do refinamento | [spec](superpowers/specs/2026-11-16-refinamento-visual-1-6-design.md) |
| Plano de 11 tarefas | [plano](plans/2026-11-16-refinamento-visual-1-6.md) |
| Evidência, capturas e o que não foi provado | [`evidence/2026-11-refinamento/`](evidence/2026-11-refinamento/README.md) |
| Decisões do dono e do envio | [ADR](adr/ADR-2026-11-18-envio-da-1-6-e-decisoes-do-refinamento.md) |
| O que estava pronto e o que faltava em cada loja | [preparo do envio](store/2026-11-17-preparo-envio-1-6.md) |
| Textos colados na ficha | [textos da loja](store/textos-loja-pt-BR.md) |
| Capturas da loja e como foram feitas | [assets de loja](store/ASSETS_DE_LOJA.md) |

### Revisão das animações no padrão Blender (2026-12-24 e 25)

Estado no [`STATUS.md`](STATUS.md). Na `main` desde 2026-12-25, pela PR #197.

| O quê | Onde |
| --- | --- |
| Avaliação de 192 itens, o que foi refeito e as decisões que ficaram com o dono | [`evidence/2026-12-24-revisao-blender/`](evidence/2026-12-24-revisao-blender/README.md) |
| Como se faz uma cena e uma leva de cenas | [`scripts/content/animacoes/README.md`](../scripts/content/animacoes/README.md) |
| O que continua aberto | [`FILA.md`](FILA.md), item 9 |

A política de privacidade ganhou a seção do Game Center e foi publicada em
2026-11-16: [`legal/politica-de-privacidade.md`](legal/politica-de-privacidade.md)
e [`legal/PROMPT_PUBLICACAO_PAGINAS.md`](legal/PROMPT_PUBLICACAO_PAGINAS.md).

### 1.4 — fluxo do usuário, vidas, assinatura e backup (desenhada em 2026-09-14)

- decisão: [ADR 2026-09-14](adr/ADR-2026-09-14-1-4-freemium-por-vidas-storekit-e-icloud.md);
- spec aprovada: [`superpowers/specs/2026-09-14-radiant-1-4-fluxo-do-usuario-design.md`](superpowers/specs/2026-09-14-radiant-1-4-fluxo-do-usuario-design.md);
- plano: [`superpowers/plans/2026-09-14-radiant-1-4-fluxo-do-usuario-plan.md`](superpowers/plans/2026-09-14-radiant-1-4-fluxo-do-usuario-plan.md);
- prompt para a IA executora: [`superpowers/handoffs/2026-09-14-radiant-1-4-prompt-de-continuidade.md`](superpowers/handoffs/2026-09-14-radiant-1-4-prompt-de-continuidade.md);
- prompt 2 (pós-Task 7): [`superpowers/handoffs/2026-09-14-radiant-1-4-prompt-de-continuidade-2.md`](superpowers/handoffs/2026-09-14-radiant-1-4-prompt-de-continuidade-2.md);
- prompt pós-sessão de 2026-09-22: [`superpowers/handoffs/2026-09-22-radiant-prompt-de-continuidade.md`](superpowers/handoffs/2026-09-22-radiant-prompt-de-continuidade.md) — as duas frentes abertas naquela data (Task 8 e L2 do currículo V3) e as decisões do dono;
- prompt da Task 8, fatia 2 (2026-09-23, **executado** na mesma data): [`superpowers/handoffs/2026-09-23-radiant-1-4-storekit-prompt-de-continuidade.md`](superpowers/handoffs/2026-09-23-radiant-1-4-storekit-prompt-de-continuidade.md);
- prompt pós-sessão de 2026-09-23 (manhã; **executado** na mesma data): [`superpowers/handoffs/2026-09-23-radiant-prompt-de-continuidade.md`](superpowers/handoffs/2026-09-23-radiant-prompt-de-continuidade.md);
- prompt pós-sessão da tarde de 2026-09-23 (**substituído** em 2026-09-24): [`superpowers/handoffs/2026-09-23-radiant-prompt-de-continuidade-2.md`](superpowers/handoffs/2026-09-23-radiant-prompt-de-continuidade-2.md);
- **prompt histórico (2026-09-24):** [`superpowers/handoffs/2026-09-24-radiant-prompt-de-continuidade.md`](superpowers/handoffs/2026-09-24-radiant-prompt-de-continuidade.md) — o que a sessão de 2026-09-23/24 entregou, as frentes do agente (E2E no simulador iOS 26.5, gate H4, pesquisa do iOS 27, aprovação do piloto) e o que é do dono;
- relatório da sessão de 2026-09-23: [`superpowers/handoffs/2026-09-23-radiant-relatorio-da-sessao.md`](superpowers/handoffs/2026-09-23-radiant-relatorio-da-sessao.md);
- relatório da sessão da tarde de 2026-09-23 (vidas do assinante, PRs #15–#20): [`superpowers/handoffs/2026-09-23-radiant-relatorio-da-sessao-2.md`](superpowers/handoffs/2026-09-23-radiant-relatorio-da-sessao-2.md);
- decisões de 2026-09-15 e 2026-09-23: [produtos StoreKit](adr/ADR-2026-09-15-radiant-ilimitado-storekit-products.md), [StoreKit por módulo local](adr/ADR-2026-09-23-storekit-modulo-expo-local.md), [decisões do dono — I2, C6, kill switches, flags de analytics, Ask to Buy](adr/ADR-2026-09-23-decisoes-l2-l1-kill-switches.md);
- relatório da fatia 2 (StoreKit): [`superpowers/handoffs/2026-09-23-radiant-1-4-storekit-fatia-2-relatorio.md`](superpowers/handoffs/2026-09-23-radiant-1-4-storekit-fatia-2-relatorio.md), com os vermelhos das três entregas do dia ao lado (`*-vermelhos.md`);
- relatório de execução (Tasks 1–7; Task 8 bloqueada por gates do dono):
  [`superpowers/handoffs/2026-09-14-radiant-1-4-relatorio-execucao.md`](superpowers/handoffs/2026-09-14-radiant-1-4-relatorio-execucao.md);
- lançamento da 1.3.1 (rejeição, resposta e aprovação):
  [`release/APP_REVIEW_REPLY_1.3.1.md`](release/APP_REVIEW_REPLY_1.3.1.md);
- **checklist de declarações à loja da 1.4:**
  [`release/CHECKLIST_DECLARACOES_1.4.md`](release/CHECKLIST_DECLARACOES_1.4.md)
  — confere cada declaração da §9 da spec contra o código e traz o comando que
  remede a afirmação de privacidade. O histórico de execução de build, sandbox e aprovação está no
  [status canônico](STATUS.md); as pendências de 2026-09-23 não devem ser
  reapresentadas como estado atual.
- [`archive/`](archive/) — os 21 status datados, de 2026-04-05 a 2026-08-15,
  mantidos porque ADRs e planos os citam como evidência
- [`plans/2026-08-01-radiant-roadmap-mestre.md`](plans/2026-08-01-radiant-roadmap-mestre.md)
  — ordem e dependência entre as três frentes
- [`plans/2026-07-27-radiant-launch-roadmap.md`](plans/2026-07-27-radiant-launch-roadmap.md)
  — execução da frente de lançamento

### Planejamento de conteúdo — reinício de 02/11/2026

- entrada curricular única: [Planejamento de conteúdo](plans/2026-11-02-planejamento-conteudo-radiant.md);
- fontes, ementas e benchmarks: [pesquisa de apoio](research/2026-11-02-pesquisa-conteudo-radiant.md);
- decisão de escopo: [ADR do reinício](adr/ADR-2026-11-02-reinicio-conteudo-e-foco-tecnologo.md);
- prova da retirada: [auditoria](evidence/2026-11-02-retirada-conteudo-radiant.md);
- contrato técnico preservado: [pipeline editorial](CONTENT_PIPELINE.md).

A spec curricular V3, fichas L1/L2, runbook do Arco 1, atlas e amostras anteriores
foram retirados. Relatórios e ADRs antigos registram história; não são a sequência
vigente. Os motores dos protótipos permanecem reutilizáveis, sem suas aulas.

A engenharia educacional abaixo permanece referência de contratos existentes;
não é autorização para reaproveitar automaticamente conteúdo ou domínio do
currículo anterior. O acompanhamento operacional do V3 é pelo Trello, conforme
o status, sem novas ações no Todoist.

### Sistema educacional por competências

- decisão: [`adr/ADR-2026-07-31-aprendizagem-por-competencias.md`](adr/ADR-2026-07-31-aprendizagem-por-competencias.md)
- spec: [`superpowers/specs/2026-07-31-sistema-aprendizagem-competencias-design.md`](superpowers/specs/2026-07-31-sistema-aprendizagem-competencias-design.md)
- execução: [`superpowers/plans/2026-07-31-sistema-aprendizagem-competencias.md`](superpowers/plans/2026-07-31-sistema-aprendizagem-competencias.md)
- emenda da Task 11 (algoritmo do agendador):
  [spec](superpowers/specs/2026-08-08-agendador-por-competencia-design.md) ·
  [execução](superpowers/plans/2026-08-08-agendador-por-competencia.md)
- kernel de checkpoints e loops do aluno:
  [spec](superpowers/specs/2026-08-09-checkpoints-e-loops-do-aluno-design.md) ·
  [execução](superpowers/plans/2026-08-09-checkpoints-e-loops-do-aluno.md) ·
  [ADR](adr/ADR-2026-08-09-kernel-de-checkpoints-e-loops-do-aluno.md) ·
  [privacidade](STUDENT_CHECKPOINT_PRIVACY_CONTRACT.md) ·
  [rollout/rollback](runbooks/student-checkpoint-rollout-rollback.md)

O estado de 2026-08-13 é: Tasks **1–11 concluídas**; H3 foi encerrada por
aceitação do dono, preservando a coorte `first_frame` histórica como
`inconclusive`. H4 foi integrada à `main` pelo PR #3 com `ProductionBatchV1`, 12
atividades v2 nativas, checkpoint 2×5/80%, reforço e painel editorial. Produção
segue `off`; o gate restante é percorrer aprovação, reforço, retomada sem
respostas e acessibilidade em aparelho. Sync remoto permanece uma trilha H6
separada; nenhum OTA ou novo binário foi autorizado. A autoridade é o status
canônico; esta linha é conveniência e decai.

A Task 11 fechou **fora de ordem** porque o agendador que ela entrega não depende
de conteúdo v2: ele entra desligado. H4 agora fornece conteúdo curricular v2,
mas a leitura continua `off` pelo limite explícito de rollout e só acende após
os gates do kernel.

O primeiro hardening pós-entrega também fechou em 2026-08-09:
`CompetencyReviewService` passou a rejeitar números não finitos nos quatro
campos numéricos do cartão e a quarentenar o store. A guarda de ativação e a
varredura do padrão `jest.spyOn` sobre mocks oficiais também fecharam em
2026-08-09; o agendador continua inerte até conteúdo curricular v2.

### Primeira vitória

- decisão e desenho:
  [`superpowers/specs/2026-08-09-primeira-vitoria-design.md`](superpowers/specs/2026-08-09-primeira-vitoria-design.md)
- execução:
  [`plans/2026-08-09-primeira-vitoria.md`](plans/2026-08-09-primeira-vitoria.md)
- resultado: **Começar** abre o próximo nó elegível; **Pular apresentação** abre
  a Home; o flow focado passou no iOS e no Android em 2026-08-09.

### Conta, premium e monetização

- decisão de posicionamento: [`adr/ADR-2026-07-31-conta-e-premium.md`](adr/ADR-2026-07-31-conta-e-premium.md)
  — a v1.3 lança sem conta
- decisão de modelo: [`adr/ADR-2026-08-01-modelo-de-entitlement-premium.md`](adr/ADR-2026-08-01-modelo-de-entitlement-premium.md)
  — conta própria + billing, com a ordem obrigatória da v1.4
- execução: **ainda não existe plano**; a ordem está na frente 3 do
  [roadmap mestre](plans/2026-08-01-radiant-roadmap-mestre.md)

### Links legais no app

- spec: [`superpowers/specs/2026-08-01-links-legais-no-app-design.md`](superpowers/specs/2026-08-01-links-legais-no-app-design.md)
- execução: [`plans/2026-08-01-links-legais-no-app.md`](plans/2026-08-01-links-legais-no-app.md)

### Lojas e beta

- checklist: [`release/CHECKLIST_RELEASE_V1.3.md`](release/CHECKLIST_RELEASE_V1.3.md)
- Play Console: [`store/RUNBOOK_PLAY_CONSOLE.md`](store/RUNBOOK_PLAY_CONSOLE.md)
- abertura em outros países: [`store/ROTEIRO_ABERTURA_PAISES.md`](store/ROTEIRO_ABERTURA_PAISES.md)
- EAS: [`store/EAS_SUBMIT_SETUP.md`](store/EAS_SUBMIT_SETUP.md)
- convites: [`store/TESTER_INVITE_KIT.md`](store/TESTER_INVITE_KIT.md)
- dados e classificação: [`store/DATA_SAFETY_E_CLASSIFICACAO.md`](store/DATA_SAFETY_E_CLASSIFICACAO.md)

### Specs vigentes

- [`specs/quiz.spec.md`](specs/quiz.spec.md)
- [`specs/spaced-repetition.spec.md`](specs/spaced-repetition.spec.md)
- [`specs/gamification.spec.md`](specs/gamification.spec.md)
- [`specs/annotation.spec.md`](specs/annotation.spec.md)

## Histórico

`archive/EXECUTION_STATUS_*.md` são snapshots substituídos. O que sai dos
documentos vivos vai, sem edição, para dois arquivos acumulativos:
[`archive/STATUS_historico.md`](archive/STATUS_historico.md), com o que o
`STATUS.md` deixou de afirmar, e [`archive/FILA_concluidos.md`](archive/FILA_concluidos.md),
com os itens que saíram da fila. `STATUS.md` e `FILA.md` guardam só o presente
e o que está aberto — a regra está no topo de cada um. Planos
datados continuam úteis para proveniência, mas seu cabeçalho e seu status devem
deixar claro quando foram concluídos, substituídos ou parcialmente executados.

## Gates documentais e editoriais

```bash
node --test scripts/qa/docs-contract.test.mjs
node scripts/qa/docs-contract.mjs
node scripts/content/validate-foundation.mjs
node scripts/content/validate-media-manifest.mjs
```

O baseline integral é `loop validate` no run de escrita correspondente.
