# TRI-C4 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — todas as 13 unidades finais da trilha (`m28`–`m32` e `s-ir`, `s-md`, `s-mn`, `s-od`, `s-rm`, `s-rt`, `s-tc`, `s-us`: 91 aulas, 455 interações, 125.604 palavras em espanhol neutro) entregues em `docs/content/es/aulas/` com paridade 100 % de chaves, ordem, `id` (691/691), `alvo` (52/52), coordenadas, `diagramId`, `imageId`, `concept.visual`, `sourceIds`, `sources` e gabaritos contra `en-US`, 13/13 aprovadas em `rtg-lesson-lint --locale=es`, zero desvios de glossário, SI, pontuação ou `usted`, papéis profissionais das unidades de ramo preservados fielmente (`s-rt` com 0 ocorrências de `profesional de imagen`), e 33 linhas novas incorporadas ao glossário (§ 5.14). Com este lote, **todas as 40 unidades da trilha atual estão traduzidas em `docs/content/es/`** (`m01` na amostra + `m02`–`m32` e `s-*` em `aulas/`).
- **Branch e PR:** `trilha/c4-espanhol-lote-3`, PR em rascunho contra `trilha/c3-espanhol-lote-2` ([consultar PR por branch](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Atrilha%2Fc4-espanhol-lote-3)).
- **Run do Loop:** `run-1798111734094-72d91811` (aberto via `scripts/loop/abrir.mjs` com os 15 arquivos exatos; validado e fechado após a última edição).

## Feito

1. **Tradução integral das 13 unidades restantes (`m28`–`m32`, `s-ir`, `s-md`, `s-mn`, `s-od`, `s-rm`, `s-rt`, `s-tc`, `s-us`) em `docs/content/es/aulas/`:**
   - 91 aulas e 455 interações traduzidas para espanhol neutro pan-hispânico a partir de `content-manifest/rtg-2026/aulas/en-US/<unidade>.json`, usando `content-manifest/rtg-2026/aulas/<unidade>.json` (`pt-BR`) como referência de sentido.
   - Aplicadas todas as decisões dos lotes aceitos: **`tú`** nas aulas (`ustedes` no plural), **`usted`** em toda fala dirigida a paciente, acompanhante, tutor ou participante, **vírgula decimal** (`,`), espaço antes de unidade e de `%`, **100 % SI**, `¿...?` e `¡...!` balanceados, pontuação fora das aspas, *sentence case* nos títulos, zero travessão com espaços e zero regionalização (neutralizadas menções remanescentes a `ADA` em `s-od-05`, `FDA`/`AIUM` em `s-us-05` e referência aos EUA em `s-rt-05` no texto voltado ao aluno, mantendo `sources` intacto).
   - **Papéis nas unidades de ramo preservados conforme `en-US`:** em `s-rt`, quem opera o tratamento é sempre `profesional de radioterapia` (38 ocorrências, **0** de `profesional de imagen`), com `oncólogo radioterápico`, `dosimetrista`, `físico médico` e `enfermería`; em `s-mn`, `médico de medicina nuclear`, `físico médico` e `profesional de imagen` (5 ocorrências exatas); em `s-ir`, `radiólogo intervencionista`/`médico`, `operador` (5) e `profesional de imagen` (5); em `s-od`, `odontólogo` (12) e `operador` (3); em `s-us`, `profesional de imagen` (3) e `médico` (3).
   - Preservadas intactas todas as chaves, ordem, 691 `id`, 52 `alvo`, coordenadas `x`/`y`/`width`/`height`, `diagramId`, `imageId`, `concept.visual`, `sourceIds`, `sources[].id`/`title`/`url`/`accessedAt`/`use` (títulos de fonte não traduzidos) e gabaritos.
