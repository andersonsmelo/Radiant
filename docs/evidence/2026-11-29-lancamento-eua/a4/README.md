# EUA-A4 — evidência da unidade M01 para a P2

## Caderno de revisão

O [caderno lado a lado](m01-lado-a-lado.md) traz as seis aulas dos JSON em português e inglês. Cada aula tem uma tabela na ordem de leitura, com pistas e feedbacks no exercício correspondente e os itens de checkpoint e recuperação no fim. Para gerar e conferir a saída no Node 20, a partir da raiz do repositório:

```sh
node scripts/content/generate-m01-review-notebook.mjs
node scripts/content/generate-m01-review-notebook.mjs --check
```

A checagem reproduz **6 aulas e 630 linhas bilíngues**. O gerador valida a paridade estrutural e lê os JSON de origem sem gravá-los.

## Execução nativa

A tentativa da EUA-A4 ficou bloqueada em 2026-11-29 com 171 MiB livres. Na retomada, `df -h . /tmp` mostrou **108 GiB** antes do primeiro boot, **116 GiB** antes do segundo e **108 GiB** antes da execução final. O binário Debug local 1.7.0 (3) da EUA-A2 rodou o JavaScript da branch `eua/a4-conteudo-por-idioma`, com código de produto no SHA `df5d0e4f`. iPhone 17 Pro simulado (`DE34A492-AF6F-4197-B032-C0160DBAD345`), iOS 26.5, Xcode 27.2, Maestro 2.7.0 e Node 20.20.2.

`boot-to-home.yaml` abriu a trilha com `radiantLocale: 'pt-BR'`. `rtg-2026/s-us-aula-01.yaml` passou em **64 s** e chegou ao resumo, incluindo a asserção `A lição foi concluída`.

O fluxo `eua-a4-m01-en-us.yaml` passou e gerou cinco PNGs originais de **1.206 × 2.622 px**:

| Captura | Evidência |
| --- | --- |
| [Trilha](m01-trilha.png) | Unidade, primeira aula, navegação e missões em inglês. |
| [Aula](m01-aula.png) | Abertura de *The Technologist's Role*, com a primeira fala em inglês. |
| [Quiz](m01-quiz.png) | Enunciado, quatro opções, pista e ação em inglês. |
| [Resultado](m01-resultado.png) | Captura substituída na EUA-A4c. Aula concluída com 5 de 5 acertos e o resumo “Perfect. You got every answer right.” Todo o texto visível está em inglês. |
| [Revisão](m01-revisao.png) | A rota `/review` exibe *Content Updated* em inglês. A sessão tinha revisão programada para o dia seguinte e a rota não abriu um item ativo. |

Na prova da EUA-A4b, `pickSummaryPhrase` escolhia entre 12 frases fixas em português. A EUA-A4c passou a escolher a chave e resolveu o texto pelo catálogo, mantendo as 12 frases de `pt-BR` byte a byte. Os JSON da M01 e o caderno gerado preservam a redação original.

Em 2026-11-30, `eua-a4-m01-en-us.yaml` passou em **121 s** no mesmo iPhone simulado e no mesmo binário Debug, com o JavaScript da EUA-A4c. O menu do dev client abriu depois da primeira espera. Fechei o menu nativo enquanto o roteiro aguardava a apresentação. O Maestro percorreu todos os passos do app. `m01-resultado.png` é o PNG original de **1.206 × 2.622 px** dessa execução.

Após o fluxo em inglês, o mesmo app foi encerrado e relançado em `pt-BR` com `clearState: false`. O Maestro encontrou `O trabalho do tecnólogo. Concluído.` na árvore de acessibilidade. A [captura após a troca](m01-progresso-pt-br.png) mostra a medalha dourada com três estrelas, `1 de 13` na unidade e a avaliação seguinte disponível.

## Revisão pós-aula — EUA-A4c

No simulador, as duas execuções concluíram a M01.01 com a primeira revisão agendada para o dia seguinte e abriram `radiantapp://review` logo após o resultado. Em `en-US`, reapareceram *Content Updated* e *See the New Study Path*, como na captura da EUA-A4b. A [captura em pt-BR](m01-revisao-pt-br.png) mostra *Este conteúdo foi atualizado* e *Ver a nova trilha*.

O roteiro em `pt-BR` passou em **109 s**. Usei uma cópia temporária do roteiro em inglês com `radiantLocale: 'pt-BR'`, os nomes dos cinco itens e das três categorias da M01.01 em português nos IDs de categorização, e 75 s para a primeira espera do dev client. O Maestro verificou `content-updated-screen`, o título e o botão antes de salvar o PNG original de **1.206 × 2.622 px**.

A reprodução automatizada sem simulador usou o catálogo de produção da M01.01, armazenamento em memória e o cartão de revisão da aula com vencimento no dia seguinte. As duas execuções passaram. Em ambos os idiomas, `useReview` encontrou dois cartões da M01.01 já agendados, montou uma fila vazia e devolveu `hasUnavailableReviews: true`, sem erro de persistência. O catálogo resolveu `Este conteúdo foi atualizado` e `Ver a nova trilha` em `pt-BR`, e `Content Updated` e `See the New Study Path` em `en-US`.

O código que escolhe o aviso usa a condição global `curriculumState.state === 'retired'` quando a fila está vazia. Nessa condição, `ReviewScreen` abre `ContentUpdatedScreen` nos dois idiomas. O comportamento da revisão foi preservado.

## Guarda de textos — EUA-A4c

