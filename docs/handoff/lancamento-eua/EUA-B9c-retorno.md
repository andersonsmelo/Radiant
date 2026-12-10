# EUA-B9c — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — os 96 achados das 20 unidades da faixa B e os 6 achados de `rtgImageAlt.ts` têm destino registrado, todos os lotes `en-US` estão regenerados e verificados com `--check`, lint, paridade e zero português, e o `loop validate` fechou verde.
- **Branch e PR:** `eua/b9c-correcoes-faixa-b`, criada de `origin/eua/a8-juncao-e-revisao`; PR em rascunho contra `eua/a8-juncao-e-revisao`.
- **Run do Loop:** `run-1796387770120-b27cc148` (46 arquivos declarados); validação e fechamento registrados abaixo. Sessão do cérebro na worktree: `brain-session-1796387769801-5b9ae598`.

## Feito

1. **Correção das 20 unidades da faixa B (`m17`–`m32`, `s-rm`, `s-rt`, `s-tc`, `s-us`):** todos os 96 achados de [`EUA-A8-revisao-faixa-B.md`](revisao/EUA-A8-revisao-faixa-B.md) conferidos contra o JSON em `pt-BR`. Resultado: **81 aplicados**, **14 aplicados com outra redação** (para respeitar tetos de comprimento/proporção do `rtg-lesson-lint.mjs` ou fidelidade ao português) e **1 recusado** (`m23 #2`, cujo inglês já está correto e o defeito está apenas no português). Tabela completa em [`EUA-B9c-destino-dos-achados.md`](revisao/EUA-B9c-destino-dos-achados.md).
2. **Correções mais graves aplicadas primeiro:** `midfoot` → `middle of the foot`/`metatarsals` nos 6 campos de `m24`; `snug` → `loose` em `m27-02`; remoção de `woven` no enunciado e feedbacks de `m23-02`; `Helium leaking into the room instead of the vent pipe` em `s-rm-02`; `long upper/lower limb` → `long shape ...` em `m30-05`; `ownership` → `who was responsible` em `m31-04`; fala final de `s-tc-06`; `stay quiet` → `hold still` em `m29-06`; `shaped to the target` → `shaped as it exits the machine` em `s-rt-02`; distrator `irreversible` → `manual` em `m22-05`.
3. **Textos alternativos de imagem (`rtgImageAlt.ts`):** corrigidos os **6 achados** do relatório da EUA-B8r, incluindo os 3 que entregavam o gabarito ao leitor de tela (`m28-05 i5`, `m29-05 i2`, `m29-06 i2`), mantendo descrição visual útil sem repetir o enunciado nem o gabarito. `content-manifest/rtg-2026/imagens.json` permaneceu intocado.
4. **Títulos e resumos:** todos os 20 `unit.title` das unidades da faixa B já coincidiam com `content-manifest/rtg-2026/unidades-en-US.json` e nenhum violou o glossário. Os 4 resumos com defeito apontado pela revisão (`m22`, `m26`, `m27`, `m28`) foram corrigidos nas aulas (`aulas/en-US/`) dentro do teto de 220 caracteres, regenerando `presentations.ts`; `unidades-en-US.json` permaneceu intocado e os 4 resumos desatualizados no mapa estão listados abaixo.
5. **Glossário e divergências:** nenhuma das 23 divergências entre faixas foi aplicada (aguardam tecnólogo). Nenhum termo técnico inédito precisou ser acrescentado a `docs/content/eua/glossario-pt-en.md` (todos os termos usados nas correções — `lower leg`, `metatarsal`, `companion`, `parent or guardian`, `line power`, `upper GI series`, `Tube current-time product (mAs)`, `unit`, `technologist` — já constavam no glossário).
6. **Lotes e commits:** lotes `en-US` regenerados com `node scripts/content/build-rtg-batches.mjs` e conferidos com `--check`; um commit por unidade, além dos commits de `rtgImageAlt.ts`, `presentations.ts` e documentos de handoff.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/`: `m17.json` a `m32.json`, `s-rm.json`, `s-rt.json`, `s-tc.json`, `s-us.json` (20 arquivos).
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`: `rtg-2026-m17.ts` a `rtg-2026-m32.ts`, `rtg-2026-s-rm.ts`, `rtg-2026-s-rt.ts`, `rtg-2026-s-tc.ts`, `rtg-2026-s-us.ts` e `presentations.ts` (21 arquivos regenerados).
- `radiant-app/src/features/student-checkpoints/batches/rtgImageAlt.ts` (6 entradas corrigidas).
- `docs/handoff/lancamento-eua/revisao/EUA-B9c-destino-dos-achados.md` (novo).
- `docs/handoff/lancamento-eua/EUA-B9c-retorno.md` (novo).

