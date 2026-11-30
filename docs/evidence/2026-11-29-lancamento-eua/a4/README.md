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
| [Resultado](m01-resultado.png) | Aula concluída com 5 de 5 acertos. A frase “Perfeito. Nenhum erro nesta lição.” permanece em pt-BR. |
| [Revisão](m01-revisao.png) | A rota `/review` exibe *Content Updated* em inglês. A sessão tinha revisão programada para o dia seguinte e a rota não abriu um item ativo. |

O português no resultado vem de `pickSummaryPhrase` em `radiant-app/src/features/quiz/constants/lessonSummaryPhrases.ts`. As 12 frases dos quatro níveis de estrelas estão em português. A captura mostra o defeito; a redação do app e dos JSON permanece como estava.

Após o fluxo em inglês, o mesmo app foi encerrado e relançado em `pt-BR` com `clearState: false`. O Maestro encontrou `O trabalho do tecnólogo. Concluído.` na árvore de acessibilidade. A [captura após a troca](m01-progresso-pt-br.png) mostra a medalha dourada com três estrelas, `1 de 13` na unidade e a avaliação seguinte disponível.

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
