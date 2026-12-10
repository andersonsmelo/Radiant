# EUA-B7a — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — as 4 especialidades (`s-rm`, `s-rt`, `s-tc`, `s-us`) estão traduzidas para inglês americano (`en-US`), aprovadas em lint, paridade de fonte e paridade de lote, com os 4 overlays (`locales/en-US/rtg-2026-s-rm.ts`, `s-rt.ts`, `s-tc.ts`, `s-us.ts`) e `locales/en-US/index.ts` regenerados e verificados com `build-rtg-batches.mjs --check`, sem alteração em `pt-BR` nem em `content-manifest/rtg-2026/imagens.json`. A tela de créditos das imagens (`ImageCreditsScreen`) teve levantamento integral e tradução das notas editoriais/conectores nossos em português nos 17 registros afetados do campo `author` (preservando nomes de autores, títulos originais e licenças, sem editar `imagens.json` nem `figuras.json`). O glossário incorpora todas as 52 linhas de dados de termos da Faixa A (`EUA-A6-retorno.md`, 53 linhas com cabeçalho) e os termos novos de `s-rm`, `s-rt`, `s-tc` e `s-us`, com as novas divergências entre faixas listadas abaixo sem decisão unilateral.
- **Branch e PR:** `eua/b7a-especialidades-e-creditos` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/b6-traducao-m25-m32` (`150b0b56`, histórico preservado intacto); PR aberta contra `eua/b6-traducao-m25-m32` (1 commit por unidade `s-rm`, `s-rt`, `s-tc`, `s-us` + commit do índice `locales/en-US/index.ts` + commit da localização de notas editoriais nos créditos + commit do glossário e deste retorno).
- **Run do Loop e sessão cerebral:** `run-1796302956070-1f456392` e `brain-session-1796302954496-ce4f8b7d` (worktree `../Radiant-eua-b`, 15 arquivos declarados desde a abertura; validação 15/15 `VALIDATION_PASSED` e fechamento em comandos separados reportados na PR e na resposta final).

## Feito

- **Ambiente e alinhamento inicial:** lidas as memórias `core` e `lancamento-eua/estado` no Serena, `AGENTS.md`, `docs/content/eua/glossario-pt-en.md`, `docs/content/eua/guia-de-estilo-en-US.md`, `EUA-A4-retorno.md` e `EUA-A6-retorno.md` (`git show origin/eua/a6-traducao-m10-m16:docs/handoff/lancamento-eua/EUA-A6-retorno.md`). Conferido que `radiant-app/node_modules` e `radiant-api/node_modules` estavam ausentes na worktree e que ambos os `package-lock.json` eram idênticos aos do checkout principal (`cmp -s`); clonadas as duas pastas com `cp -cR` antes de abrir o run, com `git status --porcelain` limpo.
- **Tradução `en-US` das 4 especialidades (`s-rm`, `s-rt`, `s-tc`, `s-us`) e regeneração dos overlays:**
  - `s-rm` — *MRI Deep Dive* (`s-rm.json` + `rtg-2026-s-rm.ts`: 8 aulas, 40 interações, 16 checkpoints, 16 itens de recuperação)
  - `s-rt` — *Radiation Therapy Deep Dive* (`s-rt.json` + `rtg-2026-s-rt.ts`: 8 aulas, 40 interações, 16 checkpoints, 16 itens de recuperação)
  - `s-tc` — *Computed Tomography Deep Dive* (`s-tc.json` + `rtg-2026-s-tc.ts`: 8 aulas, 40 interações, 16 checkpoints, 16 itens de recuperação)
  - `s-us` — *Ultrasound for the Technologist* (`s-us.json` + `rtg-2026-s-us.ts`: 6 aulas, 30 interações, 12 checkpoints, 12 itens de recuperação)
  - **Total traduzido:** 30 aulas, 150 interações, 60 itens de checkpoint e 60 itens de recuperação (`30` pares `guided` + `transfer`), preservando IDs, tipos, gabaritos, coordenadas, ordem, contagens e todos os campos internos (`sources`, `competency`, `diagramIdeas`) byte a byte iguais ao `pt-BR`.
- **Levantamento e tradução da tela de créditos das imagens (`ImageCreditsScreen`):**
  - **O que já saía em `en-US` antes da EUA-B7a:**
    - Cabeçalho e navegação (`settingsBack`, `settingsTitle`, `settingsCredits` em `radiant-app/src/localization/settingsCopy.ts`).
    - Rótulos e links dos cartões (`creditsRadiograph`, `creditsIllustration`, `creditsAuthor`, `creditsLicense`, `creditsModification`, `creditsViewSource`, `creditsViewLicense`, `creditsPublicDomain` e rótulos de acessibilidade em `radiant-app/src/localization/creditsCopy.ts`).
    - Descrições `alt` e `modification` de todos os 48 registros (22 de `RTG_IMAGES` + 26 de `RTG_FIGURE_CREDITS`) via `creditsMetadataEnUS` em `radiant-app/src/localization/creditsMetadata.ts` (auditados: 0 português e 0 vírgulas decimais).
    - Campo `license`: `"Domínio público"` (6 registros) já era convertido para `"Public Domain"` via `t('creditsPublicDomain')`; demais licenças (`CC0 1.0`, `CC BY 2.0`, `CC BY 2.5`, `CC BY 3.0`, `CC BY 4.0`, `ISC`) permanecem literais por exigência de atribuição.
    - `FontLicensesScreen.tsx` (`settingsFontLicenses`, `settingsSoraTitle`, `settingsSoraNotice` e `soraLicense`) já estava integralmente em inglês para `en-US`.
  - **O que ainda saía em português para um usuário em `en-US` (e origem de cada texto):**
    - Exclusivamente notas editoriais e conectores redigidos por nós em português dentro do campo `credit.author` em **17 de 48 registros** de `radiant-app/src/features/student-checkpoints/batches/rtgImages.ts` (gerado a partir de `content-manifest/rtg-2026/imagens.json` e `content-manifest/rtg-2026/figuras.json`):
      - **11 de 22 itens em `RTG_IMAGES` (origem `content-manifest/rtg-2026/imagens.json`):** 5 imagens com sufixo editorial `", acervo próprio, anonimizado"` (`m28:tc-axial-abdome-superior-01`, `m28:tc-axial-pelve-01`, `m28:tc-axial-pescoco-01`, `m29:rm-ponderacoes-encefalo-01`, `m29:rm-supressao-gordura-01`); 1 imagem com nota `", figura de "` (`m30:dxa-quadril-coluna-01`); 5 imagens com conjunção `" e "` entre autores (`m23:torax-artefato-colar-01`, `m29:rm-artefato-movimento-axial-01`, `m29:rm-artefato-metal-ombro-01`, `m29:rm-movimento-sagital-referencia-01`, `m29:rm-movimento-sagital-artefato-01`).
      - **6 de 26 itens em `RTG_FIGURE_CREDITS` (origem `content-manifest/rtg-2026/figuras.json`):** `esqueleto-axial-apendicular` (`"(derivada de Human skeleton front, de ...)"`); `joelho-frente-e-perfil` (`"(crédito pedido pelo autor: ...)"`); `coluna-regioes`, `ossos-do-pe` e `circulacao-dupla` (`" e "` e `"(edição)"`); `contraste-no-corpo` (`" e "` entre os nomes dos dois kits Servier).
  - **O que foi traduzido e como:**
    - Criada a função pura `localizeCreditAuthorEnUS(author)` em `radiant-app/src/localization/creditsMetadata.ts` e aplicada em `ImageCreditsScreen.tsx` somente quando `locale === 'en-US'`, traduzindo apenas nossas notas editoriais e conectores (`", acervo próprio, anonimizado"` → `", personal archive, anonymized"`, `", figura de "` → `", figure by "`, `"(derivada de ..., de "` → `"(derived from ..., by "`, `"(crédito pedido pelo autor: "` → `"(attribution requested by the author: "`, `"(edição)"` → `"(editing)"`, conector `" e "` entre nomes/kits → `" and "`).
    - Nomes próprios de autores, títulos originais das obras/periódicos (`Human skeleton front`, `Radiologia Brasileira`, `SMART-Bones`, atribuição literal de Patrick J. Lynch / C. Carl Jaffe) e nomes de licença permanecem intactos; nenhum dado pessoal do dono foi escrito em arquivo novo ou editado; `content-manifest/rtg-2026/imagens.json` e `figuras.json` não foram tocados.
    - Cobertura de teste ampliada em `ImageCreditsScreen.test.tsx` garantindo ausência das expressões portuguesas em todos os 48 autores em `en-US` e preservação das atribuições originais.
- **Glossário atualizado (`docs/content/eua/glossario-pt-en.md`, nova Seção `5.10`):**
  - **§ 5.10.1:** incorporadas todas as **52 linhas de dados** de termos da Faixa A (`m10`–`m16`, lidas de `EUA-A6-retorno.md`; 53 linhas incluindo o cabeçalho da tabela), cada uma com unidade/aula citadas.
  - **§§ 5.10.2–5.10.5:** incorporados todos os termos técnicos novos de `s-rm`, `s-rt`, `s-tc` e `s-us`, cada linha citando explicitamente a unidade e as aulas onde o termo aparece e marcando `a confirmar pelo tecnólogo` onde não há referência terminológica exclusiva dos EUA ou há preferência em aberto.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/s-rm.json`, `s-rt.json`, `s-tc.json`, `s-us.json` (4 arquivos criados)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-s-rm.ts`, `rtg-2026-s-rt.ts`, `rtg-2026-s-tc.ts`, `rtg-2026-s-us.ts` (4 overlays gerados por `build-rtg-batches.mjs`)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/index.ts` (atualizado pelo gerador)
