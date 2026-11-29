# EUA-A2 — Evidência local do piloto

Medição em 2026-11-29. Implementação em `ecad82d1`, compatibilidade do Hermes em `3405b2cd` e separação entre contexto React e acesso ao módulo nativo em `78d71224`. Base combinada local `dc5bf7da`, formada pela A1 remota `dae834ee` e pela branch do plano `e6bfbda9`. [ADR aceita](../../../adr/ADR-2026-11-29-localizacao-radiant.md).

## Catálogos e regressão

Node 20.20.2 no app. O lock resolve `expo-localization` 17.0.9. `rtl-detect` é dependência de `expo-localization`; o app declara um pacote novo diretamente.

~~~bash
cd radiant-app
EXPO_NO_DOTENV=1 npm test -- --runInBand src/localization src/features/first-run \
  src/features/subscription src/features/conversion/planComparison.test.ts src/features/push
npm run typecheck
node --test scripts/copy-style-contract.test.mjs scripts/maestro-contract.test.mjs \
  scripts/check-native-version.test.mjs
EXPO_NO_DOTENV=1 CI=1 npm test -- --runInBand --no-cache \
  src/features/settings/screens/SettingsScreen.flow.test.tsx src/localization \
  src/features/push/services/PushService.test.ts
~~~

A guarda de literais foi executada primeiro sobre as telas originais e reprovou com texto direto, incluindo “Continuar” e o rótulo do skip. Após a extração, passaram **26 suítes / 365 testes focados** e **81 testes de contrato**. O teste de catálogo injeta chave removida, valor vazio e placeholder perdido nas duas direções. As suítes de primeiro uso mantêm o texto e os IDs de retomada em pt-BR. O teste da assinatura usa um preço em USD exatamente como recebido, além de conferir o equivalente calculado, o grupo de avisos de compra, os quatro benefícios e os rótulos de acessibilidade.

O primeiro teste completo encontrou `Cannot find native module 'ExpoLocalization'` na suíte de Configurações, que importa o cartão de assinatura sem módulos nativos do Expo. A versão corrigida lê o idioma na raiz do app e no serviço que prepara o canal Android. Os componentes consomem o contexto React. A repetição focada com Configurações, localização e notificações aprovou **4 suítes / 56 testes**.

`loop validate --run run-1795953461673-0a525a4c` retornou `VALIDATION_PASSED` com **15 de 15 validadores aprovados**. Na repetição com o simulador desligado, `app-quality` completou em 131.545 ms e `app-test` em 126.854 ms.

## Prebuild local

Nativos gerados em cópia descartável do app, fora do checkout. Para reproduzir, use Node 20.20.2, dependências já instaladas e uma cópia que exclua `ios/`, `android/`, `.expo/` e arquivos de ambiente. Os pods foram instalados na cópia após o primeiro prebuild.

~~~bash
cd "$a2_native/app"
EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 CI=1 npx --no-install expo prebuild --no-install
/usr/libexec/PlistBuddy -c 'Print :CFBundleLocalizations' ios/Radiant/Info.plist
for locale in pt-BR en-US; do
  plutil -p "ios/Radiant/Supporting/$locale.lproj/InfoPlist.strings"
done
cat android/app/src/main/res/xml/locales_config.xml
rg -n 'localeConfig|study-reminders|POST_NOTIFICATIONS|study_reminders_channel_name' android/app/src/main
~~~

| Superfície | Resultado verificado |
| --- | --- |
| iOS | `CFBundleLocalizations` lista `pt-BR` e `en-US`. Cada `InfoPlist.strings` inclui `CFBundleDisplayName` e a descrição de notificação no idioma correspondente. O prompt do iOS pertence ao sistema. O arquivo compilado não prova que a caixa de permissão exiba uma mensagem personalizada. |
| Android | `locales_config.xml` declara os dois idiomas. O manifesto liga `android:localeConfig` e o ID `study-reminders`; cada região tem o nome de canal correspondente em `strings.xml`. O teste do serviço Android confirma criação do canal com nome inglês e o mesmo ID no agendamento. |
| Marca | O nome provisório `Radiant` está no catálogo e nos recursos do SO. A escolha do novo nome dos EUA segue na P2. |

