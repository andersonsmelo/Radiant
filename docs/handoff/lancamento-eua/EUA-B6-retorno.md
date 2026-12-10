# EUA-B6 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — as 8 unidades (`m25` a `m32`) estão traduzidas para inglês americano (`en-US`), aprovadas em lint, paridade de fonte e paridade de lote, com os 8 overlays (`locales/en-US/rtg-2026-m25.ts`..`m32.ts`) e `locales/en-US/index.ts` regenerados e verificados com `build-rtg-batches.mjs --check`, sem nenhuma alteração em `pt-BR` nem nas unidades da EUA-B5 (`m17`–`m24`). O glossário incorpora as **48 linhas de termos da Faixa A (`EUA-A5-retorno.md`)** e todos os **termos novos de `m25` a `m32`**, e todas as divergências entre escolhas da Faixa A e da Faixa B estão listadas abaixo sem decisão unilateral.
- **Branch e PR:** `eua/b6-traducao-m25-m32` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/b5-traducao-m17-m24` (`94e82338`, histórico preservado intacto); PR aberta contra `eua/b5-traducao-m17-m24` (1 commit por unidade `m25` a `m32` + commit do índice `locales/en-US/index.ts` + commit do glossário e deste retorno).
- **Runs do Loop:**
  - `run-1796087011135-4ae093bf` (worktree `../Radiant-eua-b`, 20 arquivos declarados): interrompido no meio da 2ª validação por reinício do host em `2026-12-01` (estado `validating`); fechado com `RUN_CLOSED`.
  - `run-1796138017220-d73d74b8` (worktree `../Radiant-eua-b`): validação final completa (15/15 `VALIDATION_PASSED`) e fechamento na sequência `loop validate` -> `step finish` -> `run close`, com sessão cerebral `brain-session-1796087009484-f608977a` fechada separadamente.

## Feito

- **Alinhamento inicial:** lidas as memórias `core` e `lancamento-eua/estado` no Serena, `AGENTS.md`, `docs/content/eua/glossario-pt-en.md`, `docs/content/eua/guia-de-estilo-en-US.md`, o retorno da EUA-A5 (`git show origin/eua/a5-traducao-m02-m09:docs/handoff/lancamento-eua/EUA-A5-retorno.md`) e `radiant-app/src/features/student-checkpoints/batches/rtgLocaleOverlay.ts`.
- **Tradução `en-US` das 8 unidades (`m25` a `m32`) e regeneração dos overlays:**
  - `m25` — *Skull, Facial Bones, Portable, and Trauma* (`m25.json` + `rtg-2026-m25.ts`)
  - `m26` — *Contrast Studies and Fluoroscopy* (`m26.json` + `rtg-2026-m26.ts`)
  - `m27` — *Pediatric, Older Adult, and Pregnant Patients* (`m27.json` + `rtg-2026-m27.ts`)
  - `m28` — *Cross-Sectional Anatomy II: Body and Spine* (`m28.json` + `rtg-2026-m28.ts`)
  - `m29` — *MRI Sequences, Contrast, and Basic Artifacts* (`m29.json` + `rtg-2026-m29.ts`)
  - `m30` — *Bone Densitometry and Body Composition* (`m30.json` + `rtg-2026-m30.ts`)
  - `m31` — *Other Fields: Veterinary, Forensic, Research* (`m31.json` + `rtg-2026-m31.ts`)
  - `m32` — *Equipment Quality Control and DRLs* (`m32.json` + `rtg-2026-m32.ts`)
  - **Total traduzido:** 48 aulas, 240 interações, 96 itens de checkpoint e 48 pares de recuperação, mantendo todos os IDs, tipos, gabaritos, coordenadas, parâmetros de `parameter-lab`, ordem e contagens idênticos ao `pt-BR`.
  - **Regra de campos internos (item 3):** `sources` (títulos, editoras, `licenseNote`, `url`, `accessedAt`, `use`) e `lessons[i].competency` foram preservados idênticos ao `pt-BR` nas 8 unidades — com única exceção obrigatória pela regra D1 em `m26.sources[8].publisher` e `m26.sources[9].publisher` (`"Image Wisely (ACR, RSNA, ASRT e AAPM)"` → `"Image Wisely"`), já que `rtg-lesson-lint.mjs` reprova a sigla `ASRT` em `sources[].publisher` para `en-US`. Nenhuma unidade da EUA-B5 (`m17`–`m24`) foi alterada.
- **Glossário atualizado (`docs/content/eua/glossario-pt-en.md`, nova Seção `5.9`):**
  - **§ 5.9.1:** incorporadas todas as **48 linhas de termos da Faixa A (`m02`–`m09`)** lidas de `EUA-A5-retorno.md`, com unidade/aula citadas em cada linha.
  - **§ 5.9.2:** incorporados todos os **termos novos de `m25` a `m32`** (38 linhas agrupadas cobrindo as 8 unidades), cada uma citando a(s) unidade(s) onde apareceu e marcando `a confirmar pelo tecnólogo` onde não há referência terminológica exclusiva dos EUA ou onde há preferência clínica em aberto.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/m25.json` .. `m32.json` (8 arquivos criados)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m25.ts` .. `rtg-2026-m32.ts` (8 overlays gerados por `build-rtg-batches.mjs`)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/index.ts` (atualizado pelo gerador)