- `radiant-app/src/localization/creditsMetadata.ts` (editado: `localizeCreditAuthorEnUS`)
- `radiant-app/src/features/settings/screens/ImageCreditsScreen.tsx` (editado: aplica `localizeCreditAuthorEnUS` em `en-US`)
- `radiant-app/src/features/settings/screens/ImageCreditsScreen.test.tsx` (editado: testa os 48 autores em `en-US` e preservação das atribuições)
- `docs/content/eua/glossario-pt-en.md` (editado: nova Seção `5.10`)
- `docs/handoff/lancamento-eua/EUA-B7a-retorno.md` (criado)

## Documentação atualizada

- `docs/content/eua/glossario-pt-en.md` (Seção `5.10` com os termos da EUA-A6 e das 4 especialidades).
- `docs/handoff/lancamento-eua/EUA-B7a-retorno.md` (este retorno).
- `docs/STATUS.md`, `docs/FILA.md`, `docs/store/`, `docs/legal/`, `content-manifest/rtg-2026/imagens.json`, `figuras.json` e todos os arquivos em `pt-BR` **não foram tocados**.

## Verificação (comando e resultado, com números)

Todas as verificações de conteúdo e testes de app rodaram em **Node `v20.20.2`**; comandos `loop` em **Node `v24.14.1`**:

