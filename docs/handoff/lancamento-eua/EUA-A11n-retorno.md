# EUA-A11n — retorno
- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — o app em inglês se chama RadCadence, o português segue Radiant e o aparelho sem português nem inglês abre em inglês; há uma ressalva sobre a ordem de pt e en, em "Decisões que esperam o dono"
- **Branch e PR:** `eua/a11n-nome-e-idioma-padrao`, saída de `origin/main` (`594cb9b0`) com `git switch --no-track -c`. PR em rascunho contra `main`, aberta junto com este retorno.
- **Run do Loop:** `run-1796997156299-719e95f9`, fechado depois de `loop validate` 15 de 15 e `step finish`. O primeiro run, `run-1796941053052-6f0419d3`, foi fechado sem sucesso: a validação reprovou num teste fora do escopo declarado (ver Problemas, item 6), e o escopo de um run não se amplia. Sessão do cérebro `brain-session-1796940886308-5a17569b`, só leitura, fechada antes da validação.

## Feito

1. **Nome em inglês.** `appName` do catálogo en-US passou a `RadCadence`. Com isso, a assinatura vira `RadCadence Unlimited` em todo lugar que usa `subscriptionName`. O nome sob o ícone (`native/en-US.json`) e o texto do pedido de notificação também mudaram. Em português, `appName` segue `Radiant`, e `subscriptionName` segue `Radiant Ilimitado`.
2. **O que escapou do parâmetro.** Três textos en-US da tela inicial tinham o nome escrito à mão: `homeIntroTitle`, `homeClosureBody` e `homeRhythmPlaceholder`. Os três passaram a usar `{appName}` nos dois idiomas, e `HomeScreen.tsx` passa o parâmetro. O português renderiza o mesmo texto de antes, e um teste prova isso. Nos lotes de `locales/en-US`, em `rtgImageAlt.ts`, `diagramCopy.ts` e `creditsMetadata.ts`, nenhuma ocorrência. Fora do catálogo, as ocorrências que ficaram são justificadas:
   - identificadores e nomes de módulo nativo (`RadiantStoreKit`, `RadiantCloudKit`, `RadiantGameCenter`, `RadiantWidgets`);
   - URLs do repositório nas páginas de origem das imagens;
   - comentários;
   - `CLEAN_WARNING`, valor interno em português que a tela não exibe, porque ela lê a chave `appProgressRestarted` do catálogo;
   - duas telas só de desenvolvedor: a de telemetria, aberta pelo Developer Console, e o relatório de operações dela.
3. **Guarda nova.** `src/localization/enUSBrandName.test.ts` reprova "Radiant" escrito à mão em texto en-US visível. Ela lê o catálogo, o recurso nativo, os textos alternativos de diagramas e imagens, os metadados e autores dos créditos, as aulas e apresentações en-US e os nomes de exibição do StoreKit de teste dos EUA. As URLs ficam de fora. Antes da correção ela falhou com as oito ocorrências: os três textos da tela inicial, os três do recurso nativo e os dois do StoreKit.
4. **Identificadores intactos.** Bundle id, esquema `radiantapp://`, ids de produto, nomes de arquivo e chaves de armazenamento não mudaram. No arquivo de teste do StoreKit dos EUA, só os nomes de exibição em `en_US` mudaram: `RadCadence Unlimited Monthly` e `RadCadence Unlimited Annual`.
5. **Idioma padrão.** `resolveLocale` devolve `en-US` quando a lista não tem português nem inglês, e também quando ela está vazia. O primeiro idioma reconhecido continua vencendo. `defaultLocale` segue `pt-BR`, porque é o idioma-fonte do catálogo e o fallback de chave ausente, e não depende do aparelho.
   - **Quem chama a resolução:**
     - `LocalizationProvider`, a interface inteira, via `LocalizedRootLayout`;
     - `readNotificationLocale`, o texto das notificações e o nome do canal no Android;
     - `readLocaleLaunchArgument`, que só aceita `pt` e `en` e nunca chega ao padrão;
     - `HomeDashboardService`, que recebe `pt-BR` fixo de `createLocalHomeDashboardService` e não muda.
   - **Quem passa a ver inglês:** aparelho em espanhol, em qualquer outro idioma que não seja português ou inglês, e sem idioma informado.
   - **`radiantLocale` continua vencendo o aparelho:** `LocalizedRootLayout` usa o argumento antes da lista do sistema. Visto no simulador em espanhol, com o argumento `pt-BR`.
