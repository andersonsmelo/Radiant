# EUA-A9 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — as três partes estão entregues e validadas; a tela de planos em inglês não tem preço em dólar verificável, e quatro textos em português apareceram no QA e foram corrigidos além do limite que o prompt dava.
- **Branch e PR:** `eua/a9-qa-do-app-em-ingles`, criada de `origin/eua/a9c-correcoes-faixa-a` (`23346a9b`), com `origin/eua/b9c-correcoes-faixa-b` mesclada sem conflito; [PR #121](https://github.com/andersonsmelo/Radiant/pull/121), em rascunho, contra `eua/a9c-correcoes-faixa-a`.
- **Run do Loop:** três, um por parte, todos `closed` depois de `VALIDATION_PASSED`, `STEP_SUCCEEDED` e `RUN_CLOSED`: `run-1796401329205-19637345` (parte 1, 15 arquivos), `run-1796402151567-e550f942` (parte 2, 46 arquivos) e `run-1796410753194-8967eac3` (parte 3, 38 arquivos). Sessão do cérebro `brain-session-1796401328726-98ad2986`, fechada.

## Feito

### Parte 1 — junção e acertos de conteúdo (`e533bb38`)

1. `origin/eua/b9c-correcoes-faixa-b` mesclada. Os lotes regenerados não mudaram um byte depois da mescla.
2. **Mapa da trilha igual à aula nas 40 unidades.** Os dez casos listados nos retornos da EUA-A9c e da EUA-B9c receberam o texto da aula. Nos três com ressalva, a aula e o mapa receberam redação nova:
   - `m08`: "…to inspiration, rotation, and coverage criteria, and to safe adaptation, from the order to image review."
   - `m11`: "Learn MRI safety before you enter the room and the ideas behind the magnetic field, RF, signal, relaxation, weighting, coils, and artifacts, always ready to pause and call the team."
   - `s-md`: acrescenta "and does not prove live operation", a mesma fórmula de `s-rm` e `s-tc`.
3. **O gerador reprova mapa diferente da aula** (`rtg-en-US-unit-label-mismatch`), no título e no resumo, e também unidade que falte no mapa. O teste cobre os três casos.
4. **`m01`:** 13 campos voltaram de `they` para `she` ou `her`, nos três itens em que o sexo faz parte do caso: o checkpoint da gestação na `m01-04`, a transferência do teste de gravidez na `m01-04` e a transferência da mamografia na `m01-06`. O caderno lado a lado foi regenerado (6 aulas, 630 linhas).
5. **`m13-06`:** o feedback passou a dizer "call the radiation safety officer".

### Parte 2 — o que restava de interface em português (`03d96d66`)

6. **Os 83 literais foram para o catálogo nos dois idiomas, e o saldo de `copyBoundaryPending.json` é zero.** 69 chaves novas; o resto já tinha chave e só faltava ligar. Os módulos fora da árvore React leem o catálogo na hora do uso, por `activeCopy()`, em `localization/activeLocale.ts`.
7. `features/journey/components/nodeCopy.ts` e o teste dele saíram. Era código morto: só o próprio teste o importava, e a trilha já lia as mesmas 14 frases do catálogo.
8. **Créditos de imagens:** a tela abre um link por página de origem. Nas três figuras com duas URLs, os links saem numerados ("Ver a página de origem 1" e "2"). **Não muda arquivo gerado**, nem em pt-BR nem em inglês: o conserto está só em `ImageCreditsScreen.tsx`. Muda o português visível nessas três figuras, que antes tinham um link só, e ele não abria.
9. **Dois textos em inglês por imagem: vale unificar.** `rtgImageAlt.ts` é o que a aula mostra e foi corrigido na EUA-B9c para não entregar a resposta. `creditsMetadata.ts` repete as 22 imagens com outra redação e não recebeu essas correções. A tela de créditos poderia ler o texto alternativo de `rtgImageAlt.ts` e manter em `creditsMetadata.ts` só a modificação e as figuras. Não unifiquei.

### Parte 3 — QA do app em inglês no simulador

10. Onze roteiros Maestro em `radiant-app/.maestro/eua-a9/`, gerados por `scripts/qa/eua-a9-flows.mjs` a partir das aulas em inglês. Cobrem primeira abertura, trilha, seis aulas inteiras (as 16 famílias de interação, imagem real, bancada, laboratório e uma especialidade), avaliação, resultado, revisão, missões, liga, perfil, ajustes, créditos, licenças e planos.
11. Relatório em `docs/evidence/2026-11-29-lancamento-eua/a9/README.md`, com dez pranchas de capturas (147 telas), quatro leituras da árvore de acessibilidade e a lista de defeitos por gravidade.
12. Troca de idioma com progresso nos dois sentidos, e dois roteiros existentes em pt-BR.
13. **Quatro textos em português achados no QA foram corrigidos:** "Faltou marcar:" no retorno de múltipla seleção, o selo "3 seguidas", o nome "Profa. Lia" com o papel e a expressão lidos pelo leitor de tela, e a vírgula decimal em "1,5 m". 17 chaves novas no catálogo.

## Arquivos alterados

- Conteúdo: `content-manifest/rtg-2026/unidades-en-US.json`; `aulas/en-US/` de `m01`, `m08`, `m11`, `m13` e `s-md`; os cinco lotes correspondentes e `presentations.ts` em `locales/en-US/`; `scripts/content/build-rtg-batches.mjs` e o teste; o caderno `a4/m01-lado-a-lado.md`.
- Catálogo: `localization/pixelCopy.ts` (novo), `journeyCopy.ts`, `lessonFlowCopy.ts`, `catalog.ts`, `activeLocale.ts`, `copyBoundaryPending.json`, `copyBoundary.test.ts`, `localization.test.tsx`.
- Módulos que passaram a ler o catálogo: `ChoiceOption.tsx`, `dailyGoal.ts`, `defaultTrack.ts`, `BenchControlRow.tsx`, `CollimationImage.tsx`, `JourneyDefinitionService.ts`, `OnboardingService.ts`, `labModels.ts`, `pixelPhrases.ts`, `useReview.ts`, `ReviewScreen.tsx`, `HeuristicsService.ts`, `PixelIllustration.tsx`, `encouragement.ts`, `feedbackFor.ts`, `lessonCombo.ts`, `castRegistry.ts`, `castExpressions.ts`.
- Créditos: `ImageCreditsScreen.tsx` e o teste.
- Removidos: `nodeCopy.ts` e `nodeCopy.test.ts`.
- QA: `scripts/qa/eua-a9-flows.mjs` e o teste; 11 roteiros em `radiant-app/.maestro/eua-a9/`; 15 arquivos em `docs/evidence/2026-11-29-lancamento-eua/a9/`.
- Da mescla, sem edição minha: os 44 arquivos da EUA-B9c.

## Documentação atualizada

- `docs/evidence/2026-11-29-lancamento-eua/a9/README.md` (novo), o caderno da `m01` e este retorno. `docs/STATUS.md`, `docs/FILA.md`, `docs/store`, `docs/legal` e `docs/content/eua` não foram tocados.

## Verificação (comando e resultado, com números)

Conteúdo e app em Node 20.20.2; `loop` em Node 24.14.1.

- **Mapa igual à aula:** um script comparou título e resumo das 40 unidades → 10 diferenças antes, 0 depois. `node scripts/content/build-rtg-batches.mjs --check` → `ok: true`. Com o resumo da `m01` do mapa desfeito de propósito, o `--check` e o teste dos lotes versionados reprovaram com `rtg-en-US-unit-label-mismatch:m01:summary`. `node --test scripts/content/build-rtg-batches.test.mjs` → 17/17.
- **Lint das cinco aulas editadas:** `rtg-lesson-lint.mjs` → 5/5 `OK`.
- **Saldo da guarda:** `EUA_A3_COPY_DETAILS=1 npx jest src/localization/copyBoundary.test.ts` listava 83 literais em 14 arquivos e passou a listar zero. A única exceção nova na guarda é o separador `" e "` das duas URLs, com o motivo escrito.
- **Português igual:** os testes existentes que afirmam as frases em português passaram sem edição, e um teste novo afirma a mesma frase nos dois idiomas para falas do Pixel, incentivos, laboratório, trilha padrão, retorno de múltipla seleção, elenco, selo e valor da bancada.
- **Créditos:** o teste novo reprovou antes do conserto, com o endereço `https://commons.wikimedia.org/… e https://togotv.dbcls.jp/…`, e passou depois: 99 links, todos com um endereço só.
- **Gate do app na parte 2**, `EXPO_NO_DOTENV=1 CI=1 npm run quality`: a primeira execução reprovou 1 suíte em 302 (o inventário de armazenamento leu a chave `journeyDefinitionKeyIdea` como chave de armazenamento; renomeei para `journeyDefinitionMainIdea`). A validação do Loop passou em seguida.
- **Simulador:** iPhone 17 Pro, iOS 26.5, binário Debug 1.7.0 (3), Maestro 2.7.0. Na rodada final, 9 roteiros em inglês passaram na primeira tentativa; `progresso-en-us` e `a11y-m28-06` passaram na rodada anterior. Em pt-BR, `boot-to-home.yaml` passou em 116 s e `rtg-2026/s-us-aula-01.yaml` em 145 s.
- **Varredura das 147 capturas finais:** OCR comparado com o catálogo e as aulas em inglês → 13 palavras fora do corpus, todas ruído de OCR ou texto da licença da fonte; zero em português, zero chave crua, zero vírgula decimal, zero data brasileira.
- **Contrato dos roteiros:** `node --test radiant-app/scripts/maestro-contract.test.mjs` → 14/14 com os 11 roteiros novos. `node --test scripts/qa/eua-a9-flows.test.mjs` → 2/2.
- **`loop validate`:** partes 1 e 2 → `VALIDATION_PASSED`, 15/15, no primeiro ciclo de cada run. Parte 3 → `VALIDATION_PASSED`, 15/15, no primeiro ciclo, com simulador e Metro desligados. A validação cobriu a árvore do commit da parte 3, ainda sem esta linha.
- Simulador desligado e Metro encerrado no fim (`xcrun simctl list devices booted` vazio, porta 8081 livre). Checkout principal de volta em `claude/lancamento-eua`.

## Problemas encontrados

- **A guarda de textos olha os arquivos pelo nome.** Os quatro defeitos de texto do QA estavam em `feedbackFor.ts`, `lessonCombo.ts`, `castRegistry.ts` e `castExpressions.ts`, que ela não lia. Acrescentei os quatro ao padrão. Outro módulo `.ts` fora do padrão pode esconder literal; nas telas percorridas a varredura não achou mais nenhum.
- **A liga vem desligada sem a variável de ambiente.** Com `EXPO_NO_DOTENV=1`, a rota `/league` volta para a trilha. A rodada final ligou `EXPO_PUBLIC_ENABLE_LEAGUE=true`, como o perfil de produção.
- **O Babel copia o valor de um getter ao espalhar o objeto.** No `labModels.ts`, o rótulo ficava preso ao idioma da carga; o objeto passou a ser montado sem espalhamento, e o teste cobre a troca de idioma.
- **Partida do dev client:** com `clearState`, o menu dele sobe por cima da apresentação depois de o pacote carregar. Os roteiros novos esperam por ele antes de dispensar.
- **A primeira abertura tem um slide, e o botão dela entra direto na primeira aula.** O passeio segue esse caminho.
- A máquina esteve dividida com outros processos (Google Drive, vídeo, outras sessões), com carga de 1 minuto perto de 7. As validações passaram mesmo assim.

## Desvios do pedido e por quê

- **Corrigi quatro defeitos que não eram texto já no catálogo.** O prompt mandava corrigir na parte 3 só texto do catálogo e listar o resto. Os quatro eram português visível em tela de aula em inglês, da mesma natureza dos 83 da parte 2, que a guarda não tinha contado. Levei os três de texto ao catálogo. O quarto, a vírgula decimal, é formato e não texto: mudei uma linha em `BenchControlRow.tsx`, porque a parte 2 já tinha feito o mesmo no laboratório e a tela mostrava "1,5 m" ao lado de "44.4%". Se o controlador preferir, os dois commits são separáveis.
- **Removi `nodeCopy.ts` em vez de migrá-lo.** Era código morto com teste próprio.
- **`dailyGoal.ts` perdeu o campo `label`.** Ninguém o lia; a tela de ajustes já usava as chaves `settingsTier*`.
- **Capturas em pranchas, e não um arquivo por tela.** Dez JPEG somam 3,4 MiB; as 147 capturas originais somariam mais de 60 MiB.
- **A tela de planos não foi lançada pelo Xcode.** A configuração local do StoreKit é brasileira, e mostraria reais e nomes em português.
- O gerador dos roteiros em inglês entrou em `scripts/qa/`, com teste, para a EUA-B9 poder repetir as capturas.

## Não feito ou não verificado

- Preço em dólar e nome dos produtos em inglês na tela de planos.
- Classificação da liga: só o estado "Game Center Unavailable" foi visto.
- Folha de vidas, tela de conquista, escolha da meta diária, lembrete e as falas do Pixel na tela.
- O idioma pelo aparelho, sem o argumento de lançamento.
- Revisão com item devido.
- Android. Áudio do VoiceOver.
- As 23 divergências de termo entre as faixas não foram aplicadas.
- As traduções novas (86 chaves) são de modelo, sem segunda leitura.

## Decisões que esperam o dono

- Aceitar ou desfazer as quatro correções feitas além do limite do prompt.
- A redação nova dos resumos de `m08`, `m11` e `s-md`.
- Unificar ou não os dois textos em inglês por imagem.
- Configuração do StoreKit para os EUA, que depende do preço (D6).
- O texto da revisão sem item devido ("Content Updated"), que é o mesmo nos dois idiomas.
- O merge da PR.

## O que a próxima task precisa saber

- **EUA-B9 (capturas de loja):** `node scripts/qa/eua-a9-flows.mjs` regenera os roteiros; `telas.yaml` percorre todas as telas em inglês. Suba o Metro com `EXPO_PUBLIC_ENABLE_LEAGUE=true` para a liga existir. A tela de planos sai sem preço enquanto o StoreKit local for brasileiro.
- Texto novo de interface fora de componente React usa `activeCopy()` de `localization/activeLocale.ts`, chamado na hora do uso e nunca no topo do módulo.
- Chave do catálogo com `Key` ou `Prefix` no nome reprova o inventário de armazenamento.
- Ao mudar título ou resumo de uma unidade em inglês, mude a aula e o mapa juntos: o gerador reprova a diferença.
- Antes de `loop validate`: `ls -d radiant-app/node_modules radiant-api/node_modules`, simulador e Metro desligados.