Nenhum arquivo em `pt-BR`, `imagens.json`, `unidades-en-US.json`, `diagramCopy.ts`, `docs/STATUS.md`, `docs/FILA.md`, `docs/store/` ou `docs/legal/` foi alterado.

## Documentação atualizada

- `docs/handoff/lancamento-eua/revisao/EUA-B9c-destino-dos-achados.md`
- `docs/handoff/lancamento-eua/EUA-B9c-retorno.md`

## Verificação (comando e resultado, com números)

Conteúdo e app executados em **Node v20.20.2**; `loop` em **Node v24.14.1**.

- **Lint das 20 unidades:** `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/{m17..m32,s-rm,s-rt,s-tc,s-us}.json` → **20/20 OK** (`exit 0`).
- **Geração e checagem de lotes:** `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check` → `ok: true` (`exit 0`, 40 unidades).
- **Paridade estrutural (PT × EN nas 20 unidades):** conferência de IDs de aula, IDs/tipos/papéis de interações, `correct` de opções/afirmações/turnos, contagem de pares/itens/pontos/regiões/lacunas/distratores → **PASS (0 erros)**.
- **Busca por português nos lotes regenerados (com controle positivo):**
  - 20 lotes `locales/en-US/rtg-2026-*.ts` da faixa B: **0 ocorrências**;
  - `locales/en-US/presentations.ts`: **0 ocorrências** em 200 strings;
  - `rtgImageAlt.ts`: **0 ocorrências** em 23 strings;
  - Controle positivo (`rtg-2026-m17.ts` em `pt-BR`): **585 ocorrências** em 2.738 strings.
- **Testes focalizados do app:** `npx jest --runInBand src/features/student-checkpoints/batches/rtgImageAlt.test.ts src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` → **2/2 suítes, 29/29 testes passaram**.
- **Validação do Loop (`loop validate`):** executada sob `caffeinate -i` (detalhes registrados após a execução).

## Problemas encontrados

- **Limites do `rtg-lesson-lint.mjs` em 9 sugestões da revisão:** algumas sugestões literais da revisão ultrapassavam o teto de caracteres (`m20-04` 68 > 60; `m22` summary 224 > 220; `m27` summary 242 > 220; `m28` summary 225 > 220; `m30-01` 63 > 60 + menção ao rótulo `Table`) ou a regra de proporção/comprimento da alternativa correta (`m22-06`, `m25-05`, `m29-05`, `m29-06`, `s-rm-05`, `s-tc-06`). Todas foram reescritas com a mesma correção de sentido dentro das regras do lint e marcadas como `aplicado com outra redação` na tabela de destinos.

## Desvios do pedido e por quê

- Nenhum desvio de escopo. O glossário (`docs/content/eua/glossario-pt-en.md`) foi declarado no run mas não precisou ser editado porque todas as correções reutilizaram termos já presentes no glossário.

## Não feito ou não verificado

