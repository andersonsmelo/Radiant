# TRI-C2 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — todas as 13 unidades (`m02` a `m14`, 78 aulas, 390 interações, 114.593 palavras em espanhol neutro) entregues em `docs/content/es/aulas/` com paridade 100 % de chaves, ordem, `id` (673/673) e gabaritos contra `en-US`, 13/13 aprovadas em `rtg-lesson-lint --locale=es`, zero termos do glossário em duas formas e 44 linhas novas incorporadas ao glossário (§ 5.12).
- **Branch e PR:** `trilha/c2-espanhol-lote-1`, PR em rascunho contra `trilha/a2-espanhol-atras-de-flag` ([consultar PR por branch](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Atrilha%2Fc2-espanhol-lote-1)).
- **Run do Loop:** `run-1798059511774-7da5040e` (aberto via `scripts/loop/abrir.mjs` com os 17 arquivos exatos; validado e fechado após a última edição).

## Feito

1. **Base de espanhol trazida da TRI-C1 dentro do run:** `git checkout origin/trilha/c1-espanhol-neutro -- docs/content/es` trouxe `glossario-pt-en-es.md`, `guia-de-estilo-es.md` e `amostra/m01.json` (esta validada `OK` no `rtg-lesson-lint --locale=es` da branch base `origin/trilha/a2-espanhol-atras-de-flag`).
2. **Tradução integral das 13 unidades (`m02` a `m14`) em `docs/content/es/aulas/m02.json` a `m14.json`:**
   - 78 aulas e 390 interações traduzidas para espanhol neutro pan-hispânico a partir de `content-manifest/rtg-2026/aulas/en-US/m02.json`–`m14.json`, usando `content-manifest/rtg-2026/aulas/m02.json`–`m14.json` (`pt-BR`) como referência de sentido.
   - Aplicadas as decisões fechadas após a Porta P1: **`tú`** nas aulas (`ustedes` no plural), **`usted`** nas falas do elenco com pacientes fictícios (`Sra. Marta`, `Sr. Jorge`), **vírgula decimal** (`,`), espaço antes de unidade e de `%`, **100 % SI** (todas as distâncias em centímetros/metros, zero polegadas `in`/`ft`/`lb`/`rad`/`rem`/`mCi`), `¿...?` obrigatórios, pontuação fora das aspas, *sentence case* nos títulos e zero regionalização.
   - Mantidos intactos todos os 673 `id`, ordem de chaves, `code`, `minutes`, `speaker`, `type`, `role`, `criticalSafety`, `correct`, `sourceIds`, `imageId`, `sources[].id`/`title`/`url`/`accessedAt`/`use` e mapeamentos de `categorize`.
3. **Atualização do glossário (`docs/content/es/glossario-pt-en-es.md`):**
   - Acrescentada a **Seção 5.12 (`Adendo TRI-C2 — termos novos de m02 a m14`)** com **44 novas linhas** (total de 599 linhas na Seção 5), cada uma com fonte verificada (`OIEA-SSG46`, `OIEA-GSR3`, `OMS-SegPac`, `SEFM-PECCRD`, `DPTM`, `RadInfo-ES`, `BIPM-SI`, `Bontrager-ES`, `Bushong-ES`) e data de acesso, ou marcada **`não verificado`** (34 linhas totalmente verificadas + 10 linhas com `não verificado`, consolidadas na Seção 6).

## Arquivos alterados

Exatamente os 17 arquivos declarados no escopo do run `run-1798059511774-7da5040e` (todos em `docs/`; nenhum toque em `radiant-app/`, `scripts/`, `content-manifest/`, `docs/STATUS.md`, `docs/FILA.md` ou `docs/plans/`):

- `docs/content/es/amostra/m01.json` *(trazido de `origin/trilha/c1-espanhol-neutro`)*
- `docs/content/es/guia-de-estilo-es.md` *(trazido de `origin/trilha/c1-espanhol-neutro`)*
- `docs/content/es/glossario-pt-en-es.md` *(trazido da C1 e estendido com § 5.12 e atualização da § 6)*
- `docs/content/es/aulas/m02.json`
- `docs/content/es/aulas/m03.json`
- `docs/content/es/aulas/m04.json`
- `docs/content/es/aulas/m05.json`
- `docs/content/es/aulas/m06.json`
- `docs/content/es/aulas/m07.json`
- `docs/content/es/aulas/m08.json`
- `docs/content/es/aulas/m09.json`
- `docs/content/es/aulas/m10.json`
- `docs/content/es/aulas/m11.json`
- `docs/content/es/aulas/m12.json`
- `docs/content/es/aulas/m13.json`
- `docs/content/es/aulas/m14.json`
- `docs/handoff/trilha-mais-15/TRI-C2-retorno.md`