2. **Atualização do glossário (`docs/content/es/glossario-pt-en-es.md`):**
   - Acrescentada a **Seção 5.14 (`Adendo TRI-C4 — termos novos de m28 a m32 e s-*`)** com **33 novas linhas** (total de 654 linhas na Seção 5): **28 linhas** totalmente verificadas em fontes espanholas (`OIEA-SSG46`, `OIEA-GSR3`, `OMS-SegPac`, `SEFM-PECCRD`, `DPTM`, `RadInfo-ES`, `Bontrager-ES`, `Bushong-ES`) com data de acesso `2026-12-24` e **5 linhas** com marcação **`não verificado`** (4 inteiras + 1 híbrida com `calibración cruzada`), consolidadas na Seção 6 (87 linhas ao todo).

## Arquivos alterados

Exatamente os 15 arquivos declarados no escopo do run `run-1798111734094-72d91811` (todos em `docs/`; nenhum toque em `radiant-app/`, `scripts/`, `content-manifest/`, `docs/STATUS.md`, `docs/FILA.md` ou `docs/plans/`):

- `docs/content/es/aulas/m28.json`
- `docs/content/es/aulas/m29.json`
- `docs/content/es/aulas/m30.json`
- `docs/content/es/aulas/m31.json`
- `docs/content/es/aulas/m32.json`
- `docs/content/es/aulas/s-ir.json`
- `docs/content/es/aulas/s-md.json`
- `docs/content/es/aulas/s-mn.json`
- `docs/content/es/aulas/s-od.json`
- `docs/content/es/aulas/s-rm.json`
- `docs/content/es/aulas/s-rt.json`
- `docs/content/es/aulas/s-tc.json`
- `docs/content/es/aulas/s-us.json`
- `docs/content/es/glossario-pt-en-es.md` *(estendido com § 5.14 e atualização da § 6)*
- `docs/handoff/trilha-mais-15/TRI-C4-retorno.md`

## Documentação atualizada

Somente os arquivos de `docs/content/es/` listados acima e este retorno em `docs/handoff/trilha-mais-15/TRI-C4-retorno.md`. `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` e `docs/plans/2026-12-23-trilha-mais-15.md` não foram tocados.

## Verificação (comando e resultado, com números)

### 1. Verificador `rtg-lesson-lint.mjs --locale=es` (Node `v20.20.2`)

Comando:
```bash
PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH" node scripts/content/rtg-lesson-lint.mjs --locale=es \
  docs/content/es/aulas/m28.json docs/content/es/aulas/m29.json docs/content/es/aulas/m30.json \
  docs/content/es/aulas/m31.json docs/content/es/aulas/m32.json docs/content/es/aulas/s-ir.json \
  docs/content/es/aulas/s-md.json docs/content/es/aulas/s-mn.json docs/content/es/aulas/s-od.json \
  docs/content/es/aulas/s-rm.json docs/content/es/aulas/s-rt.json docs/content/es/aulas/s-tc.json \
  docs/content/es/aulas/s-us.json
```

Saída (13/13 aprovadas, 0 erros):
```text
OK docs/content/es/aulas/m28.json
OK docs/content/es/aulas/m29.json
OK docs/content/es/aulas/m30.json
OK docs/content/es/aulas/m31.json
OK docs/content/es/aulas/m32.json
OK docs/content/es/aulas/s-ir.json
OK docs/content/es/aulas/s-md.json
OK docs/content/es/aulas/s-mn.json
OK docs/content/es/aulas/s-od.json
OK docs/content/es/aulas/s-rm.json
OK docs/content/es/aulas/s-rt.json
OK docs/content/es/aulas/s-tc.json
OK docs/content/es/aulas/s-us.json
```

### 2. Paridade de chaves, ordem, `id`, `alvo`, gabaritos e contagem de palavras por unidade (`en-US` vs. `es`)

