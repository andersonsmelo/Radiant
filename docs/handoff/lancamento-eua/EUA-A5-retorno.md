# EUA-A5 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — m02 a m09 estão prontas para amostragem e revisão técnica.
- **Branch e PR:** `eua/a5-traducao-m02-m09`, [PR #110](https://github.com/andersonsmelo/Radiant/pull/110), base `eua/a4-conteudo-por-idioma` (`12348f3e`). A branch da EUA-B3 foi incorporada em `9223b30c`.
- **Run do Loop:** `run-1796051851997-f37cde4f`, `closed`. Sessão do cérebro `brain-session-1796038168205-15615dee`, fechada.

## Feito

- Traduzi 8 unidades, com 48 aulas e 432 itens avaliáveis em inglês americano. Os IDs, gabaritos, tipos, coordenadas, ordem e contagens conferem com o português. O lote inclui 240 interações, 96 itens de checkpoint e 96 de recuperação.
- Regenerados os 8 overlays, a apresentação das unidades e o índice. O catálogo passa a carregar em inglês as aulas m02 a m09 e mantém o fallback nas aulas ainda sem tradução.
- Unidades e números seguem a D8. O conteúdo mantém SI e ponto decimal. O lote usa `SID` quando se refere à distância foco-receptor e não contém um valor de SID para converter. Os 4 cm da m08-04 são uma medida relativa a um marco anatômico.

## Arquivos alterados

- Fontes `content-manifest/rtg-2026/aulas/en-US/m02.json` a `m09.json`.
- Overlays `radiant-app/src/features/student-checkpoints/batches/locales/en-US/rtg-2026-m02.ts` a `rtg-2026-m09.ts`, `index.ts` e `presentations.ts`.
- `LocalizedCurriculumCatalog.test.ts` e `EUA-A5-retorno.md`. [Diff da PR #110](https://github.com/andersonsmelo/Radiant/pull/110/files).

## Documentação atualizada

- Este retorno registra as dúvidas terminológicas, o peso do bundle e a verificação. O glossário e o guia entram pelo merge solicitado da EUA-B3.

## Verificação (comando e resultado, com números)

- `node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/en-US/m0[2-9].json` → 8/8 passaram. A paridade por unidade confirmou, em cada idioma, 6 aulas, 30 interações, 12 itens de checkpoint e 12 de recuperação. Comparei também os valores decodificados de todos os campos internos.
- `node scripts/content/build-rtg-batches.mjs --check` → passou, com 9 overlays `en-US` no total, incluindo m01. O gerador roda a paridade de fonte e lote em cada unidade traduzida.
- `rg -n 'ARRT|ASRT|[ÁÀÂÃÉÊÍÓÔÕÚÜÇáàâãéêíóôõúüç]' content-manifest/rtg-2026/aulas/en-US/m0[2-9].json` → código 1, zero ocorrências.
- `git diff --exit-code 9223b30c HEAD -- 'content-manifest/rtg-2026/aulas/m0[1-9].json' content-manifest/rtg-2026/aulas/en-US/m01.json` → código 0. O `git diff --name-only 9223b30c HEAD` confirma o escopo dos commits da EUA-A5.
- `node --test --test-concurrency=1 scripts/content/{rtg-parity,rtg-lesson-lint,build-rtg-batches,audit-production-batches}.test.mjs` → 172/172 passaram.
- Em `radiant-app`, `EXPO_NO_DOTENV=1 ./node_modules/.bin/jest --runInBand src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts` → 11/11 passaram em 1 suíte, incluindo as 8 verificações de unidades.
- `loop validate --run run-1796051851997-f37cde4f` → `VALIDATION_PASSED`, 15/15 validadores.
- No commit `dc7eedf2`, o CI passou com 410 testes de conteúdo e 4.668 testes em 301 suítes do app, incluindo o catálogo. [Content Scripts](https://github.com/andersonsmelo/Radiant/actions/runs/46449243764/job/141954897821), [Radiant App Quality](https://github.com/andersonsmelo/Radiant/actions/runs/46449243706/job/141954897183).
- `./node_modules/.bin/expo export --platform ios --platform android --output-dir "$OUT" --max-workers 3`, em Node 20 com `EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 CI=1`, mediu o bytecode Hermes de `9223b30c` e `dc7eedf2`. `wc -c` mediu o arquivo e `gzip -9 -c < "$HBC" | wc -c` mediu o tamanho comprimido.

| Plataforma | Hermes antes | Hermes depois | Delta | `gzip -9` antes | `gzip -9` depois | Delta |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| iOS | 18.434.088 B | 18.894.018 B | +459.930 B | 5.998.633 B | 6.178.465 B | +179.832 B |
| Android | 18.429.936 B | 18.890.098 B | +460.162 B | 5.995.008 B | 6.175.236 B | +180.228 B |

## Problemas encontrados

- O teste de catálogo usava m02 como amostra de fallback. A cobertura agora usa uma unidade que ainda não tem overlay e verifica a abertura localizada das 48 aulas novas.
- O primeiro run `run-1796038254494-ec86ed90` fechou em `closed` ao identificar a necessidade de incluir o teste de catálogo no escopo. O run final declarou esse arquivo junto com os JSONs, lotes e retorno.
- Um teste que recria o lote em uma pasta temporária falhou na primeira execução local, em prioridade reduzida. A repetição em prioridade normal passou com 172/172 testes. A causa da falha inicial ficou indeterminada.

## Desvios do pedido e por quê

- Usei os tradutores locais do macOS para rascunhos de m02 e m03 e revisei a terminologia, as relações físicas, os enunciados e os distratores antes de gerar os JSONs. As outras unidades foram distribuídas entre três subagentes conforme autorizado.
- Metadados internos com caracteres portugueses usam escapes JSON. Os valores decodificados permanecem idênticos e a busca no arquivo bruto dá zero.
- Na m02-02, os exemplos com `D/E` foram adaptados a dois formatos de `R/L`, marcador radiopaco e anotação digital. Isso aplica o glossário e preserva as quatro opções, a ordem e a classificação por lado do paciente.

## Não feito ou não verificado

- Revisão por tecnólogo dos EUA (D5) e revisão cruzada da rodada 8.

## Decisões que esperam o dono

- Amostrar a tradução e encaminhar as escolhas abaixo para a revisão terminológica. O merge da PR #110 é do dono. O checkout principal voltou para `claude/lancamento-eua`.

## O que a próxima task precisa saber

- Os 8 commits de unidade estão em sequência, de `731643c4` (m02) a `dc7eedf2` (m09). O teste de catálogo usa um fallback que acompanha a expansão do número de overlays.
- Termos ausentes do glossário ou escolhas que merecem confirmação. A coluna em inglês registra a forma usada no lote.

| Aula | Termo em pt-BR | Escolha em en-US |
| --- | --- | --- |
| m02-01 | posição de referência | anatomic position |
| m02-01, m02-06 | vista de frente, de costas | view from the front, view from behind (orientação em diagramas) |
| m02-03 | plano mediano | midsagittal plane |
| m02-04 | cavidade craniana, torácica, abdominopélvica | cranial cavity, thoracic cavity, abdominopelvic cavity |
| m02-05 | quadrantes do abdome | right upper, left upper, right lower, left lower quadrant |
| m03-01, m03-02 | grandeza, ordem de grandeza, inclinação | physical quantity, order of magnitude, slope |
| m03-02, m03-06 | inverso do quadrado | inverse-square law |
| m03-03 | número de massa, nível fundamental, elétron-volt | mass number, ground state, electronvolt |
| m03-04 | onda mecânica, comprimento de onda, crista | mechanical wave, wavelength, crest |
| m03-05 | espiras, enrolamento primário e secundário | turns, primary and secondary windings |
| m03-05 | tensão no painel radiográfico, tensão em exemplos de potencial | kVp no painel, kV nos exemplos físicos |
| m04-01 | malha de leitura | readout array |
| m04-02 | radiação de freamento | bremsstrahlung |
| m04-05 | dosímetro padrão, responsável pela proteção radiológica | control dosimeter, radiation safety officer |
| m04-05 | justificação, limitação de dose | justification, dose limitation |
| m05-01 | placa de fósforo da CR, sinal residual | CR phosphor plate, residual signal |
| m05-02 | profundidade de bits | bit depth |
| m05-04 | tabela de conversão, imagem para processamento, imagem para apresentação | lookup table, image for processing, image for presentation |
| m05-05 | número de acesso, lista de trabalho, identificador único da instância | accession number, modality worklist, unique instance identifier |
| m05-06 | moiré, região útil da imagem | moire interference pattern, relevant image region |
| m06-01 | distância foco-detector | source-to-image-receptor distance (SID) |
| m06-02 | feixe reto, ficha | beam perpendicular to the detector, positioning guide |
| m06-03 | tabela de técnica | technique chart |
| m06-05 | análise de rejeição | reject analysis |
| m06-06 | aceitar com ressalva | accept with limitations |
| m07-01 | olécrano, estiloide do rádio, epicôndilo medial, tubérculo maior, escafoide | olecranon, radial styloid process, medial epicondyle, greater tubercle, scaphoid |
| m07-02 | incidência em Y, manúbrio, acrômio, processo coracoide, cavidade glenoidal | scapular Y projection, manubrium, acromion, coracoid process, glenoid cavity |
| m07-02 | articulações esternoclavicular, acromioclavicular e glenoumeral | sternoclavicular, acromioclavicular, and glenohumeral joint |
| m07-03 | encaixe do tornozelo, maléolos, tálus, tuberosidade da tíbia, côndilos e trocanter maior | AP ankle mortise, malleoli, talus, tibial tuberosity, femoral condyles, greater trochanter |
| m07-04 | acetábulo, forames obturados, asas dos ílios, espinha ilíaca anterossuperior | acetabulum, obturator foramina, iliac wings, anterior superior iliac spine |
| m07-05 | dente do áxis, túberes isquiáticos, transição C7-T1 | dens of the axis, ischial tuberosities, C7-T1 junction |
| m07-06 | perfil com raio horizontal, pronto atendimento | horizontal-beam lateral, emergency department |
| m08-01, m08-02 | campos pulmonares, ápices, seios costofrênicos | lung fields, lung apices, costophrenic angles |
| m08-02 | extremidades mediais das clavículas, costelas posteriores | medial ends of the clavicles, posterior ribs |
| m08-02, m08-05 | sombra do coração, sombra do mediastino | heart shadow, mediastinal shadow |
| m08-03 | ramos inferiores do púbis, cavidade abdominopélvica | inferior pubic rami, abdominopelvic cavity |
| m08-04 | násio, meato acústico externo | nasion, external acoustic meatus (ear canal opening em fala leiga) |
| m08-04 | articulações temporomandibulares, canto externo do olho | temporomandibular joints, outer corner of the eye |
| m08-01, m08-05 | comando de respiração | breathing cue |
| m09-01 | jejum, via de administração, questionário de triagem | fasting, route, screening questionnaire |
| m09-02 | justificar o exame, médico responsável, médico do serviço de radiologia | justify the exam, responsible physician, radiology physician |
| m09-02 | microbolhas, via oral, retal ou pela veia, aspirar o contraste na seringa, acesso | microbubbles, by mouth, rectally, or IV, draw up the contrast, IV |
| m09-03 | reação anterior ao mesmo tipo de contraste, hemodiálise, bombinha, chiado, alergia a frutos do mar | prior reaction to the same class of contrast, hemodialysis, inhaler, wheezing, seafood allergy |
| m09-04 | local do acesso, gosto metálico, tempo de observação, orientações de saída, reações com risco de vida | IV site, metallic taste, observation period, discharge instructions, life-threatening reactions |
| m09-05 | intercorrência, placas, rouquidão, aperto na garganta | possible contrast reaction, raised skin patches, hoarseness, throat tightness |
| m09-05 | choque alérgico grave, fluxo de segurança do paciente | anaphylactic shock (distrator), patient safety reporting process |
| m09-06 | extravasamento, alarme de pressão, consentimento livre e esclarecido, termo de consentimento | extravasation, pressure alarm, freely given informed consent, consent form |
| m09-06 | baixa visão, texto ampliado, intérprete de língua de sinais | low vision, large print, sign language interpreter |
