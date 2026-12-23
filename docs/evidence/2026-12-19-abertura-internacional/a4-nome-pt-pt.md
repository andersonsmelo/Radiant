# INT-A4: RadTech Daily em todo português fora do Brasil, versão 1.9.1

Medido em 2026-12-23 na worktree `int-a4-nome-pt-pt-1-9-1-3af05c`, branch
`claude/int-a4-nome-pt-pt-1-9-1-3af05c`, criada a partir da `main` em `1a751fa7`. Testes,
gate e typecheck rodaram no Node v20.20.2. As medidas de Swift e CoreFoundation foram
feitas no macOS 27.4 (`26D5036l`), com `swiftc` deste Mac. Run do Loop:
`run-1798036789773-80133e6f`.

## 1. A decisão que mudou o objetivo

O prompt pedia `RadTech Daily` só em `pt-PT` e "Radiant" em `pt-AO` e `pt-MZ`. A medida da
seção 2 mostrou que o nome sob o ícone não se separa assim. A sessão parou antes de editar
e perguntou ao controlador. O dono escolheu a opção (a), e o controlador repassou a
resposta em 2026-12-23: "RadTech Daily fora do Brasil (Recomendado)". **Só o português do
Brasil fica com "Radiant"**; Portugal, Angola, Moçambique e os outros países de língua
portuguesa mostram `RadTech Daily`. Isso muda a I6 de 2026-12-19 para Angola e
Moçambique; quem registra na ADR é o controlador.

## 2. Como o iOS escolhe o nome sob o ícone

O nome vem do `CFBundleDisplayName` do `InfoPlist.strings` de uma pasta `<idioma>.lproj`.
O Expo gera uma pasta por entrada de `expo.locales` no `app.json`. O sistema escolhe a
pasta pela lista de idiomas do aparelho, com
`Bundle.preferredLocalizations(from:forPreferences:)`, e o `CFBundleDevelopmentRegion` ou
`CFBundleLocalizations` não mudam essa escolha.

Medido com essa função no CoreFoundation do macOS (script
`loc.swift`, reproduzido abaixo):

| Idioma do aparelho | Pastas `pt-BR`, `en-US` (até a 1.9.0) | Com a pasta `pt-PT` (1.9.1) |
| --- | --- | --- |
| `pt-BR` | pt-BR | pt-BR |
| `pt` (sem região) | pt-BR | pt-BR |
| `pt-PT` | pt-BR | **pt-PT** |
| `pt-AO`, `pt-MZ`, `pt-CV`, `pt-GW`, `pt-ST`, `pt-TL`, `pt-MO`, `pt-CH`, `pt-LU`, `pt-GQ` | pt-BR | **pt-PT** |
| `en-GB`, `fr-FR` | en-US | en-US |

Todo português com região fora do Brasil cai em `pt-PT` pelo pai de localidade do CLDR. Por
isso `pt-BR` não muda: o português do Brasil continua casando exatamente com a sua pasta.
Pastas `pt-AO.lproj` e `pt-MZ.lproj` casariam exatas também (medido com `loc2.swift`), mas
o iOS só oferece "Português (Portugal)" e "Português (Brasil)" nos Ajustes. Um iPhone
angolano provavelmente informa `pt-PT`, o que não foi medido. Foi essa dúvida que levou a
pergunta ao dono.

```swift
// loc.swift: swift loc.swift
import Foundation
let avail = ["pt-BR","en-US","pt-PT","Base"]
let availOld = ["pt-BR","en-US","Base"]
for p in ["pt-PT","pt-AO","pt-MZ","pt-BR","pt","pt-CV","pt-GW","pt-ST","pt-TL","pt-MO","pt-CH","pt-LU","pt-GQ","en-GB","fr-FR"] {
  print(p, "com pt-PT:", Bundle.preferredLocalizations(from: avail, forPreferences: [p]),
        "| sem pt-PT:", Bundle.preferredLocalizations(from: availOld, forPreferences: [p]))
}
```

## 3. O que mudou

- **Nome sob o ícone:** `radiant-app/src/localization/native/pt-PT.json` (novo):
  `CFBundleDisplayName` "RadTech Daily", o aviso de notificação com o mesmo texto do pt-BR e
  o nome trocado, e `app_name` do Android. Entra no `app.json` em `expo.locales` e em
  `supportedLocales` do `expo-localization`.
