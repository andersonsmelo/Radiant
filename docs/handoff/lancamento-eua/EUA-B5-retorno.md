# EUA-B5 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — as 8 unidades (`m17` a `m24`) estão traduzidas para inglês americano (`en-US`), aprovadas em lint, paridade de fonte e paridade de lote, com os overlays `locales/en-US/rtg-2026-m17.ts`..`m24.ts` e `locales/en-US/index.ts` regenerados mediante autorização expressa do dono (**Opção A**, `2026-11-30`) para satisfazer `RtgCatalog.test.ts:93` (`build-rtg-batches.mjs --check`) e fechar `loop validate` 15/15 verde. Nenhum arquivo em `pt-BR` mudou (`0` bytes alterados). O glossário está atualizado com a decisão D8 do dono (`2026-11-30`), as 6 dúvidas da `m01` e os termos novos de `m17` a `m24`.
- **Branch e PR:** `eua/b5-traducao-m17-m24` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/a4-conteudo-por-idioma` (`12348f3e`) com `origin/eua/b3-documentos-legais` (`2bfd47de`) mesclada em `b926c9b6`; PR aberta contra `eua/a4-conteudo-por-idioma` (1 commit por unidade `m17` a `m24` + commit dos overlays regenerados + commit do glossário e deste retorno).
- **Runs do Loop:**
  - `run-1796038369429-a894e1a7` (worktree `../Radiant-eua-b`): fechado (`RUN_CLOSED`) antes de ampliar o escopo, após confirmar que `RtgCatalog.test.ts:93` exigia a regeneração dos overlays `locales/en-US/`.
  - `run-1796057512763-00e31f35` (worktree `../Radiant-eua-b`): escopo restrito aos overlays gerados em `locales/en-US/` e a este retorno; validado 15/15 (`VALIDATION_PASSED`) e fechado na sequência `loop validate` -> `step finish` -> `run close`, com sessão cerebral `brain-session-1796038368150-b44e99a7` fechada separadamente.

## Feito

- **Alinhamento inicial:** lidas as memórias `core` e `lancamento-eua/estado` no Serena, `AGENTS.md`, `docs/content/eua/glossario-pt-en.md`, `docs/content/eua/guia-de-estilo-en-US.md`, o passo a passo de tradução em `docs/handoff/lancamento-eua/EUA-A4-retorno.md`, `content-manifest/rtg-2026/unidades-en-US.json` e `content-manifest/rtg-2026/aulas/en-US/m01.json` como referência de tom.
- **Tradução `en-US` das 8 unidades (`m17` a `m24`):**
  - `content-manifest/rtg-2026/aulas/en-US/m17.json` — *Patient Safety in the Exam Room* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m18.json` — *Skeleton, Joints, and Surface Landmarks* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m19.json` — *Electricity, X-Ray Tube, and Generator* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m20.json` — *Body Systems at Work* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m21.json` — *Radiobiology and Dosimetry* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m22.json` — *Image Processing, Display, and Informatics* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m23.json` — *Critical Image Reading and Repeat Analysis* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - `content-manifest/rtg-2026/aulas/en-US/m24.json` — *Lower Extremity, Pelvis, and Spine* (6 aulas, 30 interações, 12 itens de checkpoint, 6 pares de recuperação)
  - **Total traduzido:** 48 aulas, 240 interações, 96 itens de checkpoint e 48 pares de recuperação, em inglês americano natural para estudantes de radiologia dos EUA, mantendo rigorosamente todos os IDs, tipos, gabaritos, coordenadas, parâmetros de `bench`/`parameter-lab`, ordem e contagens idênticos ao `pt-BR`.
- **Regeneração dos overlays `en-US` (autorizada pelo dono em `2026-11-30`, Opção A):**
  - Executado `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check`, gerando `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m17.ts`..`m24.ts` e atualizando `locales/en-US/index.ts` com `0` bytes alterados nos 40 lotes `pt-BR` e em `presentations.ts`.
- **Atualização do glossário (`docs/content/eua/glossario-pt-en.md`):**
  - **Seção 2 (Unidades e convenções — Decisão D8):** atualizada para registrar que a convenção **deixou de ser provisória por decisão do dono em `2026-11-30`** (SI como padrão principal, distâncias de posicionamento como `40 in (100 cm)` e `72 in (180 cm)`, ponto decimal `.`) e **segue sujeita à revisão do tecnólogo (D5)**.
  - **Nova Seção 5.8 (Adendo EUA-B5):** incorporadas as **6 dúvidas terminológicas da `m01`** levantadas no retorno da EUA-A4 (todas marcadas `a confirmar pelo tecnólogo`) e todos os **termos técnicos novos de `m17` a `m24`** (116 linhas no total), com coluna explícita `Unidade(s)` citando onde cada termo apareceu e marcação `a confirmar pelo tecnólogo` para termos sem referência terminológica exclusiva dos EUA ou com preferência clínica em aberto.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/en-US/m17.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m18.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m19.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m20.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m21.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m22.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m23.json` (criado)
