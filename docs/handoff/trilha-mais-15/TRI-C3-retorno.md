# TRI-C3 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — todas as 13 unidades (`m15` a `m27`, 78 aulas, 390 interações, 100.888 palavras em espanhol neutro) entregues em `docs/content/es/aulas/` com paridade 100 % de chaves, ordem, `id` (622/622), `alvo` (200/200), coordenadas, `diagramId`, `imageId`, `concept.visual`, controles/metas de `bench` e `parameter-lab` e gabaritos contra `en-US`, 13/13 aprovadas em `rtg-lesson-lint --locale=es`, zero termos do glossário em duas formas, `usted` preservado nas falas com pacientes e acompanhantes, e 22 linhas novas incorporadas ao glossário (§ 5.13).
- **Branch e PR:** `trilha/c3-espanhol-lote-2`, PR em rascunho contra `trilha/c2-espanhol-lote-1` ([consultar PR por branch](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Atrilha%2Fc3-espanhol-lote-2)).
- **Run do Loop:** `run-1798062358128-842cc903` (aberto via `scripts/loop/abrir.mjs` com os 15 arquivos exatos; validado e fechado após a última edição).

## Feito

1. **Tradução integral das 13 unidades (`m15` a `m27`) em `docs/content/es/aulas/m15.json` a `m27.json`:**
   - 78 aulas e 390 interações traduzidas para espanhol neutro pan-hispânico a partir de `content-manifest/rtg-2026/aulas/en-US/m15.json`–`m27.json`, usando `content-manifest/rtg-2026/aulas/m15.json`–`m27.json` (`pt-BR`) como referência de sentido.
   - Aplicadas as decisões fechadas: **`tú`** nas aulas (`ustedes` no plural), **`usted`** nas falas dirigidas a pacientes e acompanhantes (incluindo trauma, mãe/pai/tutor em pediatria, adultos maiores e gestantes em `m25`–`m27` e demais unidades), **vírgula decimal** (`,`), espaço antes de unidade e de `%`, **100 % SI**, `¿...?` e `¡...!` balanceados, pontuação fora das aspas, *sentence case* nos títulos e zero regionalização.
   - Preservadas intactas todas as estruturas dos novos formatos presentes neste lote: 30 `hotspot`, 26 `label`, 4 `risk-hunt`, 26 `conversation`, 10 `blitz`, 3 `parameter-lab` e 2 `bench`, com 200/200 chaves `alvo`, coordenadas `x`/`y`/`width`/`height`, `diagramId`, `imageId`, `concept.visual`, `model`/`start`/`goal`/`controls`, 622/622 `id`, `sourceIds`, `sources` e gabaritos idênticos à versão `en-US` (apenas o texto traduzido).
2. **Atualização do glossário (`docs/content/es/glossario-pt-en-es.md`):**
   - Acrescentada a **Seção 5.13 (`Adendo TRI-C3 — termos novos de m15 a m27`)** com **22 novas linhas** (total de 621 linhas na Seção 5): **16 linhas** com fonte em espanhol verificada (`OIEA-SSG46`, `BIPM-SI`, `SEFM-PECCRD`, `DPTM`, `Bontrager-ES`, `Bushong-ES`) e data de acesso, e **6 linhas** marcadas **`não verificado`**, consolidadas na Seção 6 (82 linhas ao todo).

## Arquivos alterados

Exatamente os 15 arquivos declarados no escopo do run `run-1798062358128-842cc903` (todos em `docs/`; nenhum toque em `radiant-app/`, `scripts/`, `content-manifest/`, `docs/STATUS.md`, `docs/FILA.md` ou `docs/plans/`):

- `docs/content/es/aulas/m15.json`
- `docs/content/es/aulas/m16.json`
- `docs/content/es/aulas/m17.json`
- `docs/content/es/aulas/m18.json`
- `docs/content/es/aulas/m19.json`
- `docs/content/es/aulas/m20.json`
- `docs/content/es/aulas/m21.json`
- `docs/content/es/aulas/m22.json`
- `docs/content/es/aulas/m23.json`
- `docs/content/es/aulas/m24.json`
- `docs/content/es/aulas/m25.json`
- `docs/content/es/aulas/m26.json`
- `docs/content/es/aulas/m27.json`
- `docs/content/es/glossario-pt-en-es.md` *(estendido com § 5.13 e atualização da § 6)*
- `docs/handoff/trilha-mais-15/TRI-C3-retorno.md`

