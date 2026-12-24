# TRI-C1 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — entregues glossário `pt-BR → en-US → es` (555/555 linhas), guia de estilo com lista de verificação de neutralidade (`pt`, `en`, `es`), tradução amostra `m01.json` com paridade total de chaves e `id` (45/45) e aprovação no `rtg-lesson-lint`, além da medição de volume das 253 aulas e do catálogo da interface; aguarda Porta P1 para decisões em aberto do dono.
- **Branch e PR:** `trilha/c1-espanhol-neutro`, PR em rascunho contra `trilha/plano-mais-15` ([consultar PR por branch](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Atrilha%2Fc1-espanhol-neutro)).
- **Run do Loop:** `run-1798043605061-b9c01f76` (aberto via `scripts/loop/abrir.mjs` com os 4 arquivos exatos; validado e fechado após a última edição).

## Feito

1. **Glossário pan-hispânico (`docs/content/es/glossario-pt-en-es.md`):**
   - Estendeu **100 % das 555 linhas** da Seção 5 de `docs/content/eua/glossario-pt-en.md` (seções 5.1 a 5.11) com a coluna `es` (espanhol neutro aceito na Espanha e na América Latina), incorporando a Decisão I3 (`profesional de imagen` / `profesional de imagen diagnóstica`, e `profesional de radioterapia` em `s-rt`) e a uniformização da Seção 5.11.
   - Verificou diretamente com HTTP 200 em `2026-12-23` as fontes institucionais primárias em espanhol (**OIEA SSG-46** `P1775S_web.pdf`, inspecionado em texto integral de 378 páginas; **OIEA GSR Part 3** `p1578_S_web.pdf`; **OMS** radiação ionizante e segurança do paciente; **AMM** Declaración de Lisboa; **SEFM/SEPR/SERAM** PECCRD; **DPTM** RANME/ALANAM; **RadiologyInfo.org/es**; **BIPM SI**), complementadas pelas edições espanholas de **Bontrager**, **Merrill** e **Bushong**.
   - Documentou na Seção 3 **22 divergências Espanha vs. América Latina** com forma escolhida, motivo e fonte (ex.: `ecografía` vs. `ultrasonido`, `tomografía computarizada` vs. `tomografía computada`, `delantal plomado` vs. `mandil`, `historia clínica` vs. `expediente clínico`, `solicitud de examen` vs. `petición`/`orden`, `informe` vs. `reporte`, `pulsera` vs. `brazalete`, `maniquí` vs. `fantoma`, `gammacámara` vs. `cámara gamma`, `rejilla` vs. `grilla`/`parrilla`, `gafas plomadas` vs. `anteojos`, `zona controlada` vs. `área controlada`, `desechos radiactivos` vs. `residuos radiactivos`, `equipo de protección` sem sigla regional `EPI`/`EPP`).
   - Marcou explicitamente como **`não verificado`** todas as **66 linhas** sem fonte oficial em espanhol (34 linhas de interface/gamificação da Seção 5.7 + 32 linhas em domínios/adendos, consolidadas em 19 grupos na Seção 6).