A prova cobre a estrutura gerada no prebuild e o contrato JS do canal. A entrega de uma notificação e a caixa real de permissão no aparelho ficam para prova nativa própria. [Expo Localization](https://docs.expo.dev/versions/latest/sdk/localization/) · [Autorização de notificações no iOS](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications).

## Simulador en-US


Build Debug local no Xcode para iPhone 17 Pro / iOS 26.5, no destino descartável `BB4D186D-3DBF-4BA5-9E8E-54B42F3C5583`. Os defaults do simulador foram relidos depois de reiniciar o aparelho. `AppleLanguages` retornou `en-US` e `AppleLocale`, `en_US`. O seletor inicial do sistema também apareceu em inglês. O deployment target dos Pods foi ajustado só no comando da compilação local, pois o SDK 27.2 recusava alguns targets antigos abaixo de 15.0.

~~~bash
cd "$a2_native/app"
cd ios
pod install
cd ..
SENTRY_DISABLE_AUTO_UPLOAD=true EXPO_NO_DOTENV=1 EXPO_NO_TYPESCRIPT_SETUP=1 CI=1 \
  xcodebuild -workspace ios/Radiant.xcworkspace -scheme Radiant -configuration Debug \
  -destination "id=$a2_sim" -derivedDataPath "$a2_native/derived" \
  -jobs 6 IPHONEOS_DEPLOYMENT_TARGET=17.0 CODE_SIGNING_ALLOWED=NO COMPILER_INDEX_STORE_ENABLE=NO build
xcrun simctl install "$a2_sim" "$a2_native/derived/Build/Products/Debug-iphonesimulator/Radiant.app"
xcrun simctl spawn "$a2_sim" defaults read NSGlobalDomain AppleLanguages
xcrun simctl spawn "$a2_sim" defaults read NSGlobalDomain AppleLocale
xcrun simctl launch --terminate-running-process "$a2_sim" com.ascendcreative.radiant \
  --initialUrl http://127.0.0.1:8092 -radiantReduceMotion 1
~~~

O Metro serviu o código de `78d71224` em uma cópia local. Só a rota de assinatura da cópia recebeu a injeção via prop `service` de um `SubscriptionService` com `StoreKitPort` local, sem assinatura ativa. `loadProducts` forneceu `displayPrice` de `$2.99` e `$22.99` e os números correspondentes em USD. O equivalente renderizado foi `$1.92 per month`. A captura de primeiro uso foi feita no mesmo build, sem fixture nessa área. Os preços do fixture são para demonstração e o botão de compra não foi acionado.

| Captura | Verificação local |
| --- | --- |
| [Primeiro uso](primeiro-uso-en-US.png) | Maestro encontrou “Skip introduction”, “Continue” e o aviso de armazenamento local. |
| [Planos e benefícios](planos-en-US.png) | Maestro encontrou “Radiant Unlimited”, “Unlimited lives”, “Gold Frame”, “Comet Badge” e “Gold Card”. A imagem mostra o total anual acima do equivalente. |
| [Botão e condições](compra-en-US.png) | Maestro encontrou “Subscribe annually”, a renovação e as instruções para cancelar. A imagem inclui as opções de restaurar, termos e privacidade. |

A primeira abertura da assinatura no simulador reprovou com `Intl.PluralRules` ausente no Hermes. O teste focado reproduziu `Intl.PluralRules is not a constructor` removendo a API do ambiente Jest. A correção usa `Intl.PluralRules` quando disponível e preserva singular e plural para a contagem inteira de decorações do piloto quando a API falta. O pagamento usa `displayPrice` e o equivalente segue `Intl.NumberFormat`. A segunda abertura da assinatura passou no mesmo simulador.
