# EUA-A10p — acabamento do app em inglês, telas não percorridas e capturas de loja

Medido em 2026-12-05. Partes 1 e 2 no iPhone 17 Pro simulado ("Radiant EUA-A4b QA", `DE34A492-AF6F-4197-B032-C0160DBAD345`), iOS 26.5; parte 3 no iPhone 11 Pro Max simulado ("Radiant Loja 65", `C9E7C090-533D-4CA7-9E75-6260F72619B6`). Binário Debug local 1.7.0 (3), o mesmo da EUA-A9, com o JavaScript desta branch servido pelo Metro. Maestro 2.7.0, Node 20.20.2.

O Metro subiu por Bash com `EXPO_NO_TYPESCRIPT_SETUP=1`, `EXPO_NO_METRO_LAZY=1`, `EXPO_NO_DOTENV=1`, as variáveis `EXPO_PUBLIC_*` do perfil `production` de `radiant-app/eas.json` e **`--no-dev`**. Sem o modo dev não há LogBox nem o link Developer Console, que em modo dev aparece sempre (`SHOW_DEV_TOOLS` é `__DEV__ || …`). Na primeira tentativa, em modo dev, um aviso do `expo-notifications` no simulador cobriu a tela e derrubou o roteiro.

## Parte 1 — os quatro acertos

| Acerto | O que mudou | Teste | Captura |
| --- | --- | --- | --- |
| "Golden" e "Gold Card" | A tela de decorações passou a dizer `Gold Card`, como o glossário e a tela de planos. Pelo mesmo motivo, a moldura passou de `Gold` a `Gold Frame` | `enUSLabelCase.test.ts` | [Decorações e planos](decoracoes-e-planos-gold-card.jpg) |
| Maiúsculas | `Try Again` em 4 chaves, `Start Assessment`, `Start Review`, `Check Answer` e `Got It` em 1 chave cada | `enUSLabelCase.test.ts` | [Trilha e planos](maiusculas.jpg) |
| Seta dos links legais | O rótulo e a seta voltaram para a mesma linha, **nos dois idiomas** | `LegalLinksCard.test.tsx` | [Antes e depois](ajustes-links-antes-depois.jpg) |
| Botão de fechar a aula | `Close lesson` em inglês; `Fechar quiz` em português, sem mudança | `QuizTopBar.test.tsx` | [a11y-aula-fechar.txt](a11y-aula-fechar.txt) |

**Regra de maiúsculas adotada.** O guia de estilo (§ 4) dá os botões em Title Case: `Continue`, `Start Review`, `Check Answer`, `Restore Purchases`. Quando o mesmo texto aparecia com duas grafias, valeu a Title Case. A guarda `enUSLabelCase.test.ts` reprova qualquer rótulo en-US que apareça com duas grafias; ficam de fora, por nome, as formas minúsculas usadas no meio de frase.

**A seta.** A prancha traz, da esquerda para a direita: inglês antes, inglês depois, português antes, português depois. O defeito existia nos dois idiomas. Causa: a linha usava estilo em função (`style={({ pressed }) => …}`) num `Pressable` filho de `Link` com `asChild`, e o `Link` descarta estilo em função; a linha perdia o `flexDirection: 'row'`. A linha foi para uma `View` interna.

Os três testes novos foram vistos falhando contra o código anterior (9 asserções vermelhas) antes do conserto.

## Parte 2 — telas que o QA da EUA-A9 não percorreu

Os roteiros ficam em `radiant-app/.maestro/eua-a10p/`. Critério da EUA-A9: português, texto cortado, chave crua, formato brasileiro. As telas foram conferidas a olho nas pranchas; não passei OCR.

| Tela | Roteiro | Captura | Resultado |
| --- | --- | --- | --- |
| Folha de vidas | `vidas.yaml` | [Quinto erro e folha](folha-de-vidas.jpg) | Em inglês, sem defeito: `Out of hearts`, `Your next heart refills in 29 min.`, `Subscriptions are unavailable on this device.`, `Back` |
| Tela de conquista | `conquista.yaml` | [Conquista da m01](conquista.jpg) | Em inglês. Vista só com o marco **bloqueado**; ver defeitos |
| Escolha da meta diária | `meta-e-lembrete.yaml` | [Meta aberta](meta-diaria.jpg) | Em inglês, sem defeito: `Get Started · 10 XP`, `Find Your Rhythm · 20 XP`, `Focus · 35 XP`, `Challenge · 50 XP` |
| Lembrete diário | `meta-e-lembrete.yaml` | [Desligado, pedido de permissão, depois do toque](lembrete-diario.jpg) | Em inglês, com o pedido de permissão do sistema em inglês. O lembrete **ligado** não foi visto; ver defeitos |
| Falas do Pixel | `pixel.yaml` | [Rota `/quiz`](falas-do-pixel.jpg) | A tela não existe mais para o aluno; ver abaixo |

**Folha de vidas.** Um erro leva ao passo seguinte, e reabrir a aula retoma do mesmo ponto. O roteiro erra a primeira pergunta de cinco aulas (`m01-01`, `m17-05`, `m23-04`, `m26-04`, `m28-06`); a folha sobe quando o retorno do quinto erro é fechado.

**Falas do Pixel.** As 20 falas (`PIXEL_MOMENTS`, em `features/pixel-mood/pixelPhrases.ts`) só são lidas pela tela antiga de quiz (`QuizScreen.tsx`). A rota `/quiz` mostra "Content Updated" nos dois idiomas, porque o catálogo antigo de lições está vazio. Nenhum caminho do app leva o aluno a essas falas. Li as 20 no catálogo em inglês (`pixelCopy.ts`): nenhuma em português, nenhuma com formato brasileiro. Na tela não foram vistas.