2. **Guia de estilo e lista de neutralidade (`docs/content/es/guia-de-estilo-es.md`):**
   - Documentou o tratamento (**`tú`** vs. **`usted`**) como **decisão em aberto com recomendação** (`tú` na UI e nas aulas, `ustedes` no plural, `usted` nas falas do elenco com os pacientes fictícios `Sra. Marta` e `Sr. Jorge`, e veto a `vos`/`vosotros`).
   - Fixou pontuação (sinais duplos obrigatórios `¿...?` e `¡...!`, pontuação fora das aspas conforme *Ortografía* RAE/ASALE 2010, *sentence case* nos títulos, proibição de travessão com espaços e de texto todo em caixa alta ≥ 4 letras), números e **unidades 100 % no SI** (sem polegadas, `rad`, `rem` ou `mCi`; vírgula decimal recomendada alinhada ao OIEA SSG-46 com divergência México/América Central registrada; espaço antes de unidade e de `%`; datas por extenso e horas em 24 h).
   - Registrou o **nome do app em espanhol como decisão em aberto** (conflito conhecido de `RadiAnt` na UE/Espanha; uso obrigatório da chave parametrizada `appName`).
   - Definiu a voz do elenco (`Pixel`, `Profa. Lia`, `Caio`, `Duda`, `Sra. Marta`, `Sr. Jorge`), tabela de siglas convertidas (`ADN`, `OMS`, `OIEA`, `AMM`, `CHR`, `NRD`, `DFRI`, `D/I`, `OAD/OAI/OPD/OPI`) e a **lista de verificação de neutralidade em 7 critérios válida para `pt`, `en` e `es`** (leis, órgãos, conselhos, moedas, marcas, sistemas de saúde/não-SI e títulos/regionalismos), com proposta de padrões regex para a Rodada 2.
3. **Tradução amostra da unidade `m01` (`docs/content/es/amostra/m01.json`):**
   - Traduziu integralmente as 6 aulas e 30 interações de `m01` (654 strings traduzíveis, 9.363 palavras em espanhol neutro), no esquema exato de `content-manifest/rtg-2026/aulas/en-US/m01.json`, preservando intactos todos os 45 `id`, ordem de chaves, `sourceIds`, gabaritos (`correct`) e mapeamento de categorias.
   - Aplicou estritamente o glossário (nenhum termo traduzido de duas formas) e o guia de estilo (`tú` nas aulas, `usted` com pacientes, datas por extenso, horário `14:00`).
4. **Medição do volume de tradução (registrada em `docs/content/es/glossario-pt-en-es.md` § 7):**
   - **253 aulas (40 unidades, 1.265 interações):** **338.440 palavras traduzíveis** em `pt-BR` (27.285 strings; 366.939 contando todos os valores string) e **334.263 palavras traduzíveis** em `en-US` (27.273 strings; 362.412 contando todos os valores string). A amostra `m01` representa ~2,7 % (9.506 palavras em `pt-BR` / 8.940 em `en-US` / 9.363 em `es`).
   - **Catálogo da interface (`radiant-app/src/localization/`):** **996 chaves (`CopyKey`)** em `catalog.ts` (4.798 palavras em `pt-BR` / 4.728 em `en-US`), mais **89 chaves** de texto alternativo em `diagramCopy.ts` (2.499 palavras), **48 entradas / 96 campos** em `creditsMetadata.ts` (2.184 palavras) e **4 chaves folha** em `native/*.json` (19 palavras) — total de **1.185 chaves/campos** (9.430 palavras em `en-US`) em `localization/`. Fora de `localization/`: `unidades-en-US.json` (40 entradas / 80 campos, 1.144 palavras) e `rtgImageAlt.ts` (22 chaves, 631 palavras).

## Arquivos alterados

Apenas os 4 arquivos novos declarados no escopo da TRI-C1 (nenhum arquivo tocado em `radiant-app/`, `scripts/`, `content-manifest/`, `docs/STATUS.md`, `docs/FILA.md` ou `docs/plans/`):

- `docs/content/es/glossario-pt-en-es.md`
- `docs/content/es/guia-de-estilo-es.md`
- `docs/content/es/amostra/m01.json`
- `docs/handoff/trilha-mais-15/TRI-C1-retorno.md`

## Documentação atualizada

Somente os artefatos novos em `docs/content/es/` e este retorno em `docs/handoff/trilha-mais-15/TRI-C1-retorno.md`. `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` e `docs/plans/2026-12-23-trilha-mais-15.md` permanecem intocados, conforme seção 3 do plano.

## Verificação (comando e resultado, com números)

