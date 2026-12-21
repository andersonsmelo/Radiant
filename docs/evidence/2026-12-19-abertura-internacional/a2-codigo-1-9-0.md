# INT-A2 — código da 1.9.0

Medido em 2026-12-21, na worktree `int-a2-codigo-1-9-0-00233d` (branch
`claude/int-a2-codigo-1-9-0-00233d`, a partir da `main` em `a570f390`). Testes e gate no
Node v20.20.2. Nada foi visto em simulador nem em aparelho.

## 1. Data sem ambiguidade em inglês (D4 da INT-A1)

**Mudança:** `formatShortDate` (`radiant-app/src/localization/catalog.ts`) passa a usar
`{ day: 'numeric', month: 'short', year: 'numeric' }` em `en-US`. Para 5 de janeiro de
2027 sai `Jan 5, 2027`, e não mais `01/05/2027`. O `pt-BR` continua com dia e mês em dois
dígitos (`05/01/2027`).

**Chamadores enumerados** (`grep -rn formatShortDate radiant-app`, fora de `node_modules`):

| Chamador | Uso | Depende do formato antigo? |
| --- | --- | --- |
| `src/features/subscription/screens/SubscriptionScreen.tsx:244` | renovação e fim da assinatura | não: a data entra no `{date}` da frase |
| `src/features/subscription/screens/SubscriptionScreen.tsx:291` | assinatura expirada | não |
| `src/features/subscription/components/SubscriptionCard.tsx:29` | cartão da assinatura nos ajustes | não |
| `src/features/journey/components/JourneyTrail.tsx:887` | revisão agendada na trilha | não. `trailTextPresentation.ts:37` só insere quebra depois de `/`; em inglês a data quebra nos espaços |
| `src/features/progress-sync/components/ICloudBackupCard.tsx:64` | último backup | não |
| `src/localization/localization.test.tsx` | teste do formato | sim: a linha do `en-US` foi trocada para `Jan 13, 2026` |

Os outros testes que mostram data (`SubscriptionCard.test.tsx`, `JourneyTrail.test.tsx`,
`JourneyHomeScreen.flow.test.tsx`, `trailTextPresentation.test.ts`) estão todos em
`pt-BR`, que não muda. Não há snapshot (`.snap`) com data nem contrato de tamanho que cite
o formato. Comprimento: `Jan 5, 2027` tem 11 caracteres e `01/05/2027` tinha 10; o maior
caso, `Sep 30, 2027`, tem 12.

**Vermelho, antes do conserto** (teste novo no `localization.test.tsx`, Node v20.20.2,
`EXPO_NO_DOTENV=1 npx jest --runInBand src/localization/localization.test.tsx`):

```text
  ✕ formata a mesma data nos dois idiomas e preserva a ordem brasileira (28 ms)
  ✕ em inglês, a data escreve o mês: 5 de janeiro não se lê como 1º de maio
  ● em inglês, a data escreve o mês: 5 de janeiro não se lê como 1º de maio

    expect(received).toBe(expected) // Object.is equality

    Expected: "Jan 5, 2027"
    Received: "01/05/2027"

      93 | test('em inglês, a data escreve o mês: 5 de janeiro não se lê como 1º de maio', () => {
      94 |     const fifthOfJanuary = new Date(2027, 0, 5, 15, 7).toISOString();
    > 95 |     expect(formatShortDate(fifthOfJanuary, 'en-US')).toBe('Jan 5, 2027');
Test Suites: 1 failed, 1 total
Tests:       2 failed, 38 passed, 40 total
```

O valor recebido é o defeito D4 literal: 5 de janeiro escrito `01/05/2027`.

**Verde, depois:** `Tests: 40 passed, 40 total`.

**Não verificado:** a saída no Hermes do aparelho. A INT-A1 mediu que Node e Hermes
divergem na hora (`03:07 PM` × `3:07 PM`); para o mês abreviado não houve sonda no Hermes.

## 2. Widget no idioma do app (D1 da INT-A1)

**Como o app publica o retrato:** `src/features/widgets/WidgetBridge.ts` grava em
`radiant.widget.snapshot` só números e a próxima aula (`widgetSnapshot.ts`); o idioma não
vai no retrato. O widget escolhe o idioma sozinho, em `WidgetCopy.current`, lendo
`Locale.preferredLanguages`, a mesma lista que o `useLocales()` do app lê. A regra era a do
`resolveLocale` com uma diferença: sem `pt` nem `en` na lista, o widget caía em `"pt"`
(`RadiantWidgets.swift:108`) e o app em `en-US` (`catalog.ts:93`).