6. **ADR.** `docs/adr/ADR-2026-11-29-localizacao-radiant.md` ganhou a seção "Alteração de 2026-12-10", com decisão, data, decisor (o dono do produto), o que muda, o que não muda, a população afetada e os testes.
7. **`CFBundleLocalizations`.** O Info.plist gerado pelo prebuild já declara `pt-BR` e `en-US`: o plugin `expo-localization`, com `supportedLocales`, faz isso. O `app.json` não foi alterado. O binário Debug compilado traz os dois `.lproj`, com `RadCadence` em `en-US`.
8. **Capturas no simulador.** Três pranchas em `docs/evidence/2026-11-29-lancamento-eua/a11n/`:
   - **en-US:** ícone, primeira abertura, ajustes e planos, todos com RadCadence;
   - **pt-BR:** as mesmas quatro telas, todas com Radiant;
   - **es-MX:** ícone RadCadence, abertura em inglês e o argumento `pt-BR` vencendo o aparelho.
9. **Capturas de loja.** As seis de `docs/store/assets/en-US/` foram conferidas uma a uma, e nenhuma mostra o nome. Nenhuma foi refeita.

## Arquivos alterados

- `radiant-app/src/localization/catalog.ts`: `appName` en-US e o padrão de `resolveLocale`
- `radiant-app/src/localization/homeCopy.ts` e `radiant-app/src/features/home/screens/HomeScreen.tsx`
- `radiant-app/src/localization/native/en-US.json`
- `radiant-app/src/localization/enUSBrandName.test.ts` (novo) e `radiant-app/src/localization/localization.test.tsx`
- `radiant-app/src/features/push/services/PushService.test.ts`: o bloco do lembrete personalizado declara o aparelho em pt-BR
- `radiant-app/modules/radiant-storekit/testing/RadiantUnlimited-US.storekit`
- `radiant-app/.maestro/eua-a11n/primeira-abertura.yaml` e `ajustes-e-planos.yaml` (novos)
- `docs/adr/ADR-2026-11-29-localizacao-radiant.md`
- `docs/evidence/2026-11-29-lancamento-eua/a11n/`: README, testes vermelhos, Info.plist do prebuild e três pranchas
- este retorno

## Documentação atualizada

A ADR de localização e o README da evidência. Os seguintes não foram tocados: `docs/store`, `docs/legal`, `docs/STATUS.md`, `docs/FILA.md`, os pacotes de `docs/handoff`, as 23 divergências de termo e o plano.

## Verificação (comando e resultado, com números)

- **Vermelho antes da correção** (`npx jest src/localization/enUSBrandName.test.ts src/localization/localization.test.tsx`, Node 20.20.2): 2 suítes reprovadas, 5 testes reprovados e 23 aprovados. Os reprovados foram a guarda, com as oito ocorrências; o nome esperado `RadCadence`; e os casos `["es-MX"]`, `[]` e `["fr-CA","ja-JP"]`, que ainda davam `pt-BR`. Saída em `testes-vermelhos.txt`.
- **Depois da correção** (`npx jest src/localization src/features/home src/features/subscription`): 16 suítes e 229 testes, todos passam. `npx tsc --noEmit`: zero erro. `npx eslint` nos arquivos tocados: zero aviso.
- **Os cinco casos de idioma** em `localization.test.tsx`: só pt-BR → pt-BR; só en-US → en-US; `[pt-BR, en-US]` → pt-BR; `[en-US, pt-BR]` → en-US; só es-MX → en-US; lista vazia → en-US.
- **Simulador:** iPhone 17 Pro, iOS 26.5, Maestro 2.7.0, build Debug de simulador desta branch e Metro `--no-dev`. Rodada final dos dois roteiros: inglês 2 de 2; português 2 de 2; espanhol 2 de 2 (abertura e abertura com o argumento `pt-BR`).
- **Suíte completa do app** (`npm test -- --runInBand`, Node 20.20.2), na rodada manual que achou a falha do lembrete: 304 suítes e 4687 testes, com 1 reprovado (item 6 dos Problemas). Corrigido o teste, a suíte de push passou: 10 suítes e 121 testes.
- **`loop validate`** no run `run-1796997156299-719e95f9`: 15 de 15 validadores, com `app-quality` em 148 s e `app-test` em 139 s. No primeiro run, 13 de 15: `app-quality` e `app-test` reprovaram pelo mesmo teste do lembrete.
- Metro encerrado, porta 8081 livre, nenhum simulador ligado na hora da validação. O `radiant-app/expo-env.d.ts` é de 2026-11-29, anterior ao run, e não mudou.

## Problemas encontrados