1. **Comparação estrutural e de `id` (`content-manifest/rtg-2026/aulas/en-US/m01.json` vs. `docs/content/es/amostra/m01.json`):**
   - Comando: script Python recursivo comparando chaves, ordem de chaves, tamanhos de listas, valores exatos de `schemaVersion`, `id`, `code`, `minutes`, `speaker`, `type`, `role`, `criticalSafety`, `correct`, `sourceIds`, `url`, `accessedAt`, `use` e mapeamento 1:1 de `categorize`.
   - Saída:
     ```text
     Exact IDs checked: 45 (unit=1, sources=8, lessons=6, interactions=30)
     Structural/ID mismatches: 0
     Categorize answer mapping issues: 0
     ```
2. **Validação da amostra no verificador de aulas (`rtg-lesson-lint.mjs`, Node 20.20.2):**
   - Comando: `PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH" node scripts/content/rtg-lesson-lint.mjs --locale=es docs/content/es/amostra/m01.json`
   - Saída: `OK docs/content/es/amostra/m01.json` (0 erros; duas falhas iniciais de tamanho em `m01-03.i4` e `m01-05.concept.body` foram corrigidas antes do verde).
3. **Consistência do glossário, neutralidade e pontuação na amostra `m01.json`:**
   - Comando: script Python de auditoria sobre os 654 strings traduzíveis (excluindo `sources` e `sourceIds`).
   - Saída:
     ```text
     [OK] solicitud vs orden/petición/pedido (de examen)   preferred= 48 forbidden=0
     [OK] informe vs reporte/laudo                         preferred=  6 forbidden=0
     [OK] historia clínica vs expediente clínico           preferred= 21 forbidden=0
     [OK] pulsera vs brazalete                             preferred=  9 forbidden=0
     [OK] delantal plomado vs mandil                       preferred=  5 forbidden=0
     [OK] higiene de las manos vs higiene de manos         preferred= 33 forbidden=0
     [OK] TC vs TAC / tomografía computada                 preferred=  6 forbidden=0
     [OK] RM vs RMN                                        preferred= 12 forbidden=0
     [OK] discrepancia vs divergencia                      preferred= 34 forbidden=0
     [OK] profesional de imagen vs títulos regionales      preferred=  3 forbidden=0
     [OK] apoyo para el mentón vs mentonera                preferred=  2 forbidden=0
     [OK] panel de control vs consola                      preferred=  3 forbidden=0
     [OK] Sra./Sr. vs Doña/Don/Ms./Mr.                     preferred= 20 forbidden=0
     [OK] OMS/AMM vs WHO/WMA (no texto)                    preferred=  2 forbidden=0
     [OK] regionalismos/normas/moedas vetados              preferred=  0 forbidden=0
     Punctuation check: ¿=94 ?=94 | ¡=0 !=0
     Sample m01 (es) strings=654, words=9363
     Total glossary/neutrality/punctuation issues: 0
     ```
4. **Paridade 1:1 do glossário (`glossario-pt-en.md` vs. `glossario-pt-en-es.md`):**
   - Saída do script Python: `EN total rows: 555 | ES total rows: 555` (`OK` em todas as 22 subseções de 5.1 a 5.11; `Total rows marked 'não verificado' in Section 5: 66`).
5. **Medição do volume de tradução (comandos reproduzíveis em `docs/content/es/glossario-pt-en-es.md` § 7.2):**
   - Aulas (Python 3): `PT-BR: 40 files, 253 lessons, 1265 interactions, 27285 strings, 338440 words_translatable (366939 words_all_values)` | `EN-US: 40 files, 253 lessons, 1265 interactions, 27273 strings, 334263 words_translatable (362412 words_all_values)`.
   - Interface (Node 20.20.2 via `loadAppContract`): `catalogKeys: 996` (`4798` palavras `pt-BR`, `4728` palavras `en-US`), `diagramAltKeys: 89`, `creditsMetadataEntries: 48` (`96` campos), `nativeJsonLeafKeys: 4`, `rtgImageAltKeys: 22`, `unidadesEntries: 40`.