### Defeitos da parte 2

| Defeito | Gravidade | Onde |
| --- | --- | --- |
| Na tela de conquista com o marco bloqueado, o topo diz `Unit complete` e `You made it here. Claim your milestone before moving on.`, e logo abaixo `Status: Locked until the unit is complete`, com `0 of 13`. É de lógica, não de idioma; deve valer também em português, que não capturei | Corrigir antes | `features/rewards/screens/RewardScreen.tsx` |
| O lembrete diário segue desligado depois do toque em `Allow`, sem aviso nenhum. No simulador a causa pode ser a permissão; não distingui | Conferir no aparelho | `features/push/` |
| As 20 falas do Pixel estão traduzidas e não aparecem em tela nenhuma | Pode esperar | `features/pixel-mood/`, `features/quiz/screens/QuizScreen.tsx` |

Não foram vistos: a conquista liberada e coletada (pede a unidade inteira, 6 aulas e 6 avaliações) e o lembrete ligado.

## Idioma pelo aparelho

Sem o argumento `radiantLocale` (`idioma-aparelho.yaml`), com o idioma do simulador trocado por `defaults write -g AppleLanguages` e `AppleLocale` e o simulador religado. Prancha: [inglês, português, espanhol](idioma-do-aparelho.jpg).

| Idioma do simulador | O app abre em |
| --- | --- |
| English (United States), `en-US` | inglês |
| Português (Brasil), `pt-BR` | português |
| Español (México), `es-MX` | **português** |

O terceiro caso segue `resolveLocale` (`localization/catalog.ts`): sem português nem inglês na lista de idiomas do aparelho, vale o padrão, que é pt-BR. Um aparelho só em espanhol nos EUA abre o app em português. Se a lista tiver espanhol e inglês, vale o inglês (coberto por `localization.test.tsx`, não visto na tela). É decisão do dono, não defeito de tradução.

## Tela de planos com a loja dos EUA

**Não obtida.** Ver o retorno. O que ficou pronto:

- `radiant-app/modules/radiant-storekit/testing/RadiantUnlimited-US.storekit`: loja `USA`, idioma `en_US`, US$ 4.99 por mês e US$ 39.99 por ano, **preço provisório (D6)**. O arquivo brasileiro não mudou.
- A guarda `storekitTestingConfig.contract.test.ts` amarra os dois arquivos aos produtos do app e confere que o brasileiro segue `BRA` e `pt_BR`.
- O `README.md` da mesma pasta diz como apontar um esquema local do Xcode para o arquivo dos EUA.

A captura [planos-en-US.jpg](planos-en-US.jpg) mostra a tela em inglês com o app lançado pelo Xcode por script: `The store isn't responding right now`, sem produto nem preço. O mesmo lançamento com o arquivo brasileiro deu o mesmo resultado, então o defeito é do jeito de lançar, não do arquivo novo.

## Parte 3 — capturas de loja

Em `docs/store/assets/en-US/`, 1242×2688, conferidas por `scripts/assets/normalize-screenshots.py --spec ios-65`. Prancha: [as seis](loja-en-US.jpg).

| Arquivo | Tela | Mostra "Radiant"? |
| --- | --- | --- |
| `01-path.png` | Aba Study com a primeira aula concluída | não |
| `02-lesson.png` | Abertura da aula 2 da unidade 1 | não |
| `03-quiz.png` | Pergunta respondida com a folha de explicação | não |
| `04-formats.png` | Comparação de duas tomografias reais, conferida | não |
| `05-review.png` | Resumo da aula com estrelas e XP | não |
| `06-profile.png` | Aba Profile | não |

**Nenhuma das seis mostra o nome "Radiant".** O nome aparece em outras telas (apresentação de primeira abertura, `Radiant Unlimited` nos ajustes e na tela de planos, pedido de permissão de notificações), que não estão na ficha. A troca do nome (D2) não obriga a refazer estas seis; a captura de revisão da assinatura (`subscription-review.png`), que mostra `Radiant Unlimited`, não foi gerada porque depende do StoreKit dos EUA.

Sem selo de depuração, sem o link Developer Console (bundle sem modo dev), barra de status `9:41` com bateria cheia, simulador em English (United States). Dados de demonstração: uma aula concluída com três estrelas, 33 XP, sequência de 1 dia, 5 vidas.

Para refazer, depois da troca do nome ou de qualquer mudança de texto:

```bash
bash scripts/qa/eua-a10p-capturas-de-loja.sh
```

O script confere os roteiros gerados, liga o simulador, sobe o Metro se não houver um, roda `radiant-app/.maestro/eua-a9/loja.yaml`, escolhe as seis telas e valida o tamanho. Em 2026-12-05, com a carga média da máquina entre 30 e 140, o driver do Maestro estourou o prazo em três execuções logo depois de ligar o simulador, e a primeira abertura do app passou de 3 minutos. As duas últimas execuções passaram inteiras; `RADIANT_KEEP_SIM=1` deixa o simulador ligado entre tentativas.

## Português não quebrou

Os dois roteiros da EUA-A9, por cópias temporárias que só acrescentam a partida do dev client, depois das mudanças da parte 1:

| Roteiro | Resultado | Tempo |
| --- | --- | ---: |
| `boot-to-home.yaml` | passou | 234 s |
| `rtg-2026/s-us-aula-01.yaml` | passou, até "A lição foi concluída" | 260 s |

Os tempos são maiores que os da EUA-A9 (116 s e 145 s): a carga média da máquina estava acima de 60.

## O que este QA não prova

- Nada foi ouvido: o nome do botão de fechar veio da árvore de acessibilidade.
- As telas da parte 2 foram conferidas a olho, sem OCR.
- A tela de planos com produto e preço em dólar não foi vista.
- Só iOS.