- `docs/content/eua/glossario-pt-en.md` (editado: nova Seção `5.9`)
- `docs/handoff/lancamento-eua/EUA-B6-retorno.md` (criado)

## Documentação atualizada

- `docs/content/eua/glossario-pt-en.md` (Seção `5.9` com as 48 linhas da EUA-A5 e os termos novos de `m25` a `m32`).
- `docs/handoff/lancamento-eua/EUA-B6-retorno.md` (este retorno).
- `docs/STATUS.md`, `docs/FILA.md`, `docs/store/`, `docs/legal/`, `m17`–`m24` e todos os arquivos em `pt-BR` **não foram tocados**.

## Verificação (comando e resultado, com números)

Todas as checagens de conteúdo e testes de contrato rodaram em **Node `v20.20.2`**; comandos `loop` em **Node `v24.14.1`**:

- **Gerador e verificação de defasagem:** `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check` → **`ok: true`** (`17` unidades `en-US` válidas: `m01`, `m17`–`m32`; `0` bytes alterados nos 40 lotes `pt-BR` e em `presentations.ts`).
- **Lint das 8 unidades:** `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/m{25..32}.json` → **`8/8 OK` (`0` erros)**.
- **Conferência de português, `ARRT`/`ASRT`, grafia `en-GB` e vírgula decimal nos arquivos gerados (`radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m25.ts`..`m32.ts`):**

| Unidade | Lint | Paridade fonte/lote | Aulas (pt/en) | Interações (pt/en) | Checkpoint (pt/en) | Português no texto da aula (lote gerado) | `imageAlt` herdado de `imagens.json` (`comparison`)* | `ARRT`/`ASRT` | `en-GB` | Vírgula decimal |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `m25` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |
| `m26` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |
| `m27` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |
| `m28` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 7 (`m28-05:i2`, `i5`; `m28-06:i2`) | 0 | 0 | 0 |
| `m29` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 5 (`m29-05:i2`; `m29-06:i2`) | 0 | 0 | 0 |
| `m30` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |
| `m31` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |
| `m32` | 0 | 0 / 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 | 0 | 0 |

  - *Nota técnica importante sobre as 12 cadeias `imageAlt` em `m28` (`7`) e `m29` (`5`):* **0** cadeias traduzidas das 8 unidades contêm português (`ownAcc=0`, `ownPt=0` em todos os 8 lotes). Os 12 campos `options.*.imageAlt` em `rtg-2026-m28.ts` e `rtg-2026-m29.ts` são injetados automaticamente pelo compilador (`rtgBatchFactory.ts:226`) a partir do cadastro compartilhado `content-manifest/rtg-2026/imagens.json` (campo `alt` em `pt-BR`), que está fora do escopo da EUA-B6 e não tem campo de idioma ainda. Registro explícito abaixo para a Faixa A / EUA-A9.
- **Glossário (`§ 5.9`) e contrato de documentação:** `48/48` linhas da EUA-A5 + `38` linhas novas de `m25`–`m32` (`86` linhas no total em `§ 5.9`, `0` sem citação de unidade); `node scripts/qa/docs-contract.mjs` → `PASS`.
- **Validação completa do Loop (`loop validate --run run-1796138017220-d73d74b8`, 15 validadores) e fechamento (`step finish` -> `run close`):** executados antes dos commits e reportados com tempos exatos na PR e na resposta final.

## Divergências terminológicas entre Faixa A (EUA-A5) e Faixa B (EUA-B5 / EUA-B6) — sem decisão

Nenhuma divergência foi decidida unilateralmente; todas ficam registradas para arbitragem do tecnólogo (D5) e padronização na rodada de revisão cruzada:

