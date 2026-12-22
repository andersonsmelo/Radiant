# INT-A3 — regra de termo de profissão no verificador das aulas e versão 1.9.0

Medido em 2026-12-22, na worktree `int-a3-verificador-1-9-0-9fc3ec` (branch
`claude/int-a3-verificador-1-9-0-9fc3ec`, a partir da `main` em `73d1a0f1`, já com a
INT-C2 mesclada). Testes, verificador e gate no Node v20.20.2. Nenhuma aula, lote gerado
ou roteiro foi alterado.

## 1. A regra

**Onde mora:** `scripts/content/rtg-profession-terms.mjs` (função pura
`findProfessionTerms(texto, { locale, unitId })`), chamada por `lintUnit` em
`scripts/content/rtg-lesson-lint.mjs`. O `lintUnit` é o verificador que já barra
referência nacional e roda dentro do `build-rtg-batches.mjs` (`--check` incluído) para as
aulas em português e em inglês. Assim a regra entra sozinha no `RtgCatalog.test.ts`, no
`app-test`, no `app-quality` e no passo "Generated rtg-2026 batches are up to date" do CI.

**O que reprova** (decisão I3,
[ADR](../../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)):

| Idioma | Unidade | Padrão | Exemplo barrado |
| --- | --- | --- | --- |
| `pt-BR` | todas | `tecnólogo`, `tecnóloga`, `tecnólogos`, `tecnólogas` (com ou sem acento) | "chamar o tecnólogo" |
| `pt-BR` | todas | `técnico(s)` seguido de `em`/`de`/`da` + radiologia, radioterapia, raio(s) X ou imagem | "técnico em radiologia" |
| `en-US` | todas | `technologist`, `technologists` | "radiologic technologist" |
| `pt-BR` | `s-rt` | `profissional(is) de imagem` e `profissionais de bioimagem` | "chama o profissional de imagem" |

**Onde procura:** todo texto de `unit` e de `lessons`, como a regra de referência
nacional (campo novo nasce coberto), menos:

- `sources` inteiro (`title`, `publisher`, `licenseNote`, `use`): a fonte se cita pelo
  título e pela editora dela, então "Radiographer Societies", "Radiological
  Technologist" e "técnicos e tecnólogos em radiologia" ficam;
- `competency`: rótulo interno, em português também nos arquivos `en-US`;
- os identificadores que a regra nacional já pula (`id`, `sourceIds`, `url`, `imageId`,
  `diagramId`).

