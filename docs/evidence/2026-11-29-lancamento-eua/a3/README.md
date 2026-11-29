# EUA-A3 — localização da interface, entrega parcial

Medição de 2026-11-29 na branch `eua/a3-interface-en-us`, baseada em `origin/eua/a2-camada-de-idiomas` (`49aec665`). O glossário e o guia da EUA-B2 foram lidos pelo Git, da branch da faixa B. As aulas, seus identificadores e seus dados gerados permanecem fora da migração de interface.

## Cobertura entregue

- Catálogos por área para navegação inicial, beta, assinatura e amostra, vidas e HUD, Ajustes, créditos, avisos e notificações, Perfil e decorações, Liga, Missões, tela principal da trilha e interface da revisão. A revisão mantém a compatibilidade com as mensagens emitidas pelo hook legado. A trilha ainda recebe títulos e fallbacks do catálogo de conteúdo.
- O widget tem catálogo Swift próprio. A extensão lê o nome localizado do bundle pai e segue a lista do sistema com fallback em pt-BR. O SDK do simulador aceitou o código Swift. A galeria WidgetKit, o empacotamento da extensão e o widget na tela inicial não foram executados.
- Os 48 créditos, de 22 imagens e 26 ilustrações, têm alt e descrição da modificação em en-US. Autores e links vêm do registro de origem. O app disponibiliza a licença Sora integral dos dois lados, com a navegação no idioma do aparelho e o texto original em inglês. [Licença publicada pelo projeto Sora, consultada em 2026-11-29](https://github.com/sora-xor/sora-font/blob/master/OFL.txt).

## Guarda e contagem

A guarda por AST percorre os arquivos de produção em `radiant-app/src`. A lista explicada no teste exclui material de aula, fixtures, catálogo e identificadores técnicos. O registro de pendências guarda a contagem e o hash dos literais por arquivo. Um texto adicionado ou alterado fora do catálogo reprova mesmo com a contagem anterior. Inserir `New hardcoded settings label` no cabeçalho já convertido de Ajustes fez a guarda reprovar com `SettingsScreen.tsx`. O texto de controle foi retirado.

~~~diff
+   "features/settings/screens/SettingsScreen.tsx": Object {
+     "count": 1,
+     "sha256": "ef908066b8ed9413d1192d50bfe7c037b866156df65068115bbabd38a02decd9",
+   },
~~~

~~~bash
cd radiant-app
EXPO_NO_DOTENV=1 npm test -- --runInBand src/localization
EUA_A3_PRINT_COPY=1 EXPO_NO_DOTENV=1 npm test -- --runInBand src/localization/copyBoundary.test.ts
jq '{files:length, literals:(map(.count)|add)}' src/localization/copyBoundaryPending.json
jq -r 'to_entries | group_by(.key|sub("^features/";"")|split("/")[0:(if startswith("ui/") then 2 else 1 end)]|join("/")) | .[] | [(.[0].key|sub("^features/";"")|split("/")[0:(if startswith("ui/") then 2 else 1 end)]|join("/")), (map(.value.count)|add)] | @tsv' src/localization/copyBoundaryPending.json
node --test scripts/maestro-contract.test.mjs
~~~

O registro contém **965 ocorrências candidatas em 165 arquivos**. Trata-se de ocorrências léxicas em posições candidatas, incluindo mensagens de protótipos e diagnósticos, com repetições. Não é uma contagem de chaves distintas ou de textos confirmados visualmente.

Comando na raiz para refazer a contagem de seletores com o parser do inventário.

~~~bash
git show 49aec665:docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md \
  | sed -n '/^\/\/ A1-BEGIN$/,/^\/\/ A1-END$/p' \
  | node --input-type=module | rg '^Maestro '
~~~

A remedição sobre os YAMLs versionados retornou **3.021 seletores por texto** em 119 arquivos. São 1.804 em `rtg-2026`, 1.058 em `figuras`, 150 em `f2-formatos` e nove em `subflows`. Dois seletores foram removidos de `dismiss-first-run` e trocados por ID. O roteiro explícito novo tem seletores do app por ID. Restam as migrações dos roteiros gerados e dos subflows que ainda combinam texto de aplicativo e de sistema. [Comando do inventário A1](../a1-inventario.md#A1--fonte-jsts-acessibilidade-testes-e-maestro) · [Seletores Maestro](https://docs.maestro.dev/maestro-flows/flow-control-and-logic/how-to-use-selectors.md).

O segundo `loop validate --run run-1795957585804-e5d41cae` retornou `VALIDATION_PASSED`, com **15 de 15 validadores aprovados**. `app-quality` completou em 131.686 ms e `app-test` em 133.760 ms. A primeira execução reproduziu falhas de locale implícito na suíte de abertura e de nomes de mapas de copy na guarda de armazenamento. Os dois contratos passaram após a correção.

## Simulador

iPhone 17 Pro, iOS 26.5, destino descartável `444DDCFB-613B-4E0A-81D6-BBC4D8EDE236`. O binário Debug local da EUA-A2 rodou o JavaScript da EUA-A3 (`f2fefac8`) pelo Metro. Flags locais `EXPO_PUBLIC_ENABLE_LEAGUE=true` e `EXPO_PUBLIC_ENABLE_DECORATIONS=true` habilitaram as duas entradas de Perfil. Sem login no Game Center. O relógio da barra foi fixado em 9:41.

~~~bash
xcrun simctl spawn "$a3_sim" defaults read NSGlobalDomain AppleLanguages
xcrun simctl spawn "$a3_sim" defaults read NSGlobalDomain AppleLocale
xcrun simctl launch --terminate-running-process "$a3_sim" com.ascendcreative.radiant \
  --initialUrl http://127.0.0.1:8093 -radiantReduceMotion 1
maestro --device "$a3_sim" test --test-output-dir "$a3_output" \
  radiant-app/.maestro/eua-a3-localized-navigation.yaml
a3_sdk=$(xcrun --sdk iphonesimulator --show-sdk-path)
xcrun --sdk iphonesimulator swiftc -typecheck -parse-as-library \
  -target arm64-apple-ios17.0-simulator -sdk "$a3_sdk" \
  radiant-app/modules/radiant-widgets/targets/widget/RadiantWidgets.swift
~~~

O invólucro local do Maestro dispensou o menu do dev client quando visível, usou o roteiro versionado e abriu `radiantapp://review`. O app serviu o estado real de conteúdo atualizado porque a fila estava vazia e o manifesto geral declara `retired`. A trilha usa títulos curriculares em português e a interface externa em inglês.

| Captura | Estado registrado |
| --- | --- |
| [Trilha](trilha-en-US.png) | Abas, nível, missões e ação da trilha em inglês. Títulos curriculares em pt-BR. |
| [Revisão](revisao-en-US.png) | Aviso em inglês do catálogo atualizado. Sem sessão de revisão ativa. |
| [Perfil](perfil-en-US.png) | Identidade local, nível, medalhas, sequência, liga e decorações. |
| [Liga](liga-en-US.png) | Estado de Game Center indisponível, com controles em inglês. |
| [Ajustes](ajustes-en-US.png) | Cartões em inglês. O roteiro também abriu a licença Sora pelo ID. |

## Ações externas pendentes

Para o placar `radiant.liga.semanal.xp`, os textos propostos em en-US são **Weekly League** (nome), **Earn XP by studying this week to move up the leaderboard.** (descrição) e **XP** (sufixo singular e plural), com pontuação inteira. Os campos são da localização do Game Center no App Store Connect. [Referência Apple consultada em 2026-11-29](https://developer.apple.com/help/app-store-connect/reference/game-center/leaderboards/).

A escolha D2 troca `enUS.appName` em `catalog.ts` e, no `native/en-US.json`, `ios.CFBundleDisplayName`, `ios.NSUserNotificationUsageDescription` e `android.app_name`. Conferir `expo.name`, `ios.infoPlist.NSUserNotificationUsageDescription` e o mapa `locales` em `app.json`. O nome e a descrição base continuam pt-BR enquanto somente a marca en-US mudar. O widget lê o nome do bundle pai. A faixa B informa os destinos aprovados de privacidade, suporte e termos para o mapa en-US de `legal.ts`.
