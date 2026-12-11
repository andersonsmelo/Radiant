# EUA-A11n — nome dos EUA no app e idioma padrão

Medido em 2026-12-10 e 2026-12-11, na branch `eua/a11n-nome-e-idioma-padrao`, saída de `origin/main` (`594cb9b0`).

## Decisões aplicadas

- **D2:** em inglês o app se chama `RadCadence`. Em português, nada muda: `Radiant` e `Radiant Ilimitado`.
- **Idioma padrão:** um aparelho sem português nem inglês na lista de idiomas abre em inglês. Antes abria em português.

## Arquivos de evidência

| Arquivo | O que prova |
| --- | --- |
| [testes-vermelhos.txt](testes-vermelhos.txt) | A guarda nova e os casos novos de idioma falhando contra o código da `main`, com o defeito que cada um nomeia |
| [info-plist-prebuild.txt](info-plist-prebuild.txt) | `CFBundleLocalizations` com `pt-BR` e `en-US` no Info.plist gerado pelo prebuild, e o nome por idioma |
| [en-US.jpg](en-US.jpg) | Simulador em English (United States): nome sob o ícone, primeira abertura, ajustes e planos |
| [pt-BR.jpg](pt-BR.jpg) | As mesmas quatro telas em Português (Brasil), com o nome `Radiant` |
| [es-MX.jpg](es-MX.jpg) | Simulador em Español (México): a abertura em inglês e o argumento `radiantLocale` vencendo o aparelho |

## Como as capturas foram feitas

iPhone 17 Pro simulado ("Radiant EUA-A4b QA", iOS 26.5), Maestro 2.7.0, Node 20.20.2. O idioma do simulador foi trocado com `defaults write -g AppleLanguages` e `AppleLocale`, e o simulador foi religado a cada troca. Os roteiros não passam `radiantLocale`, exceto o terceiro caso do espanhol, que prova que o argumento vence o aparelho.

O nome sob o ícone é recurso nativo, então pediu binário novo. Foi um build **Debug** de simulador (`xcodebuild -configuration Debug -sdk iphonesimulator`), feito numa cópia APFS de `radiant-app` fora do repositório, com o JavaScript servido pelo Metro desta branch (`--no-dev`, variáveis `EXPO_PUBLIC_*` do perfil `production`, `EXPO_NO_TYPESCRIPT_SETUP=1`). Não houve build de produção, EAS nem TestFlight.

Três ajustes foram necessários só nessa cópia, e nenhum entrou no repositório:

1. `LANG=en_US.UTF-8` para o `pod install`, que sem ele aborta com `Encoding::CompatibilityError`.
2. Alvo mínimo dos pods em iOS 15.1. O Xcode 27.2 recusa pods com alvo abaixo do iOS 15 (Sentry 11.0, SDWebImage 9.0, RNSVG 12.4, AsyncStorage 13.4, ReachabilitySwift 12.0). **Isso vai acontecer no próximo build de produção com este Xcode.**
3. `SENTRY_DISABLE_AUTO_UPLOAD=true`, porque o envio de mapas do Sentry pede organização. Antes disso, um build com `CODE_SIGNING_ALLOWED=NO` instalou, mas o app fechou ao abrir: sem assinatura não há direitos de iCloud, e `CKContainer(identifier:)` para o processo. Com a assinatura local de simulador (`CODE_SIGN_IDENTITY=-`), abriu normalmente.

Roteiros: [`primeira-abertura.yaml`](../../../../radiant-app/.maestro/eua-a11n/primeira-abertura.yaml) e [`ajustes-e-planos.yaml`](../../../../radiant-app/.maestro/eua-a11n/ajustes-e-planos.yaml). O nome sob o ícone foi capturado pela tela inicial do sistema. Os dois roteiros fecham o menu do dev client por conta própria: o X dele é um símbolo do sistema e se chama Close, Fechar ou Cerrar conforme o idioma do aparelho, e a subflow comum (`subflows/dismiss-dev-client.yaml`) só conhece "Close". Num aparelho em português ela falha.

## O que cada prancha mostra

**[en-US.jpg](en-US.jpg)**, English (United States), da esquerda para a direita: `RadCadence` sob o ícone; primeira abertura com "Hi, I’m Pixel. Let’s get to know RadCadence." e o aviso "RadCadence is an educational app…"; ajustes com o cartão `RadCadence Unlimited`; planos com o título `RadCadence Unlimited`.

**[pt-BR.jpg](pt-BR.jpg)**, Português (Brasil): `Radiant` sob o ícone; "Oi, eu sou o Pixel. Vamos conhecer o Radiant."; `Radiant Ilimitado` nos ajustes e nos planos. O português não mudou.

**[es-MX.jpg](es-MX.jpg)**, Español (México): `RadCadence` sob o ícone; a abertura em inglês, sem argumento; e, com `radiantLocale=pt-BR`, a abertura em português, o que prova que o argumento de lançamento continua vencendo o idioma do aparelho.

O nome sob o ícone no espanhol saiu do `en-US.lproj`, e não do Info.plist base, que segue `Radiant` (ver [info-plist-prebuild.txt](info-plist-prebuild.txt)). A explicação provável, não verificada, é que o iOS cai na região de desenvolvimento do projeto, `en`, quando nenhum idioma do app está na lista.

## Preço na tela de planos

A tela de planos mostra **US$ 2.99 por mês e US$ 22.99 por ano** nos dois idiomas. Esses preços não vêm do arquivo de teste dos EUA (US$ 4.99 e US$ 39.99), que só vale com o app lançado pela janela do Xcode. A origem provável é o ambiente de sandbox da App Store, com os produtos reais numa vitrine em dólar; **não verificado**. **Não são preço decidido (D6).** O português exibe "US$ 1,92 por mês", com o formato brasileiro, e o inglês "$1.92 per month".

## Capturas de loja

As seis capturas de `docs/store/assets/en-US/` foram conferidas uma a uma em 2026-12-10: nenhuma mostra o nome do app. Nenhuma foi refeita, como a EUA-A10p já tinha registrado.
