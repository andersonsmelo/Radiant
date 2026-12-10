# EUA-A9 — QA do app em inglês no simulador

Medido em 2026-12-04, no iPhone 17 Pro simulado (`DE34A492-AF6F-4197-B032-C0160DBAD345`), iOS 26.5, com o binário Debug local 1.7.0 (3) e o JavaScript desta branch servido pelo Metro. Maestro 2.7.0, Node 20.20.2. O idioma foi fixado pelo argumento `radiantLocale`, sem mudar o idioma do simulador. O Metro subiu por Bash com `EXPO_NO_TYPESCRIPT_SETUP=1`, `EXPO_NO_METRO_LAZY=1` e `EXPO_NO_DOTENV=1`; a rodada final usou também `EXPO_PUBLIC_ENABLE_LEAGUE=true`, que é o valor do perfil de produção em `radiant-app/eas.json`.

## O que foi percorrido

Os roteiros ficam em `radiant-app/.maestro/eua-a9/` e são gerados por `node scripts/qa/eua-a9-flows.mjs` a partir das aulas em inglês. O gerador reaproveita o gerador dos roteiros em português e troca cada texto de interface pelo par do catálogo.

| Roteiro | Cobre | Resultado |
| --- | --- | --- |
| `telas.yaml` | Primeira abertura, aula `m01-01` inteira, trilha, avaliação, resultado, revisão, missões, perfil, ajustes, créditos de imagens, licenças de fontes e tela de planos | passou |
| `liga.yaml` | Liga semanal | passou |
| `m01-01.yaml` | Escolha, classificação, certo ou errado, caso | passou |
| `m17-05.yaml` | Rótulo em figura, blitz, conversa, múltipla seleção | passou |
| `m23-04.yaml` | Bancada de exposição, lacunas | passou |
| `m26-04.yaml` | Laboratório de parâmetro, caça ao risco | passou |
| `m28-06.yaml` | Comparação e região em tomografia real, ordenação | passou |
| `s-od-01.yaml` | Especialidade (odontológica): associação, lacunas, caso | passou |
| `progresso-pt-br.yaml` | Relança em pt-BR sem limpar, depois da aula feita em inglês | passou |
| `progresso-en-us.yaml` | Relança em inglês sem limpar, depois da aula feita em português | passou |
| `a11y-m28-06.yaml` | Para na comparação com imagem real, para a leitura da árvore | passou |

As seis aulas cobrem as 16 famílias de interação que existem nas 40 unidades. Na rodada final, depois das correções, os nove primeiros roteiros da tabela passaram na primeira tentativa.

## Capturas

Cada prancha junta as telas de um roteiro, na ordem em que apareceram. Nas aulas, cada interação tem três telas: o passo, a resposta marcada e o retorno.

| Prancha | Telas |
| --- | --- |
| [Abertura, avaliação e revisão](telas-1-abertura-avaliacao-revisao.jpg) | Primeira abertura, trilha depois da aula, início da avaliação, questão, resultado, revisão |
| [Trilha, missões, perfil, liga e ajustes](telas-2-trilha-missoes-perfil-liga-ajustes.jpg) | Trilha com progresso, missões do dia, perfil, liga, ajustes (duas telas) |
| [Créditos, licenças e planos](telas-3-creditos-licencas-planos.jpg) | Fim dos ajustes, créditos de imagens, licenças de fontes, tela de planos |
| [Aula m01-01](aula-m01-01.jpg) | 19 telas, até o resultado |
| [Aula m17-05](aula-m17-05.jpg) | 19 telas |
| [Aula m23-04](aula-m23-04.jpg) | 19 telas, com a bancada |
| [Aula m26-04](aula-m26-04.jpg) | 19 telas, com o laboratório e um retorno de erro |
| [Aula m28-06](aula-m28-06.jpg) | 15 telas, com tomografia real |
| [Aula s-od-01](aula-s-od-01.jpg) | 17 telas |
| [Troca de idioma](progresso-troca-de-idioma.jpg) | A aula concluída em inglês vista em português, e a concluída em português vista em inglês |

## Como as telas foram conferidas