- `content-manifest/rtg-2026/aulas/en-US/m24.json` (criado)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m17.ts`..`rtg-2026-m24.ts` (8 overlays gerados sob autorização do dono — Opção A)
- `radiant-app/src/features/student-checkpoints/batches/locales/en-US/index.ts` (atualizado pelo gerador sob autorização do dono — Opção A)
- `docs/content/eua/glossario-pt-en.md` (editado: Seção 2 e nova Seção 5.8)
- `docs/handoff/lancamento-eua/EUA-B5-retorno.md` (criado)

## Documentação atualizada

- `docs/content/eua/glossario-pt-en.md` (Seção 2 atualizada com a decisão D8 do dono em `2026-11-30` e Seção 5.8 com as 6 dúvidas da `m01` e termos novos de `m17` a `m24`).
- `docs/handoff/lancamento-eua/EUA-B5-retorno.md` (este retorno).
- `docs/STATUS.md`, `docs/FILA.md`, `docs/store/`, `docs/legal/` e todos os arquivos em `pt-BR` **não foram tocados**.

## Verificação (comando e resultado, com números)

Todas as checagens de conteúdo e testes de contrato rodaram em **Node `v20.20.2`**; comandos `loop` em **Node `v24.14.1`**:

- **Lint das 8 unidades:**
  `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/m{17..24}.json` → **`8/8 OK` (`0` erros)**.
- **Suítes unitárias de lint e paridade:**
  `node --test scripts/content/rtg-parity.test.mjs scripts/content/rtg-lesson-lint.test.mjs` → **`152/152` passaram (`0` falhas)**.
- **Gerador e verificação de defasagem:**
  `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check` → **`"ok": true`** (`9` unidades `en-US` registradas: `m01`, `m17`–`m24`; `0` bytes alterados em `pt-BR`).
- **Paridade na fonte (`validateSourceParity`) + paridade do lote compilado (`buildRtgBatch` + `validateBatchParity`) + varredura de `ARRT`/`ASRT`, acentos, grafia `en-GB` e vírgula decimal:**

| Unidade | Lint | Paridade fonte | Paridade lote | Aulas (pt/en) | Interações (pt/en) | Checkpoint (pt/en) | `ARRT`/`ASRT` (visível) | Acentos pt-BR (visível) | Vírgula decimal |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `m17` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m18` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m19` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m20` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m21` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m22` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0* | 0 | 0 |
| `m23` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |
| `m24` | 0 | 0 | 0 | 6 / 6 | 30 / 30 | 12 / 12 | 0 | 0 | 0 |

  - *Notas sobre campos estruturais imutáveis (não exibidos ao usuário e exigidos byte a byte por `validateSourceParity`):*
    1. Em `m22.json`, `.sources[3].url` (`https://open-exam-prep.com/study-guides/arrt-radiography/digital-imaging/image-processing-post-processing`) é a URL bibliográfica interna idêntica ao `pt-BR`; há **`0` ocorrências** de `ARRT`/`ASRT` em texto visível, títulos, editoras ou `licenseNote`.
    2. O campo interno `alvo` de interações `hotspot`/`label`/`risk-hunt` mantém a chave canônica `pt-BR` exigida por `rtg-parity.mjs` e `rtg-lesson-lint.mjs` contra `content-manifest/rtg-2026/figuras/*.alvos.json` (`16` em `m17`, `20` em `m18`, `6` em `m19`, `13` em `m20`, `6` em `m21`, `2` em `m22`, `0` em `m23`, `20` em `m24`); há **`0` acentos** em todo o texto visível dos 8 arquivos (incluindo `label`, `where`, `prompt`, `feedback`, `title`, `summary`, falas e `sources`).
    3. Em `m21.sources[6].title` e `m23.sources[6].title`, foram mantidos os títulos originais publicados em inglês das referências científicas (`Ionising`, `paediatric`), conforme regra § 6 do guia de estilo; há **`0` grafias `en-GB`** no texto das aulas.