## Documentação atualizada

Somente os arquivos de `docs/content/es/` e este retorno em `docs/handoff/trilha-mais-15/TRI-C2-retorno.md`. `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` e `docs/plans/2026-12-23-trilha-mais-15.md` não foram tocados.

## Verificação (comando e resultado, com números)

### 1. Verificador `rtg-lesson-lint.mjs --locale=es` (Node `v20.20.2`)

Comando:
```bash
PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH" node scripts/content/rtg-lesson-lint.mjs --locale=es docs/content/es/aulas/m{02..14}.json
```

Saída (13/13 aprovadas, 0 erros):
```text
OK docs/content/es/aulas/m02.json
OK docs/content/es/aulas/m03.json
OK docs/content/es/aulas/m04.json
OK docs/content/es/aulas/m05.json
OK docs/content/es/aulas/m06.json
OK docs/content/es/aulas/m07.json
OK docs/content/es/aulas/m08.json
OK docs/content/es/aulas/m09.json
OK docs/content/es/aulas/m10.json
OK docs/content/es/aulas/m11.json
OK docs/content/es/aulas/m12.json
OK docs/content/es/aulas/m13.json
OK docs/content/es/aulas/m14.json
```

### 2. Paridade de chaves, ordem, `id`, gabaritos e contagem de palavras por unidade (`en-US` vs. `es`)

Script Python recursivo comparando `content-manifest/rtg-2026/aulas/en-US/m{02..14}.json` contra `docs/content/es/aulas/m{02..14}.json` (ordem exata de chaves, tipos, tamanhos de listas, valores exatos de `schemaVersion`, `id`, `code`, `minutes`, `speaker`, `type`, `role`, `criticalSafety`, `correct`, `sourceIds`, `url`, `accessedAt`, `use`, `imageId`, `diagramId`, `alvo`, mapeamento 1:1 de `categorize`, balanceamento de `¿`/`?` e `¡`/`!`, e contagem de palavras traduzíveis):

```text
Unit | Lessons | Inter | IDs | Diffs | Cat | pt-BR w | en-US w | es w    | ¿/?     | ¡/!
--------------------------------------------------------------------------------------------
m02  |       6 |    30 |  48 |     0 |   0 |    8255 |    8352 |    8514 |  71/71  |  0/0
m03  |       6 |    30 |  60 |     0 |   0 |    8906 |    8601 |    8919 |  75/75  |  0/0
m04  |       6 |    30 |  54 |     0 |   0 |    8125 |    7926 |    8401 |  97/97  |  0/0
m05  |       6 |    30 |  58 |     0 |   0 |    8823 |    8151 |    8582 |  89/89  |  0/0
m06  |       6 |    30 |  50 |     0 |   0 |    7843 |    7791 |    8011 |  87/87  |  0/0
m07  |       6 |    30 |  59 |     0 |   0 |    8398 |    7539 |    7715 |  58/58  |  0/0
m08  |       6 |    30 |  58 |     0 |   0 |    8917 |    8207 |    8628 |  70/70  |  0/0
m09  |       6 |    30 |  46 |     0 |   0 |    9074 |    8649 |    8770 | 109/109 |  0/0
m10  |       6 |    30 |  49 |     0 |   0 |    9983 |    9181 |    9736 |  86/86  |  0/0
m11  |       6 |    30 |  47 |     0 |   0 |   10427 |    9849 |   10041 |  84/84  |  0/0
m12  |       6 |    30 |  48 |     0 |   0 |    8671 |    8622 |    8888 |  82/82  |  0/0
m13  |       6 |    30 |  47 |     0 |   0 |    8905 |    8714 |    8920 |  72/72  |  0/0
m14  |       6 |    30 |  49 |     0 |   0 |    9612 |    9529 |    9468 |  97/97  |  0/0
--------------------------------------------------------------------------------------------
SUM  |      78 |   390 | 673 |     0 |   0 |  115939 |  111111 |  114593 |
```

### 3. Auditoria de consistência do glossário, formato SI, pontuação e vazamentos PT/EN (8.373 strings em `m02`–`m14`)