1. **Texto em português, chave crua e formato brasileiro.** Um OCR (Vision do macOS) leu as 147 capturas da rodada final. Toda palavra lida foi comparada com o catálogo em inglês e com o texto das 40 unidades em inglês. Sobraram 13 palavras, todas erro de leitura do OCR ou texto da licença da fonte; nenhuma em português. Não apareceu chave crua, número com vírgula decimal nem data no formato brasileiro.
2. **Texto cortado e botão estourado.** Vi as dez pranchas. Não achei texto cortado nem rótulo fora do botão.
3. **Plural.** `1 of 2`, `7 of 10`, `1 day`, `Lost 1 heart`, `1 of 6`, `0 of 3 complete` e `5 of 5 correct` saem certos.

A primeira busca, por acentos e por uma lista de palavras, deixou passar o selo "3 seguidas". A comparação com o catálogo é a que vale.

## Troca de idioma com progresso

- Aula `m01-01` concluída em inglês; o app relançado em pt-BR sem limpar os dados mostra `O trabalho do tecnólogo. Concluído.`
- Aula `m01-01` concluída em português (instalação limpa); o app relançado em inglês mostra `The Technologist's Role. Completed.`

## Português não quebrou

Os dois roteiros existentes rodaram em pt-BR por cópias temporárias, que só acrescentam a partida do dev client (`--initialUrl` e a espera pelo menu dele). Os passos e as asserções são os originais.

| Roteiro | Resultado | Tempo |
| --- | --- | ---: |
| `boot-to-home.yaml` | passou | 116 s |
| `rtg-2026/s-us-aula-01.yaml` | passou, até "A lição foi concluída" | 145 s |

O roteiro gerado em português para a `m01` (`m01-aula-01.yaml`, não versionado) também passou, em 157 s.

## Leitor de tela

Lido da árvore de acessibilidade com `maestro hierarchy`, sem áudio. Os quatro arquivos trazem o texto de cada elemento, na ordem da tela.

| Tela | Arquivo | O que mostra |
| --- | --- | --- |
| Trilha | [a11y-trilha.txt](a11y-trilha.txt) | `Level 1, First Steps. 0 of 20 XP toward the next level.`, `Daily Missions. 0 of 3 complete. View.`, `Assessment 1 of 6. Locked.` |
| Aula com imagem real | [a11y-aula-m28-06-comparacao.txt](a11y-aula-m28-06-comparacao.txt) | O texto alternativo das duas tomografias em inglês |
| Créditos de imagens | [a11y-creditos.txt](a11y-creditos.txt) | `Open source page for radiograph 1`, `Open license for radiograph 1` |
| Abertura de aula | [a11y-aula-m01-02-abertura.txt](a11y-aula-m01-02-abertura.txt) | `Close quiz`, `Lesson topic medal`, a fala com o nome de quem fala |

As leituras foram feitas antes das correções de texto abaixo. Nenhum dos textos corrigidos aparece nessas quatro telas.

## Tela de planos

Aberta pelo Maestro, a tela mostra em inglês o estado de loja indisponível (`The store isn't responding right now`) e a lista do que a assinatura inclui. Os produtos e os preços não aparecem, porque o StoreKit local só entra quando o app é lançado pelo Xcode.

Não lancei pelo Xcode, porque a configuração local não serve à pergunta: `radiant-app/ios/RadiantIlimitado.storekit` tem loja `BRA`, idioma `pt_BR`, nomes de produto só em português e preços de 19,90 e 149,90. Ela mostraria reais e nomes em português, e não o preço em dólar. Nenhuma conta foi aberta, nada foi comprado e nenhum console foi tocado.

## Defeitos

### Corrigidos nesta task

Eram texto de interface em português fora do catálogo, em arquivos que a guarda de textos não olhava. Foram para o catálogo nos dois idiomas, e a guarda passou a cobrir os quatro arquivos.