**Conserto escolhido, o menor:** a escolha de idioma saiu, verbatim, para a função pura
`widgetLanguage(_:)` em `modules/radiant-widgets/targets/widget/WidgetLanguage.swift`, e
depois o padrão passou de `"pt"` para `"en"`. Pôr o idioma no retrato não bastaria: o
widget da galeria e o de antes da primeira abertura não têm retrato, e continuariam em
português. O alvo do widget é uma pasta sincronizada (`PBXFileSystemSynchronizedRootGroup`
em `@bacons/apple-targets/build/with-xcode-changes.js:344`), então o arquivo novo entra no
alvo sem mexer na configuração.

**Teste:** o Jest não roda Swift e o CI é Ubuntu (`.github/workflows/radiant-app-quality.yml`),
então o teste é um harness compilado com `swiftc` no macOS, sobre o arquivo real do widget,
com os casos do teste do `resolveLocale` mais os da INT-A1. Fica fora do gate.

```swift
// main.swift — mesmos casos de src/localization/localization.test.tsx
import Foundation
let casos: [([String], String)] = [
    (["pt-BR"], "pt"), (["en-US"], "en"), (["pt-BR", "en-US"], "pt"), (["en-US", "pt-BR"], "en"),
    (["es-MX"], "en"), ([], "en"), (["fr-CA", "en-GB", "pt-BR"], "en"), (["pt-PT", "en-US"], "pt"),
    (["es-MX", "pt-Latn-BR"], "pt"), (["en"], "en"), (["fr-CA", "ja-JP"], "en"),
    (["en-GB"], "en"), (["en-AU"], "en"), (["en-NZ"], "en"), (["en-CA"], "en"), (["fr-CA"], "en"),
    (["en-PH"], "en"), (["fil-PH"], "en"), (["en-IE"], "en"), (["en-ZA"], "en"), (["en-IN"], "en"),
    (["en-NG"], "en"), (["pt-PT"], "pt"), (["pt-AO"], "pt"), (["pt-MZ"], "pt"),
    (["fr-CA", "en-CA"], "en"), (["fil-PH", "en-PH"], "en"), (["ga-IE"], "en"), (["hi-IN"], "en"),
]
var falhas = 0
for (lista, esperado) in casos {
    let obtido = widgetLanguage(lista)
    if obtido != esperado { falhas += 1; print("FALHA \(lista) -> \(obtido), esperado \(esperado) (app)") }
}
print("\(casos.count - falhas) de \(casos.count) casos iguais ao app")
if falhas > 0 { exit(1) }
```

```zsh
# run.sh <raiz radiant-app>
W="$1/modules/radiant-widgets/targets/widget"
xcrun swiftc -target arm64-apple-macos13.0 "$W/WidgetLanguage.swift" main.swift -o harness && ./harness
echo "saída: $?"
xcrun -sdk iphonesimulator swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator "$W"/*.swift && echo "typecheck ok"
```

**Vermelho, com a função extraída ainda caindo em `"pt"`:**

```text
FALHA ["es-MX"] -> pt, esperado en (app)
FALHA [] -> pt, esperado en (app)
FALHA ["fr-CA", "ja-JP"] -> pt, esperado en (app)
FALHA ["fr-CA"] -> pt, esperado en (app)
FALHA ["fil-PH"] -> pt, esperado en (app)
FALHA ["ga-IE"] -> pt, esperado en (app)
FALHA ["hi-IN"] -> pt, esperado en (app)
22 de 29 casos iguais ao app
saída: 1
== typecheck do alvo do widget (iOS 17, simulador)
typecheck ok
```

`["fr-CA"] -> pt` e `["fil-PH"] -> pt` são o D1 da INT-A1, linha por linha. As listas com
inglês ou português continuam iguais ao app.

**Verde, com `"en"`:**

```text
29 de 29 casos iguais ao app
saída: 0
== typecheck do alvo do widget (iOS 17, simulador)
typecheck ok
```

O typecheck é dos dois arquivos Swift do alvo juntos, para iOS 17 no simulador.