6. **Fontes primárias em espanhol (`curl -sL` em `2026-12-23`):** HTTP 200 confirmado para `OIEA-SSG46` (`P1775S_web.pdf`, 2,6 MiB, 378 páginas extraídas e auditadas), `OIEA-GSR3` (`p1578_S_web.pdf`), `OMS-Rad`, `OMS-SegPac` (`patient-safety` e `iris.who.int/handle/10665/102537`), `AMM-Lisboa`, `SEFM` / `SERAM-PECCRD`, `DPTM` (`dptm.es`), `RadInfo-ES` (9 páginas + glossário) e `BIPM-SI`.
7. **Gate do Loop:** executado via `loop validate --run run-1798043605061-b9c01f76` (todos os 15 validadores verdes) antes de `step finish` e `run close` (detalhe do envelope final registrado na entrega da conversa).

## Problemas encontrados

- Na primeira execução do `rtg-lesson-lint.mjs` sobre a amostra `m01.json`, duas regras reprovaram: `m01-03.i4` (correta excedia 1,2× o maior distrator em 0,4 caractere) e `m01-05.concept.body` (119 palavras frente ao teto de 110). Ambas foram ajustadas sem perda semântica nem desvio do glossário, passando a `OK`.
- O endpoint `apps.who.int/iris/bitstream/.../WHO_IER_PSP_2009.02_spa.pdf` retornou shell HTML DSpace em vez do PDF binário, e `www.rae.es/dpd/` retornou HTTP 403 em consulta automatizada; por isso, o glossário cita apenas as URLs verificadas com resposta válida (`iris.who.int/handle/10665/102537`, `who.int/es/...`) e trata a *Ortografía* RAE/ASALE como obra normativa editorial.

## Desvios do pedido e por quê

Nenhum desvio de escopo. Como bônus informativo na medição do volume (§ 7 do glossário), além das 996 chaves de `catalog.ts`, foram medidas separadamente as estruturas auxiliares localizadas em `radiant-app/src/localization/` (`diagramCopy.ts`: 89 chaves; `creditsMetadata.ts`: 48 entradas / 96 campos; `native/*.json`: 4 chaves folha) e fora dela (`unidades-en-US.json`: 40 entradas; `rtgImageAlt.ts`: 22 chaves), para evitar subestimar o esforço da Rodada 2.

## Não feito ou não verificado

- **Revisão por profissional de imagem hispanofalante (Espanha e América Latina):** todo o conteúdo foi produzido e verificado por IA com base nas fontes oficiais listadas; nenhuma pessoa nativa da área leu a amostra.
- **66 linhas marcadas como `"não verificado"` no glossário** (consolidadas em `docs/content/es/glossario-pt-en-es.md` § 6):
  - **34 linhas de UI/gamificação (§ 5.7):** `Estudiar`, `Perfil`, `Ruta (Ruta de estudio)`, `Unidad`, `Lección`, `Evaluación (Checkpoint)`, `Hito`, `Vidas`/`Corazones`, `Racha`, `Liga semanal / Clasificación`, `Repaso`, `Practicar / Práctica`, `Meta diaria`, `XP`, `Logros / Insignias`, `Decoraciones`, `<Nombre de la app> Ilimitado`, `Muestra de 30 minutos`, `Restaurar compras / Gestionar suscripción`, `Ajustes`, `Recordatorio de estudio / Notificaciones`, `Copia de seguridad en iCloud`, `Efectos de sonido / Vibración`, `Créditos de imágenes`, `Pista / Explicación`, `Continuar / Omitir / Siguiente`, `Se recarga cada {minutes} min`, `Sala de imagen`, `Evaluación / Evaluaciones`, `Marco Dorado`, `Insignia Cometa`, `Tarjeta Dorada`, `Recordatorios de estudio`, `Cuenta de Apple`.
  - **32 linhas em domínios/adendos (§ 5.6, § 5.8–5.11 — 19 grupos):** `profesional de imagen` / `profesional de imagen diagnóstica` (opção deliberada de neutralidade pela Decisão I3), `servicio docente` / `laboratorio didáctico`, convenção de nomes do elenco (`Profa. Lia`, `Sra. Marta`, `Sr. Jorge`), `tabla de transferencia`, `asa del tubo de rayos X`, `teclado de la consola de control`, `toma de oxígeno`, `botón de llamada`, `texto incrustado en la imagen`, `caída del sistema / procedimiento escrito de contingencia`, `conciliar registros / fusionar estudios`, `aceptar con reservas`, `sala de trauma / unidad de hospitalización / maniquí de posicionamiento`, `soporte de espuma / banda de inmovilización / madre, padre o tutor / piel frágil / audición reducida / riesgo de caída / barra de apoyo / andador`, `bloque acolchado de posicionamiento / posicionador de pie`, termos veterinários (`cuña de espuma`, `tutor/propietario`), terminologia forense SWGDE e de conservação de acervo, e expressões operacionais de `m11`/`m14`/`s-rm`/`s-us` (`personal de traslado`, `canal autorizado del servicio`, `autorizar un implante en RM / turno simulado`, `conducto de evacuación / botón de quench`, `práctica clínica supervisada`, `video de recuerdo`, `habilitación profesional`).
