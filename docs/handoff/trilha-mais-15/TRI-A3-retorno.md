# TRI-A3 — retorno

- **Estado:** PARCIAL. Os três diagramas estão prontos. Do lote 1 entraram 12 das 13 unidades: a m11 ficou de fora.
- **Pode prosseguir?** COM RESSALVAS: falta decidir a palavra "jornada" da m11, e o dono ainda não viu os três desenhos.
- **Branch e PR:** `trilha/a3-espanhol-lote-1-e-diagramas`, PR em rascunho com base em `trilha/a2-espanhol-atras-de-flag` (número na resposta ao controlador)
- **Run do Loop:** `run-1798062188482-478ee38c` (estado final na resposta). O primeiro, `run-1798061832092-e3aec84a`, foi fechado sem validar, porque um teste fora da lista precisou mudar.

## Feito

- **Espanhol:** m02 a m10, m12, m13 e m14, cópias byte a byte da TRI-C2, com os lotes gerados. Os lotes de pt-BR e
  en-US não mudaram.
- **Diagramas:** `mediana-em-fila`, `aliasing-em-fase` e `confirmacao-em-circuito`, com três movimentos cada, descrição
  nos três idiomas e uma história no Storybook com as legendas da TRI-B2.
- As unidades M33 a M35 não foram integradas.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/es/` (12 aulas novas)
- `radiant-app/src/features/student-checkpoints/batches/locales/es/` (12 lotes, `index.ts`, `presentations.ts`) e
  `LocalizedCurriculumCatalog.test.ts`
- `radiant-app/src/ui/diagrams/` (três arquivos em `specs/`, `diagramRegistry.ts`, `explainerSteps.test.ts`)
- `radiant-app/src/localization/diagramCopy.ts`, `radiant-app/src/test/fixtures/explainerSample.ts` e
  `ExplainerStepRenderer.stories.tsx`

## Documentação atualizada

- `docs/evidence/2026-12-23-trilha-mais-15/`: `tri-a3-lote-1-e-diagramas.md`, `tri-a3-vermelho.txt` e
  `tri-a3-capturas/` (16 imagens)

## Verificação (comando e resultado, com números)

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 308 suítes e 4.820 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- Testes de `scripts/content/` e `scripts/qa/`: 587 de 588. Só falha `register-source`, por falta do livro local.
- `rtg-lesson-lint` nos nove arquivos da TRI-B2, com os diagramas no registro: nove `OK`.
- 18 defeitos injetados, todos reprovados pelo teste que os cobre.
- Capturas no simulador (iOS 26.5): os três passos e o quadro com "reduzir movimento" de cada diagrama, a trilha e a m08
  com o aparelho em `es-MX`.

## Problemas encontrados

1. **A m11 reprova no contrato de estilo do app.** A regra `JARGON` (`radiant-app/scripts/copy-style-contract.mjs`,
   linha 7) proíbe "jornada". A frase é "Al final de la jornada la sala de RM está vacía"
   (`docs/content/es/aulas/m11.json`, linha 398). A palavra está certa em espanhol; a regra foi feita para o português.
   O verificador e a paridade aceitam a unidade.
2. **A trilha alterna espanhol e inglês.** A ordem é m01, m17, m02, m18, m03, m19... Com só este lote, quem usa o app em
   espanhol troca de idioma quase a cada unidade. Isso pesa na decisão de quando ligar a chave.
3. **O texto do cartão da unidade bloqueada passa da borda** quando o título é longo (m06, em `es-trilha-2.png`). Não
   medi nos outros idiomas e não corrigi.
4. **O dev client caiu uma vez** ao abrir em espanhol, dentro do Reanimated. A segunda abertura funcionou. Causa não
   investigada.

## Desvios do pedido e por quê

- m11 de fora. O pedido previa isso para recusa do verificador ou da paridade; apliquei a mesma regra ao contrato do app.
- Na mediana, o tom de cada ponto representa o valor do pixel. O roteiro não pedia tons; com cinco pontos iguais, a
  ordem não apareceria.
- `LocalizedCurriculumCatalog.test.ts` usava a m02 como unidade sem tradução. Agora ele acha sozinho a primeira que falta.

## Não feito ou não verificado

- Aceite do dono para os três desenhos.
- VoiceOver, TalkBack, Android, aparelho físico, tela pequena e texto ampliado.
- Leitura do espanhol por falante nativo.
- No simulador, só a m08 foi aberta, até a primeira pergunta. As outras 11 unidades têm só os testes.
- Os diagramas dentro de uma aula e as histórias em inglês e espanhol. O movimento do passo 1 não foi gravado.

## Decisões que esperam o dono

1. **m11:** trocar "jornada" por outra palavra (faixa C) ou fazer a regra valer só para o português (faixa A). Recomendo a
   segunda: a palavra é comum em espanhol e deve voltar nos próximos lotes.
2. **Aceite dos três diagramas**, pelas capturas.

## O que a próxima task precisa saber

- As legendas das três histórias são as da TRI-B2 antes da reescrita. Quando o texto mudar, atualize `EXPLAINER_LOTE_2`
  em `explainerSample.ts`. Os três diagramas pedem exatamente três passos.
- Antes de aceitar um lote em espanhol, rode também `npm run test:copy-style-contract` com os lotes gerados. O
  verificador de aula não aplica essa regra.
- Para abrir uma história direto no simulador:
  `xcrun simctl openurl <udid> "radiantapp://storybook?STORYBOOK_STORY_ID=<id>"`.