Script Python recursivo comparando `content-manifest/rtg-2026/aulas/en-US/<unidade>.json` contra `docs/content/es/aulas/<unidade>.json` (ordem exata de chaves, tipos, tamanhos de listas, valores exatos de `schemaVersion`, `id`, `code`, `minutes`, `speaker`, `type`, `role`, `criticalSafety`, `correct`, `risk`, `x`/`y`/`width`/`height`, `alvo`, `diagramId`, `imageId`, `concept.visual`, `sourceIds`, `sources[].id`/`title`/`url`/`accessedAt`/`use`, mapeamento 1:1 de `categorize`, balanceamento de `¿`/`?` e `¡`/`!`, e contagem de palavras traduzíveis):

```text
Unit | Lessons | Inter | IDs | alvo | Diffs | pt-BR w | en-US w | es w    | ¿/?     | ¡/!   | hotspot/label/risk-hunt
-----------------------------------------------------------------------------------------------------------------------
m28  |       6 |    30 |  51 |    4 |     0 |    7131 |    7362 |    7569 |  57/57  |  0/0  | 1/4/0
m29  |       6 |    30 |  46 |    0 |     0 |    8411 |    8160 |    8694 |  62/62  |  0/0  | 2/1/0
m30  |       6 |    30 |  42 |   14 |     0 |    7620 |    7712 |    7898 |  72/72  |  0/0  | 5/3/0
m31  |       6 |    30 |  49 |   29 |     0 |    7463 |    7620 |    7950 |  73/73  |  0/0  | 4/2/0
m32  |       6 |    30 |  44 |    5 |     0 |    8598 |    8527 |    9029 |  75/75  |  0/0  | 3/3/0
s-ir |       8 |    40 |  59 |    0 |     0 |   11081 |   11166 |   11302 | 105/105 |  0/0  | 0/0/0
s-md |       8 |    40 |  56 |    0 |     0 |   10873 |   11115 |   11076 | 102/102 |  0/0  | 0/0/0
s-mn |       8 |    40 |  64 |    0 |     0 |   11033 |   11014 |   11233 |  88/88  |  0/0  | 0/0/0
s-od |       7 |    35 |  53 |    0 |     0 |    7360 |    7754 |    7644 |  76/76  |  0/0  | 0/0/0
s-rm |       8 |    40 |  60 |    0 |     0 |   12804 |   12422 |   12929 | 102/102 |  0/0  | 0/0/0
s-rt |       8 |    40 |  61 |    0 |     0 |   11333 |   11244 |   11670 |  88/88  |  0/0  | 0/0/0
s-tc |       8 |    40 |  63 |    0 |     0 |   11219 |   11265 |   11728 | 106/106 |  0/0  | 0/0/0
s-us |       6 |    30 |  43 |    0 |     0 |    6227 |    6187 |    6882 |  77/77  |  0/0  | 0/0/0
-----------------------------------------------------------------------------------------------------------------------
SUM  |      91 |   455 | 691 |   52 |     0 |  121153 |  121548 |  125604 |
```

### 3. Auditoria de glossário, SI, pontuação, `usted` e papéis de ramo (9.951 strings em `m28`–`m32` e `s-*`)

