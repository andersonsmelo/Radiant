# EUA-A4b — retorno

- **Estado:** PARCIAL
- **Pode prosseguir?** COM RESSALVAS — o caderno e as capturas já podem ir ao dono e ao tecnólogo. A prova visual da P2 ainda tem uma frase em português no resultado em inglês.
- **Branch e PR:** `eua/a4-conteudo-por-idioma`, [PR #108](https://github.com/andersonsmelo/Radiant/pull/108), base `eua/a3-interface-en-us`.
- **Run do Loop:** `run-1795989580000-2e71afbd`, fechado (`RUN_CLOSED`). Sessão do cérebro `brain-session-1795989548355-bf4c5a29`, fechada.

## Feito

- Gerei o caderno bilíngue da M01 a partir dos JSON de `pt-BR` e `en-US`, com uma tabela para cada uma das seis aulas. Cada tabela segue abertura, conceito, exercícios e fechamento, e termina com os itens de checkpoint e recuperação daquela aula.
- Executei o smoke da trilha e a aula S-US.01 em pt-BR com `radiantLocale: 'pt-BR'`.
- Concluí a M01.01 em inglês com 5 de 5 acertos e gravei trilha, aula, quiz, resultado e revisão. Relancei o mesmo app em português, sem limpar os dados, e registrei a medalha dourada com três estrelas e o avanço de `1 de 13` na unidade.

## Arquivos alterados

- `scripts/content/generate-m01-review-notebook.mjs`
- `radiant-app/.maestro/eua-a4-m01-en-us.yaml`
- `docs/evidence/2026-11-29-lancamento-eua/a4/README.md` e `m01-lado-a-lado.md`
- Seis PNGs na mesma pasta, `m01-trilha`, `m01-aula`, `m01-quiz`, `m01-resultado`, `m01-revisao` e `m01-progresso-pt-br`
- `docs/handoff/lancamento-eua/EUA-A4b-retorno.md`

## Documentação atualizada

- A evidência registra os comandos e as condições da execução nativa. O caderno reúne as duas versões dos textos em seis tabelas. [Evidência da EUA-A4b](https://github.com/andersonsmelo/Radiant/tree/eua/a4-conteudo-por-idioma/docs/evidence/2026-11-29-lancamento-eua/a4).

## Verificação (comando e resultado, com números)

- `df -h . /tmp` imediatamente antes de subir o simulador → 108 GiB livres.
- `node scripts/content/generate-m01-review-notebook.mjs --check` → 6 aulas, 630 linhas bilíngues.
- `node --test radiant-app/scripts/maestro-contract.test.mjs` → 14/14 passaram.
- Maestro no iPhone 17 Pro / iOS 26.5, com o binário Debug 1.7.0 (3) e o JavaScript de `df5d0e4f` servido pelo Metro. Smoke e `rtg-2026/s-us-aula-01.yaml` passaram em pt-BR. O segundo executou a aula inteira e chegou ao resumo em 64 s.
- `maestro --device "$SIM" test radiant-app/.maestro/eua-a4-m01-en-us.yaml` → passou com cinco capturas de 1.206 × 2.622 px. A inspeção visual e o OCR confirmaram a frase em pt-BR em uma captura, a do resultado.
- Após o roteiro inglês, o relançamento com `radiantLocale: 'pt-BR'` e `clearState: false` passou. O Maestro encontrou `O trabalho do tecnólogo. Concluído.` e gravou a sexta captura.
- `loop validate --run run-1795989580000-2e71afbd` → `VALIDATION_PASSED`, 15/15 no terceiro ciclo. `app-quality` concluiu em 173,1 s e `app-test` em 164,5 s.
- Os dois simuladores da sessão e o Metro foram encerrados. O checkout principal voltou a `claude/lancamento-eua`.

## Problemas encontrados

- O simulador recém-criado perdeu `com.apple.CoreSimulator.host_support` durante a primeira tentativa do smoke, na limpeza de estado pelo Maestro.
- O dev client atrasou a abertura e por vezes cobriu a apresentação inicial com seu menu. A execução aprovada usou conexão direta com o Metro, `EXPO_NO_METRO_LAZY=1` e uma espera que cobre essa sobreposição.
- A primeira passagem completa da aula em inglês abriu a revisão, que exibiu `Content Updated`. O roteiro passou a reconhecer esse estado pelo ID `content-updated-screen`, além do cabeçalho normal `review-title`.
- No resultado em inglês, a frase “Perfeito. Nenhum erro nesta lição.” vem de `pickSummaryPhrase`, em `radiant-app/src/features/quiz/constants/lessonSummaryPhrases.ts`. As 12 frases dessa tabela estão em português. A captura original registra o defeito.
- A atividade paralela no Mac coincidiu com timeouts de `app-quality` e `app-test` no primeiro ciclo do Loop (13/15). No segundo, `app-quality` passou e só `app-test` excedeu o prazo (14/15).

## Desvios do pedido e por quê

- Executei os dois roteiros em português por cópias temporárias com os ajustes de partida do dev client. O smoke recebeu `radiantLocale: 'pt-BR'`, que já existia no da S-US. Os passos de produto e suas asserções foram os originais.
- A regra de nenhuma mudança de texto impediu a correção das frases do resumo. Mantive o texto do app e as duas fontes da M01.

## Não feito ou não verificado

- Revisão clínica e editorial pelo tecnólogo dos EUA e aceite da P2 pelo dono.
- Sessão ativa de revisão espaçada. A rota `/review` apresentou o estado real sem itens disponíveis, sem avançar o relógio nem inserir dados.

## Decisões que esperam o dono

Autorizar a localização das frases do resumo ou encaminhar a correção à EUA-A9 antes de aceitar a prova visual da P2.

Sugestões para o tecnólogo e o dono avaliarem. Os JSON de origem preservam a redação atual.

| Aula e campo | Redação atual | Alternativa em inglês americano |
| --- | --- | --- |
| M01.01, título do fechamento | Knowing what is yours | Knowing your role |
| M01.01, fala final de Caio | When in doubt, nobody here minds being called in. What hurts is finding out later. | If you're unsure, ask. We'd rather hear from you now than find out something went wrong later. |
| M01.01, feedback do exercício 5 | You acknowledged the request and explained the path to the results without interpreting the image. | You acknowledged the request and explained how to get the results without interpreting the image. |
| M01.02, fala final | Good questions mean you never have to guess. In the next lesson, care continues with your hands. | When you ask clearly, you don't have to guess. Next, we'll look at hand hygiene. |
| M01.03, título do fechamento | Hands and surfaces in the script | Hand hygiene and surface cleaning |
| M01.03, fala final | A delayed schedule we can make up. An open path for germs, we cannot. | We can catch up when we're behind. We can't undo exposing someone to germs. |
| M01.04, feedback do caso sobre implante | His statement contradicts the form. With that discrepancy open, nobody enters the MRI room. | What he told you doesn't match the form. No one enters the MRI room until the team resolves the discrepancy. |
| M01.05, fala final | Got it. About Mr. Jorge, I speak with the team, in the room, and only what the task needs. | Got it. I'll talk about Mr. Jorge with the care team in private and share only what they need to know. |
| M01.06, título do fechamento | The workflow is yours | Putting the workflow into practice |

## O que a próxima task precisa saber

- Use `m01-lado-a-lado.md` para a leitura editorial da P2. Os pares de associação aparecem juntos, e pistas e feedbacks ficam com seus exercícios.
- As etapas usam os mesmos IDs nas duas versões. Preserve essa paridade ao revisar a tradução ou regenerar o caderno.
- Depois de localizar as frases do resumo, repita o roteiro inglês e substitua a captura do resultado por uma nova execução.
