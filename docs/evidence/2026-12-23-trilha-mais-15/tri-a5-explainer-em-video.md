# TRI-A5: evidência do `explainer` em vídeo

Medido em 2026-12-23, na branch `trilha/a5-explainer-em-video`. Simulador `Radiant EUA-A3
local` (iOS 26.5), dev client 1.7.0 já instalado, JavaScript desta branch pelo Storybook.

## O tocador do Skia 2.2.12: controla bem, e derruba o app

O protótipo está no commit `0db02666` e foi retirado no `772045ac`. Ele usa o `useVideo`
do Skia, que já está no binário.

**O controle funciona, com um defeito.** A gravação da tela foi comparada quadro a quadro com o MP4
(`tri-a5-capturas/avancar-voltar-repetir.mp4` é o mesmo trecho, reduzido). Sequência:
abrir, avançar, avançar, voltar, repetir, avançar. Depois dela a gravação ainda tem um
último avançar, para a etapa 4, em que o vídeo pulou do quadro 202 ao 230 e o app caiu.

| Pedido | Quadros do MP4 vistos na tela | Parou em |
| --- | --- | --- |
| abrir (etapa 1) | do 0 ao começo da pausa, 1 para 1 a 30 fps | pausa 1 |
| avançar | do 72 em diante, 1 para 1 | pausa 2 |
| avançar | do 148 em diante, 1 para 1 | pausa 3 |
| voltar | nenhum movimento | pausa 2 |
| repetir | do 72 em diante, de novo | pausa 2 |
| avançar | **nenhum: o trecho não tocou** | pausa 3 |

**Defeito do protótipo, a corrigir antes de ele voltar:** o último avançar da tabela foi
direto ao quadro parado, sem tocar, e o seguinte pulou quase 1 s. A causa provável, lida no
código e não provada, é o relógio do `useVideo`: se o quadro seguinte roda antes de ele zerar
a marca de tempo, soma ao vídeo todo o tempo que passou parado.

Ao abrir a história, o quadro parado da etapa 1 aparece por 2 quadros (cerca de 70 ms)
antes de o vídeo começar do início.

**O app cai.** Foram quatro quedas, todas `EXC_BREAKPOINT` dentro do cache de texturas da
GPU:

| Hora | Linha que caiu | Topo da pilha |
| --- | --- | --- |
| 21:23:47 | principal | `GrResourceCache::refAndMakeResourceMRU` |
| 21:25:17 | `hades` (coleta de lixo do Hermes) | `GrResourceCache::removeResource` ← `~SkImage_Ganesh` ← `~JsiSkWrappingHostObject` |
| 21:29:21 | principal | `GrResourceCache::notifyARefCntReachedZero` |
| 21:30:43 | principal | `GrResourceCache::notifyARefCntReachedZero` |

A primeira foi durante a etapa 4 da gravação acima. As duas últimas saíram de um teste
repetido, que só abre as duas histórias alternadas e deixa tocar a etapa 1:

| Tentativa | Resultado |
| --- | --- |
| 1 | caiu depois de 3 aberturas |
| 2 | caiu depois de 12 aberturas |
| 3 | viva depois de 24 |
| 4 | viva depois de 24 |

**Causa.** Cada quadro do vídeo é uma textura da GPU presa a um objeto do JavaScript. Na
2.2.12, `dispose()` não faz nada no nativo (`cpp/api/JsiSkHostObjects.h`: "This is a no-op
on native"), e a textura só é solta quando a coleta de lixo destrói o objeto, em outra
linha de execução. O contexto do Skia só aceita uma. A pilha das 21:25:17 mostra isso
acontecendo. O JavaScript do app não tem como evitar.

**O próprio Skia corrigiu depois.** O `~JsiSkImage` que devolve a textura à linha que a
criou não existe da 2.2.12 à 2.2.19 e existe na **2.2.20** e nas seguintes conferidas
(2.2.21, 2.3.0, 2.3.13, 2.4.0, 2.4.18, 2.14.0). Foi lido no pacote publicado no npm, sem
instalar. **Não foi testado** que a 2.2.20 acaba com a queda.

## O que cada saída pede

| | Skia 2.2.20 ou mais nova | `expo-video` |
| --- | --- | --- |
| Versão | a do SDK 54 é a 2.2.12; sair dela é desviar da recomendada pelo Expo | `~3.0.15`, a do SDK 54 (npm tem 3.0.15 e 3.0.16) |
| `package.json` e lock | uma versão muda | um módulo novo |
| Build | nova, do dev client e das lojas | nova, do dev client e das lojas |
| Código | reverter `772045ac` | reverter `772045ac` e reescrever `useStepVideo` com o tocador novo |
| Risco | mexe também na bancada e nas ilustrações, que usam o Skia | módulo a mais; pausa exata não testada |

## O que o app mostra agora

Cada etapa mostra o quadro parado da pausa, no iOS e no Android, sem "Repetir". As
capturas `inverso-pausa-1` a `4`, `mediana-pausa-3` e `inverso-reduzir-movimento` são desse
estado. A última foi feita com `-radiantReduceMotion 1` e é igual à primeira, porque
nada se move.

**Emenda com o fundo.** Em cima e dos lados não aparece. Embaixo aparece: o piso da cena
vai até a borda do quadro, e os cantos arredondados ficam visíveis. O fundo do quadro é
o do app (`#13151c`); a borda e o fundo mais claro dos diagramas saíram.

## Peso

Os nove arquivos somam 1.875.097 bytes (1,79 MiB): 1.411.985 dos dois vídeos e 463.112
dos sete quadros. Os vídeos entram no pacote do app mesmo sem tocar, porque o cadastro
gerado os referencia. O pacote exportado não foi medido.

## Atualização sem build nova

- O diff desta task não mexe em `package.json`, `app.json`, `eas.json`, `plugins/` nem
  `modules/`. Sozinho, ele não pede build nova.
- A branch, sim: a TRI-A2 mudou `app.json` e acrescentou `plugins/with-spanish`, e o
  `runtimeVersion` do projeto é a impressão digital do nativo. A impressão não foi
  calculada.
- O binário 1.6.0 de produção, no simulador, contém o vídeo do Skia (o texto "No pixel
  buffer" está nele), e a 1.9.1 usa a mesma 2.2.12. O tocador rodaria no app publicado,
  e cairia do mesmo jeito. Por isso não serve por atualização.

## Scripts das cenas

`scripts/content/animacoes/` tem o kit na versão das duas cenas aceitas: a cópia sem os
meus ajustes de caminho tem os mesmos 13.718 bytes de quando as cenas foram renderizadas.
A pasta de origem já tinha acréscimos de outro agente, que ficaram de fora. As duas cenas
abriram no Blender a partir do repositório, com as pausas imóveis, e renderizaram um quadro
de prova. O render inteiro não foi refeito.

## Vermelho

20 defeitos injetados, um por regra, em `tri-a5-vermelho.txt`.