- **Nome nas telas:** `resolveAppName` em `catalog.ts` segue a mesma regra da seção 2: o
  primeiro português ou inglês da lista; português sem região ou do Brasil é "Radiant",
  todo outro é `RadTech Daily`. O `LocalizationProvider` grava o resultado com
  `setDeviceAppName`, como já fazia com `setActiveLocale`. O `copyFor('pt-BR')('appName')`
  devolve esse nome. Assim todo chamador diz o mesmo nome, inclusive os que chamam
  `copyFor` direto, por fora do contexto (assinatura, cartão da assinatura, backup no
  iCloud, decorações).
- **Idioma do texto:** `AppLocale` continua `pt-BR | en-US`, e `resolveLocale` não mudou.
  `pt-PT` lê o catálogo pt-BR, as aulas pt-BR, datas no formato brasileiro e os links legais
  do pt-BR.
- **Widget:** `RadiantWidgets.swift` lia o nome sempre da pasta `pt-BR.lproj`. Agora a
  pasta vem de `widgetPortugueseNameTag` (`WidgetLanguage.swift`), que usa a mesma
  `Bundle.preferredLocalizations` do sistema entre `pt-BR` e `pt-PT`. O texto e o formato
  de data do widget continuam em pt-BR.
- **Versão 1.9.1** nos quatro campos: `app.json` (`expo.version`), `package.json` e as
  duas raízes do `package-lock.json`. `ios.buildNumber` e `android.versionCode` não mudaram.

## 4. Passo vermelho (JS)

As seis asserções novas foram escritas antes do código. A execução vermelha rodou com a
implementação inteira retirada: `catalog.ts`, `localization.tsx` e `app.json` como na `main`,
e sem `native/pt-PT.json`. O comando, em `radiant-app/`:

```bash
npx jest --runInBand src/localization/localization.test.tsx
```

Saída (cortada nos pontos de interesse):

```text
  ✕ aparelho em ["pt-PT"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✕ aparelho em ["pt-AO"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✕ aparelho em ["pt-MZ"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✕ aparelho em ["fr-FR","pt-PT","pt-BR"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✕ quem chama copyFor direto, como a assinatura e o backup, diz o mesmo nome que as telas
  ✕ cada português do app.json tem recurso nativo com o mesmo nome que as telas mostram

    Unable to find an element with text: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
    <Text>
      Oi, eu sou o Pixel. Vamos conhecer o Radiant.
    </Text>

    Expected: "RadTech Daily Ilimitado"
    Received: "Radiant Ilimitado"

    Expected value: "pt-PT"
    Received array: ["pt-BR", "en-US"]

Tests:       6 failed, 44 passed, 50 total
```

Cada falha mostra o defeito que a asserção nomeia: "Radiant" nas telas em `pt-PT`, `pt-AO`
e `pt-MZ`, "Radiant Ilimitado" no caminho direto do `copyFor` e a falta do `pt-PT` no
`app.json`. Os controles de `pt-BR`, `pt` sem região, `pt-Latn-BR` e `en-US` passaram nos dois
lados, como deviam.

Uma primeira versão do código passava o nome por um contexto do React. As asserções de tela
ficaram verdes com ela, mas a revisão dos chamadores achou 37 chamadas diretas de
`copyFor(` fora de `localization/` (`grep -rn "copyFor(" src`, sem testes), e a tela de assinatura é uma delas. Por isso entrou a asserção do
caminho direto, e o nome passou a ser estado do módulo.

## 5. Verde (JS)

O mesmo comando, depois da mudança:

```text
  ✓ aparelho em ["pt-BR"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o Radiant.
  ✓ aparelho em ["pt"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o Radiant.
  ✓ aparelho em ["es-MX","pt-Latn-BR"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o Radiant.
  ✓ aparelho em ["pt-PT"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✓ aparelho em ["pt-AO"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✓ aparelho em ["pt-MZ"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✓ aparelho em ["fr-FR","pt-PT","pt-BR"] vê o nome do app como em: Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.
  ✓ aparelho em ["en-US"] vê o nome do app como em: Hi, I’m Pixel. Let’s get to know RadTech Daily.
  ✓ quem chama copyFor direto, como a assinatura e o backup, diz o mesmo nome que as telas
  ✓ cada português do app.json tem recurso nativo com o mesmo nome que as telas mostram
Tests:       50 passed, 50 total
```

