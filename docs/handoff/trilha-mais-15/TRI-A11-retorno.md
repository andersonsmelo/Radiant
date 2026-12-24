# TRI-A11 — retorno

- **Estado:** CONCLUÍDA. Dez achados da TRI-A10 corrigidos: 3, 4, 5, 7, 8, 9, 10, 12, 13 e 14 (o 14 com um resto descrito abaixo).
- **Branch e PR:** `trilha/a11-acertos-do-espanhol`, PR em rascunho com base em `trilha/a10-percurso-espanhol` (número na resposta ao controlador)
- **Run do Loop:** `run-1798141971161-2a5c7bb1` (estado final e CI na resposta)
- **Não toquei** em `LessonFlowScreen.tsx` nem em `castLooks.ts`: os achados 1 e 2 são das PRs #170 e #181.

## Achado, arquivo, teste e captura

Capturas em `docs/evidence/2026-12-23-trilha-mais-15/tri-a11/`. "Visto falhar" está em `vermelho.txt`, e o mesmo teste passando, em `verde.txt`.

| # | O que mudou | Arquivo | Teste visto falhar | Captura |
| --- | --- | --- | --- | --- |
| 3 | O valor da medalha vem do catálogo, nos três idiomas, com singular | `JourneyMedal.tsx`, `journeyCopy.ts` | `JourneyMedal.test.tsx` | `76-perfil` (a árvore do aparelho traz "3 estrellas") |
| 4 | Em espanhol, marco é masculino, e insignia e tarjeta são femininas. O português já estava certo | `DecorationsScreen.tsx` | `DecorationsScreen.test.tsx` | `84-decoracoes`, `84b-decoracoes` |
| 5 | "$49.99 al año" e "$4.17 al mes": o valor mensal copia símbolo, lado e separadores do preço da loja | `SubscriptionScreen.tsx` | `SubscriptionScreen.flow.test.tsx` | `60-assinatura` |
| 7 | "Cerca de 1 minuto." em espanhol. O português tinha "Leva uns 1 minuto" e passou a "Leva cerca de" | `reviewCopy.ts` | `ReviewScreen.flow.test.tsx` | `85-repaso-fila` |
| 8 | "Falta 1." em espanhol e português. O inglês ("1 remaining") já servia para os dois números | `CheckpointScreen.tsx`, `checkpointCopy.ts` | `CheckpointScreen.flow.test.tsx` | `93-aval-bloqueada` |
| 9 | "Nadie recibió la solicitud. ¿Omito el episodio?" | `aulas/es/m36.json` e o lote gerado | Só texto: verificador e paridade | `20-m36-dialogo` |
| 10 | "Marcaste «Incorrecto»: acertaste", nos três idiomas | `TrueFalseStepRenderer.tsx`, `lessonFlowCopy.ts` | `NewFamilyRenderers.test.tsx` | `44-m23-certo-errado` |
| 12 | "Prueba de 30 minutos". Não havia outro uso de "muestra" com esse sentido | `heartsCopy.ts` | Só texto | `51-sem-vidas` |
| 13 | "Se abre al completar «…»" | `journeyCopy.ts` | Só texto | `04-faixa-bloqueada` |
| 14 | "…bloqueadas; Llamaré…" na folha, e "…bloqueadas, correcto" no leitor de tela, nos três idiomas | `AnswerFeedbackSheet.tsx`, `ConversationStepRenderer.tsx` | `AnswerFeedbackSheet.test.tsx`, `ConversationStepRenderer.test.tsx` | `31-m17-dialogo-erro` |

## Para o revisor

- **Preço (5):** só formatação. O número continua vindo de `price / 12`. O texto da loja só serve de molde quando os dígitos dele
  são exatamente os de `price`; se não forem, vale a formatação de antes. A mudança atinge os três idiomas: quem usa o app em português
  com a loja dos EUA passa de "US$ 1,92" para "$1.92", ao lado de "$22.99". Três testes antigos fixavam a mistura e foram atualizados.
- **Ponto e vírgula (14):** a junção nasce em `correctAnswerText`, dentro de `LessonFlowScreen.tsx`. Como esse arquivo está na PR #170, a
  limpeza ficou na folha que mostra o texto. Ela vale para qualquer resposta múltipla.
- **Resto do 14:** "¿Qué sabemos?. Todavía…" vem do nó da trilha (`JourneyTrail.tsx`, `"<título>. <estado>."`), e não do diálogo. Os
  roteiros Maestro leem esse formato, então não mexi.
- **Parecidos que não mudei:** o título sem aspas também existe em português e inglês (13), e a rodada rápida em inglês diz
  "False: correct" (10).

## Verificação

| Comando | Resultado |
| --- | --- |
| `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2 | Saída 0; 309 suítes, 4805 testes |
| Os oito arquivos de teste sem a correção | 29 falhas de 255 |
| `build-rtg-batches.mjs --check` | Em dia; só mudou o lote `es` da m36 |
| `rtg-lesson-lint.mjs --locale=es` na m36 | `OK` |
| `validateSourceParity`, es contra pt-BR e en-US, na m36 | 0 erro |

As capturas são de um iPhone 17 (iOS 26.5) em `es-MX`, criado para a task e apagado no fim, com o dev client que já existia e o espanhol ligado só no
Metro. Para chegar às telas, gravei no armazenamento do simulador uma aula concluída, um item de revisão vencido e as vidas.

## Não verificado

- Português e inglês na tela: só por teste.
- Loja de outro país: moedas com símbolo à direita, sem centavos ou com milhar foram conferidas só por teste.
- VoiceOver ouvido, Android, texto ampliado e leitura por falante nativo.