- **40 pares do glossário/SI/neutralidade (0 violações reais após troca de 1 `reporte` → `informe` em `m32-04`):**
  - `solicitud` (94) vs. `orden de examen`/`volante`/`pedido` (0; 4 usos comuns de `petición` em sentido não médico de pedido pessoal em `m31`, `s-rt`, `s-tc`)
  - `informe` (54) vs. `reporte`/`laudo` (**0**); `historia clínica` (29) vs. `expediente clínico` (0); `pulsera` (1) vs. `brazalete` (0)
  - `delantal plomado` (16) vs. `mandil` (0); `TC` (121) vs. `TAC`/`tomografía computada` (0); `RM` (32) vs. `RMN` (0)
  - `fluoroscopia` (30) vs. `radioscopia`/`escopia` (0); `rejilla` (1) vs. `grilla`/`parrilla` (0); `maniquí` (47) vs. `fantoma` (0); `gammacámara` (16) vs. `cámara gamma` (0); `gafas plomadas` (3) vs. `lentes`/`anteojos plomados` (0)
  - `zona controlada`/`supervisada` (11) vs. `área controlada` (0); `desechos radiactivos` (3) vs. `residuos radiactivos` (0); `radiación dispersa` (16) vs. `esparcida` (0)
  - `profesional de imagen`/`radioterapia` (91) vs. títulos locais (`TSID`, `tecnólogo`, `técnico radiólogo`, `licenciado en bioimágenes`): **0**
  - Anatomia e física: `rótula` (9) vs. `patela` (0); `apófisis` (19) vs. `proceso` anatômico (0); `ADN` (17) vs. `DNA` (0); `rayos X` (75) vs. `rayos x` (0); `píxel` (29) vs. `pixel` (0); `vóxel` (36) vs. `voxel` (0); `espesor de corte` (19) vs. `grosor de corte` (0); `tomógrafo` (20) vs. `escáner` (0); `bobina receptora` (13) vs. `bobina de recepción` (0); `almohadillas secas no conductoras` (2) vs. `almohadillas aislantes` (0); `ecografía` (38) vs. `examen/estudio de ultrasonido` (0); `enclavamiento` (8) vs. `interlock` (0); `carga diferida remota` (3) vs. `poscargador remoto`/`afterloader` (0); `gammagrafía` (5) vs. `cintigrafía`/`centellografía` (0)
  - Elenco e siglas: `Sra.`/`Sr.` (113) vs. `Doña`/`Don`/`Ms.`/`Mr.` (0); `Profa. Lia` (3) vs. `Prof. Lia` (0); `OMS`/`OIEA`/`NRD`/`AMM` (32) vs. `WHO`/`IAEA`/`DRL`/`WMA` (0); `estación de trabajo/visualización` (3) vs. `ordenador`/`computadora` (0)
- **Formato SI, pontuação e vazamentos:** **32** decimais com vírgula vs. **0** com ponto; **20** `%` com espaço vs. **0** sem espaço; **0** unidades não-SI; **0** pontuações dentro de aspas (`."` / `,"`); **0** travessões com espaço (` — ` / ` – `); **0** voseo/vosotros; **0** vazamentos PT/EN.
- **Auditoria de papéis nos ramos:** `s-rt` (`profesional de imagen`: **0**, `profesional de radioterapia`: **38**), `s-mn` (`profesional de imagen`: 5, `medicina nuclear`: 8, `médico`: 14), `s-ir` (`profesional de imagen`: 5, `operador`: 5, `médico`: 27), `s-od` (`profesional de imagen`: 0, `odontólogo`: 12, `operador`: 3), `s-us` (`profesional de imagen`: 3, `médico`: 3).
- **Auditoria de `usted` com pacientes/acompanhantes:** todas as **6** interações `conversation` com `speaker: "paciente"` (39 opções de resposta) e os **84** trechos de fala direta entre aspas verificados com **0** desvios para `tú` dirigido a paciente ou acompanhante humano (o único `"quédate quieto"` em `m31-01` refere-se a um cachorro na aula de radiografia veterinária).

### 4. Termos novos incorporados ao glossário (`docs/content/es/glossario-pt-en-es.md` § 5.14 — 33 linhas)