## Documentação atualizada

Somente os arquivos de `docs/content/es/` listados acima e este retorno em `docs/handoff/trilha-mais-15/TRI-C3-retorno.md`. `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` e `docs/plans/2026-12-23-trilha-mais-15.md` não foram tocados.

## Verificação (comando e resultado, com números)

### 1. Verificador `rtg-lesson-lint.mjs --locale=es` (Node `v20.20.2`)

Comando:
```bash
PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH" node scripts/content/rtg-lesson-lint.mjs --locale=es docs/content/es/aulas/m{15..27}.json
```

Saída (13/13 aprovadas, 0 erros):
```text
OK docs/content/es/aulas/m15.json
OK docs/content/es/aulas/m16.json
OK docs/content/es/aulas/m17.json
OK docs/content/es/aulas/m18.json
OK docs/content/es/aulas/m19.json
OK docs/content/es/aulas/m20.json
OK docs/content/es/aulas/m21.json
OK docs/content/es/aulas/m22.json
OK docs/content/es/aulas/m23.json
OK docs/content/es/aulas/m24.json
OK docs/content/es/aulas/m25.json
OK docs/content/es/aulas/m26.json
OK docs/content/es/aulas/m27.json
```

### 2. Paridade de chaves, ordem, `id`, `alvo`, gabaritos e contagem de palavras por unidade (`en-US` vs. `es`)

Script Python recursivo comparando `content-manifest/rtg-2026/aulas/en-US/m{15..27}.json` contra `docs/content/es/aulas/m{15..27}.json` (ordem exata de chaves, tipos, tamanhos de listas, valores exatos de `schemaVersion`, `id`, `code`, `minutes`, `speaker`, `type`, `role`, `criticalSafety`, `correct`, `risk`, `x`/`y`/`width`/`height`, `alvo`, `diagramId`, `imageId`, `concept.visual`, `simulator`/`mode`/`unit`/`min`/`max`/`step`/`initial`/`goal`/`model`/`start`, `sourceIds`, `sources[].id`/`title`/`url`/`accessedAt`/`use`, mapeamento 1:1 de `categorize`, balanceamento de `¿`/`?` e `¡`/`!`, e contagem de palavras traduzíveis incluindo rótulos e descrições de `points`/`regions`):

```text
Unit | Lessons | Inter | IDs | alvo | Diffs | pt-BR w | en-US w | es w   | ¿/?     | ¡/!   | hotspot/label/risk-hunt
----------------------------------------------------------------------------------------------------------------------
m15  |       6 |    30 |  49 |    0 |     0 |    5708 |    5914 |   6273 |  59/59  |  0/0  | 0/0/0
m16  |       6 |    30 |  43 |    0 |     0 |    7591 |    8085 |   7921 |  88/88  |  0/0  | 0/0/0
m17  |       6 |    30 |  44 |   27 |     0 |    8298 |    8451 |   8776 |  57/57  |  0/0  | 3/2/1
m18  |       6 |    30 |  50 |   29 |     0 |    6958 |    6948 |   7194 |  48/48  |  0/0  | 3/4/0
m19  |       6 |    30 |  44 |    8 |     0 |    7292 |    6977 |   7745 |  51/51  |  0/0  | 1/3/0
m20  |       6 |    30 |  53 |   22 |     0 |    6750 |    6590 |   6899 |  54/54  |  0/0  | 4/2/0
m21  |       6 |    30 |  50 |    8 |     0 |    6721 |    6570 |   7247 |  57/57  |  0/0  | 1/2/0
m22  |       6 |    30 |  47 |    9 |     0 |    7922 |    7849 |   8580 |  64/64  |  0/0  | 3/2/0
m23  |       6 |    30 |  51 |    0 |     0 |    7784 |    7872 |   8520 |  62/62  |  0/0  | 3/2/0
m24  |       6 |    30 |  42 |   29 |     0 |    7339 |    7377 |   7540 |  55/55  |  0/0  | 2/5/0
m25  |       6 |    30 |  57 |   29 |     0 |    6922 |    6968 |   7354 |  49/49  |  0/0  | 4/3/1
m26  |       6 |    30 |  48 |   16 |     0 |    7456 |    7498 |   8022 |  67/67  |  1/1  | 2/1/1
m27  |       6 |    30 |  44 |   23 |     0 |    8126 |    8395 |   8817 |  77/77  |  0/0  | 4/0/1
----------------------------------------------------------------------------------------------------------------------
SUM  |      78 |   390 | 622 |  200 |     0 |   94867 |   95494 | 100888 |
```

