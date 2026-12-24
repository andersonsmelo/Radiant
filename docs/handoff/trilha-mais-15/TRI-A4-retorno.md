# TRI-A4 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS: o cartão bloqueado também mudou em pt-BR e en-US, porque o defeito existia neles.
- **Branch e PR:** `trilha/a4-acertos-do-espanhol`, PR em rascunho com base em `trilha/a3-espanhol-lote-1-e-diagramas` (número na resposta ao controlador)
- **Run do Loop:** `run-1798065017843-5efd73a2` (estado final na resposta)

## Feito

1. **Jargão por idioma:** a classe `jargon` deixou de olhar os lotes em `es`. pt-BR e en-US continuam cobertos como antes,
   e as outras duas classes continuam valendo em espanhol.
2. **m11 em espanhol:** cópia byte a byte da TRI-C2, com o lote gerado. Os lotes de pt-BR e en-US não mudaram.
3. **Marco de fim de unidade:** "Unidad completada" em todas as 40 unidades, traduzidas ou não. A frase da tela de
   conquista tinha o mesmo defeito e foi junto.
4. **Cartão da unidade bloqueada:** o texto quebra dentro da borda, e o nome da unidade nunca é cortado.

## Arquivos alterados

- `radiant-app/scripts/copy-style-contract.mjs` e o teste
- `content-manifest/rtg-2026/aulas/es/m11.json` e, em `radiant-app/src/features/student-checkpoints/batches/locales/es/`,
  `rtg-2026-m11.ts`, `index.ts` e `presentations.ts`
- `radiant-app/src/features/student-checkpoints/`: `batches/rtgLocaleOverlay.ts`, `batches/rtgBatchFactory.ts`,
  `ProductionCurriculumCatalog.ts` e `LocalizedCurriculumCatalog.test.ts`
- `radiant-app/src/features/journey/components/JourneyLevelBand.tsx` e o teste

## Documentação atualizada

- `docs/evidence/2026-12-23-trilha-mais-15/`: `tri-a4-acertos-do-espanhol.md`, `tri-a4-vermelho.txt` e
  `tri-a4-capturas/` (7 imagens)

## Verificação (comando e resultado, com números)

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 308 suítes e 4.822 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- Testes de `scripts/content/` e `scripts/qa/`: 587 de 588. Só falha `register-source`, por falta do livro local, como na
  TRI-A3.
- Três testes novos e a asserção do contrato sobre os textos reais, vistos falhando antes do conserto; cinco defeitos
  injetados depois, todos reprovados.
- Capturas no simulador (iOS 26.5), com a chave ligada: marco e cartão em `es-MX`, abertura da m11, e o cartão antes e
  depois em inglês e português.

## Problemas encontrados

1. **O cartão bloqueado passava da borda nos três idiomas.** Em inglês, "Geometry, Technique, and Image Quality"; em
   português, "Abre ao concluir Formação da imagem digital".
2. **Outros textos em inglês na trilha em espanhol:** só conteúdo ainda sem tradução, que são 26 nomes de unidade e 169
   títulos de aula. Nenhum texto de interface da trilha ficou em inglês.
3. **Fora da trilha, não corrigidos:** os links legais abrem as páginas em inglês. A home antiga resolve o idioma sem a
   flag, mas hoje está fixa em pt-BR. O widget, desligado, usa essa mesma home e mostraria "revisar a aula" em português em
   qualquer idioma.
4. **O dev client caiu uma vez** (`SIGBUS`, 19:45), com o Metro recarregando enquanto eu trocava arquivos para injetar
   defeitos. O relatório cita `worklets` e o agendador do React Native. Não investiguei; as aberturas seguintes funcionaram.

## Desvios do pedido e por quê

- **pt-BR e en-US mudaram no cartão bloqueado.** O pedido era não mudar, mas o texto deles também saía do cartão. A largura,
  as cores e as fontes são as mesmas; muda a quebra das linhas, e alguns cartões ganham uma linha.
- **O nome da unidade perdeu o teto de duas linhas.** Com o texto dentro do cartão, uma simulação com a fonte do app indicou
  que o teto passaria a cortar três nomes em pt-BR e um em espanhol.

## Não feito ou não verificado

- Android, aparelho físico, tela pequena, texto ampliado, VoiceOver e TalkBack.
- Os cartões com nome de três linhas (m23, m28, m32, s-tc e s-ir em pt-BR; m09 e m13 em espanhol) não foram vistos no
  simulador. A previsão vem da simulação com a fonte.
- A tela de conquista em espanhol: o texto está coberto por teste, sem captura.
- Da m11, só a abertura da aula 1 foi vista. O espanhol não foi lido por falante nativo.
- O widget e a home antiga foram lidos no código, não executados.

## Decisões que esperam o dono

Nenhuma nova. Seguem abertas as da TRI-A3: o aceite dos três diagramas e o momento de ligar a chave.

## O que a próxima task precisa saber

- Lote novo em espanhol não esbarra mais em "jornada". O contrato não lê os catálogos de `src/localization/`, em nenhum
  idioma.
- O texto do marco de fim de unidade mora em `rtgRewardCopy` (`rtgLocaleOverlay.ts`). Os lotes gerados ainda o repetem, e o
  `--check` acusa se um lado mudar sem o outro.