- **Lint das 4 especialidades:** `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/s-{rm,rt,tc,us}.json` → **`4/4 OK` (`0` erros)**.
- **Gerador e verificação de defasagem:** `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check` → **`ok: true`** (`21` overlays `en-US` válidos nesta branch: `m01`, `m17`–`m32`, `s-rm`, `s-rt`, `s-tc`, `s-us`; `0` bytes alterados em `pt-BR` e em `presentations.ts`).
- **Conferência no que o aluno vê (lotes gerados `locales/en-US/rtg-2026-{s-rm,s-rt,s-tc,s-us}.ts`, ignorando apenas as 2 linhas de comentário de cabeçalho do gerador):**

| Unidade | Lint | Paridade fonte/lote | Aulas (pt/en) | Interações (pt/en) | Checkpoint (pt/en) | Recuperação (pt/en) | Português no lote gerado | `imageAlt` herdado (`imagens.json`) | `ARRT`/`ASRT` | `en-GB` | Vírgula decimal |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `s-rm` | 0 | 0 / 0 | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 | 0 | 0 (sem `imageRef`) | 0 | 0 | 0 |
| `s-rt` | 0 | 0 / 0 | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 | 0 | 0 (sem `imageRef`) | 0 | 0 | 0 |
| `s-tc` | 0 | 0 / 0 | 8 / 8 | 40 / 40 | 16 / 16 | 16 / 16 | 0 | 0 (sem `imageRef`) | 0 | 0 | 0 |
| `s-us` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 12 / 12 | 0 | 0 (sem `imageRef`) | 0 | 0 | 0 |

