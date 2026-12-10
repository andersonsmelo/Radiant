# EUA-A1 — Inventário de localização

Medição em 2026-11-29 sobre `e21c355c0de53d37db4a8335f3972bf945d5f9e6`, base da PR #100 ainda aberta na partida. Reproduza na raiz com Node 20. Os blocos A1–A5 dão os comandos e os arquivos para refazer a triagem. [Plano](../../plans/2026-11-29-lancamento-eua.md) · [ADR proposta](../../adr/ADR-2026-11-29-localizacao-radiant.md).

## Interface, serviços e acessibilidade

O Git retorna **887** arquivos sob `radiant-app/src`. A varredura analisa **509** fontes de produção JS/TS em `src`, `components`, `modules` e `plugins`, incluindo superfícies de prévia/debug versionadas. Exclui testes, stories, fixtures em `src/test`, benchmarks com sufixo `.bench`, declarações de tipo e payload RTG gerado medido à parte. A contagem usa posições sintáticas, com um template por posição e repetições mantidas. Colunas **Filho**, **Prop** e **Objeto** são nós literais em crianças JSX, props de apresentação e campos candidatos. **Chamada** contém argumentos candidatos a alertas ou mensagens. **AX** conta literais em contexto de acessibilidade. **Triagem** retém prosa com indícios de PT fora desses contextos, incluindo logs e dados de suporte editorial. A1 lista caminho, linha e texto candidato para cada ocorrência.

As colunas somam **514** filhos, **155** props, **328** campos, **34** chamadas, **203** literais AX e **316** ocorrências de triagem. Campo com nome genérico pode guardar metadado interno. Texto calculado, repassado via referência dinâmica, vindo do SO/loja ou gravado em imagem demanda as verificações das seções seguintes. Estas são contagens estáticas de ocorrências e candidatos. A aplicação ainda precisa de uma varredura com resolução de origem e uma passagem visual para transformar a lista em chaves de tradução.

| Área sob `src/features`, salvo onde indicado | Filho | Prop | Objeto | Chamada | AX | Triagem |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `app` | 17 | 4 | 9 | 0 | 4 | 2 |
| `auth` | 0 | 0 | 4 | 0 | 0 | 0 |
| `bench` | 2 | 0 | 1 | 0 | 4 | 3 |
| `beta` | 11 | 1 | 1 | 0 | 4 | 0 |
| `checkpoint` | 27 | 0 | 9 | 7 | 3 | 5 |
| `components` | 0 | 0 | 3 | 0 | 0 | 0 |
| `components (raiz do app)` | 0 | 0 | 0 | 2 | 0 | 0 |
| `config` | 0 | 0 | 6 | 0 | 3 | 0 |
| `constants` | 0 | 0 | 4 | 0 | 0 | 0 |
| `content` | 2 | 0 | 0 | 0 | 0 | 4 |
| `conversion` | 5 | 3 | 4 | 0 | 1 | 2 |
| `curriculum-v3` | 83 | 21 | 19 | 0 | 22 | 28 |
| `data` | 0 | 0 | 1 | 0 | 0 | 0 |
| `decorations` | 9 | 1 | 14 | 0 | 3 | 5 |
| `dev-console` | 19 | 22 | 2 | 7 | 0 | 16 |
| `editorial-preview` | 17 | 6 | 20 | 0 | 0 | 14 |
| `first-run` | 5 | 1 | 0 | 0 | 2 | 1 |
| `gamification` | 2 | 0 | 2 | 0 | 1 | 6 |
| `health` | 0 | 0 | 0 | 0 | 0 | 4 |
| `hearts` | 6 | 2 | 0 | 0 | 3 | 7 |
| `home` | 30 | 12 | 2 | 0 | 2 | 0 |
| `journey` | 17 | 1 | 18 | 3 | 10 | 16 |
| `league` | 15 | 19 | 0 | 0 | 9 | 5 |
| `lesson-flow` | 54 | 19 | 2 | 4 | 73 | 49 |
| `mastery` | 0 | 0 | 0 | 0 | 0 | 5 |
| `missions` | 11 | 1 | 0 | 0 | 3 | 5 |
| `onboarding` | 0 | 0 | 2 | 0 | 0 | 0 |
| `parameter-lab` | 0 | 0 | 3 | 0 | 0 | 1 |
| `pixel-mood` | 0 | 0 | 0 | 0 | 0 | 19 |
| `plugins (raiz do app)` | 0 | 0 | 0 | 0 | 0 | 1 |
| `profile` | 15 | 4 | 0 | 0 | 6 | 9 |
| `progress` | 14 | 7 | 13 | 0 | 0 | 7 |
| `progress-sync` | 6 | 0 | 0 | 0 | 4 | 11 |
| `push` | 9 | 0 | 42 | 3 | 1 | 3 |
| `quiz` | 17 | 6 | 3 | 0 | 14 | 15 |
| `review` | 19 | 6 | 3 | 3 | 3 | 12 |
| `rewards` | 17 | 10 | 9 | 2 | 4 | 4 |
| `settings` | 28 | 0 | 0 | 0 | 13 | 2 |
| `spaced-repetition` | 0 | 0 | 4 | 0 | 0 | 3 |
| `storage-migration` | 0 | 0 | 0 | 0 | 0 | 2 |
| `student-checkpoints` | 0 | 0 | 10 | 0 | 0 | 6 |
| `subscription` | 21 | 7 | 17 | 0 | 6 | 8 |
| `sync` | 0 | 0 | 1 | 0 | 0 | 0 |
| `telemetry` | 36 | 1 | 7 | 3 | 0 | 1 |
| `ui compartilhada` | 0 | 1 | 4 | 0 | 4 | 33 |
| `ui/diagrams` | 0 | 0 | 89 | 0 | 1 | 0 |
| `widgets` | 0 | 0 | 0 | 0 | 0 | 2 |