### 3. Auditoria de consistência do glossário, formato SI, pontuação, `usted` e vazamentos PT/EN (8.816 strings em `m15`–`m27`)

- **45 pares do glossário/SI/neutralidade (0 ocorrências rivais):**
  - `solicitud` (135) vs. `petición`/`orden de examen`/`volante`/`pedido`: **0**
  - `informe` (22) vs. `reporte`/`laudo`: **0**; `historia clínica` (4) vs. `expediente clínico`: **0**; `pulsera` (50) vs. `brazalete`: **0**
  - `delantal plomado` (19) vs. `mandil`: **0**; `TC` (8) vs. `TAC`/`tomografía computada`: **0**; `RM` (2) vs. `RMN`: **0**
  - `fluoroscopia` (36) vs. `radioscopia`/`escopia`: **0**; `rejilla` (11) vs. `grilla`/`parrilla`: **0**; `maniquí` (12) vs. `fantoma`: **0**
  - `radiación dispersa` (25) vs. `esparcida`: **0**; `radiación de frenado` (4) vs. `frenamiento`: **0**; `dosímetro` (82) vs. `badge`: **0**; `cristalino` (9) vs. `lente del ojo`: **0**
  - `profesional de imagen` (13) vs. títulos locais (`TSID`, `tecnólogo`, `técnico radiólogo`, `licenciado en bioimágenes`): **0**
  - Anatomia unificada: `peroné` (35) vs. `fíbula` (0); `rótula` (44) vs. `patela` (0); `astrágalo` (25) vs. `talus` (0); `apófisis` (50) vs. `proceso` anatômico (0); `aurícula` (15) vs. `atrio` (0); `espiración` (19) vs. `expiración` (0)
  - Física/digital/clínica: `tungsteno` (8) vs. `wolframio` (0); `ADN` (83) vs. `DNA` (0); `rayos X` (101) vs. `rayos x` (0); `píxel` (56) vs. `pixel` (0); `estación de trabajo/visualización` (16) vs. `ordenador`/`computadora` (0); `análisis de imágenes rechazadas` (13) vs. `análisis de rechazo` (0); `acceso venoso` (11) vs. `vía venosa periférica` (0); `instrucciones de respiración` (9) vs. `comando de respiración` (0)
  - Trauma, pediatria, idoso e gestante (`m25`–`m27`): `línea orbitomeatal` / `LOM` / `LIOM` / `LIP` (39) vs. `OML` / `IOML` / `IPL` (0); `tabla espinal` (16) vs. `tabla larga` (0); `collarín cervical` (10) vs. `collar cervical` (0); `unidad de hospitalización` (3) vs. `sala de internación`/`planta` (0); `andador` (6) vs. `caminador` (0); `lactante` (18) vs. `bebé recién` (0); `embarazada` (33) vs. `gestante`/`preñada` (0)
  - Elenco: `Sra.`/`Sr.` (90) vs. `Doña`/`Don`/`Ms.`/`Mr.` (0); `Profa. Lia` (3) vs. `Prof. Lia` (0)
- **Formato SI, pontuação e vazamentos:** **5** decimais com vírgula vs. **0** com ponto; **10** `%` com espaço vs. **0** sem espaço; **0** unidades não-SI; **0** pontuações dentro de aspas (`."` / `,"`); **0** voseo; **0** vazamentos PT/EN.
- **Auditoria de `usted` com pacientes e acompanhantes:** todas as **11** interações `conversation` com `speaker: "paciente"` (68 opções de resposta do aluno, incluindo `m25-05`, `m26-02`, `m26-06`, `m27-01` com pai acompanhante, `m27-04` com adulta maior e `m27-05` com paciente grávida) e os **15** trechos de fala direta entre aspas verificados com **0** desvios para `tú`.