- **38 verificações de glossário/SI/neutralidade:**
  - `solicitud` (137) vs. `petición`/`orden de examen`/`volante`/`pedido`: **0**
  - `informe` (27) vs. `reporte`/`laudo`: **0**
  - `historia clínica` (25) vs. `expediente clínico`: **0**
  - `pulsera` (12) vs. `brazalete`: **0**
  - `delantal plomado` (15) vs. `mandil`: **0**
  - `TC` (78) vs. `TAC`/`tomografía computada`: **0**; `RM` (61) vs. `RMN`: **0**
  - `fluoroscopia` (11) vs. `radioscopia`/`escopia`: **0**; `rejilla` (38) vs. `grilla`/`parrilla`: **0**; `maniquí` (50) vs. `fantoma`: **0**; `gammacámara` (25) vs. `cámara gamma`: **0**; `gafas plomadas` (3) vs. `lentes`/`anteojos plomados`: **0**
  - `zona controlada`/`supervisada` (8) vs. `área controlada`: **0**; `desechos radiactivos` (7) vs. `residuos radiactivos`: **0**; `radiación dispersa` (64) vs. `esparcida`: **0**; `CAE` (2) vs. `AEC`: **0**; `DFRI` (1) vs. `SID`: **0**
  - `profesional de imagen`/`radioterapia` (45) vs. títulos locais (`TSID`, `tecnólogo`, `técnico radiólogo`, `licenciado en bioimágenes`): **0**
  - Anatomia unificada: `peroné` (20) vs. `fíbula` (0); `rótula` (14) vs. `patela` (0); `cúbito` (23) vs. `ulna` (0); `astrágalo` (6) vs. `talus` (0); `apófisis` (28) vs. `proceso` anatômico (0)
  - Elenco e siglas: `Sra.`/`Sr.` (153) vs. `Doña`/`Don`/`Ms.`/`Mr.` (0); `Profa. Lia` (14) vs. `Prof. Lia` (0); `OMS`/`OIEA`/`AMM`/`ADN`/`NRD` (7) vs. `WHO`/`IAEA`/`WMA`/`DNA`/`DRL` (0); `equipo`/`estación` (15) vs. `ordenador`/`computadora` (0); `personal de traslado` (1) vs. `camillero`/`celador` (0)
  - Formato SI e pontuação: **98** decimais com vírgula vs. **0** com ponto; **21** `%` com espaço vs. **0** sem espaço; **0** unidades não-SI; **0** pontuações dentro de aspas (`."` / `,"`); **0** vazamentos PT/EN (`PT/EN leaks found: 0`).
  - **16 verificações de consistência entre lotes** (`espesor de corte` 8 vs. `grosor` 0; `rayos X` 135 vs. `rayos x` 0; `vóxel` 8 vs. 0; `píxel` 109 vs. 0; `tomógrafo` 11 vs. `escáner` 0; `tabla de consulta` 1 vs. 0; `análisis de imágenes rechazadas` 3 vs. 0; `radiación de frenado` 2 vs. 0; `bobina receptora` 6 vs. 0; `almohadillas secas no conductoras` 4 vs. 0; `acceso venoso` 3 vs. 0; `instrucciones de respiración` 9 vs. 0; `radiografía localizadora` 14 vs. `scout` 0; `densidad mineral ósea` 2 vs. 0; voseo 0).
  - Falsos positivos auditados manualmente e confirmados corretos: 10 ocorrências de `ultrasonido` em `m03-04` (todas sobre a onda mecânica acústica, conforme o glossário); `hueso facial móvil` (`m08-04`, mandíbula) e `efecto celular` (`m13-03`, biologia celular); `divergencia` (`m06-01`, divergência geométrica do feixe de raios X).

### 4. Termos novos incorporados ao glossário (`docs/content/es/glossario-pt-en-es.md` § 5.12 — 44 linhas)