1. **O Xcode 27.2 recusa pods com alvo abaixo do iOS 15** (Sentry, SDWebImage, RNSVG, AsyncStorage, ReachabilitySwift). O build Debug só passou com o alvo dos pods elevado a 15.1 numa cópia local, fora do repositório. **O próximo build de produção com este Xcode vai bater nisso** (EUA-A10 ou a versão seguinte).
2. **A subflow comum `subflows/dismiss-dev-client.yaml` falha em aparelho que não esteja em inglês.** Ela toca "Close", e o X do menu do dev client se chama "Fechar" em português e "Cerrar" em espanhol. Os roteiros desta task fecham o menu por conta própria. A subflow ficou como estava, porque é compartilhada e não estava no escopo.
3. **A tela de planos mostra US$ 2.99 e US$ 22.99**, e não os US$ 4.99 e US$ 39.99 do arquivo de teste. O arquivo só vale com o app lançado pela janela do Xcode, e a origem provável desses números é o sandbox da App Store, o que não foi verificado. Nenhum dos dois pares é preço decidido (D6). Em português aparece "US$ 1,92 por mês".
4. **Um build com `CODE_SIGNING_ALLOWED=NO` instala, mas fecha ao abrir:** sem assinatura não há direitos de iCloud, e `CKContainer(identifier:)` para o processo. Com a assinatura local de simulador, abriu normalmente. Não é defeito do app.
5. **O Info.plist base**, usado quando o iOS não acha um idioma do app, ainda diz `Radiant`, com o pedido de notificação em português. No simulador em espanhol, o iOS usou o `en-US.lproj` e mostrou RadCadence, então a base não apareceu. Ela vem do `name` e do `ios.infoPlist` do `app.json`.
6. **O padrão novo alcançou um teste que não estava no diff.** O bloco do lembrete personalizado em `PushService.test.ts` simulava o aparelho com a lista de idiomas vazia e esperava "Próxima aula: Colimação". Com o padrão em inglês, saiu "Next Lesson: Colimação". O teste passou a declarar `pt-BR`, que é o que ele verifica. A saída mostra também que, num aparelho em inglês ou espanhol, o lembrete personalizado junta o modelo em inglês com o título da aula vindo da trilha, que pode estar em português. Esse lembrete está desligado por padrão (`ENABLE_PERSONALIZED_NOTIFICATIONS` é `false`); fica para quando ele for ligado.

## Desvios do pedido e por quê

1. **Ordem entre português e inglês.** O pedido diz que português vale "quando houver português na lista do aparelho, e inglês em qualquer outro caso". Lido ao pé da letra, um aparelho com `[en-US, pt-BR]` abriria em português. A decisão registrada no plano muda só o caso sem português nem inglês, e foi essa que apliquei: o primeiro idioma reconhecido vence, então `[en-US, pt-BR]` abre em inglês. Os testes cobrem as duas ordens.
2. **Pranchas em vez de capturas soltas**, como na EUA-A10p: três arquivos com quatro, quatro e três telas.
3. **A guarda é um teste jest, não uma regra do `copy-style`.** Ela lê os valores já carregados pelo app, e não o texto do código-fonte.

## Não feito ou não verificado

- A tela de planos com o preço provisório do arquivo de teste dos EUA. Continua pedindo o app lançado pelo Xcode, como na EUA-A10p.
- A origem dos preços US$ 2.99 e US$ 22.99 (sandbox da App Store) é inferência.
- O nome sob o ícone no Android (`app_name`) mudou no recurso, mas não foi visto em aparelho Android.
- O texto das notificações num aparelho em espanhol segue a mesma resolução, mas não foi visto em tela.

## Decisões que esperam o dono

1. **`[en-US, pt-BR]` abre em inglês ou em português?** Hoje abre em inglês, pela ordem do aparelho. O texto do pedido sugeria português. É uma linha em `resolveLocale` e um caso no teste.
2. **Info.plist base:** trocar o `name` do `app.json` ou pôr `CFBundleDisplayName` em `ios.infoPlist` mexe no nome do projeto nativo ou no português, e não foi pedido. Fica para quando a marca sair do advogado.
3. **Alvo mínimo do iOS no build de produção** (problema 1): decidir antes do próximo envio.

## O que a próxima task precisa saber

- O nome em inglês está em um lugar: `appName` em `radiant-app/src/localization/catalog.ts`. Para trocá-lo, mude também os três valores de `native/en-US.json` e os dois `displayName` do StoreKit de teste dos EUA. `localization.test.tsx` reprova o recurso nativo diferente do catálogo, e `enUSBrandName.test.ts` reprova qualquer "Radiant" que sobre em texto en-US.
- Para ver o nome sob o ícone é preciso binário novo. O caminho que funcionou: prebuild numa cópia APFS fora do repositório, `LANG=en_US.UTF-8` no `pod install`, alvo dos pods em 15.1, `SENTRY_DISABLE_AUTO_UPLOAD=true` e `CODE_SIGN_IDENTITY=-`.
- Os roteiros de `.maestro/eua-a11n/` rodam no idioma do aparelho, sem `radiantLocale`. O de primeira abertura aceita `-e LOCALE=pt-BR` para provar o argumento.