- **Scripts de conteúdo:** `node --test --test-concurrency=1 scripts/content/{rtg-parity,rtg-lesson-lint,build-rtg-batches,audit-production-batches}.test.mjs` → **`172/172` passaram**.
- **Tela de créditos e fronteira de localização:** em `radiant-app`, `EXPO_NO_DOTENV=1 ./node_modules/.bin/jest --runInBand src/features/settings/screens/ImageCreditsScreen.test.tsx src/localization/copyBoundary.test.ts` → **`9/9` passaram (2 suítes)**; `eslint` nos 3 arquivos alterados → **`0` erros**.
- **Contrato de documentação:** `node scripts/qa/docs-contract.mjs` → **`PASS`**.
- **Validação completa do Loop (`loop validate --run run-1796302956070-1f456392`, 15 validadores) e fechamento (`step finish` → `run close` → `brain session close`):** executados após a finalização dos arquivos e reportados com tempos exatos na PR e na resposta final.

## Divergências terminológicas novas entre Faixa A (EUA-A6) e Faixa B (EUA-B5 / EUA-B6 / EUA-B7a) — sem decisão

Acrescidas às 11 divergências já listadas em `EUA-B6-retorno.md` (nenhuma decidida unilateralmente; todas seguem para arbitragem do tecnólogo em D5):

| Termo (pt-BR) | Escolha Faixa A (EUA-A6) + aulas | Escolha Faixa B (EUA-B5 / B6 / B7a) + aulas |
| --- | --- | --- |
| `dobra` / `dobramento` (artefato de RM) | `wraparound` (`m11-05`) | `wrap-around` / `aliasing` (`m29`, `s-rm`) |
| `bobina de recepção` | `receive coil` (`m11-05`) | `receiver coil` (`m29`, `s-rm`) |
| `almofadas isolantes` / `almofadas secas não condutoras` (RM) | `insulating pads` (`m11-05`) | `dry, nonconductive pads` (`s-rm-06`) |
| `área sem sinal` / `vazio de sinal` (RM) | `signal loss` (`m11-05`) | `signal void` (alternado com `signal loss`, `m29`, `s-rm`) |
| `bloco acolchoado` (DXA) | `padded positioning block` (`m12-05`) | `padded block` (`m30`) |
| `aquisição helicoidal` / `modo helicoidal` (TC) | `helical scanning` (`m10-03`) | `helical mode` (`s-tc-02`) |
| `serviço-escola` | `teaching clinic` (`m16-01`) | `teaching lab` / `clinical training site` (`m18`–`m26`, `s-rm`, `s-us`) |
| `acompanhante` | `person accompanying the patient` (`m16-04`) | `companion` / `family member` (`m17`–`m32`, `s-rm`, `s-rt`, `s-tc`) |
| `apoios do serviço` / `apoios de posicionamento` | `positioning supports` (`m16-02`) | `positioning aids` / `foam support` (`m27`, `m30`, `m31`, `s-rt`) |
| `enfermaria` | `ward` (`m16-03`) | `hospital ward` (`m25`) e `ward` (`m21`, `m25`) |
| `cadastro` / `prontuário` | `patient record` (`m14-02`) | `medical record` / `patient chart` (`m01`, `m17`–`m32`, `s-rt`) |