### 4. Termos novos incorporados ao glossário (`docs/content/es/glossario-pt-en-es.md` § 5.13 — 22 linhas)

- **Com fonte em espanhol (16 linhas):** `blanco de tungsteno`, `milisievert` (OIEA-SSG46 3× / BIPM-SI), `culombio por kilogramo / julio por kilogramo` (BIPM-SI), `µGy·m²` (OIEA-SSG46 / BIPM-SI), `rango de interés / curva de presentación`, `posprocesamiento`, `pares de líneas (finas)`, `datos de adquisición`, `subexposición / sobreexposición` (OIEA-SSG46 1×, 3×), `base pulmonar / ancho del campo`, `tasa de rechazo`, `tarsianos / metatarsianos / mediopié`, `tendón rotuliano / deformidad`, `movimiento multiaxial / esguince`, `celdillas etmoidales`, `adulto voluntario no embarazado / feto` (OIEA-SSG46 33×, 54×).
- **Marcados `"não verificado"` (6 linhas, consolidados em § 6):** `lectura relativa` (`m21`), `recuadro interior de bajo contraste` (`m22`), `flujo de exportación anonimizada` (`m22`), `registro provisional` (`m22`), `etiqueta de identificación` (`m23`), `trenza de cabello / sensor de dedo` (`m23`).

### 5. Gate do Loop

`loop validate --run run-1798062358128-842cc903` executado após a última edição, com todos os 15 validadores verdes antes de `step finish` e `run close` (confirmado no encerramento da entrega).

## Problemas encontrados

- Nenhum bloqueio ou recusa permanente do verificador `rtg-lesson-lint --locale=es`. Os 19 ajustes iniciais de comprimento (regra 1,2× de alternativas, limite de 160 caracteres em `competency`, limite de 80/110 palavras em `concept.body`, 40 caracteres em `regions[].label`, 60 caracteres em `points[].where` e 20 caracteres mínimos em `recovery.guided.item.prompt`) foram corrigidos antes da auditoria consolidada, encerrando com 13/13 `OK`.

## Desvios do pedido e por quê

Nenhum. Todas as 13 unidades (`m15` a `m27`) couberam integralmente nesta entrega.

## Não feito ou não verificado

- **Revisão humana por profissional hispanofalante (Espanha e América Latina):** todo o lote foi traduzido e auditado por IA com base no glossário e nas fontes oficiais listadas.
- **82 linhas marcadas como `"não verificado"` no glossário** (66 da TRI-C1 + 10 da TRI-C2 em § 5.12 + 6 novas da TRI-C3 em § 5.13).
- **Fora do escopo da TRI-C3:** as 13 unidades restantes (`m28`–`m32` e `s-*`, previstas para TRI-C4), a cópia das aulas para `content-manifest/rtg-2026/aulas/es/` e a regeneração de lotes em `radiant-app/` (Faixa A).

## Decisões que esperam o dono

- **Nome do app em espanhol** continua em aberto (não impacta estas 13 unidades).
- Eventual ratificação ou revisão humana das 6 linhas novas marcadas como `"não verificado"` em `docs/content/es/glossario-pt-en-es.md` § 5.13.

## O que a próxima task precisa saber

- **TRI-C4 (Faixa C — 13 unidades restantes `m28`–`m32` e `s-*`):** partir da branch `trilha/c3-espanhol-lote-2`, que já carrega `docs/content/es/glossario-pt-en-es.md` atualizado com a § 5.13.
- **Faixa A (integração na Rodada 3):** `docs/content/es/aulas/m15.json` a `m27.json` estão prontos para cópia direta para `content-manifest/rtg-2026/aulas/es/` (paridade 100 % em chaves, ordem, `id`, `alvo`, coordenadas, `diagramId`, `imageId`, `concept.visual`, `bench`, `parameter-lab`, `sourceIds` e gabaritos contra `en-US`, e 13/13 aprovados em `rtg-lesson-lint --locale=es`).
