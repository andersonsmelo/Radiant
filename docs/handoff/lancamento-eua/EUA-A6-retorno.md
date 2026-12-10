# EUA-A6 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — m10 a m16 estão em inglês, o `loop validate` passou 15/15 em 2026-12-03 e o run está fechado (fechamento feito na EUA-A6b).
- **Branch e PR:** `eua/a6-traducao-m10-m16`, [PR #112](https://github.com/andersonsmelo/Radiant/pull/112), em rascunho, com base em `eua/a5-traducao-m02-m09` (`00057edb`).
- **Run do Loop:** `run-1796086939480-25bbb62d`, `closed` em 2026-12-03, depois de `VALIDATION_PASSED`, `STEP_SUCCEEDED` e `RUN_CLOSED`. Sessões do cérebro `brain-session-1796086865908-acb92476` (EUA-A6) e `brain-session-1796301608236-7a590cbc` (EUA-A6b), fechadas.

## Feito

- O primeiro commit, `1b26e0d7`, incorporou a EUA-B5 (`94e82338`) e recompôs o índice em inglês. O catálogo passou a ter 17 unidades com aulas em inglês.
- Traduzi m10 a m16 em sete commits individuais, com 42 aulas e 378 itens avaliáveis. O catálogo passou a carregar as aulas de m01 a m24 em inglês.
- Os 7 JSONs preservam IDs, gabaritos, tipos, coordenadas, ordem, contagens e valores internos, incluindo `licenseNote`, `competency`, `diagramIdeas` e títulos de fontes. A acentuação dos metadados também foi preservada.

## Arquivos alterados

- As 7 fontes em `content-manifest/rtg-2026/aulas/en-US/` e os 7 lotes correspondentes em `radiant-app/src/features/student-checkpoints/batches/locales/en-US/`, mais `index.ts` e `presentations.ts`.
- `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` cobre a abertura localizada das 42 aulas e os mesmos IDs de aula.
- O merge também traz os arquivos da EUA-B5. [Diff da PR #112](https://github.com/andersonsmelo/Radiant/pull/112/files).

## Documentação atualizada

- Este retorno registra a verificação, a medição do bundle e as escolhas de terminologia. O glossário com a seção 5.8 entrou pelo merge da EUA-B5.

## Verificação (comando e resultado, com números)

- `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/m1[0-6].json` → 7/7 unidades. O lint e a comparação por unidade confirmaram 6 aulas, 30 interações, 12 itens de checkpoint e 12 de recuperação em cada idioma. O total é de 210 interações, 84 itens de checkpoint e 84 de recuperação.
- `node scripts/content/build-rtg-batches.mjs --check` → passou após o merge com 17 overlays e após a tradução com 24. O gerador verifica a paridade entre fontes e também entre lotes.
- Nos 7 lotes novos em `locales/en-US`, `sed '1,2d' "$ARQUIVO" | rg -ni '\b(ARRT|ASRT|voce|nao|repare|retome|confira|escolha|depois|agora|direita|direito|esquerda|esquerdo|aquisicao|imagem|imagens|paciente|feixe|cobertura|radiacao|pedido|espessura|conferencia|posicionamento|ressonancia|tomografia|medicao|dose absorvida|corte axial|pare e|antes de|correta|um dos|com a)\b|[ÁÀÂÃÉÊÍÓÔÕÚÜÇ]'` → 0 ocorrências no conteúdo dos 7 lotes. As duas primeiras linhas de cada arquivo são comentários do gerador.
- `git diff --exit-code 1b26e0d7 60d86c66 -- 'content-manifest/rtg-2026/aulas/*.json' ':(exclude)content-manifest/rtg-2026/aulas/en-US/**' 'radiant-app/src/features/student-checkpoints/batches/**' ':(exclude)radiant-app/src/features/student-checkpoints/batches/locales/en-US/**'` → código 0. O diff dos commits A6 tem só os JSONs e lotes novos, o índice, a apresentação e o teste de catálogo.
- A D8 foi aplicada nos exemplos em SI e com ponto decimal. `rg -n '1\.5 T|8\.5 cm|1\.5 cm' radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m1[0-6].ts` localiza os exemplos de RM e mamografia. As medidas da m12-03 são profundidades de tecido. O lote não tem valor de SID que exija a notação dupla.
- `node --test --test-concurrency=1 scripts/content/{rtg-parity,rtg-lesson-lint,build-rtg-batches,audit-production-batches}.test.mjs` → 172/172 passaram.
- Em `radiant-app`, `EXPO_NO_DOTENV=1 ./node_modules/.bin/jest --runInBand src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` → 18/18 passaram em 1 suíte.
- `caffeinate -i loop validate --run run-1796086939480-25bbb62d`, em 2026-12-03, no commit `18a3b691`, com 85,6 GiB livres:
  - ciclo 1 → `VALIDATION_FAILED`, 9/15. Os seis reprovados caíram por ambiente: `radiant-app/node_modules` e `radiant-api/node_modules` não existiam no disco. `content-production` saiu com código 1 em 53 ms (`Cannot find module 'typescript'`), e `app-quality`, `app-test`, `api-lint`, `api-typecheck` e `api-test` saíram com código 127 em 68 a 169 ms. Nenhum por prazo nem por conteúdo.
  - `npm ci --no-audit --no-fund` no Node 20.20.2 em `radiant-app` (1.576 pacotes) e em `radiant-api` (247 pacotes). `git status --porcelain` continuou só com `.playwright-mcp/` e `.serena/`.
  - ciclo 2 → `VALIDATION_PASSED`, 15/15, com carga de 1 minuto abaixo de 4 na largada. Tempos por validador:

| Validador | Tempo | Prazo |
| --- | ---: | ---: |
| `docs-contract` | 0,15 s | 120 s |
| `content-foundation` | 0,09 s | 120 s |
| `content-wave1` | 0,05 s | 120 s |
| `content-production` | 5,11 s | 120 s |
| `content-anchoring` | 0,08 s | 120 s |
| `content-anchoring-data` | 0,02 s | 120 s |
| `content-no-verbatim` | 3,07 s | 120 s |
| `content-source-rights` | 0,08 s | 120 s |
| `content-python` | 2,02 s | 120 s |
| `app-quality` | 150,11 s | 180 s |
| `app-test` | 127,39 s | 180 s |
| `api-lint` | 0,91 s | 120 s |
| `api-typecheck` | 0,90 s | 120 s |
| `api-test` | 1,31 s | 120 s |
| `brain-links` | 0,09 s | 120 s |

- `loop step finish` → `STEP_SUCCEEDED`. `loop run close` → `RUN_CLOSED`. O run terminou com 2 ciclos de validação e `noProgressCount` 1; `.loop/write.lock` foi liberado.
- Bundle Hermes em Node 20, medido de `1b26e0d7` a `60d86c66` com `EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 CI=1 npm_config_update_notifier=false ./node_modules/.bin/expo export --platform ios --platform android --output-dir "$OUT" --max-workers 3`. Tamanho medido com `wc -c < "$HBC"` e `gzip -9 -c < "$HBC" | wc -c`.

| Plataforma | Hermes antes | Hermes depois | Delta | `gzip -9` antes | `gzip -9` depois | Delta |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| iOS | 19.312.576 B | 19.724.475 B | +411.899 B | 6.344.883 B | 6.499.866 B | +154.983 B |
| Android | 19.308.780 B | 19.720.444 B | +411.664 B | 6.340.090 B | 6.495.746 B | +155.656 B |

## Problemas encontrados

- O único conflito foi no `locales/en-US/index.ts`. O índice foi gerado a partir das duas faixas antes de confirmar o merge.
- O disco caiu de 41 GiB para 14,89 GiB livres. O último `df -kP .` registrou 15.614.464 KiB disponíveis, abaixo dos 15 GiB exigidos. Parei a execução local nesse ponto.
- No fechamento (EUA-A6b, 2026-12-03), `radiant-app/node_modules` e `radiant-api/node_modules` tinham sumido do checkout principal, e a worktree `../Radiant-eua-b` também não tem `radiant-app/node_modules`. O primeiro ciclo de validação foi gasto nisso.
- Um processo de vídeo do dono ocupava mais de 400% da CPU na chegada (carga de 1 minuto em 9,31), e a indexação do Spotlight sobre as pastas reinstaladas levou a carga a 10,91. Esperei cair nas duas vezes antes de validar.

## Desvios do pedido e por quê

- Tradução distribuída em paralelo conforme autorizado. A revisão, a geração dos lotes, os commits e as medições ficaram na coordenação.
- EUA-A6b: o prompt previa só reprovação por prazo ou por conteúdo. A reprovação foi por ambiente, e reinstalei as dependências com `npm ci` a partir dos lockfiles, sem dependência nova e sem mudar arquivo rastreado. Não gravei memória do run no cérebro.
- EUA-A6b: este retorno foi atualizado depois do `run close`, porque o estado final do run só existe depois dele. O commit tem só este arquivo.

## Não feito ou não verificado

- A validação cobriu o commit `18a3b691`. O commit que atualiza este retorno veio depois do fechamento e não passou pelo `loop validate`; ele muda só este arquivo.
- Revisão pelo tecnólogo dos EUA (D5) e revisão cruzada da rodada 8. Nesta task, a verificação do app foi feita pelo catálogo em teste e pelo export local de bytecode.

## Decisões que esperam o dono

- Amostrar as traduções e encaminhar as escolhas terminológicas para a revisão. O merge da PR #112 cabe ao dono. O checkout principal voltou para `claude/lancamento-eua`.

## O que a próxima task precisa saber

- A EUA-A6 está fechada. O Loop não tem run de escrita aberto no checkout principal.
- Antes de qualquer `loop validate`, confira `ls -d radiant-app/node_modules radiant-api/node_modules`. Sem elas, seis validadores reprovam em menos de 0,2 s com código 127 ou 1, e o ciclo é gasto. A worktree da faixa B estava sem `radiant-app/node_modules` em 2026-12-03.
- Nesta branch o prazo de `app-quality` e `app-test` ainda é de 180 s. Com a máquina livre, sobraram 30 s e 53 s.
- Os commits m10 a m16 vão de `4cc55cd3` a `60d86c66`. Após integrar a próxima faixa, regenere o índice a partir das fontes e confira o total de overlays com `--check`.
- As escolhas abaixo são termos fora do glossário ou usos que merecem confirmação na revisão.

| Aula | Termo em pt-BR | Escolha em en-US |
| --- | --- | --- |
| m10-01 | bifurcação da aorta | `aortic bifurcation` |
| m10-02 | ponta do coração, veia cava inferior | `apex of the heart`, `inferior vena cava` |
| m10-03, m10-06 | localizador, topograma, faixa de varredura | `scout radiograph` na primeira menção, com `localizer` e `topogram` como sinônimos. `Scan range` para a faixa. |
| m10-03 | aquisição helicoidal, aquisição axial, voxel | `helical scanning`, `axial scanning`, `voxel` |
| m10-04 | mistura de tecidos no mesmo elemento | `mix less tissue within a voxel` na explicação sobre cortes finos |
| m10-05, m10-06 | comprimento varrido, relatório de dose da TC | `scan length`, `CT dose report` ou `dose report` quando a modalidade já está clara |
| m10-06 | reformatação coronal | `coronal reformat` |
| m11-01 | grampo de aneurisma, limalha no olho, maqueiro | `aneurysm clip`, `metal shaving in the eye`, `patient transporter` |
| m11-02 | tubo do ímã | `bore` |
| m11-03, m11-04 | tempo característico, leitura do sinal, líquor | `characteristic time` na explicação e `time constant` nos exercícios, `signal readout`, `cerebrospinal fluid` |
| m11-05 | dobra, fantasmas, área sem sinal, bobina de recepção | `wraparound`, `ghosting`, `signal loss`, `receive coil` |
| m11-05 | pele com pele, aparelho ortodôntico fixo, almofadas isolantes | `skin-to-skin contact`, `fixed braces`, `insulating pads` |
| m11-06 | campainha da RM, protetor auricular | `call button` para o controle ao alcance do paciente, `hearing protection` |
| m12-01 | acolhimento, peitoral maior, prolongamento em direção à axila | `patient communication` ou `welcome the patient`, `pectoralis major`, `extension of the breast toward the axilla` |
| m12-01 | lobos, lóbulos, ductos, mamilo, aréola | `lobes`, `lobules`, `ducts`, `nipple`, `areola` |
| m12-02 | bandeja de compressão, indicação de força, sala de laudos | `compression paddle`, `force indicator`, `reading room` |
| m12-03 | profundidade de tecido medida do mamilo para trás | `tissue depth measured back from the nipple` |
| m12-04 | talco, creme, dobra de pele | `powder`, `lotion`, `skin fold` |
| m12-05 | densidade mineral óssea, bloco acolchoado, prótese de metal no quadril, pé girado para dentro | `bone mineral density`, `padded positioning block`, `metal hip implant`, `foot turned inward` |
| m13-01 | tempo de espera após a administração | `uptake time` |
| m13-02, m13-06 | monitor de contaminação, seringa no protetor blindado | `contamination survey meter`, `shielded syringe` |
| m13-03 | técnico ou tecnólogo que opera RT, radioterapia externa, aplicador | `radiation therapist`, `external beam radiation therapy`, `applicator` |
| m13-04 | imagem de localização em RT, imobilizador | `setup image`, `immobilization device` |
| m13-05 | sala intervencionista, óculos plumbíferos, anteparo suspenso | `interventional radiology suite`, `lead glasses`, `ceiling-suspended shield` |
| m13-06 | sonda portátil sensível à radiação | `handheld radiation-sensitive probe` |
| m14-01 | teste de constância, teste de aceitação, rotina escrita, planilha de conferência | `constancy test`, `acceptance test`, `written procedure`, `check log` ou `log sheet` |
| m14-02 | canal do serviço, cadastro | `approved facility channel`, `patient record` |
| m14-03 | humanização, fragilidade, ordem de chegada, acolher | `patient-centered care`, `frailty`, `order of arrival`, `acknowledge the patient's concern` |
| m14-04 | interesse ou vínculo financeiro, revisão sistemática, centro único | `financial interest` ou `financial tie`, `systematic review`, `single site` |
| m14-05 | plano de resíduos, resíduo comum, perfurocortante, fixador, revelador | `waste management plan`, `general waste`, `sharps`, `fixer`, `developer` |
| m14-05 | guardar para decaimento, plano de proteção radiológica | `store for decay`, `radiation safety plan` |
| m14-06 | liberar implante em RM, plantão simulado | `clear an implant`, `simulated shift` |
| m15-01 | lâmina de microscopia, núcleo, membrana plasmática, citoplasma, organela | `microscope slide`, `nucleus`, `plasma membrane`, `cytoplasm`, `organelle` |
| m15-01 | mitocôndria, ribossomo, lisossomo, ATP | `mitochondrion` ou `mitochondria`, `ribosome`, `lysosome`, `ATP` |
| m15-02 | ciclo celular, célula-filha, interfase, mitose, citocinese | `cell cycle`, `daughter cell`, `interphase`, `mitosis`, `cytokinesis` |
| m15-02 | prófase, metáfase, anáfase, telófase, fase S | `prophase`, `metaphase`, `anaphase`, `telophase`, `S phase` |
| m15-02 | replicação do DNA, cromátides-irmãs, neurônio | `DNA replication`, `sister chromatids`, `neuron` |
| m15-03 | tecido epitelial, conjuntivo, muscular e nervoso | `epithelial tissue`, `connective tissue`, `muscle tissue`, `nervous tissue` |
| m15-03 | epiderme, revestimento do intestino, tendão, impulsos eletroquímicos | `epidermis`, `intestinal lining`, `tendon`, `electrochemical impulses` |
| m15-03 | músculo esquelético, liso e cardíaco | `skeletal muscle`, `smooth muscle`, `cardiac muscle` |
| m15-04 | sistema como nível de organização, organismo | `organ system`, `organism` |
| m15-05 | sensibilidade à radiação, regra de Bergonié e Tribondeau, primeira aproximação | `radiosensitivity` ou `radiation sensitivity`, `Bergonie and Tribondeau rule`, `rough guide` |
| m15-05 | medula óssea, células-tronco imaturas, camada basal, proliferação celular | `bone marrow`, `immature stem cells`, `basal layer`, `cell proliferation` |
| m15-06 | prognóstico individual | `prediction for an individual patient` |
| m16-01 | condição ou história clínica, queixa, anticoagulante | `clinical history` no título, `symptom`, `anticoagulant` |
| m16-01 | médico que acompanha a pessoa, serviço-escola | `patient's doctor`, `teaching clinic` |
| m16-02 | mobilidade limitada, gesso, tala, imobilização, apoios do serviço, exposição de teste | `limited mobility`, `cast`, `splint`, `immobilization`, `positioning supports`, `test exposure` |
| m16-03 | enfermaria, canal do serviço | `ward`, `facility's designated channel` ou `as directed` |
| m16-04 | atraso menstrual, triagem de possível gestação, ficha, acompanhante, proteção acrescentada | `late period`, `screening for possible pregnancy`, `form`, `person accompanying the patient`, `shielding` |
| m16-05 | precaução padrão, precauções por transmissão, contato, gotículas, aerossóis | `Standard Precautions`, `Transmission-Based Precautions`, `Contact Precautions`, `Droplet Precautions`, `Airborne Precautions` |
| m16-05 | avental de isolamento, máscara comum, respirador N95 ou superior, quarto de isolamento, serviço de limpeza | `gown`, `regular mask`, `N95 or higher-level respirator`, `isolation room`, `environmental services team` |
| m16-06 | imagem fora do padrão, pouca inspiração, mais disparo | `image that differs from the standard`, `insufficient inspiration`, `higher exposure` em um distrator |