## Problemas encontrados

1. **Contagem de linhas da tabela em `EUA-A6-retorno.md`:** o prompt mencionava "53 linhas de termos"; o arquivo `origin/eua/a6-traducao-m10-m16:docs/handoff/lancamento-eua/EUA-A6-retorno.md` contém **52 linhas de dados** (linhas 101–152; 53 somando a linha de cabeçalho da tabela). Todas as 52 linhas de dados foram incorporadas integralmente à § 5.10.1 do glossário.
2. **Achado lateral em `sourcePage` de 3 figuras (sem alterar `figuras.json`):** `coluna-regioes`, `ossos-do-pe` e `femur-proximal-e-quadril` em `rtgImages.ts` (origem `content-manifest/rtg-2026/figuras.json`) têm duas URLs concatenadas por `" e "` no campo `sourcePage`. Esse texto não aparece visualmente na tela, mas `Linking.openURL(credit.sourcePage)` recebe a string composta; fica registrado para correção futura pela Faixa A sem tocar em `figuras.json` nesta rodada.

## Desvios do pedido e por quê

- Nenhum desvio. A tradução das notas editoriais de autoria na tela de créditos foi implementada exclusivamente em `radiant-app/src/localization/creditsMetadata.ts` + `ImageCreditsScreen.tsx` + `ImageCreditsScreen.test.tsx`, sem editar `content-manifest/rtg-2026/imagens.json` nem `figuras.json`.

## Não feito ou não verificado

- Campo `alt` de `content-manifest/rtg-2026/imagens.json` (escopo da Faixa A nesta rodada; não tocado).
- Correção do `sourcePage` composto por duas URLs com `" e "` nas 3 figuras de `figuras.json` (fora do escopo da EUA-B7a).
- Nenhum simulador, build EAS, console de loja ou e-mail foi acionado.

## Decisões que esperam o dono

1. **Encaminhar as 11 novas divergências entre Faixa A e Faixa B** (tabela acima, somadas às 11 da EUA-B6) e os termos marcados `a confirmar pelo tecnólogo` na § 5.10 do glossário para a revisão do tecnólogo dos EUA (D5).
2. **Merge da PR** na `eua/b6-traducao-m25-m32`.

## O que a próxima task precisa saber

- **Faixa A (integração das faixas):** ao mesclar `eua/b7a-especialidades-e-creditos` com a branch de `s-ir`, `s-md`, `s-mn`, `s-od`, rode `node scripts/content/build-rtg-batches.mjs` e `--check` para recompor `locales/en-US/index.ts` com as 40 unidades completas em `en-US`.
- **Tela de créditos:** `ImageCreditsScreen` agora renderiza 0 português em `en-US` para os 48 créditos atuais (`alt`, `modification`, rótulos, `"Public Domain"` e notas editoriais em `author`). Se a Faixa A adicionar novas imagens/figuras ou novos padrões de nota editorial em `author`, atualizar `creditsMetadataEnUS` e `localizeCreditAuthorEnUS` em `radiant-app/src/localization/creditsMetadata.ts` (guardado por `ImageCreditsScreen.test.tsx`).
- **Auditoria de links de origem:** verificar `sourcePage` em `content-manifest/rtg-2026/figuras.json` para `coluna-regioes`, `ossos-do-pe` e `femur-proximal-e-quadril` (duas URLs unidas com `" e "`).