| Termo (pt-BR) | Escolha Faixa A (EUA-A5) + aulas | Escolha Faixa B (EUA-B5 / EUA-B6) + aulas |
| --- | --- | --- |
| `comando de respiração` | `breathing cue` (`m08-01`, `m08-05`) | `breathing instructions` (`m20-06`; `breathing cue` citado como sinônimo no glossário) |
| `espiras` / `enrolamento` | `turns` / `primary and secondary windings` (`m03-05`) | `winding (turn)` / `turns ratio` (`m19-01`, `m19-02`, `m19-04`, `m19-06`) |
| `radiação de freamento` | `bremsstrahlung` (`m04-02`) | `bremsstrahlung radiation` com glosa `(braking radiation)` (`m19-05`) |
| `placa de fósforo da CR` / `placa de imagem` | `CR phosphor plate` (`m05-01`) | `imaging plate` (`m22-01`) |
| `sinal residual` / `imagem residual` | `residual signal` (`m05-01`) | `ghost image` (`residual image`) / `residual signal` (`m23-02`, `m23-03`) |
| `lista de trabalho` | `modality worklist` (`m05-05`) | `worklist` no texto da aula (`m22-01`, `m22-04`, `m22-06`; `Modality Worklist` no glossário) |
| `análise de rejeição` / `rejeitadas` | `reject analysis` (`m06-05`) | `reject analysis` / `repeat analysis` / `reject log` (`m23-06` e título da `m23`) |
| `acesso` (venoso) | `IV` (`m09-02`) / `IV site` (`m09-04`) | `IV access` / `IV line` / `IV tubing` (`m17-02`, `m17-03`) |
| `tensão` (`kVp` vs. `kV`) | `kVp` no painel, `kV` nos exemplos físicos (`m03-05`) | `kVp` em radiografia / `tube voltage` (`m19-03`, `m19-05`, `m32`) |
| `canto externo do olho` | `outer corner of the eye` (`m08-04`) | `outer canthus` (`m25-02`, EUA-B6) |
| adjetivo `anatomic` vs. `anatomical` | `anatomic position` (`m02-01` e `unidades-en-US.json` de `m02`) | `anatomical` (`m22-01`, `m23-01`–`05`, `m28-05`–`06` e § 5.1/5.7 do glossário) |

## Problemas encontrados

1. **`ASRT` em metadado interno da `m26`:** `m26.sources[8].publisher` e `m26.sources[9].publisher` continham `"Image Wisely (ACR, RSNA, ASRT e AAPM)"`, o que é bloqueado por `rtg-lesson-lint.mjs` sob a decisão D1 (`en-US`). Reduzido para `"Image Wisely"` apenas nesses dois campos; todos os demais campos internos (`title`, `licenseNote`, `competency`) das 8 unidades ficaram intactos em `pt-BR`.
2. **`imageAlt` em `pt-BR` nas interações `comparison` (`m28` e `m29`):** `rtgBatchFactory.ts:226` copia `image.alt` de `content-manifest/rtg-2026/imagens.json` (ainda só em `pt-BR`) para o overlay `en-US`, produzindo `7` textos alternativos em português em `rtg-2026-m28.ts` e `5` em `rtg-2026-m29.ts`. Como `imagens.json` e `rtgBatchFactory.ts` estão fora do escopo da EUA-B6, o achado foi documentado aqui para a Faixa A / EUA-A9.

## Desvios do pedido e por quê

- Ajuste mínimo em `m26.sources[8..9].publisher` (`"Image Wisely"` sem a sigla `"ASRT"`) para cumprir simultaneamente a regra D1 do linter `en-US` e a preservação de campos internos. Nenhum outro desvio.

## Não feito ou não verificado

- Localização de `content-manifest/rtg-2026/imagens.json` (`alt` usado nos 12 `imageAlt` de `comparison` em `m28` e `m29`) — fora do escopo da EUA-B6 (Faixa A / EUA-A9).
- Nenhum simulador, build EAS, console de loja ou e-mail foi acionado.

## Decisões que esperam o dono

1. **Encaminhar as 11 divergências entre Faixa A e Faixa B** (tabela acima) e os novos termos marcados `a confirmar pelo tecnólogo` na § 5.9 do glossário para o tecnólogo dos EUA (D5).
2. **Merge da PR** na `eua/b5-traducao-m17-m24`.

## O que a próxima task precisa saber

- **Faixa A (integração das faixas e EUA-A9):**
  1. Ao mesclar `m10`–`m16` com `m25`–`m32`, basta rodar `node scripts/content/build-rtg-batches.mjs` e `--check` para recompor `locales/en-US/index.ts`.
  2. Para zerar também o português herdado nos 12 `imageAlt` de `comparison` (`m28` e `m29`, mais eventuais unidades com `comparison`), é preciso localizar `alt` de `content-manifest/rtg-2026/imagens.json` (ou mapear `altEn` em `rtgBatchFactory.ts`) na EUA-A9.
- **EUA-B7 (próxima rodada de tradução):** usar `docs/content/eua/glossario-pt-en.md` atualizado com § 5.9 (que agora cobre `m01`–`m09` e `m17`–`m32`).