**Onde começar.** O primeiro uso se liga ao `src/app/_layout.tsx` e renderiza em `first-run/screens/WelcomeFlowScreen.tsx` e `first-run/components/WelcomeSlide.tsx`. A assinatura combina `SubscriptionScreen`, `SubscriptionCard`, `PlanCard`, `StoreKit2Adapter` e a entrada do Perfil. A navegação e suas opções vivem em `src/app` e `src/config`. Há texto em serviços e tabelas fora dos componentes, por exemplo `journey/components/nodeCopy.ts`, `league/leagueWeek.ts`, `missions/services/DailyMissionsService.ts`, `push/personalized/composeReminder.ts`, as vozes em `pixel-mood`, as apresentações geradas dos lotes e as mensagens de revisão e de checkpoints. Use a listagem A1 para chegar ao ponto exato. Os serviços sob `src/services` também compõem o inventário lexical, mesmo quando um arquivo só consulta locale ou repassa à API do sistema e por isso não produz linha de copy.

**Acessibilidade.** Além dos literais da tabela, o A1 enumera **255** declarações JSX/objeto de AX, divididas em **188** `accessibilityLabel`, **55** `accessibilityHint` e **12** `accessibilityValue`, com detalhamento por área. As ocorrências de atributo incluem valores dinâmicos. Verificar também `accessibilityActions`, o texto herdado dos filhos, `DiagramView` e o alt de mídia, anúncios disparados por API e o resumo falado em Swift. Manter IDs, roles e nomes técnicos das ações. O locale deve chegar ao texto falado inteiro, incluindo contagem, estado, posição e frase composta.

## Notificações, Swift, configuração e Game Center