- **Cobertura do glossário (`§ 4`) e contrato de documentação:** verificados após a edição de `glossario-pt-en.md` (`116` entradas na § 5.8, `0` sem citação de unidade, `node scripts/qa/docs-contract.mjs` → `PASS`).
- **Validação completa do Loop (`loop validate --run run-1796057512763-00e31f35`, 15 validadores) e fechamento (`step finish` -> `run close`):** executados antes dos commits e reportados com tempos exatos na PR e na resposta final.

## Problemas encontrados

- **Conflito estrutural entre o limite inicial ("não tocar em `radiant-app/`") e `RtgCatalog.test.ts:93`:** `RtgCatalog.test.ts` executa `node scripts/content/build-rtg-batches.mjs --check`, que reprova `app-test` e `app-quality` se existirem JSONs em `content-manifest/rtg-2026/aulas/en-US/` sem os respectivos arquivos gerados em `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`. Reportado ao dono e resolvido pela **Opção A** (autorização expressa do dono em `2026-11-30` para rodar `build-rtg-batches.mjs` em um run dedicado com os 9 arquivos gerados declarados).
- As duas particularidades estruturais de paridade (`m22.sources[3].url` contendo `arrt-radiography` na URL bibliográfica e o campo interno `alvo` mantendo chave canônica `pt-BR` para o contrato `figuras/*.alvos.json`) foram preservadas exatamente como exigido por `rtg-parity.mjs`.

## Desvios do pedido e por quê

- **Regeneração de `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m17.ts`..`m24.ts` e `locales/en-US/index.ts`:** o pedido original pedia para não tocar em `radiant-app/`, mas o contrato versionado em `RtgCatalog.test.ts:93` impede `loop validate` verde sem os arquivos gerados. Executada exclusivamente após autorização expressa do dono (**Opção A**, `2026-11-30`), sem alterar nenhuma linha de código manual nem qualquer arquivo em `pt-BR`.

## Não feito ou não verificado

- Nenhum simulador, build EAS, console de loja ou e-mail foi acionado.

## Decisões que esperam o dono

1. **Revisão pelo tecnólogo (D5) das entradas marcadas `a confirmar pelo tecnólogo` na § 5.8 do glossário:** inclui as 6 dúvidas da `m01` (`technologist` vs. `radiographer`, `radiology report`/`interpret the image`, `exam order` vs. `imaging order`, `medical record`/`patient chart`, `companion`/`family member`, `Prof. Lia`/`Dr. Carlos`) e os termos operacionais de sala de `m17`/`m21`/`m22` (`upright chest board`, `x-ray tube handle`, `control console keyboard`, `contact time`, `oxygen outlet`, `call button`, `torso dosimeter` vs. `whole-body dosimeter`, `reconcile records`/`merge studies`).
2. **Confirmação final de D8** após o retorno do tecnólogo (a convenção SI + `40 in (100 cm)` + ponto decimal já vigora por decisão do dono de `2026-11-30`).
3. **Merge da PR** na `eua/a4-conteudo-por-idioma`.

## O que a próxima task precisa saber

- **Faixa A (integração com `m02`–`m09`):** ao mesclar esta branch com a branch da Faixa A (`m02`–`m09`), haverá apenas conflito mecânico esperado em `radiant-app/src/features/student-checkpoints/batches/locales/en-US/index.ts`; basta rodar `node scripts/content/build-rtg-batches.mjs` e `node scripts/content/build-rtg-batches.mjs --check` em Node 20 para recompô-lo com todas as unidades juntas.
- **Próximas rodadas de tradução (EUA-A6 / EUA-B6 / EUA-A7 / EUA-B7):** usar `docs/content/eua/glossario-pt-en.md` atualizado (Seção 2 com decisão D8 vigente e Seção 5.8 com os novos termos de `m01` e `m17`–`m24`). Nota de processo para o controlador: qualquer branch que adicione JSONs em `content-manifest/rtg-2026/aulas/en-US/` precisa regenerar `locales/en-US/` para passar `RtgCatalog.test.ts:93` no `loop validate`.