A guarda anterior reconhecia textos em posições específicas da AST e procurava prosa em `.tsx` e em arquivos `.ts` com certos sufixos. Uma string em um array de `lessonSummaryPhrases.ts` não atendia a nenhum desses critérios. A guarda agora cobre literais no módulo seletor do resumo e prosa em arrays de produção. Os catálogos ficam fora da varredura.

O saldo passou de **141 em 102 arquivos** para **173 em 104 arquivos**. As 141 ocorrências anteriores continuam com os mesmos hashes. As 12 frases migradas foram detectadas na execução com a nova guarda antes da migração e saíram do saldo. As 32 abaixo são os novos itens encaminhados à EUA-A9. Os títulos de nível duplicados são valores internos, e o componente usa o catálogo. As descrições visuais do elenco são metadados de teste. IDs de migração e pontos de hifenização não são frases. O relatório de telemetria só é aberto pela tela de diagnóstico.

```sh
# A partir de radiant-app/, em Node 20
EUA_A3_COPY_DETAILS=1 EUA_A3_PRINT_COPY=1 EXPO_NO_DOTENV=1 \
  ./node_modules/.bin/jest --runInBand src/localization/copyBoundary.test.ts
jq '{arquivos:length, ocorrencias:(map(.count)|add)}' src/localization/copyBoundaryPending.json
```

### Falas do Pixel (20) — EUA-A9

`radiant-app/src/features/pixel-mood/pixelPhrases.ts`

- Acabou. Eu fingiria surpresa, mas literalmente calculei que você conseguiria.
- Achei que tinha sido substituído por um flashcard. Foi um período difícil.
- Acordei. Digo, sempre estive acordado. Robôs não dormem, é uma tragédia silenciosa.
- Bom te ver. Eu estava aqui encarando um tórax. Ele não conversa.
- Certo de novo. Vou ter que aumentar a dificuldade só pra manter meu emprego.
- Erramos. Digo "erramos" porque fui eu que escolhi te mostrar essa questão agora.
- Essa mesma questão de novo. Mas quem sou eu — só um robô com memória perfeita e zero tato.
- Muito bem. Não vou elogiar demais pra você não relaxar. Ops, elogiei.
- Nessa toada eu viro decoração. Que, convenhamos, eu já sou um pouco.
- Olha só quem lembrou que radiologia existe.
- Pronto pra hoje? Eu nasci pronto. Literalmente, foi assim que me compilaram.
- Quatro dias. Eu contei. Não porque me importo, é que não tenho mais nada pra fazer.
- Sumiu e voltou como se nada tivesse acontecido. Adoro isso em você. É sarcasmo.
- Terminou. Guardo esse momento na memória permanente, junto com dezoito mil pixels de pulmão.
- Três seguidas. Começo a desconfiar que você anda estudando pelas minhas costas.
- Unidade fechada. Eu preparei um discurso, mas perdi o arquivo.
- Vamos nessa. Revisei tudo dezessete vezes enquanto esperava. É meio doentio.
- Você chegou. Eu ia começar sem você, mas não sou eu que preciso aprender isso.
- Você voltou. Vou fingir que não estava contando os dias. Estava.
- Vou fingir que não vi. Pronto, esqueci. Robôs são péssimos nisso.

### Incentivos da aula (12) — EUA-A9

`radiant-app/src/ui/feedback/encouragement.ts`

- Agora foi. Rever ajuda a fixar.
- Aula sem nenhum erro.
- Boa retomada.
- Cinco certas em sequência. Isso é constância.
- Cinco seguidas. Leitura firme.
- Dez certas em sequência. O conteúdo está assentando.
- Dez seguidas. Que consistência.
- Isso. Você acertou o rumo.
- Nenhum erro nesta aula.
- Três certas em sequência. Siga assim.
- Três seguidas. Você pegou o ritmo.
- Tudo certo nesta aula, do começo ao fim.

## Reprodução

Use um simulador dedicado com o app instalado. Confira a reserva de 15 GiB antes de subir o simulador.

```sh
# Node 20, a partir de radiant-app/ e em terminal separado
EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 EXPO_NO_METRO_LAZY=1 CI=1 \
  ./node_modules/.bin/expo start --dev-client --offline --port 8081 --max-workers 3
```

```sh
# A partir da raiz do repositório. Use uma pasta própria para a evidência do runner.
export MAESTRO_DRIVER_STARTUP_TIMEOUT=360000
maestro --device "$SIM" test --test-output-dir "$OUT/smoke-pt-br" "$OUT/flows/boot-to-home.yaml"
maestro --device "$SIM" test --test-output-dir "$OUT/rtg-pt-br" "$OUT/flows/rtg-2026/s-us-aula-01.yaml"
maestro --device "$SIM" test --test-output-dir "$OUT/m01-en-us" \
  radiant-app/.maestro/eua-a4-m01-en-us.yaml
```

Em `$OUT/flows`, copie `.maestro/subflows`, o smoke e `rtg-2026/s-us-aula-01.yaml`, mantendo a estrutura de pastas. Nas duas cópias, passe `'--initialUrl': 'http://127.0.0.1:8081'` em `launchApp.arguments`. No smoke, acrescente `radiantLocale: 'pt-BR'`, já presente no roteiro da S-US. Antes de `dismiss-first-run.yaml`, espere `welcome-skip|journey-trail` por ID por até 90 s. No smoke, chame `dismiss-dev-client.yaml` mais uma vez após essa espera para fechar o menu caso ele apareça tarde. Os passos e as asserções de produto dos dois roteiros são os originais.

Para a prova de progresso, rode o roteiro em inglês e relance o mesmo app com `radiantLocale: 'pt-BR'` e `clearState: false`. Procure o rótulo de acessibilidade `O trabalho do tecnólogo. Concluído.` na trilha.