- **Não feito (fora do escopo da Rodada 1):** tradução das outras 39 unidades, implementação de `es` em `AppLocale`, catálogo da UI em espanhol, ficha de loja e documentos legais em espanhol.

## Decisões que esperam o dono

1. **Tratamento em espanhol (`tú` ou `usted`):** recomendação em `guia-de-estilo-es.md` § 1.1 é **`tú`** na interface e nas aulas (com `ustedes` no plural) e **`usted`** apenas nas falas dirigidas aos pacientes fictícios (`Sra. Marta`, `Sr. Jorge`).
2. **Nome do app em espanhol:** em aberto (`guia-de-estilo-es.md` § 1.2); lembrar do conflito de marca `RadiAnt` na União Europeia (Espanha), que motivou `RadTech Daily` em `en-US` e `pt-PT`.
3. **Separador decimal em espanhol:** recomendação é **vírgula (`,`)** (alinhada ao OIEA SSG-46 em espanhol, OMS e SEFM), com divergência México/América Central (ponto) documentada para eventual troca na P1.
4. **Rótulo de `Vidas` vs. `Corazones`** na interface em espanhol (`glossario-pt-en-es.md` § 5.7): recomendação provisória é **`Vidas`**.
5. **Aprovação da amostra `m01.json`** na Porta P1 antes de iniciar a tradução em volume das 39 unidades restantes na Rodada 2.

## O que a próxima task precisa saber

- **Faixa A (Rodada 2 — suporte a `es`):** além das **996 chaves** de `catalog.ts`, existem **89 descrições** em `diagramCopy.ts`, **48 entradas (96 campos)** em `creditsMetadata.ts` (+ `localizeCreditAuthor*`), **4 chaves** em `native/es.json`, **22 textos alternativos** em `rtgImageAlt.ts` e **40 entradas** em `unidades-es.json`. Em `rtg-lesson-lint.mjs`, será preciso adicionar `--locale=es` em `rtg-national-terms.mjs` e `rtg-profession-terms.mjs` (padrões sugeridos em `docs/content/es/guia-de-estilo-es.md` § 7.8) e permitir reconhecimento automático da pasta `aulas/es/`.
- **Faixa C (Rodada 2 — tradução em volume):** as 39 unidades restantes somam cerca de **325 mil palavras** (`~334 mil` total menos `~9 mil` da `m01`). Caso o dono escolha `usted` global na Porta P1 em vez de `tú`, ajustar `m01.json` antes de movê-la para `content-manifest/rtg-2026/aulas/es/m01.json`.
- **Faixa B (Rodada 2 — 6 unidades novas em 3 idiomas):** usar `docs/content/es/glossario-pt-en-es.md` como contrato terminológico e passar todas as unidades (`pt`, `en`, `es`) pela lista de verificação de neutralidade de 7 critérios em `docs/content/es/guia-de-estilo-es.md` § 7.