- **Com fonte em espanhol em toda a linha (28 linhas):** `meseta / tiempo de relajación`, `rotación interna`, `desalineación / patrón de prueba del monitor`, `pulso sonoro`, `angiografía por TC` (OIEA-SSG46 2×), `datos brutos / reconstrucción ósea / imágenes dobles`, `raíz / pulpa / arcada / incisivos / paladar` (OIEA-SSG46 7×), `odontólogo / extraoral / cirugía oral / endodoncia` (OIEA-SSG46 2×), `tecnecio-99m / flúor-18 / yodo-131 / molibdeno-99`, `elución / ciclotrón` (OIEA-SSG46 1×, 4×), `calibrador de dosis` (OIEA-SSG46 1×), `médico de medicina nuclear`, `colimador de orificios paralelos / cristal centelleador / tubos fotomultiplicadores / ventana de energía`, `medidor de tasa de dosis / monitor de contaminación de superficie`, `gammagrafía / imagen planar` (OIEA-SSG46 14×), `uniformidad de bajas cuentas / centro de rotación`, `positrón / aniquilación / corrección de atenuación / corregistro` (OIEA-SSG46 1×), `órgano de riesgo`, `arteria ilíaca externa / ligamento inguinal / tronco celíaco`, `angiografía por sustracción digital / temporizador de fluoroscopia`, `kerma en aire de referencia acumulado / dosis pico en piel` (OIEA-SSG46 2×), `introductor / catéter con balón / dispositivo de cierre` (OIEA-SSG46 1×), `campo estéril / equivalente en plomo`, `entrada, pausa y salida`, `línea axilar anterior / pectoral menor / región retroareolar`, `efecto talón anódico / dosis glandular media / vidrio plomado` (OIEA-SSG46 2×, 6×), `pantalla-película / detección asistida (CAD)` (OIEA-SSG46 8×), `compresión focalizada / magnificación geométrica` *(mais `calibración cruzada` na linha híbrida abaixo, OIEA-SSG46 2×)*.
- **Marcados `"não verificado"` (5 linhas, consolidados em § 6):** `canaleta de espuma` (`m31`), `pasillo focal` (`s-od`), `molécula portadora` (`s-mn`), `mínimo cambio significativo` (`s-md`, linha híbrida com `calibración cruzada`), `esquema mamario` (`s-md`).

### 5. Gate do Loop

`loop validate --run run-1798111734094-72d91811` executado após a última edição, com todos os 15 validadores verdes antes de `step finish` e `run close` (confirmado no encerramento da entrega).

## Problemas encontrados

- Nenhum bloqueio ou recusa permanente do verificador `rtg-lesson-lint --locale=es`. A auditoria transversal detectou 1 ocorrência isolada de `reporte` em `m32-04` (`m32.lessons[3].interactions[3].prompt`), substituída por `informe` antes da validação final.

## Desvios do pedido e por quê

Nenhum. Todas as 13 unidades restantes (`m28`–`m32` e `s-*`) couberam integralmente nesta entrega.

## Não feito ou não verificado

- **Revisão humana por profissional hispanofalante (Espanha e América Latina):** todo o lote foi traduzido e auditado por IA com base no glossário e nas fontes oficiais listadas.
- **87 linhas marcadas como `"não verificado"` no glossário** (66 da TRI-C1 + 10 da TRI-C2 em § 5.12 + 6 da TRI-C3 em § 5.13 + 5 novas da TRI-C4 em § 5.14).
- **Fora do escopo da TRI-C4:** a cópia das 39 unidades de `docs/content/es/aulas/` para `content-manifest/rtg-2026/aulas/es/`, a regeneração de lotes em `radiant-app/` e a tradução das futuras unidades novas (`m33`–`m38`).

## Decisões que esperam o dono

- **Nome do app em espanhol** continua em aberto (não impacta estas 13 unidades).
- Eventual ratificação ou revisão humana das 5 linhas novas marcadas como `"não verificado"` em `docs/content/es/glossario-pt-en-es.md` § 5.14 (e das 87 consolidadas em § 6).

## O que a próxima task precisa saber

- **Cobertura completa das 40 unidades atuais em `docs/content/es/`:** `amostra/m01.json` (já integrada na branch `trilha/a2-espanhol-atras-de-flag`) + `aulas/m02.json`–`m32.json` + `aulas/s-{ir,md,mn,od,rm,rt,tc,us}.json` (39 arquivos empilhados nas branches `c2` → `c3` → `c4`), todos com paridade 100 % contra `en-US` e 100 % `OK` em `rtg-lesson-lint --locale=es`.
- **Faixa A (integração):** pronta para promover `docs/content/es/aulas/*.json` para `content-manifest/rtg-2026/aulas/es/` e regenerar os lotes do app atrás da flag `ENABLE_SPANISH`.