| Defeito | Onde aparecia | Arquivo |
| --- | --- | --- |
| "Faltou marcar: …" e "Marcou a mais: …" no retorno de múltipla seleção e de caça ao risco. No mesmo arquivo, três frases que não cheguei a ver na tela: a contagem do blitz, o turno da conversa e o ponto do rótulo | `m17-05` e `m26-04` | `features/lesson-flow/services/feedbackFor.ts` |
| Selo "3 seguidas" e "5 seguidas" no topo da aula | 4 das 6 aulas | `features/lesson-flow/services/lessonCombo.ts` |
| "Profa. Lia" como nome de quem fala. O papel e a expressão que o leitor de tela lê junto ("supervisora de estágio", "sorrindo") também estavam em português | 4 das 6 aulas | `ui/characters/cast/castRegistry.ts`, `castExpressions.ts` |
| "1,5 m" no valor do controle, ao lado de "44.4%" na leitura | `m26-04` | `features/bench/BenchControlRow.tsx` |

As pranchas são da rodada final, já com as correções. A da `m26-04` mostra `You missed: …` e `1.5 m`. `Prof. Lia` aparece como nome de quem fala nas da `m17-05`, `m23-04`, `m28-06` e `s-od-01`. O selo `3 in a row` aparece nas outras cinco.

### Bloqueia o lançamento

| Defeito | Evidência | Arquivo provável |
| --- | --- | --- |
| Tela de planos sem produto nem preço em dólar verificável. A configuração local do StoreKit é só brasileira | [Planos](telas-3-creditos-licencas-planos.jpg) | `radiant-app/ios/RadiantIlimitado.storekit`; depende da decisão de preço (D6) |

### Corrigir antes

| Defeito | Evidência | Arquivo provável |
| --- | --- | --- |
| A rota de revisão, sem item devido, mostra "Content Updated … No review items are available in the current catalog". O aluno acabou de concluir uma aula e nada foi atualizado. O português tem o mesmo texto | [Revisão](telas-1-abertura-avaliacao-revisao.jpg) | `features/review/screens/ReviewScreen.tsx`, `localization/reviewCopy.ts` |
| Na liga só foi visto o estado "Game Center Unavailable". A classificação, os avisos e a posição (`1st`, `2nd`) não foram vistos na tela | [Liga](telas-2-trilha-missoes-perfil-liga-ajustes.jpg) | `features/league/` |
| Telas não percorridas: folha de vidas, tela de conquista, escolha da meta diária, lembrete e as falas do Pixel na tela de resultado antiga | — | `features/hearts`, `features/reward`, `features/settings`, `features/push` |

### Pode esperar

| Defeito | Evidência | Arquivo provável |
| --- | --- | --- |
| Maiúsculas diferentes para a mesma ação: `Start Assessment` na trilha e `Start assessment` na avaliação; `Try Again` na liga e `Try again` nos planos | [Abertura](telas-1-abertura-avaliacao-revisao.jpg), [Liga](telas-2-trilha-missoes-perfil-liga-ajustes.jpg), [Planos](telas-3-creditos-licencas-planos.jpg) | `localization/journeyCopy.ts`, `checkpointCopy.ts`, `leagueCopy.ts`, `subscriptionCopy.ts` |
| Nos ajustes, a seta de Privacy, Terms of Use e Support Center cai para a linha de baixo do rótulo. Não comparei com o português | [Ajustes](telas-2-trilha-missoes-perfil-liga-ajustes.jpg) | `features/settings/screens/SettingsScreen.tsx` |
| O botão de fechar a aula se chama `Close quiz` para o leitor de tela | [a11y-aula-m01-02-abertura.txt](a11y-aula-m01-02-abertura.txt) | `localization/lessonFlowCopy.ts` |
| A fala do Pixel "Four days. I counted." sai a partir de três dias de ausência. O português tem o mesmo número fixo | — | `localization/pixelCopy.ts`, `features/pixel-mood/pixelPhrases.ts` |
| A apresentação de primeira abertura tem um slide, e o botão dela entra direto na primeira aula. Não é defeito de idioma; fica o registro, porque os roteiros antigos supunham a trilha | [Abertura](telas-1-abertura-avaliacao-revisao.jpg) | `features/first-run/` |

## O que este QA não prova

- Nada foi ouvido: o leitor de tela foi conferido pela árvore, não pela fala.
- O idioma veio do argumento de lançamento. O caminho normal, pelo idioma do aparelho, não foi exercitado.
- A revisão espaçada com item devido não foi vista: ela só abre no dia seguinte.
- Só iOS. Nada foi rodado no Android.
