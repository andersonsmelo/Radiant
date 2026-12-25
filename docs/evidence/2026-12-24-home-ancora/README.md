# A Home reabre no ponto do aluno (TRI-A12, 2026-12-24)

## Causa

A `FlatList` da trilha não tinha `getItemLayout`. Sem ele, o conteúdo rolável termina na última linha já medida. O pedido
de ir à M36 (`y` ≈ 54 mil) ficava preso no fim do que estava medido, e cada tentativa media só mais um lote de cerca de
dez linhas. Após três tentativas de 50 ms, a trilha parava onde estivesse. As alturas médias estavam certas; o limite era o
crescimento por lote. Aumentar as tentativas não resolve: com 60 delas, 3 s depois, a lista simulada ainda estava na linha 255 de 316.

## Conserto

`JourneyTrail.tsx` informa a posição de cada linha: a real para as montadas, e a última altura medida ou uma suposta para as
outras. O salto vai direto ao alvo, e cada medida que chega o recentraliza. Isso termina 0,5 s depois da última medida, com o alvo
à vista, ou quando o aluno rola. As tentativas de 50 ms saíram.

Depois disso, `maintainVisibleContentPosition` segura a linha visível, porque subir mede linhas novas acima da tela. Dois limites
do iOS no React Native 0.81, medidos aqui, decidiram a ordem:

- ligado durante o salto, ele podia seguir uma linha desmontada e levar a trilha ao topo: 1 em 17 aberturas numa versão anterior
  deste conserto;
- desligado e religado, ele compara com uma linha antiga e pula. Por isso, uma vez ligado, fica ligado.

Trocar o tamanho do texto com a trilha aberta também volta ao ponto do aluno.

## Quem usa a âncora

| Caminho | Como foi conferido |
| --- | --- |
| Reabertura do app | Simulador: M02, M17, M16 e M36; na M36, 38 aberturas a frio com a próxima etapa à vista (em uma delas, cerca de 100 pt acima do centro) e 5 com o maior texto |
| Volta de uma aula, mesma recomendação | Simulador: `depois-volta-da-aula-m36.png` |
| Volta de uma aula, recomendação nova (ao lado, longe à frente, longe atrás) | Teste |
| "Continuar de onde parou" (`resumable`) | Simulador, com uma versão anterior deste conserto: "Retomar lição" centrada na abertura e na volta da aula |
| Atalho de unidade | Teste. O currículo atual tem uma unidade por trilha, e o atalho não aparece |
| Aluno novo | Simulador: abre no topo, com o cabeçalho inteiro |
| Subir a trilha depois de abrir na M36 | Simulador, texto padrão: sem salto nem tela vazia. Com o maior texto, conferido numa versão anterior deste conserto |
| Trocar o tamanho do texto com a Home aberta | Simulador: seis trocas seguidas, todas no ponto certo; teste |

## Capturas

iPhone 17 (iOS 26.5), dev client. O progresso foi gravado direto no armazenamento do
simulador: aula 1 da unidade concluída, sem as anteriores.

- `antes-m17.png` e `antes-m36.png`: código da `main`. A M17 é a segunda unidade do percurso e já abria certo. Com o aluno na
  M36, a Home parava na M02, a terceira unidade.
- `depois-m02.png`: terceira unidade do percurso.
- `depois-m17.png`: M17 e, à direita, M16, que é a 21ª das 46 unidades, o meio de verdade.
- `depois-m36.png`: M36 e, à direita, o mesmo ponto com o maior texto do iOS.
- `vermelho-e-verde.txt`: os testes antes e depois, e a medida da causa.

## Não verificado

- Android, aparelho físico e build de produção. A posição real das linhas vem do mesmo evento nos dois sistemas, mas
  `maintainVisibleContentPosition` tem outra implementação no Android.
- VoiceOver. A rolagem dele não emite o evento de arrasto; por isso a correção também termina sozinha, por tempo.
- O salto longo com a Home já aberta, no aparelho: só no teste, porque nenhum caminho do currículo atual o produz.

As aberturas em que o código foi editado no meio (Fast Refresh) ou em que o dev client ficou no launcher não entraram na conta.