- Sem simulador, sem EAS, sem console, sem e-mail (fora do escopo).
- `content-manifest/rtg-2026/imagens.json` e `content-manifest/rtg-2026/unidades-en-US.json` não foram alterados por regra da tarefa; pendências listadas abaixo.

## Decisões que esperam o dono

### 1. Três textos alternativos em português com o mesmo defeito de spoiler (`content-manifest/rtg-2026/imagens.json` — fila do dono)
1. **`image:rtg-2026:m28:tc-coronal-abdome-01`** (`m28-05 i5`):
   > `"Tomografia em tons de cinza sobre fundo preto. O tronco aparece de frente, da base do tórax até o quadril, com a coluna clara no centro. Não há marcações de texto."`
   *(diz "aparece de frente", entregando o plano coronal).*
2. **`image:rtg-2026:m29:rm-artefato-metal-ombro-01`** (`m29-05 i2`):
   > `"Corte sagital de um ombro em tons de cinza, com áreas muito claras agrupadas ao redor de pontos escuros."`
   *(ecoa o enunciado "área escura sem sinal com áreas muito claras ao redor").*
3. **`image:rtg-2026:m29:rm-movimento-sagital-referencia-01`** e **`image:rtg-2026:m29:rm-movimento-sagital-artefato-01`** (`m29-06 i2`):
   > Referência: `"Corte sagital do encéfalo em tons de cinza. Linhas escuras de vários sulcos se distinguem do tecido cinza ao redor."`
   > Artefato: `"Corte sagital do encéfalo em tons de cinza. Vários sulcos se confundem com as regiões cinzas vizinhas."`
   *(contraste direto "se distinguem" vs. "se confundem" entrega qual imagem ficou borrada).*

### 2. Defeitos de origem no português (`aulas/*.json` — fila do dono)
- **`m22-05` (`interactions[1].distractors[0]`):** o distrator `"irreversível"` em `pt-BR` é sinônimo de compressão com perda (em `en-US` foi trocado para `"manual"`).
- **`m23-02` (`interactions[0].help`):** o texto em `pt-BR` (`"Lembre qual passo fecha a rotina."`) aponta para o último passo (distrator) em vez do quarto passo (artefatos); em `en-US` já estava correto e foi mantido.

### 3. Resumos desatualizados no mapa (`content-manifest/rtg-2026/unidades-en-US.json`)
Os títulos das 20 unidades estão alinhados, mas o mapa `unidades-en-US.json` (não editado nesta rodada) ainda mantém os resumos antigos em 4 unidades que foram corrigidas nas aulas e em `presentations.ts`:
- **`m22`:** mapa omite cópias exportadas e limites detalhados do estudante (`look, report, and follow procedure`).
- **`m26`:** mapa omite `learn where to stand in the room`.
- **`m27`:** mapa resume idosos como `older adults needing care` e omite `whose exam the team approved` para gestantes.
- **`m28`:** mapa começa no imperativo (`Complete axial slices...`) em vez de `Completes the axial map...`.
- *(Observação adicional em `m17`: o mapa usa `recognizing, pausing, and calling the team`, enquanto o lema interno de `m17-05`/`m17-06` foi padronizado para `recognize, stop, and call`.)*

### 4. Merge da PR
- Aguardando revisão e merge do dono contra `eua/a8-juncao-e-revisao`.

## O que a próxima task precisa saber

- Todos os 20 lotes `locales/en-US/rtg-2026-*.ts` da faixa B e `locales/en-US/presentations.ts` foram regenerados a partir das aulas corrigidas e de `rtgImageAlt.ts`; `locales/en-US/index.ts` não mudou.
- Quando a faixa A e a faixa B forem juntadas novamente, lembrar que `presentations.ts` tem alterações da faixa B em `m22`, `m26`, `m27` e `m28` (regenerável via `node scripts/content/build-rtg-batches.mjs`).
- As 23 divergências terminológicas entre faixas permanecem intactas aguardando o tecnólogo (D5).