| Superfície | O que está no repositório |
| --- | --- |
| Notificações legadas | `push/services/PushService.ts` tem **6** pares título/corpo, **12** ocorrências. As chamadas são locais. A Home, a trilha e as preferências passam pelo serviço. |
| Notificações personalizadas | `push/personalized/composeReminder.ts` tem **12** linhas de corpo, **13** ocorrências de título, **1** template de classificação e **1** composição voz/corpo. O serviço escolhe o agendador personalizado por flag. Respeitar o título da aula, o nome da voz e a persistência dos disparos já planejados. |
| Widget iOS | `modules/radiant-widgets/targets/widget/RadiantWidgets.swift` tem **10** ocorrências visuais de idioma, **6** ocorrências da fala/resumo, **4** textos de galeria e **1** exemplo de próxima aula na prévia. Contagem exclui números sozinhos, separador sem palavras e IDs técnicos. O snapshot de `features/widgets/WidgetBridge.ts` leva título da missão/aula e URL ao App Group. `RadiantWidgetsModule.swift` faz a ponte e não tem copy de UI. A extensão lê o dado mesmo sem a VM JS ativa. |
| StoreKit, CloudKit e GameKit | `modules/*/ios`: **3** literais `reason:` no StoreKit, **0** no CloudKit, **5** no Game Center, dos quais **3** distintos. São diagnóstico da ponte. O adaptador de cada frente trata estados/códigos e a UI deve escolher mensagens estáveis por código. `LocalizedDescription` do sistema e o alias do jogador são entradas externas. O fixture `RadiantIlimitado.storekit` tem **2** produtos com descrição e nome pt-BR (**4** campos), além do nome do grupo no fixture. |
| Configuração do app | `radiant-app/app.json` declara **1** nome de app, **1** frase em `NSUserNotificationUsageDescription` e nenhum mapa `locales`. `study-reminders` é **1** ID de canal e a busca no app rastreado não encontra criação com `setNotificationChannelAsync`. O plugin escreve o ID no manifesto. `expo-target.config.js` também define o nome “Radiant” da extensão de widgets. A2 precisa verificar criação, nome apresentado e associação ao agendar no Android. A presença da chave de iOS no repositório não comprova que o prompt de notificação do sistema exiba a frase. [Apple UserNotifications](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications) · [Android NotificationChannel](https://developer.android.com/reference/android/app/NotificationChannel#setName(java.lang.CharSequence)). |
| Game Center | Na área `features/league`, a tabela cobre copy de tela, avisos, ranking, campos do perfil e o adaptador. O módulo Swift usa **1** ID lógico fornecido pelo JS, `radiant.liga.semanal.xp`. A Apple mantém nome, descrição e apresentação de pontuação por idioma. A ADR histórica registra o ID, e nenhum valor ao vivo de console foi aferido. [ADR da liga](../../adr/ADR-2026-11-13-liga-semanal-no-game-center.md) · [Campos de placar por idioma](https://developer.apple.com/help/app-store-connect/reference/game-center/leaderboards/). |

**A2 — contagens nativas e notificações**

~~~bash
git grep -nE '\{ title:|const (title|where) =|body:' -- \
  radiant-app/src/features/push/services/PushService.ts \
  radiant-app/src/features/push/personalized/composeReminder.ts
git grep -nE 'schedulePersonalizedReminder|scheduleNotificationAsync|requestPermissionsAsync|study-reminders|setNotificationChannelAsync' -- \
  radiant-app/app.json radiant-app/src/features/push
widget=radiant-app/modules/radiant-widgets/targets/widget/RadiantWidgets.swift
rg -n 'nextLesson: \.init\(title:|Text\(|return "|days ==|var parts|parts\.append|configurationDisplayName|\.description\(' "$widget"
for m in cloudkit gamecenter storekit; do
  printf '%s\n' "$m"
  git grep -hoE 'reason: "[^"]+"' -- "radiant-app/modules/radiant-$m/ios" | sort | uniq -c
done
jq '[.subscriptionGroups[].subscriptions[].localizations[] | {displayName,description,locale}]' \
  radiant-app/modules/radiant-storekit/testing/RadiantIlimitado.storekit
jq '.expo | {name,locales,usage:.ios.infoPlist.NSUserNotificationUsageDescription,
  channel:[.plugins[]|arrays|select(.[0]=="expo-notifications")|.[1].defaultChannel]}' radiant-app/app.json
git grep -nF 'radiant.liga.semanal.xp' -- radiant-app/src/features/league docs/adr/ADR-2026-11-13-liga-semanal-no-game-center.md
rg -n 'displayName' radiant-app/modules/radiant-widgets/targets/widget/expo-target.config.js
git ls-files radiant-app/ios radiant-app/android
~~~

## Datas, números e moeda

| Classe | Achados a migrar |
| --- | --- |
| Datas de calendário para leitura | **3** formatações manuais com `getMonth` e `padStart`: `SubscriptionCard.formatShortDate` (também importada em `SubscriptionScreen`), `ICloudBackupCard.formatDateTime`, `journey/components/nodeCopy.getScheduledReviewCopy`. A Home usa `Intl` em **1** ponto com locale injetado e fixado em `pt-BR` no factory. Em `profile/components/StreakWeek.tsx`, **7** nomes dos dias e **7** iniciais são arrays PT fixos. As **2** funções homônimas `formatLocalDateKey` constituem chaves de armazenamento. |
| Duração, plural e ordinal | Contagem regressiva em `league/leagueWeek.ts`, cronômetro de `HybridLessonScreen.tsx` e equivalente de diagnóstico. **5** ocorrências do sufixo ordinal `º` ligado a expressões em liga e lembretes (tela, aviso, AX e notificação). Outra família de ocorrências usa `count === 1`, por exemplo revisão, vidas, meta, widget e lembretes. |
| Número e porcentagem | **4** substituições manuais de ponto decimal por vírgula para exibição, **2** em `parameter-lab/labModels.ts`, **1** em `bench/BenchControlRow.tsx` e **1** em `bench/CollimationImage.tsx`. Há percentuais montados diretamente em textos de Home, bancada, preview e HybridLesson. O mesmo símbolo aparece em estilos e coordenadas, que usam representação de máquina. `HUD` usa `toLocaleString()` sem locale explícito em **2** posições, uma falada. |
| Moeda | **0** preços em BRL como literal de UI de produção identificado. `R$` aparece em comentário de tipo, testes e stories. Preço principal: `displayPrice` da loja. Equivalente mensal: **1** formatação `Intl.NumberFormat` baseada no valor e moeda do produto, com locale implícito e “por mês” fixo. A moeda vem do storefront. Datas e idioma de apresentação são independentes desse dado. |

~~~bash
rg -n 'getMonth\(\).*padStart|locale: .pt-BR.|new Intl.DateTimeFormat' radiant-app/src \
  -g '!*.test.*' -g '!*.stories.*' -g '!rtg-2026-*'
rg -n 'toFixed\(|formatTimeLeft|toLocaleString\(|replace\(\x27\.\x27, \x27,\x27\)|\}º|\} *%|=== 1 \?' \
  radiant-app/src -g '!*.test.*' -g '!*.stories.*' -g '!rtg-2026-*'
rg -nF "replace('.', ',')" radiant-app/src -g '!*.test.*' -g '!*.stories.*' -g '!rtg-2026-*'
rg -n 'const DAY_(NAMES|INITIALS)|formatLocalDateKey' \
  radiant-app/src/features/profile/components/StreakWeek.tsx radiant-app/src/constants/{gamification,dailyGoal}.ts
git grep -nIF 'R$' -- radiant-app/src radiant-app/modules
rg -n 'Intl.NumberFormat|displayPrice|currencyCode' radiant-app/src/features/subscription \
  -g '!*.test.*' -g '!*.stories.*'
~~~

## Figuras, diagramas e rótulos embutidos

- **Registry de diagramas**. O A3 carrega **89** specs com **89** alts, **48** marcados como arte importada e **285** camadas. A saída materializada tem **0** elementos SVG `text`/`tspan`. Os alts são texto fornecido pelo app, incluindo o fallback de `DiagramView`. O catálogo-fonte referencia **64** IDs de diagrama distintos nas aulas. As etiquetas e feedback desenhados sobre a figura vêm de campos de interação e do renderer, por exemplo `label`, `where`, `points`, `regions` e `alvo`. Elas continuam relevantes mesmo com SVG sem nós textuais. A inspeção de tags não verifica letras convertidas em vetores.
- **SVG de prévia**. **4** arquivos SVG em `assets/content/rtg-2026/pilot` com nós de texto, com PNGs correspondentes. Incluem títulos como “De frente” e “Imagem B”, frases de rodapé e letras de marcação. A busca de referências aponta `EditorialLocalDiagrams.ts`, fora do registro RTG de JPEGs.
- **Raster no app**. Vision examinou **40** arquivos rastreados de `assets`, `src` e `modules`, com **7** positivos e **19** caixas ASCII/Unicode alfanuméricas acima do corte do A3. A lista tem os **4** PNGs de prévia e **3** JPEGs RTG. A inspeção visual de todos os **22** JPEGs do registro encontrou **8** imagens com inscrições percebidas. OCR perde orientação rotacionada e marcas curtas como L/P. A lista abaixo usa o nome do arquivo sem extensão.

| Unidade | Arquivos com inscrições vistas | Decisão para a tradução |
| --- | --- | --- |
| m08 | `torax-pa-adulto-01` | Revisar marcadores de orientação “Dx” e “Sin” e explicar convenção no alt/copy se necessária. |
| m23/m25 | `torax-pa-roteiro-01`, `cranio-perfil-01` | Marca de orientação rotacionada e “L”. Preservar os pixels da fonte e contextualizar conforme a aula. |
| m28 | `tc-axial-abdome-figado-01`, `tc-axial-torax-01` | Marcadores de orientação “P”. |
| m29 | `rm-supressao-gordura-01` | Rótulos “Imagem 1” e “Imagem 2” embutidos. Candidato direto a arte no segundo idioma ou overlay sobre a imagem sem essas legendas, mantendo o vínculo com a opção. |
| m30 | `dxa-coluna-cimento-01`, `dxa-quadril-coluna-01` | Convenções A/B e L1–L4. Checar que a leitura da figura não dá o gabarito. |

O inventário cobre texto autoral e marcadores percebidos em mídia rastreada. Para derivados em inglês, conferir o registro e licenças, alt e atribuição. Capturas documentais de loja ficam sob a frente B correspondente.

## Testes, seletores e contratos

- **Testes TS/JS**. A1 leu **347** arquivos de teste do app, seus scripts e `scripts/content`. Identificou **1.474** ocorrências com indício de português em consultas por texto, label ou nome de role e em matchers de texto (**84** arquivos), além de **119** argumentos em igualdades/regex (**52** arquivos). As famílias se sobrepõem em arquivos. A busca é lexical e inclui fixtures/assertivas intencionais de PT, textos editoriais e testes do próprio contrato. Nomes compostos em variáveis, objetos de snapshot, fixtures importadas e strings sem pistas do detector pedem revisão adicional. Manter as asserções que provam acessibilidade, textos legais ou conteúdo por idioma e parametrizar o locale quando elas forem parte do contrato.
- **Maestro**. A1 parseia **122** YAMLs versionados, com **3.023** seletores textuais em **120** arquivos: **1.804** em `rtg-2026`, **1.058** em `figuras`, **150** em `f2-formatos` e **11** em `subflows`. São **2.682** seletores classificados como app/conteúdo PT, **12** mistos app/sistema, **36** do sistema em PT, **287** do sistema/dev em inglês ou comuns e **6** em forma técnica/comum. Os **351** seletores do plano correspondem a `scrollUntilVisible.element.text` nesta medição. A abrangência total inclui `tapOn`, `assertVisible` e condições. Localizar também a fonte dos geradores, pois substituir YAML sem ajustar os geradores será revertido pela regeneração.
- **Estilo e baselines**. `radiant-app/scripts/copy-style-contract.mjs` rastreia sinks via AST e limita caixa alta, travessão e jargão PT. `copy-style-baseline.json` guarda tetos por arquivo/classe para **35** caminhos e **123** ocorrências permitidas (**79** de caixa alta, **13** de travessão, **31** de jargão). A passagem a dicionário deve preservar cobertura das origens, termos protegidos e exceções. A régua visual estrutural `visual-qa-policy.json` tem **0** entradas de baseline e **1** exceção. Ela não mede truncamento real no segundo idioma.
- **Comprimento e semântica editorial**. `rtg-lesson-lint.mjs` controla, entre outros limites, título **60** caracteres, objetivo **30–160**, fala **200**, corpo **80/110** palavras e relação de comprimento gabarito/distrator até **1,2×** na escolha. Também aplica caixa alta, jargão PT, alternativas proibidas, termos nacionais e paridade de alvos pelo nome. `teachBody.ts` separa lead pela pontuação e ponto-chave por “: ” com termo de até **40** caracteres, além de capitalização PT. `journey/components/trailTextPresentation.ts` mantém segmentação manual de palavras para a trilha. Revisar quebra de títulos com texto real em inglês. `EditorialWideContract.ts` e `EditorialBatchContract.ts` cruzam forma, IDs, unicidade e relação de opções e gabaritos. Controles de JSX encontrados pelo A1: **6** `numberOfLines`, **14** `maxFontSizeMultiplier`, **1** `allowFontScaling`. Revalidar percepção em escala acessível, especialmente header, medalha, liga e título de aula.

~~~bash
jq '(.ceilings|length), ([.ceilings[]|to_entries[]|.value]|add),
  ([.ceilings[]|to_entries[]]|group_by(.key)|map({(.[0].key):(map(.value)|add)})|add)' \
  radiant-app/scripts/copy-style-baseline.json
jq '{baseline:(.baseline|length),exceptions:(.exceptions|length)}' radiant-app/scripts/visual-qa-policy.json
rg -n 'max:|min:|bodyLimit|longest|findNationalReferences|toLocaleUpperCase|figureTargetErrors' \
  scripts/content/rtg-lesson-lint.mjs
rg -n 'MAX_TERM|toLocaleUpperCase|indexOf|match' radiant-app/src/features/lesson-flow/renderers/teachBody.ts
rg -n 'SEGMENTED_WORDS' radiant-app/src/features/journey/components/trailTextPresentation.ts
rg -n 'maestro|aula-.*yaml' scripts/content -g '*.mjs' -l
rg -n 'maestroSelectors|figureSelectorValues|expectedHeader|accessibilityLabel' \
  radiant-app/scripts/maestro-contract.test.mjs
~~~


## Peso do bundle

A4 mede uma exportação Expo de produção local do app na base citada, com Hermes e Node `v20.20.2`, por plataforma. A coluna gzip recebe bytes do mesmo arquivo `.hbc` via stdin. O bundle é só JS/Hermes. Formatos de loja, código nativo, IPA/AAB, mídia avulsa e tamanho instalado têm medições próprias.

| Plataforma | Hermes cru, bytes | Hermes gzip -9, bytes | Com sobreposição dos textos das 40 unidades, cru / gzip, bytes | Com duplicação dos lotes, cru / gzip, bytes |
| --- | ---: | ---: | --- | --- |
| iOS | 18.179.855 | 5.879.034 | 19.593.152–20.221.284 / 6.269.587–6.443.166 | 24.724.765–27.633.614 / 6.710.087–7.079.444 |
| Android | 18.176.050 | 5.874.143 | 19.589.347–20.217.479 / 6.264.696–6.438.275 | 24.720.960–27.629.809 / 6.705.196–7.074.553 |

**Modelo a medir na A4.** O A5 soma ao bundle medido entre **90% e 130%** de um proxy existente em pt-BR. São fatores de sensibilidade escolhidos para a análise, sem dados reais de tradução, incluindo alguma variação de tamanho e de overhead. O proxy de sobreposição serializa campos de texto de apresentação dos lotes, entradas e alt de JPEG por ocorrência (**1.570.330** bytes JSON compacto, **433.948** gzip, **21.956** ocorrências e **20.818** valores distintos). Pode incluir metadados de apresentação e repetições; o mapa final de chaves e outros textos, como alt dos diagramas, precisam ser medidos no piloto. O proxy de lotes inteiros usa a representação JSON compacta de uma cópia dos lotes e suas apresentações (**7.272.122** bytes, **923.392** gzip). As duas abordagens compartilham mídia e deixam de fora a UI traduzida. O registro JPEG hoje soma **1.633.305** bytes e fica fora do delta do JS. As faixas resultam de soma e arredondamento e dependem do formato escolhido, da deduplicação do Hermes, de como a tradução comprime e de qualquer nova arte localizada.

### A4 — exportação e medição de Hermes

Execute no SHA indicado ou numa árvore com o mesmo código e dependências locais já provisionadas. A pasta de saída fica fora do checkout.

~~~zsh
set -o pipefail
out=$(mktemp -d /tmp/radiant-eua-a1-export.XXXXXXXX)
node --version
git rev-parse HEAD
cd radiant-app || exit 1
for platform in ios android; do
  EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 CI=1 npm_config_update_notifier=false \
    ./node_modules/.bin/expo export --platform "$platform" --output-dir "$out/$platform" \
    > "$out/$platform.log" 2>&1 || { tail -30 "$out/$platform.log"; exit 1; }
  hbc=("$out/$platform/_expo/static/js/$platform/"*.hbc(N))
  (( ${#hbc} == 1 )) || exit 2
  printf '%s\n' "$platform"
  wc -c < "${hbc[1]}"
  gzip -9 -c < "${hbc[1]}" | wc -c
done
printf '%s\n' "$out"
cd ..
~~~

## Pipeline RTG e contrato de identidade

O A5 mede **40** unidades, **253** aulas, **1.265** interações, **506** itens de conferência e **506** entradas de recuperação (guiada e transferência). São **3.896.072** bytes dos fontes JSON, com **468.128** tokens separados por espaços no arquivo todo ou **366.627** em valores string, incluindo dados de autoria e IDs. O runtime recebe a projeção gerada, cujo subconjunto textual usado na estimativa está descrito acima. A `m01` tem **6** aulas e **103.344** bytes de fonte.

| Etapa | Onde está | Mudança proposta na EUA-A4 |
| --- | --- | --- |
| Autoria | `content-manifest/rtg-2026/aulas/<unit>.json`. O lote e a fonte têm forma distinta, com referências de figura/imagem, escolhas, gabarito, etapas e proveniência na fonte. | Manter a autoria PT publicada intacta como referência e aceitar contraparte en-US para a unidade. Fixar estrutura e IDs, comparar forma, ordem, corretude e coordenadas. Permitir tradução de títulos, narrativas, opções, feedbacks e alt. |
| Lint e validação | `scripts/content/rtg-lesson-lint.mjs`, `rtg-national-terms.mjs`, registros `imagens.json`, `figuras.json` e `figuras/*.alvos.json`. `rtgBatchFactory.ts` fabrica o material e `ProductionBatch.ts` valida e promove sob fingerprint. | Adaptar regras locais de linguagem, nacionalidade, comprimento e aliases de alvos. Gabarito e comportamento continuam comparados a partir de IDs obtidos e relações geradas. Aprovação no novo material tem hash próprio. O hash textual pode divergir enquanto `contentVersion` da atividade semântica continua igual. |
| Geração | `scripts/content/build-rtg-batches.mjs` lê o diretório plano, exige igualdade entre `unit.id + ".json"` e nome, valida cada unidade, usa `RTG_UNIT_ORDER` e gera `batches/rtg-2026-*.ts`, `index.ts`, `entries.ts` e `rtgImages.ts`. Os **41** arquivos lote+entradas, sem índices e mídia, somam **10.106.781** bytes TS (**995.370** gzip). | Tornar leitura, geração, detecção de órfãos e `--check` conscientes do idioma, mantendo a ordem canônica e um catálogo lógico por idioma. Reusar imagem, geometria e fontes compartilháveis. Guardar metadados traduzíveis de crédito e alt separados das referências de mídia. |
| Catálogo e consumo | `production-batches.ts` e `production-catalog-entries.ts` compõem o singleton em `ProductionCurriculumCatalog.ts`. `createProductionCurriculumCatalog.ts` recusa IDs e slugs duplicados e abastece índices para atividades, trilha, avaliações e recuperação. `LessonFlowScreen` resolve mídia por ID. | Selecionar/mesclar uma visão de idioma por unidade antes da composição. Manter o fallback PT da unidade inteira; alimentar o mesmo locale também em revisão, avaliação, missão, crédito de imagem e widget. Invalidar caches de apresentação e preservar curso, rota, nó e progressão. |
| Progresso e recuperação | `rtgBatchFactory.ts` deriva identidades de unidade, sufixo da aula, ID interno do item e por vezes posição/ordem. `CheckpointCoordinator`, `ScreenCheckpointAdapters`, `AssessmentAttemptRepository` e `ItemReviewService` carregam IDs e `contentVersion` com persistência. | Fazer teste de ida e volta PT/EN incluindo sessão incompleta e revisão devida. Adicionar comparação dos IDs em ordem, relações de opção correta, banco de rótulos, alvos e associação, que detecte troca de resposta sob o mesmo ID. Manter a versão de compatibilidade compartilhada e separar a versão da tradução/material. |

~~~bash
node scripts/content/rtg-inventory.mjs | sed -n '/^Resumo da trilha/,+1p'
node scripts/content/build-rtg-batches.mjs --check | jq '{ok,mode,units:(.units|length)}'
rg -n 'DEFAULT_SOURCE|DEFAULT_OUTPUT|RTG_UNIT_ORDER|rtg-duplicate-unit|rtg-file-name|materialSha256|staleRtgFiles' scripts/content/build-rtg-batches.mjs
rg -n 'contentVersion|materialSha256|LETTERS\[index\]|correctOptionId|\balvo\b' radiant-app/src/features/student-checkpoints/batches/rtgBatchFactory.ts
rg -n 'duplicate|contentVersion' radiant-app/src/features/student-checkpoints/{createProductionCurriculumCatalog,CheckpointCoordinator,ScreenCheckpointAdapters,AssessmentAttemptRepository}.ts
~~~

O `--check` respondeu `ok: true`, com **40** lotes em sincronia com a fonte. A2 começa pela camada de UI, a A3 fecha a extração e os testes e a A4 prova o primeiro catálogo em inglês. O conteúdo clínico e o glossário passam pelas portas do plano. Este trabalho aferiu código, fontes e exportação local. Teste de idioma em runtime, aprovação de texto, peso com tradução real, loja, consoles e publicação aguardam as respectivas tasks.

## Apêndice de reprodução

Os blocos podem ser extraídos com os marcadores dos comentários. Para guardar a auditoria detalhada em arquivo, use uma pasta temporária fora do checkout. Em A1, `A1_LINHAS=texto|ax|layout|jest|maestro` significa escolher um valor por execução.

### A1 — fonte JS/TS, acessibilidade, testes e Maestro

~~~bash
e=docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md
awk '/^\/\/ A1-BEGIN$/{p=1;next} /^\/\/ A1-END$/{p=0} p' "$e" | node --input-type=module
awk '/^\/\/ A1-BEGIN$/{p=1;next} /^\/\/ A1-END$/{p=0} p' "$e" | A1_LINHAS=texto node --input-type=module
~~~

~~~js
// A1-BEGIN
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/radiant-app/package.json');
const ts = require('typescript');
const yaml = require('yaml');
const files = execFileSync('git', ['ls-files', '-z', '--', 'radiant-app', 'scripts/content']).toString().split('\0').filter(Boolean);
const out = (key, data) => console.log(key, JSON.stringify(data));
const count = (values) => Object.fromEntries([...new Set(values)].sort().map(key => [key, values.filter(value => value === key).length]));
const app = 'radiant-app/';
const generated = /\/batches\/(?:rtg-2026-[^/]+|entries|rtgImages)\.ts$/;
const spec = /\.(?:test|spec)\.[cm]?[jt]sx?$/;
const sourcePaths = files.filter(f => /^(radiant-app\/(?:src|components|modules|plugins))\//.test(f)
  && /\.[cm]?[jt]sx?$/.test(f) && !/\.(?:test|spec|stories|bench|d)\.[cm]?[jt]sx?$|\/(?:__tests__|__mocks__|test)\//.test(f)
  && !generated.test(f));
const copyFields = /^(?:title|subtitle|label|text|body|description|message|eyebrow|placeholder|prompt|explanation|feedback|hint|alt|caption|shortTitle|summary|headline|buttonText|buttonLabel|primaryLabel|secondaryLabel|emptyMessage|ctaLabel|line|detail|question|subtext)$/i;
const axName = /^(?:accessibilityLabel|accessibilityHint|accessibilityValue|accessibilityLanguage|aria-label|aria-description|aria-valuetext|aria-labelledby|aria-describedby)$/;
const probablyPt = /[áàâãéêíóôõúç]|\b(?:n[aã]o|aula[s]?|revis[aã]o|estudo|continuar|começar|voltar|fechar|meta do dia|próxim[ao]|você|assinar|assinatura|estudar|tentar|concluir|feito|pular|hoje|dias|vidas|certo|errado|semana|perfil|ajustes|questão|resposta[s]?|coraç(?:ão|ões))\b/iu;
const literary = v => (/\p{L}/u.test(v) || /[%$]/.test(v)) &&
  !/^(?:https?:\/\/|\.{0,2}\/|@\/|#[\da-f]{3,8}$|data:|diagram:|(?:rtg|node|batch|step|track|item|unit):)/i.test(v);
const dims = new Set(['numberOfLines', 'maxLength', 'allowFontScaling', 'maxFontSizeMultiplier', 'adjustsFontSizeToFit', 'minimumFontScale', 'ellipsizeMode']);
const methods = /^(?:(?:get|find|query)(?:All)?By(?:Text|LabelText|PlaceholderText|DisplayValue)|toHaveTextContent|toHaveAccessibleName|toMatchInlineSnapshot)$/;
const rows = [], ax = [], layout = [], jest = [];
const loc = (sf, n) => sf.fileName + ':' + (sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1);
const literal = n => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isJsxText(n) ? n.text.trim()
  : ts.isTemplateExpression(n) ? [n.head.text, ...n.templateSpans.map(s => s.literal.text)].join('⟨valor⟩').trim()
  : ts.isRegularExpressionLiteral(n) ? n.text : null;
function area(f) {
  if (!f.startsWith(app + 'src/')) return f.split('/')[1] + ' (raiz do app)';
  const [, , root, feature] = f.split('/');
  if (root === 'features') return feature;
  return root === 'ui' ? (feature === 'diagrams' ? 'ui/diagrams' : 'ui compartilhada') : root;
}
function context(n) {
  for (let p = n; p?.parent; p = p.parent) {
    const up = p.parent;
    if (ts.isJsxAttribute(up)) return { kind: 'JSX', name: up.name.getText() };
    if (ts.isPropertyAssignment(up) && p === up.initializer) {
      const name = up.name.getText().replace(/^['"]|['"]$/g, '');
      if (copyFields.test(name) || axName.test(name)) return { kind: 'campo', name };
    }
    if ((ts.isJsxElement(up) || ts.isJsxFragment(up)) && up.children.includes(p)) return { kind: 'filho', name: '' };
    if (ts.isCallExpression(up)) {
      const name = up.expression.getText();
      if (/(?:^|\.)(?:alert|showMessage|showToast|setError|setStatusMessage)$/.test(name)) return { kind: 'chamada', name };
      return null;
    }
    if (ts.isConditionalExpression(up) && p === up.condition) return null;
    if (ts.isBinaryExpression(up) && ![ts.SyntaxKind.PlusToken, ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.AmpersandAmpersandToken].includes(up.operatorToken.kind)) return null;
    if (ts.isStatement(up) || ts.isTemplateSpan(up) || ts.isTypeNode(up) || ts.isImportDeclaration(up) || ts.isExportDeclaration(up)) return null;
  }
  return null;
}
const testPaths = files.filter(f => spec.test(f) && /^(radiant-app\/(?:src|components|scripts)|scripts\/content)\//.test(f));
for (const f of [...sourcePaths, ...testPaths]) {
  const sf = ts.createSourceFile(f, fs.readFileSync(f, 'utf8'), ts.ScriptTarget.Latest, true);
  const test = spec.test(f);
  function visit(n) {
    const value = literal(n);
    if (test && ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
      const method = n.expression.name.text;
      const v = n.arguments[0] && literal(n.arguments[0]);
      if (methods.test(method) && v && probablyPt.test(v)) jest.push([f, loc(sf, n), 'texto/AX', method, v]);
      if (/^(?:get|find|query)(?:All)?ByRole$/.test(method) && n.arguments[1] && ts.isObjectLiteralExpression(n.arguments[1])) {
        for (const p of n.arguments[1].properties) {
          if (!ts.isPropertyAssignment(p) || !/^['"]?name['"]?$/.test(p.name.getText())) continue;
          const name = literal(p.initializer);
          if (name && probablyPt.test(name)) jest.push([f, loc(sf, p), 'texto/AX', method, name]);
        }
      }
      if (/^(?:toBe|toEqual|toStrictEqual|toContain|toMatch|toHaveProperty|match|equal|deepEqual|strictEqual)$/.test(method)) {
        for (const a of n.arguments) {
          const quote = literal(a);
          if (quote && probablyPt.test(quote) && (/\s|[áàâãéêíóôõúç]/iu.test(quote) || /^(?:continuar|voltar|fechar|estudar|perfil)$/i.test(quote))) {
            jest.push([f, loc(sf, a), 'igualdade/regex', method, quote]);
          }
        }
      }
    }
    if (!test) {
      if (ts.isJsxAttribute(n)) {
        const name = n.name.getText();
        if (axName.test(name)) ax.push([f, loc(sf, n), name, n.initializer?.getText() ?? '']);
        if (dims.has(name)) layout.push([f, loc(sf, n), name]);
      }
      if (ts.isPropertyAssignment(n) && axName.test(n.name.getText().replace(/^['"]|['"]$/g, ''))) {
        ax.push([f, loc(sf, n), n.name.getText(), n.initializer.getText()]);
      }
      if (value && !ts.isRegularExpressionLiteral(n) && literary(value)
          && !(ts.isPropertyAssignment(n.parent) && n.parent.name === n)
          && !ts.isLiteralTypeNode(n.parent) && !ts.isImportDeclaration(n.parent) && !ts.isExportDeclaration(n.parent)) {
        const ctx = context(n);
        if (ctx && (ctx.kind !== 'JSX' || copyFields.test(ctx.name) || axName.test(ctx.name) || ctx.name === 'value')) {
          rows.push([f, loc(sf, n), axName.test(ctx.name) ? 'AX literal' : ctx.kind, value]);
        } else if (probablyPt.test(value) && /\p{L}\s+\p{L}/u.test(value)) {
          rows.push([f, loc(sf, n), 'triagem PT', value]);
        }
      }
    }
    ts.forEachChild(n, visit);
  }
  visit(sf);
}
out('src_rastreados_e_fontes_lidas', [files.filter(f => f.startsWith(app + 'src/')).length, sourcePaths.length]);
const categories = ['filho', 'JSX', 'campo', 'chamada', 'AX literal', 'triagem PT'];
out('TS categorias', count(rows.map(r => r[2])));
for (const section of [...new Set(rows.map(r => area(r[0])))].sort()) {
  console.log('TS área', section, ...categories.map(key => rows.filter(r => area(r[0]) === section && r[2] === key).length));
}
out('AX total', count(ax.map(r => r[2])));
out('AX por área', count(ax.map(r => area(r[0]))));
out('restrições JSX', count(layout.map(r => r[2])));
out('testes lidos', testPaths.length);
for (const key of ['texto/AX', 'igualdade/regex']) {
  const matches = jest.filter(r => r[2] === key);
  out('testes ' + key, { ocorrencias: matches.length, arquivos: new Set(matches.map(r => r[0])).size });
}
const maestro = [];
const maestroPaths = files.filter(f => /^radiant-app\/\.maestro\/.*\.ya?ml$/.test(f));
const selector = /^(?:text|tapOn|longPressOn|doubleTapOn|assertVisible|assertNotVisible|visible|notVisible|element|copyTextFrom|containsText|assertWithAI|start|end)$/;
for (const f of maestroPaths) {
  function walk(node, path = []) {
    if (Array.isArray(node)) for (const entry of node) walk(entry, path);
    else if (node !== null && typeof node === 'object') {
      for (const [key, value] of Object.entries(node)) walk(value, [...path, key]);
    } else if (typeof node === 'string' && selector.test(path.at(-1))) maestro.push([f, path.join('.'), node]);
  }
  for (const doc of yaml.parseAllDocuments(fs.readFileSync(f, 'utf8'))) {
    if (doc.errors.length) throw doc.errors[0];
    walk(doc.toJSON());
  }
}
const maestroClass = ([, , v]) => /pular apresentação/i.test(v) && /developer menu/i.test(v) ? 'misto app/sistema' : /development servers|developer menu|localhost|connected to|open in|^Open$|^OK$|^Allow|\bExpo\b|^Close$/i.test(v) ? 'sistema/dev EN ou comum' : /^(?:Abrir(?: com .*)?)$/.test(v) ? 'sistema PT' : /^(?:20 mAs|5 MHz|Navicular)$/.test(v) ? 'símbolo ou forma comum' : 'app/conteúdo PT';
out('Maestro', { yaml: maestroPaths.length, seletores: maestro.length, arquivosComSeletor: new Set(maestro.map(r => r[0])).size, porTipo: count(maestro.map(maestroClass)) });
out('Maestro fora do app/conteúdo PT', count(maestro.filter(r => maestroClass(r) !== 'app/conteúdo PT').map(r => r[2])));
out('Maestro por diretório', count(maestro.map(([f]) => f.split('/').slice(2, -1).join('/') || '(raiz)')));
out('Maestro caminhos YAML', count(maestro.map(([, path]) => path)));
const mode = process.env.A1_LINHAS;
if (mode) {
  const listing = { texto: rows, ax, layout, jest, maestro }[mode];
  if (!listing) throw Error('A1_LINHAS precisa ser texto, ax, layout, jest ou maestro');
  for (const row of listing) console.log(row.map(s => s.replace(/\s+/g, ' ')).join('\t'));
}
// A1-END
~~~

### A3 — diagramas e mídia raster

~~~bash
node <<'NODE'
const {DIAGRAMS} = require('./scripts/content/load-app-contract.cjs').loadAppContract('ui/diagrams/diagramRegistry.ts');
const diagrams = Object.values(DIAGRAMS);
const labels = ({layers}) => layers.reduce((n, {svg}) => n + (svg.match(/<(?:text|tspan)\b/giu) ?? []).length, 0);
console.log({
  diagramas: diagrams.length, alts: diagrams.filter(d => d.alt?.trim()).length,
  importados: diagrams.filter(d => d.art === 'imported').length,
  camadas: diagrams.reduce((n, d) => n + d.layers.length, 0),
  elementosTextuais: diagrams.reduce((n, d) => n + labels(d), 0),
});
console.log(diagrams.filter(d => labels(d)).map(d => [d.id, labels(d)]));
NODE
git grep -IlE '<(text|tspan)([[:space:]>])' -- radiant-app/src radiant-app/assets
git grep -InE '(marker-[ab]|view-(front|back))\.(svg|png)' -- radiant-app/src
~~~

Vision no macOS reporta apenas caminho e contagem, sem transcrever pixels. A revisão visual usa os arquivos da lista do registro. A partir dela é possível ampliar cada JPEG positivo ou revisar toda a folha de contato. Use a versão local do Vision, que pode variar entre versões do macOS.

~~~bash
e=docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md
a1_ocr=$(mktemp -d /tmp/radiant-eua-a1-ocr.XXXXXXXX)
awk '/^\/\/ A1-OCR-BEGIN$/{p=1;next} /^\/\/ A1-OCR-END$/{p=0} p' "$e" > "$a1_ocr/ocr.swift"
python3 - "$a1_ocr/ocr.swift" <<'PY'
import re, subprocess, sys
paths = subprocess.check_output(['git','ls-files','-z','--','radiant-app/assets',
                                 'radiant-app/src','radiant-app/modules']).decode().split('\0')
inputs = [p for p in paths if re.search(r'\.(png|jpe?g|webp|gif|avif)$', p, re.I)]
subprocess.run(['swift', sys.argv[1], *inputs], check=True)
PY
jq -r '.[].file' content-manifest/rtg-2026/imagens.json
~~~

~~~swift
// A1-OCR-BEGIN
import Foundation
import Vision

let inputs = CommandLine.arguments.dropFirst()
guard !inputs.isEmpty else { fatalError("Sem imagens") }
var scanned = 0
var positive = 0
var boxes = 0
for file in inputs {
    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .accurate
    request.recognitionLanguages = ["pt-BR", "en-US"]
    request.usesLanguageCorrection = false
    try VNImageRequestHandler(url: URL(fileURLWithPath: file)).perform([request])
    let count = (request.results ?? []).filter {
        guard let top = $0.topCandidates(1).first else { return false }
        return top.confidence >= 0.30 && top.string.rangeOfCharacter(from: .alphanumerics) != nil
    }.count
    scanned += 1
    if count > 0 {
        print("\(count)\t\(file)")
        positive += 1
        boxes += count
    }
}
print("OCR\tlidos=\(scanned)\tpositivos=\(positive)\tcaixas=\(boxes)")
// A1-OCR-END
~~~

### A5 — volume de conteúdo e projeção de tamanho

Passe o diretório raiz da exportação local em `a1_export`, como gerado em A4. Sem os dois argumentos finais o script também roda para calcular só os proxies e contagens.

~~~bash
e=docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md
awk '/^# A1-RTG-BEGIN$/{p=1;next} /^# A1-RTG-END$/{p=0} p' "$e" |
  python3 - "$a1_export/ios" "$a1_export/android"
~~~

~~~python
# A1-RTG-BEGIN
from pathlib import Path
from collections import Counter
import gzip, json, re, subprocess, sys

root = Path("content-manifest/rtg-2026")
batches = Path("radiant-app/src/features/student-checkpoints/batches")
aulas = sorted((root/"aulas").glob("*.json"))
units = [json.loads(p.read_text()) for p in aulas]
paths = sorted(batches.glob("rtg-2026-*.ts")) + [batches/"entries.ts"]
objects = [json.loads(re.search(r" = (\{.*\});\s*$", p.read_text(), re.S)[1]) for p in paths]
fields = {"title", "description", "summary", "subtitle", "text", "label", "prompt", "body",
          "explanation", "explanationCorrect", "explanationIncorrect", "feedback", "where", "line",
          "reply", "setting", "context", "left", "right", "alt", "name", "objective", "competency",
          "stepExplanation", "hint", "correctFeedback", "incorrectFeedback", "keyPoints", "successText", "failureText"}
def strings(node, key=None):
    if isinstance(node, dict):
        for field, child in node.items():
            yield from strings(child, field)
    elif isinstance(node, list):
        for child in node:
            yield from strings(child, key)
    elif isinstance(node, str):
        yield key, node

def serialized(items):
    return json.dumps(items, ensure_ascii=False, separators=(",",":")).encode()

def measure(data):
    return len(data), len(gzip.compress(data, compresslevel=9, mtime=0))

def words(values):
    return sum(len(v.split()) for v in values)

all_generated = [pair for obj in objects for pair in strings(obj)]
images = json.loads((root/"imagens.json").read_text())
all_generated.extend(("alt", im["alt"]) for im in images)
used_fields = Counter(k for k, v in all_generated if k in fields)
copy = [v for k, v in all_generated if k in fields]
unique = list(dict.fromkeys(copy))
referenced = {}
for unit in units:
    for lesson in unit["lessons"]:
        for k, v in strings(lesson):
            if k in {"visual","diagramId","imageId"}:
                referenced.setdefault((k, v), set()).add(lesson["id"])
print("RTG unidade/aula/interação/checkpoint/recuperação",
      len(units), sum(len(u["lessons"]) for u in units),
      sum(len(l["interactions"]) for u in units for l in u["lessons"]),
      sum(len(l["checkpoint"]) for u in units for l in u["lessons"]),
      sum(len(l["recovery"]) for u in units for l in u["lessons"]))
print("Fonte bytes, palavras por whitespace, palavras em valores string",
      sum(p.stat().st_size for p in aulas), sum(len(p.read_text().split()) for p in aulas),
      words(v for u in units for _, v in strings(u)))
print("Arquivos lote+entries", len(paths), "bytes TS/gzip", *measure(b"".join(p.read_bytes() for p in paths)))
print("Campos e cobertura", len(copy), len(unique), words(copy), dict(sorted(used_fields.items())))
print("Cópia de campos por ocorrência, bytes JSON/gzip", *measure(serialized(copy)))
print("Cópia de campos deduplicada, bytes JSON/gzip", *measure(serialized(unique)))
print("Lotes completos compactos, bytes JSON/gzip", *measure(serialized(objects)))
print("Registro JPEG, bytes únicos", len(images), sum(Path(i["file"]).stat().st_size for i in images))
print("Referências a mídia, IDs por campo", dict(Counter(k for k,v in referenced)))
print("Referências a mídia, IDs diagrama únicos", len({v for k,v in referenced if k != "imageId"}))
print("m01 aulas, fonte bytes", len(units[0]["lessons"]), aulas[0].stat().st_size)
for filename in sys.argv[1:]:
    bundles = list(Path(filename).glob("_expo/static/js/*/*.hbc"))
    if len(bundles) != 1:
        raise ValueError(filename)
    raw, compressed = measure(bundles[0].read_bytes())
    for model, proxy in [("sobreposição", measure(serialized(copy))), ("lotes completos", measure(serialized(objects)))]:
        print(Path(filename).name, model, "bundle+proxy bytes/gzip",
              [round(raw + proxy[0]*factor) for factor in (.9,1.3)],
              [round(compressed + proxy[1]*factor) for factor in (.9,1.3)])
# A1-RTG-END
~~~