**Não verificado:** o widget na tela de início, num simulador ou aparelho com a lista só em
`fr-CA` ou `fil-PH`; a build do Xcode com o arquivo novo no alvo (não houve `prebuild`
nem build, por regra da task).

## 3. Quatro frases da interface (I3)

`grep -rniE 'tecn[óo]log|technologist'` em `radiant-app/src`, `modules`, `plugins`,
`components` e `app.json`, fora dos lotes gerados, achou só estas quatro frases visíveis.
O resto são identificadores (`castRoleTechnologist`, `audience: 'radiology-technologist'`,
o nome de uma branch numa URL de prévia editorial) e títulos de aula vindos dos lotes
(`LocalizedCurriculumCatalog.test.ts:145`, `.maestro/eua-a9/progresso-*.yaml:30`), que são
da INT-C2 e da INT-A3.

| Chave | Antes | Depois |
| --- | --- | --- |
| `castRoleTechnologist` pt-BR | tecnólogo do plantão | profissional de imagem do plantão |
| `castRoleTechnologist` en-US | technologist on shift | imaging professional on shift |
| `welcomeMessage` pt-BR | Aqui você treina o dia a dia do tecnólogo em radiologia: aulas curtas, … | Aqui você treina o dia a dia dos profissionais de bioimagem e imagem diagnóstica: aulas curtas, … |
| `welcomeMessage` en-US | Practice the everyday work of a radiologic technologist with short lessons, … | Practice the everyday work of a diagnostic imaging professional with short lessons, … |

Testes que citavam o texto antigo, atualizados: `localization.test.tsx`,
`WelcomeFlowReentry.test.tsx`, `WelcomeFlowScreen.flow.test.tsx` (inclusive os testes de
fonte grande e de quebra de linha da boas-vindas), `castRegistry.test.ts`,
`CastAvatar.test.tsx` e `castStandard.test.tsx`. Nenhum contrato de estilo ou de tamanho
reprovou (seção 5), e nenhuma baseline mudou.

**pt-BR idêntico fora das quatro frases:** nos arquivos de texto do app só mudaram as duas
linhas em português acima (`git diff -U0 radiant-app/src/localization/*Copy.ts`), os
`native/*.json` não mudaram, e o ramo `pt-BR` de `formatShortDate` usa as mesmas opções de
antes (`05/01/2027` no teste novo).

## 4. Resolvedor de idioma para as catorze listas da INT-A1

Catorze casos novos em `localization.test.tsx` (`aparelho só em <lista> abre o app em …`).
**Passaram de primeira**, na mesma execução da seção 1, antes de qualquer conserto:

```text
  ✓ aparelho só em en-GB abre o app em en-US
  ✓ aparelho só em en-AU abre o app em en-US
  ✓ aparelho só em en-NZ abre o app em en-US
  ✓ aparelho só em en-CA abre o app em en-US
  ✓ aparelho só em fr-CA abre o app em en-US
  ✓ aparelho só em en-PH abre o app em en-US
  ✓ aparelho só em fil-PH abre o app em en-US
  ✓ aparelho só em en-IE abre o app em en-US
  ✓ aparelho só em en-ZA abre o app em en-US
  ✓ aparelho só em en-IN abre o app em en-US
  ✓ aparelho só em en-NG abre o app em en-US
  ✓ aparelho só em pt-PT abre o app em pt-BR
  ✓ aparelho só em pt-AO abre o app em pt-BR
  ✓ aparelho só em pt-MZ abre o app em pt-BR
```

## 5. Gate

`cd radiant-app && EXPO_NO_DOTENV=1 npm run quality`, Node v20.20.2, depois de todas as
edições de código, na worktree com só os arquivos desta task alterados:

```text
✖ 25 problems (0 errors, 25 warnings)
Test Suites: 305 passed, 305 total
Tests:       4707 passed, 4707 total
Found 3 issues: 0 regressions, 0 baselined, 3 scoped exceptions.
✅ Visual QA passed without unapproved regressions.
EXIT 0
```

Os 25 avisos de lint são de arquivos que esta task não toca. Os 15 contratos do `quality`
(estilo de texto, literais de estilo, Maestro, contraste e os demais) passaram sem mudança de
baseline.

## 6. Run do Loop

`run-1797864138976-86ab1ae3`, aberto por `scripts/loop/abrir.mjs` com os 13 arquivos desta
task, validado e fechado por `scripts/loop/fechar.mjs` depois desta evidência escrita.
