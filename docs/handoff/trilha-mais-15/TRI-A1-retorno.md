# TRI-A1 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — a amostra espera o aceite do dono na porta P1, e o leitor de tela não foi ouvido.
- **Branch e PR:** `trilha/a1-explainer`, PR em rascunho com base em `trilha/plano-mais-15` (número na resposta ao controlador)
- **Run do Loop:** `run-1798044857560-212c94c7` (estado final na resposta). Um run anterior, `run-1798043221703-438c1595`, foi fechado sem validar, porque o conserto do motor pediu um arquivo fora da lista dele.

## Feito

- Tipo `explainer`: de 3 a 6 passos sobre um diagrama do registro, um movimento por
  passo, legenda e descrição por passo, avançar, voltar, repetir e uma pergunta que
  aparece no último passo. Entrou em todos os lugares que um tipo atravessa: contrato do
  app, tela, retorno, contrato do lote, gerador, sobreposição de idioma, paridade,
  verificador, inventário e roteiro Maestro.
- Acessibilidade: a figura é lida pela descrição do passo, e o passo novo é anunciado.
  Com "reduzir movimento" cada passo é um quadro parado.
- Uma amostra, a lei do inverso do quadrado, em `pt-BR` e `en-US`, fora da trilha.
- Dois defeitos do motor de diagramas corrigidos (ver "Problemas encontrados").
- Seção `explainer` no guia de autoria.
- Proposta do `es`, sem implementação.

## Arquivos alterados

- **Motor:** `radiant-app/src/ui/motion.ts`, `ui/diagrams/` (`DiagramView`,
  `diagramMotion`, `diagramRegistry`, `explainerSteps`, `specs/inverso-do-quadrado-passos`).
- **Tela e contrato:** `types/learningActivity.ts`, `features/lesson-flow/`
  (`ExplainerStepRenderer`, registro, respostas, retorno, tela),
  `features/student-checkpoints/` (contrato amplo, fábrica, sobreposição), `localization/`.
- **Scripts:** `rtg-lesson-lint`, `rtg-parity`, `rtg-inventory`, `generate-rtg-maestro` e a
  fixture `unidade-formatos.json`.
- Nenhum arquivo de `content-manifest/` e nenhum lote gerado mudou.

## Documentação atualizada

- `docs/content/2026-11-05-guia-de-autoria-rtg-2026.md`
- `docs/content/trilha-mais-15/proposta-locale-es.md`
- `docs/evidence/2026-12-23-trilha-mais-15/tri-a1-explainer.md`, `tri-a1-vermelho.txt` e
  `tri-a1-capturas/` (13 imagens)

## Verificação (comando e resultado, com números)

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 307 suítes e 4.760 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- Testes de conteúdo e QA: só `register-source` falha, por falta do livro local na worktree.
- 48 injeções de defeito, todas reprovadas pelo teste que nomeia o defeito.
- Capturas no simulador, iOS 26.5, nos dois idiomas, com e sem movimento.

## Problemas encontrados

1. **Giro e escala dos diagramas saíam do lugar no aparelho.** O React Native não lê
   porcentagem fracionada em `transformOrigin` escrito como texto. Corrigido. Nenhuma aula
   publicada usa os diagramas atingidos.
2. **Camada invisível aparecia no quadro parado no iOS.** Corrigido. Deve ter afetado a
   figura `grandezas-de-dose` (M21, publicada) para quem usa "reduzir movimento"; isso foi
   deduzido do código, e não visto.
3. **Não corrigido:** `correctAnswerText`, em `LessonFlowScreen.tsx`, escreve `certo`,
   `errado`, `verdadeiro` e `falso` em português também para quem usa o app em inglês.
4. **Não corrigido:** no Storybook deste dev client, as histórias que usam
   `safe-area-context` (`AnswerFeedbackSheet`, `SummaryHero`) não carregam. A causa não foi
   investigada.

## Desvios do pedido e por quê

- `useLoopProgress` não move os passos: ele só faz laço, e o passo anda uma vez e para.
  Entrou `useStepProgress`, ao lado dele, com as mesmas regras de movimento reduzido.
- Diagrama novo em vez do `inverso-do-quadrado` que existia: aquele move duas camadas ao
  mesmo tempo, o que a regra "um movimento por passo" recusa.
- Os dois consertos do motor não estavam no pedido. Sem eles a amostra não aparecia.

## Não feito ou não verificado

- VoiceOver e TalkBack ouvidos por uma pessoa; aparelho físico; Android; tela pequena;
  texto ampliado.
- O `explainer` dentro da tela da aula no simulador: as capturas são do Storybook, e a tela
  da aula tem só teste de componente.
- Na largura da captura, "1 m" quebra de linha entre o número e a unidade.

## Decisões que esperam o dono

1. Aceite da amostra (porta P1): desenho, ritmo (1,4 s por passo) e pergunta.
2. Nome do app em espanhol, separador decimal e páginas legais em espanhol, na proposta.

## O que a próxima task precisa saber

- O número de passos é fixado pelo diagrama: ele divide o relógio em partes iguais, uma
  camada `once` por parte (`range`). Roteiro de 5 passos pede diagrama de 5 movimentos.
- Teste verde não prova figura em movimento. Os dois defeitos acima passaram por toda a
  suíte; todo `explainer` novo precisa ser visto no simulador, com e sem movimento.
- A faixa B usa a seção `explainer` do guia; as chaves são `diagramId`, `steps`, `question`
  e `options`, sem `feedbackCorrect`.