O texto em `pt-PT` continua o do pt-BR ("Oi, eu sou o Pixel. Vamos conhecer o…"); só o nome
mudou. Os testes antigos de `resolveLocale`, que mandam `pt-PT`, `pt-AO` e `pt-MZ` para o
catálogo `pt-BR`, seguem verdes sem edição.

## 6. Widget (Swift, fora do Jest)

O Jest não roda Swift. `WidgetLanguage.swift` foi compilado com `swiftc` junto de um
harness, como na INT-A2. O harness chama `widgetPortugueseNameTag` com sete listas.

```swift
let cases: [([String], String)] = [
  (["pt-BR"], "pt-BR"), (["pt"], "pt-BR"), (["pt-PT"], "pt-PT"), (["pt-AO"], "pt-PT"),
  (["pt-MZ"], "pt-PT"), (["fr-FR", "pt-PT", "pt-BR"], "pt-PT"), (["es-MX", "pt-BR"], "pt-BR"),
]
```

**Vermelho:** a regra antiga é verbatim a tag fixa `"pt-BR"` de `RadiantWidgets.swift`
(`let tag = english ? "en-US" : "pt-BR"`, usada no `path(forResource:)`). Com o corpo da
função trocado por `"pt-BR"`:

```text
FAIL ["pt-PT"] -> pt-BR (esperado pt-PT)
FAIL ["pt-AO"] -> pt-BR (esperado pt-PT)
FAIL ["pt-MZ"] -> pt-BR (esperado pt-PT)
FAIL ["fr-FR", "pt-PT", "pt-BR"] -> pt-BR (esperado pt-PT)
4 falhas
```

**Verde**, com a função nova: `7/7 ok`. O idioma do texto do widget para `["pt-PT"]`
continua `pt` (`widgetLanguage`), ou seja, texto em pt-BR.

O harness mede a função no macOS. `RadiantWidgets.swift` não foi compilado aqui (WidgetKit
e o alvo só existem no build do Xcode).

## 7. Não verificado, e o que ver num aparelho

Nada foi visto num iPhone, e não houve build. Na build da 1.9.1:

1. **Nome sob o ícone:** num iPhone com o idioma "Português (Portugal)", o ícone mostra
   `RadTech Daily`. Com "Português (Brasil)", mostra "Radiant". O resultado da seção 2 é do
   CoreFoundation do macOS; no iOS a regra deveria ser a mesma, mas não foi medida.
2. **Angola e Moçambique:** com "Português (Portugal)" e a região Angola ou Moçambique, o
   ícone e as telas mostram `RadTech Daily`. Falta conferir o `languageTag` que o
   `expo-localization` devolve nesse aparelho: `pt-PT` e `pt-AO` dão o mesmo nome, mas o
   valor real não foi visto.
3. **`Info.plist` gerado:** depois do `expo prebuild`, existe
   uma `pt-PT.lproj/InfoPlist.strings` no projeto do app em `ios/` com o nome, e `CFBundleLocalizations` lista
   `pt-PT`. Não houve prebuild nesta task.
4. **Widget:** em `pt-PT`, os dois widgets mostram `RadTech Daily` e texto em português do
   Brasil.
5. **Telas:** boas-vindas, Home e assinatura ("RadTech Daily Ilimitado") em `pt-PT`.
6. **App Store Connect:** a pasta `pt-PT` faz a loja listar "Português (Portugal)" entre os
   idiomas do app. Isso combina com a ficha da INT-C5. O nome da assinatura na folha de
   compra vem do console, não do código.

## 8. Gate

Em `radiant-app/`, Node v20.20.2, sob `caffeinate -i`, com a carga de 1 minuto em 2,85 no
início:

```bash
EXPO_NO_DOTENV=1 npm run quality
```

Resultado: saída 0.

- Lint: 0 erros e 25 avisos. Nenhum aviso está nos arquivos desta task; os dois de
  `src/localization/` são de `localeLaunchArgument.test.ts`, que já existiam.
- Typecheck (`tsc --noEmit`): ok.
- 18 contratos `node --test`: 247 testes, todos passando.
- Jest `--runInBand`: **305 suítes e 4717 testes, todos passando**. A INT-A3 tinha 4707; a
  diferença são os 10 casos novos de `localization.test.tsx`.
- `visual:qa:strict`: 843 arquivos, 0 regressões.