- **Com fonte em espanhol em toda a linha (34 linhas):** `marcador radiopaco`, `plano oblicuo`, `superficial / profundo`, `protón / neutrón`, `ionización / isótopo`, `inducción (tensión inducida)`, `centelleador` (OIEA-SSG46), `fotodiodo / matriz de fotodiodos`, `capa fotoconductora / selenio amorfo`, `yoduro de cesio`, `matriz de transistores`, `detector de panel plano indirecto / directo`, `exposición médica / ocupacional / del público` (OIEA-SSG46), `vigilancia individual` (OIEA-GSR3), `prevención de accidentes` (OIEA-SSG46), `radiografía dental intraoral`, `doble exposición`, `borrosidad geométrica`, `proyección ortogonal`, `apófisis estiloides del cúbito / epicóndilo lateral / tubérculo menor`, `articulación radiocubital distal / extremo esternal`, `borde medial / ángulo inferior / espina de la escápula`, `tendón del cuádriceps / línea intercrestal`, `cavidades pleurales / huesos nasales / ángulo de la mandíbula`, `audífono`, `lactancia / diabetes / accidente cerebrovascular` (OIEA-SSG46 / DPTM), `inyector` (OIEA-SSG46), `hinchazón facial / congestión nasal / mareo / sudor frío`, `arterias ilíacas comunes / aorta descendente / cartílagos costales / hueso compacto`, `"MR Safe" / "MR Conditional" / "MR Unsafe"`, `tesla (T) / núcleos de hidrógeno / líquido articular`, `bata de manga larga / terapia con radiofármaco`, `radionúclido / segregación`, `residuo infeccioso y patológico / químico / farmacéutico / recipiente rígido de material cortopunzante` *(mais `bomba de insulina` e `quirófano` nas 2 linhas híbridas abaixo)*.
- **Marcados `"não verificado"` (10 linhas, consolidados em § 6):** `anotación digital` (`m02`), `proporción directa / inversa` (`m03`), `zona de libre acceso` (`m04`), `inmovilizador mecánico` (`m04`), `reescalado` (`m05`, `m06`), `braille` (`m09`), `parche medicado` (`m11`, linha híbrida com `bomba de insulina`), `bobina integrada` (`m11`), `arco en C portátil` e `cubrezapatos` (`m13`, linha híbrida com `quirófano`), `reencapuchar` e `procesadora de películas` (`m14`).

### 5. Gate do Loop

`loop validate --run run-1798059511774-7da5040e` executado após a última edição, com todos os 15 validadores verdes antes de `step finish` e `run close` (confirmado no encerramento da entrega).

## Problemas encontrados

Nenhum bloqueio ou recusa permanente do verificador `rtg-lesson-lint --locale=es`. Ajustes pontuais de tamanho de alternativa (regra 1,2×) e comprimento de corpo de conceito durante a tradução foram corrigidos antes da auditoria consolidada, encerrando com 13/13 `OK`.

## Desvios do pedido e por quê

Nenhum. Todas as 13 unidades (`m02` a `m14`) couberam integralmente nesta entrega.

## Não feito ou não verificado

- **Revisão humana por profissional hispanofalante (Espanha e América Latina):** todo o lote foi traduzido e auditado por IA com base no glossário e nas fontes oficiais listadas.
- **76 linhas marcadas como `"não verificado"` no glossário** (66 da TRI-C1 + 10 novas da TRI-C2 em § 5.12).
- **Fora do escopo da TRI-C2:** as 26 unidades restantes (`m15`–`m32` e `s-*`, previstas para TRI-C3 e TRI-C4), a cópia das aulas para `content-manifest/rtg-2026/aulas/es/` e a regeneração de lotes em `radiant-app/` (Faixa A).

## Decisões que esperam o dono

- **Nome do app em espanhol** continua em aberto (não impacta estas 13 unidades, que não citam nome de marca).
- Eventual ratificação ou revisão humana dos termos novos marcados como `"não verificado"` (10 linhas) em `docs/content/es/glossario-pt-en-es.md` § 5.12.

## O que a próxima task precisa saber

- **TRI-C3 / TRI-C4 (Faixa C — 26 unidades restantes):** partir da branch `trilha/c2-espanhol-lote-1` (ou incorporar `docs/content/es/glossario-pt-en-es.md` atualizado com a § 5.12) para manter a mesma uniformidade terminológica (`centelleador`, `exposición médica/ocupacional/del público`, `apófisis estiloides del cúbito`, `inyector`, `radionúclido`, `segregación`, etc.).
- **Faixa A (integração na Rodada 3):** `docs/content/es/aulas/m02.json` a `m14.json` estão prontos para cópia direta para `content-manifest/rtg-2026/aulas/es/` (mesmas chaves, ordem, `id`, `sourceIds`, `imageId` e gabaritos de `en-US`, e 13/13 aprovados em `rtg-lesson-lint --locale=es`).
