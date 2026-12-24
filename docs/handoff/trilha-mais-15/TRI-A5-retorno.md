# TRI-A5 — retorno

- **Estado:** BLOQUEADA no tocador; o resto está pronto.
- **Pode prosseguir?** NÃO com vídeo no app — o tocador do Skia instalado derruba o app no iOS, e a saída exige mudar dependência e fazer build nova.
- **Branch e PR:** `trilha/a5-explainer-em-video`, PR em rascunho com base em `trilha/a4-acertos-do-espanhol` (número na resposta ao controlador)
- **Run do Loop:** `run-1798070641121-b8f8d680` (estado final na resposta)

## Feito

- **Tocador testado de verdade.** O `useVideo` do Skia 2.2.12 toca o MP4 local, para na
  pausa, volta e repete. Também derruba o app: quatro quedas em cerca de 7 minutos de
  uso. O protótipo está no commit `0db02666`; o `772045ac` o retira.
- **`explainer` com `videoId`** no contrato do app, no gerador, no verificador, na paridade e
  no guia. Cada passo mostra o quadro parado da pausa dele. Não há vídeo tocando nem botão
  "Repetir".
- **Cadastro** `content-manifest/rtg-2026/animacoes.json`, que gera `rtgAnimations.ts`. Reprovam:
  passos diferentes do número de pausas, `videoId` fora do cadastro, arquivo ou quadro
  ausente, hash trocado, vídeo acima de 800 KiB, quadro acima de 150 KiB, pausa fora de
  ordem ou além do fim, e id repetido.
- **Ativos:** os dois MP4 leves e sete quadros parados.
- **Scripts do Blender** das duas cenas em `scripts/content/animacoes/`, com README. A fonte
  vem do `node_modules` do app.
- **Removidos:** os quatro diagramas de passo em SVG, com textos e testes, `useStepProgress` e
  a parte de diagrama do `explainerSteps`. Nenhuma aula do manifesto os usava. Os dois
  consertos do motor da TRI-A1 ficaram, com os testes.

## Arquivos alterados

- **App:** `ExplainerStepRenderer`, `ExplainerVideo` (novo), `rtgAnimations.ts` (gerado),
  `EditorialWideContract`, `rtgBatchFactory`, `learningActivity`, `motion`, `DiagramView`,
  `diagramRegistry`, `explainerSteps`, `diagramCopy`, fixtures e testes.
- **Conteúdo e scripts:** `animacoes.json`, `build-rtg-batches`, `rtg-lesson-lint`,
  `rtg-parity`, os testes deles, `unidade-formatos.json` e `scripts/content/animacoes/`.
- Nenhuma aula e nenhum lote `rtg-2026-*.ts` mudou.

## Documentação atualizada

- `docs/content/2026-11-05-guia-de-autoria-rtg-2026.md`, seção `explainer`
- `docs/evidence/2026-12-23-trilha-mais-15/tri-a5-explainer-em-video.md`,
  `tri-a5-vermelho.txt` e `tri-a5-capturas/`

## Verificação (comando e resultado, com números)

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 308 suítes e 4.779 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs`: 590 de 591. Falha só
  `register-source`, que pede o livro local ausente na worktree, como na TRI-A1.
- 20 defeitos injetados, um por regra. Dezenove caíram na primeira execução em todos os
  testes esperados. O "contrato da aula aceita vídeo vazio" passou em um dos dois; o teste
  ganhou a asserção e foi visto falhando.
- Capturas em `docs/evidence/2026-12-23-trilha-mais-15/tri-a5-capturas/`: as quatro pausas do
  inverso do quadrado, a última da mediana e uma com "reduzir movimento". O vídeo
  `avancar-voltar-repetir.mp4`, na mesma pasta, é do protótipo com o Skia.
- Os ativos cresceram 1,79 MiB.

## Problemas encontrados

1. **O Skia 2.2.12 derruba o app ao tocar vídeo no iOS.** A coleta de lixo solta a textura
   de cada quadro fora da linha de execução que o Skia aceita. O JavaScript não tem como
   evitar. A correção existe no próprio Skia desde a 2.2.20, lida no código e não testada.
2. **Defeito do protótipo:** em um dos avanços o trecho não tocou, e em outro pulou quase 1 s.
3. **A emenda aparece embaixo da figura.** O piso das cenas vai até a borda do quadro. Em cima
   e dos lados não aparece.
4. As legendas da amostra em SVG não batiam com o vídeo do inverso do quadrado, que começa
   só com o feixe. Reescrevi legendas e descrições, em português e inglês, olhando os quadros.

## Desvios do pedido e por quê

- **Sem vídeo no app.** O pedido mandava parar se o Skia falhasse. Não instalei nada. Deixei o
  quadro parado no lugar, para a branch não carregar código que derruba o app.
- O vídeo gravado é do protótipo, cortado antes da queda.
- A existência do vídeo no cadastro é conferida no verificador e no gerador, não no contrato
  do app: o gerador carrega o contrato antes de gravar o cadastro novo, e uma animação
  recém-cadastrada reprovaria.
- Os scripts das cenas ganharam a variável `SAIDA_ANIMACOES`, para nada do render cair no
  repositório.

## Não feito ou não verificado

- Se o Skia 2.2.20 ou o `expo-video` resolvem: nenhum foi instalado.
- Vídeo no Android, em aparelho físico, em build de produção e por atualização.
- Com o tocador: "reduzir movimento" e quadro parado durante a carga têm só teste de
  componente, no commit `0db02666`.
- VoiceOver e TalkBack ouvidos, tela pequena, texto ampliado e o `explainer` dentro da aula.
- Inglês das legendas lido por falante nativo. A história em inglês não foi aberta.
- O render inteiro das cenas a partir do repositório (só um quadro de prova de cada) e os
  scripts `finalizar_*`.
- O tamanho do pacote exportado e a impressão digital do nativo.

## Decisões que esperam o dono

1. **Qual tocador entra.** As duas opções pedem build nova do dev client e das lojas.
   - **Skia 2.2.20:** muda uma versão e não acrescenta módulo. Sai da versão que o Expo 54
     recomenda e mexe na bancada e nas ilustrações.
   - **`expo-video` `~3.0.15`:** é o tocador do SDK 54. Acrescenta um módulo e pede reescrever
     o controle de pausas.

   Recomendo testar primeiro o Skia 2.2.20 num dev client, porque o código já existe e a
   correção é exatamente a do defeito. Se cair de novo, `expo-video`.
2. **A emenda embaixo da figura:** aceitar ou pedir às cenas que o piso escureça até a borda.

## O que a próxima task precisa saber

- `git revert 772045ac` devolve o tocador, com `useStepVideo`, a tela e os testes. Antes de
  confiar nele, corrija o salto do relógio descrito na evidência e repita o teste de abrir as
  duas histórias alternadas, que derrubou o app em 2 de 4 tentativas.
- Teste verde não pega a queda: os testes do tocador passavam todos.
- As aulas da TRI-B2 ainda usam `diagramId`. Ao entrar, trocam por `videoId`, e a `mediana-em-fila`
  tem o mesmo id no cadastro. As descrições precisam ser refeitas olhando o vídeo.
- `aliasing-em-fase` e `confirmacao-em-circuito` não têm mais diagrama nem cadastro: entram
  quando o vídeo de cada uma for aceito. O passo a passo está em `scripts/content/animacoes/README.md`.
- O kit do Blender versionado é o das duas cenas aceitas. Os acréscimos para as cenas novas
  estão só na pasta de fora do git.
- As chaves de texto `lessonExplainerReplay` ficaram sem uso até o tocador voltar.