**"técnico/técnica" como substantivo sozinho ficou fora.** Medido nas aulas da `main`
(`scan.mjs` abaixo): com artigo masculino antes ("o técnico", "um técnico"), as quatro
ocorrências em texto de aluno são legítimas, todas do técnico da manutenção (`m11`,
`s-md` duas vezes, `s-mn`), e uma delas ("Sua ficha descreve o técnico e o que a pessoa
relatou", `s-md`) nem é pessoa. "a técnica" é a técnica de exposição em 61 trechos. Sem
falso positivo, só dá para barrar a forma com a área ao lado (segunda linha da tabela).
`radiographer` também ficou fora: a task pede "technologist", e "a survey of
radiographers" (`en-US/m23.json`) é a população de um estudo.

## 2. Passo vermelho e verde

### 2.1 Testes do verificador (`rtg-lesson-lint.test.mjs`)

Seis testes novos. Os três de defeito usam o padrão vizinho: a aula passa inteira antes,
recebe um defeito, e o teste exige **só** o erro da regra (`expectOnly`) e exatamente um.

- "tecnólogo" num `label` em português: o fixture da unidade sintética, distrator
  "Guardar a ficha sem olhar nada" trocado por "Chamar o tecnólogo sem olhar";
- "technologist" num `body` em inglês: `en-US/m01.json` real, "diagnostic imaging
  professional" trocado por "radiologic technologist" no `concept.body` da aula 1;
- "profissional de imagem" na `s-rt`: `s-rt.json` real, alternativa "Diz que só Marta fica
  e chama o profissional de radioterapia" com o termo trocado.

Os outros três são controles: "profissional de imagem" fora da `s-rt` passa; as sobras
legítimas (fonte, editora, licença, `competency`, "critério técnico", "service
technician" da `s-md` em inglês) passam; as 80 aulas atuais passam.

**Vermelho, antes da regra** (`node --test --test-reporter=spec
--test-name-pattern="termo de profissão" scripts/content/rtg-lesson-lint.test.mjs`):

```text
✖ termo de profissão: "tecnólogo" num label em português reprova (37.268709ms)
  AssertionError [ERR_ASSERTION]: o defeito passou sem erro
✖ termo de profissão: "technologist" num body em inglês reprova (18.375416ms)
  AssertionError [ERR_ASSERTION]: o defeito passou sem erro
✖ termo de profissão: "profissional de imagem" na s-rt em português reprova; lá o termo é "profissional de radioterapia" (20.908125ms)
  AssertionError [ERR_ASSERTION]: o defeito passou sem erro
✔ termo de profissão: fora da s-rt, "profissional de imagem" é o termo certo e não reprova (17.3075ms)
✔ termo de profissão: as sobras legítimas não reprovam (15.838917ms)
✔ termo de profissão: as 80 aulas-fonte atuais passam na regra (670.289292ms)
ℹ pass 3
ℹ fail 3
```

**Verde, depois da regra** (mesmo comando):

```text
✔ termo de profissão: "tecnólogo" num label em português reprova (29.648959ms)
✔ termo de profissão: "technologist" num body em inglês reprova (22.330625ms)
✔ termo de profissão: "profissional de imagem" na s-rt em português reprova; lá o termo é "profissional de radioterapia" (22.834041ms)
✔ termo de profissão: fora da s-rt, "profissional de imagem" é o termo certo e não reprova (19.367ms)
✔ termo de profissão: as sobras legítimas não reprovam (15.568292ms)
✔ termo de profissão: as 80 aulas-fonte atuais passam na regra (624.377958ms)
ℹ pass 6
ℹ fail 0
```

### 2.2 Linha de comando, com cópias temporárias das aulas reais

Três cópias, fora do repositório, cada uma com um defeito:

- `m04.json`: "Ouvir a dúvida e chamar o profissional de imagem" virou "Ouvir a dúvida e
  chamar o tecnólogo";
- `en-US/m01.json`: "In medical imaging, the radiologic technologist performs image
  acquisition";
- `s-rt.json`: "Diz que só Marta fica e chama o profissional de imagem".

`node scripts/content/rtg-lesson-lint.mjs <copias>/m04.json <copias>/en-US/m01.json
<copias>/s-rt.json`

Antes da regra (saída 0):

```text
OK <copias>/m04.json
OK <copias>/en-US/m01.json
OK <copias>/s-rt.json
```

Depois da regra (saída 1):

```text
REPROVADO <copias>/m04.json (1 erros)
  - lessons[3].interactions[3].options[1].label: termo de profissão "tecnólogo"; use o termo genérico da decisão I3 (ADR-2026-12-19-abertura-internacional-porta-p1)
REPROVADO <copias>/en-US/m01.json (1 erros)
  - lessons[0].concept.body: termo de profissão "technologist"; use o termo genérico da decisão I3 (ADR-2026-12-19-abertura-internacional-porta-p1)
REPROVADO <copias>/s-rt.json (1 erros)
  - lessons[0].interactions[2].options[1].label: termo de profissão "profissional de imagem"; use o termo genérico da decisão I3 (ADR-2026-12-19-abertura-internacional-porta-p1)
```

As 80 aulas da `main`, na mesma linha de comando
(`node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/*.json
content-manifest/rtg-2026/aulas/en-US/*.json`): **80 OK, 0 REPROVADO**, saída 0.

### 2.3 Testes da função (`rtg-profession-terms.test.mjs`)

29 casos em tabela, no padrão de `rtg-national-terms.test.mjs`: 13 "barra", 14 "libera" e
dois de borda. Rodados também contra duas versões falsas do módulo, copiadas para fora do
repositório com o mesmo arquivo de teste:

| Módulo | Resultado | O que prova |
| --- | --- | --- |
| Sem padrão nenhum (regra ausente) | 15 passam, **14 falham**: os 13 "barra" e "locale padrão é pt-BR" | cada "barra" depende da regra |
| Regra larga (`técnic*`, `technician`, `radiographer`, `tecnolog*`, "profissional de imagem" em qualquer unidade) | 15 passam, **14 falham**: 11 "libera" | os "libera" pegam falso positivo |
| A regra entregue | **29 de 29** | — |

Os três "libera" que a regra larga não derruba ("profissional de radioterapia" na
`s-rt`, "radiation therapist" e "imaging professional" na `s-rt` em inglês) guardam a
fronteira da regra por unidade, não a largura do padrão.

### 2.4 Um teste vizinho que a regra pegou

`build-rtg-batches.test.mjs:161` montava a aula em inglês do fixture com o título "The
Technologist Role", e passou a reprovar com `rtg-lint-en-US:m01.json - lessons[0].title:
termo de profissão "Technologist"`. A regra está certa; o título do fixture virou "The
Imaging Professional Role". O teste confere paridade e overlays, não o texto do título.

## 3. Versão 1.9.0

A versão vive em quatro campos de três arquivos, e o contrato
`radiant-app/src/config/appVersion.contract.test.ts` exige os quatro iguais:

| Arquivo | Campo | Antes | Depois |
| --- | --- | --- | --- |
| `radiant-app/app.json` | `expo.version` | 1.8.0 | 1.9.0 |
| `radiant-app/package.json` | `version` | 1.8.0 | 1.9.0 |
| `radiant-app/package-lock.json` | `version` | 1.8.0 | 1.9.0 |
| `radiant-app/package-lock.json` | `packages[""].version` | 1.8.0 | 1.9.0 |

Busca que achou (`git grep -nI '1\.8\.0' -- ':!docs' ':!*.svg' ':!radiant-app/src/ui/diagrams'
':!*package-lock.json'`, mais o lockfile à parte): só esses, além de `README.md:5` e
`AGENTS.md:677`, que descrevem a 1.8.0 no ar e continuam verdadeiros. Não há nota de
versão versionada para trocar. O `Info.plist` nativo (`radiant-app/ios/`) é ignorado pelo
git e se acerta com `scripts/check-native-version.mjs --sync` no pré-build.

**Número de build não mudou.** Em `radiant-app/eas.json`: `cli.appVersionSource:
"remote"` e `build.production.autoIncrement: true`. O EAS guarda o número no servidor e o
sobe a cada build de produção; o `buildNumber: "3"` e o `versionCode: 3` do `app.json`
são ignorados (o contrato de versão diz o mesmo). A 1.8.0 saiu como build 24.

**Achado, sem mudança:** o comentário do `appVersion.contract.test.ts` diz que a
`runtimeVersion` segue a versão (`policy: appVersion`), mas o `app.json` tem `policy:
"fingerprint"`. O comentário está velho; o teste não depende disso.

## 4. Lotes, sem regenerar

`node scripts/content/build-rtg-batches.mjs --check`: saída 0, `"ok": true`, `"mode":
"check"`. `git status` depois: só os arquivos desta task.

## 5. Suítes de scripts

- `node --test` nas 24 suítes de `scripts/content/*.test.mjs` que o CI roda (sem
  `foundation-structure`, `validate-foundation` e `register-source`, como o
  `content-scripts.yml`): **446 testes, 446 passam**.
- `node --test scripts/qa/*.test.mjs`: 51 testes, 50 passam. A falha é anterior a esta
  task e não está em gate nenhum: `eua-a9-flows.test.mjs` ("os roteiros versionados estão
  em dia") espera `'The Imaging Professional''s Role\. Completed\.'` em
  `.maestro/eua-a9/progresso-en-us.yaml`, que ainda diz "The Technologist's Role". A
  INT-C2 trocou o título da aula e o roteiro gerado não foi refeito. Este diff não toca na
  aula, no gerador nem no roteiro.

## 6. Gate do app

Node v20.20.2, `cd radiant-app && EXPO_NO_DOTENV=1 CI=1 npm run quality`, sob
`caffeinate -i`, com a carga de 1 minuto em 6,7 na largada: **`EXIT 0`**.

- Jest (`--runInBand`), a suíte inteira: **305 suítes, 4707 testes**, todos passando.
  Inclui `RtgCatalog.test.ts` (que roda o `--check` do gerador, agora com a regra) e
  `appVersion.contract.test.ts` (os quatro campos em 1.9.0).
- Lint: 0 erros, 25 avisos, nenhum nos arquivos desta task.
- Typecheck: ok.
- Os 18 contratos `node --test` do gate: 247 testes, 0 falhas (o `native-version` entre eles).
- Visual QA estrito: "passed without unapproved regressions".

## 7. Ferramenta de varredura

`scan.mjs` (fora do repositório) percorre as 80 aulas e imprime campo e trecho de cada
casamento de uma expressão. Foi com ela que se mediram as ocorrências da seção 1:

```js
const re = new RegExp(process.argv[2], 'giu');
// walk(where, value): string → matchAll; array e objeto → recursão; imprime idioma, arquivo, campo e trecho
```
