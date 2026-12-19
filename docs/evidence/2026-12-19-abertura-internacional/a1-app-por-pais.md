# INT-A1 — o app fora dos EUA e do Brasil

Medido em 2026-12-19, só lendo o código e rodando sondas fora do repositório.
Base do código: `1a6d1add` (`main`) mais a branch da PR 138, que só muda `docs/`.
Task: [plano de abertura internacional](../../plans/2026-12-19-abertura-internacional.md).

**Resultado:** nenhum defeito do binário impede abrir qualquer um dos doze países.
Há quatro defeitos de acabamento no app e uma pendência fora dele: a política de
privacidade em inglês diz que vale só para usuários nos Estados Unidos.

**Estados:** *funciona* (medido ou lido no código citado), *defeito* (com arquivo e
linha), *não verificado* (o que faltou medir). Caminhos de código são relativos a
`radiant-app/`.

**Como foi medido.** O Hermes é o `hermes-engine` 0.81.5 dos Pods do projeto, o mesmo
número do `react-native` do `package.json`, rodando num simulador com iOS 26.5. A sonda
executa `resolveLocale`, `formatShortDate`, `formatCount` e `monthlyEquivalent`
tirados do fonte, empacotados com esbuild. **Não é o app rodando**: nenhuma tela foi
aberta, em simulador ou aparelho. O roteiro está no [apêndice](#apêndice--roteiro-que-remede).

## 1. Idioma

Código: `resolveLocale` em `src/localization/catalog.ts:85-94`. Olha só o idioma, na
ordem da lista, e ignora a região. A lista vem de `useLocales()` em
`src/app/_layout.tsx:556-560`. As notificações usam o mesmo resolvedor
(`src/features/push/personalized/scheduleReminder.ts:18-19`). O widget tem outro.

| Lista do aparelho | App | Nome escolhido pelo sistema | Widget | Teste do app com esta lista | Estado |
| --- | --- | --- | --- | --- | --- |
| `en-GB` | `en-US` | RadTech Daily | inglês | só em `[fr-CA, en-GB, pt-BR]` | funciona |
| `en-AU` | `en-US` | RadTech Daily | inglês | não | funciona |
| `en-NZ` | `en-US` | RadTech Daily | inglês | não | funciona |
| `en-CA` | `en-US` | RadTech Daily | inglês | não | funciona |
| `fr-CA` | `en-US` | RadTech Daily | **português** | só em `[fr-CA, en-GB, pt-BR]` e `[fr-CA, ja-JP]` | app funciona; widget com **defeito D1** |
| `en-PH` | `en-US` | RadTech Daily | inglês | não | funciona |
| `fil-PH` | `en-US` | RadTech Daily | **português** | não | app funciona; widget com **defeito D1** |
| `en-IE` | `en-US` | RadTech Daily | inglês | não | funciona |
| `en-ZA` | `en-US` | RadTech Daily | inglês | não | funciona |
| `en-IN` | `en-US` | RadTech Daily | inglês | não | funciona |
| `en-NG` | `en-US` | RadTech Daily | inglês | não | funciona |
| `pt-PT` | `pt-BR` | Radiant | português | só em `[pt-PT, en-US]` | funciona |
| `pt-AO` | `pt-BR` | Radiant | português | não | funciona |
| `pt-MZ` | `pt-BR` | Radiant | português | não | funciona |
| `fr-CA, en-CA` | `en-US` | RadTech Daily | inglês | não | funciona |
| `fil-PH, en-PH` | `en-US` | RadTech Daily | inglês | não | funciona |
| `pt-PT, en-GB` | `pt-BR` | **RadTech Daily** | português | não | **defeito D2** |

Testes: `src/localization/localization.test.tsx:23-38`. Nenhuma das 14 listas aparece
sozinha; três (`en-GB`, `fr-CA`, `pt-PT`) aparecem combinadas com outras. O widget não
tem teste que execute a escolha de idioma em Swift.

- **D1 — widget em português num aparelho sem inglês nem português.**
  `modules/radiant-widgets/targets/widget/RadiantWidgets.swift:108` cai em `"pt"`; o app
  cai em `en-US` (`src/localization/catalog.ts:93`, decisão do dono de 2026-12-10). O
  app abre em inglês e o widget mostra "dias seguidos" e "Próxima aula". Afeta
  `fr-CA`, `fil-PH`, `ga-IE`, `hi-IN` e qualquer outra língua sem `en` ou `pt` na
  lista. Com `en-CA` ou `en-PH` em segundo lugar, não acontece.
- **D2 — nome do ícone em inglês com o app em português.** Com `[pt-PT, en-GB]`, a
  escolha de recurso do sistema prefere `en-US` a `pt-BR`, e o `resolveLocale` fica com
  o português. A causa é o app declarar só `pt-BR` e `en-US`
  (`app.json`, `locales` e `supportedLocales`). Medido pela API de `Bundle` num
  pacote-sonda com a mesma declaração; **a tela de início de um aparelho não foi vista**.

Remedir: seções "idioma" e "Sistema" do roteiro, e
`cd radiant-app && EXPO_NO_DOTENV=1 npx jest --runInBand src/localization/localization.test.tsx`.

**Não verificado:** quais listas o iOS monta de fato em cada país; a tela do widget.

## 2. Faixa etária

Código: `modules/radiant-agerange/ios/RadiantAgeRangeModule.swift:28-48` e
`src/features/age-assurance/AgeAssuranceService.ts:21-36`. A única chamada fica em
`src/app/_layout.tsx:169-171`, com `void`: ninguém espera nem lê a resposta.

| Situação | O que o app faz | Como se sabe | Estado |
| --- | --- | --- | --- |
| Região em que a Apple não exige | `notRequired`, nenhuma folha | Swift, linha 32 | funciona (lido) |
| iOS anterior ao 26.2 | `notRequired` | Swift, linha 30 | funciona (lido) |
| Build sem o framework `DeclaredAgeRange` | `notRequired` | Swift, linha 45 | funciona (lido) |
| Sem módulo nativo | `notRequired` | teste "sem módulo nativo" | funciona (testado) |
| A API lança erro | `unavailable`; o app segue | Swift, linha 42; teste "falha do módulo nativo" | funciona (testado no lado JS) |
| A API nunca responde | a promessa fica pendente; o app segue, porque nada a espera | `_layout.tsx:170` | funciona (lido; sem teste) |
| A pessoa recusa ou declara ser menor | a resposta é descartada; nada muda | nenhum leitor do resultado | funciona (lido) |
| A Apple passa a exigir em um dos doze países | a folha da Apple aparece depois da apresentação, no máximo uma vez por abertura; o uso segue igual | Swift, linhas 32-34; serviço, linha 26 | funciona (lido) |

**Nenhum caminho bloqueia ou degrada o uso fora dos EUA.** O app não consulta país: quem
decide é `isEligibleForAgeFeatures`, que segundo a
[documentação da Apple](https://developer.apple.com/documentation/declaredagerange/agerangeservice/iseligibleforagefeatures)
(lida em 2026-12-19) depende da localização e da conta da pessoa.

Remedir: `grep -rn "AgeAssuranceService" radiant-app/src | grep -v test` (uma importação e
uma chamada fora da própria pasta) e
`cd radiant-app && EXPO_NO_DOTENV=1 npx jest --runInBand src/features/age-assurance`.

**Não verificado:** a folha da Apple em aparelho; em quais dos doze países a Apple
responde que a regra vale; se ela repete a folha a cada abertura; se alguma lei local
obriga o app a **agir** sobre a resposta (é da INT-B1).

## 3. Preço e equivalente mensal

- **Preço do plano:** é o `displayPrice` da Apple, sem mexer
  (`src/features/subscription/screens/SubscriptionScreen.tsx:313`, vindo de
  `modules/radiant-storekit/ios/RadiantStoreKitModule.swift:81`).
- **Equivalente mensal do anual:** `monthlyEquivalent`, mesmo arquivo, linhas 40-51.
  Divide por 12 e formata com o idioma **do app** e a moeda da loja.

Preços anuais da tabela do [roteiro](../../store/ROTEIRO_ABERTURA_PAISES.md). Espaço
inquebrável mostrado como espaço comum.

| Moeda | Anual | App em inglês (Hermes) | App em português (Hermes) | Estado |
| --- | --- | --- | --- | --- |
| `GBP` | 22.99 | £1.92 per month | £ 1,92 por mês | funciona |
| `AUD` | 39.99 | A$3.33 per month | AU$ 3,33 por mês | funciona, com a aspereza D3 |
| `NZD` | 39.99 | NZ$3.33 per month | NZ$ 3,33 por mês | funciona, com a aspereza D3 |
| `CAD` | 29.99 | CA$2.50 per month | CA$ 2,50 por mês | funciona, com a aspereza D3 |
| `PHP` | 1490 | ₱124.17 per month | PHP 124,17 por mês | funciona |
| `EUR` | 24.99 | €2.08 per month | € 2,08 por mês | funciona, com a aspereza D3 em Portugal |
| `ZAR` | 499.99 | ZAR 41.67 per month | ZAR 41,67 por mês | funciona, com a aspereza D3 |
| `INR` | 2299 | ₹191.58 per month | ₹ 191,58 por mês | funciona |
| `NGN` | 39900 | NGN 3,325.00 per month | NGN 3.325,00 por mês | funciona, com a aspereza D3 |
| `USD` | 22.99 | $1.92 per month | US$ 1,92 por mês | funciona (Angola e Moçambique cobram em dólar) |
| `USD` | 49.99 | $4.17 per month | US$ 4,17 por mês | funciona |

**Hermes e Node:** todas as linhas acima foram medidas nos **dois**, com resultado igual
em todas. Nenhuma moeda ficou só no Node. Repetir a sonda do Hermes com o aparelho em
cada uma das outras 13 listas da seção 1 não mudou nenhuma linha.

- **D3 — o equivalente pode não usar o símbolo local.**
  `src/features/subscription/screens/SubscriptionScreen.tsx:45` passa `en-US` ou `pt-BR`
  ao `Intl`, e não a região. O sistema escreve `$22.99` em `en-AU`, `en-NZ` e `en-CA`,
  `R 22,99` em `en-ZA`, `₦22.99` em `en-NG` e `22,99 €` em `pt-PT` (medido com
  `FormatStyle` no mesmo simulador). Se a Apple formatar o preço assim, o cartão mostra
  `$39.99` e, embaixo, `A$3.33 per month`. O valor e a moeda estão certos.

O arredondamento faz doze vezes o equivalente passar do anual em alguns casos
(£1.92 × 12 = £23.04). Já é assim nos EUA; a cobrança usa o preço da Apple.

Remedir: seções "anual" do roteiro. Guardas de valor ausente ou inválido:
`src/features/subscription/screens/SubscriptionScreen.flow.test.tsx:375-390`. O `EUR` só
aparece nos testes de troca de loja; `GBP`, `AUD`, `NZD`, `CAD`, `PHP`, `ZAR`, `INR` e
`NGN` não têm teste.

**Não verificado:** o `displayPrice` que a Apple devolve em cada loja; a tela com esses
preços, inclusive se `NGN 3,325.00 per month` quebra linha no cartão.

## 4. Links legais

Código: `src/config/legal.ts:3-19`. O idioma do **app** escolhe a página, não o país.

| Idioma do app | Privacidade | Suporte | Termos | Estado |
| --- | --- | --- | --- | --- |
| `en-US` (10 países de língua inglesa) | `saudediagnostica.com/radtech-daily/en/privacy/` | `…/radtech-daily/en/support/` | contrato padrão da Apple | link funciona; texto com **pendência L1** |
| `pt-BR` (Portugal, Angola, Moçambique) | `saudediagnostica.com/radiant/privacidade/` | `…/radiant/suporte/` | contrato padrão da Apple | link funciona; texto com **L2** e **L3** |

As cinco URLs responderam 200 em 2026-12-19. As duas páginas em inglês e a privacidade em
português no ar têm o mesmo SHA-256 do repositório. O suporte em português **não** (L3).
A conta de países é pelo idioma principal; quem muda o idioma do aparelho muda a página.

**O que é específico dos EUA** em `docs/legal/eua/publicacao/privacy-policy-en-US.md`:

- **L1 — linha 18: "This Policy applies to users in the United States."** É a única
  frase que exclui o leitor dos outros países. Quem abre a política no Reino Unido ou
  no Canadá lê que ela não vale para ele.
- Linhas 75-79: CalOPPA, "Do Not Track", CCPA/CPRA e Texas TDPSA, e direitos descritos
  por "state of residence".
- Linha 83: título com COPPA e "State Age Laws". Linha 87: Texas como exemplo da faixa
  etária; a regra é escrita de forma geral ("where the law requires").
- Linha 101: "outside your state or country".

Não há base legal, autoridade de controle nem nada de UK GDPR, GDPR, PIPEDA ou
equivalente. Se falta, é da INT-B1. O suporte em inglês não cita lei nem país.

**O que é específico do Brasil** em `docs/legal/politica-de-privacidade.md`:

- **L2 — LGPD** nas linhas 28 (controlador), 154 (base legal, art. 7º) e 188 (direitos);
  linha 214: transferência para "fora do Brasil". Nada nela diz que a política vale só
  no Brasil. A faixa etária da Apple não é citada.
- **L3 — o suporte em português no ar é uma versão antiga.** A página diz "29 de julho de
  2026"; `docs/legal/pagina-de-suporte.html:46` diz 19 de outubro. Falta no ar a pergunta
  sobre troca de celular e a resposta corrigida sobre reinício. As duas versões dizem
  que o progresso não é sincronizado e não citam o Backup no iCloud do app, que a
  política de privacidade descreve. Vale também para o Brasil, hoje.

Remedir:

```bash
grep -nE "United States|CalOPPA|CCPA|COPPA|Texas|state" docs/legal/eua/publicacao/privacy-policy-en-US.md
grep -nE "LGPD|fora do Brasil" docs/legal/politica-de-privacidade.md
curl -s https://saudediagnostica.com/radiant/suporte/ | diff docs/legal/pagina-de-suporte.html -
cd radiant-app && EXPO_NO_DOTENV=1 npx jest --runInBand src/config/legal.test.ts
```

## 5. Textos que citam país, moeda, lei ou unidade

| Onde | Resultado | Estado |
| --- | --- | --- |
| Interface (`src/localization/*Copy.ts`), `en-US` e `pt-BR` | nenhuma citação de país, moeda, lei ou unidade dos EUA ou do Brasil. A busca só acha `feet` em `diagramCopy.ts:30` e `:44`, que são pés do corpo | funciona |
| Notificações (`src/localization/pushCopy.ts`) | nenhuma citação | funciona |
| Nome e textos nativos (`src/localization/native/*.json`) | nenhuma citação | funciona |
| Widget (`RadiantWidgets.swift:120-133`) | nenhuma citação | funciona |
| Aulas em inglês (fora do pedido, conferido de passagem) | o ACR é citado em `rtg-2026-m09.ts:44`, `421`, `497` e `609`, e a FDA em `rtg-2026-s-us.ts:816`, como fonte técnica; medidas em unidades do SI | funciona |

Vocabulário americano existe ("radiologic technologist" em `firstRunCopy.ts:21`,
"Canceled" em `subscriptionCopy.ts:93`), mas não é citação de país: é da INT-C1. A
diferença entre português do Brasil e de Portugal também.

Remedir (a busca por `R$` é separada porque o cifrão não é palavra):

```bash
cd radiant-app
grep -nwE 'Brasil|brasileir[oa]s?|Brazil|Brazilian|EUA|Estados Unidos|United States|American|Texas|CNEN|ANVISA|LGPD|SUS|COPPA|FDA|ARRT|ASRT|dollars?|reais|USD|BRL|inch|inches|feet|pounds?|Fahrenheit|miles?' src/localization/*Copy.ts src/localization/native/*.json modules/radiant-widgets/targets/widget/RadiantWidgets.swift
grep -nF 'R$' src/localization/*Copy.ts
```

A busca é por lista de termos: um termo fora da lista passaria.

## 6. Datas, números e semana

O app formata pelo idioma **do app**, nunca pela região do aparelho. Medido no Hermes para
5 de janeiro de 2027, 15h07:

| Item | App em inglês | App em português | Estado |
| --- | --- | --- | --- |
| Data curta (`catalog.ts:104-108`) | `01/05/2027` | `05/01/2027` | **defeito D4** em inglês; português funciona |
| Hora (`JourneyTrail.tsx:888`, `ICloudBackupCard.tsx:64`) | `3:07 PM` | `15:07` | funciona, com aspereza: Reino Unido, Irlanda, África do Sul e Nigéria usam 24 h no sistema |
| Número (`formats.ts:10-12`) | `1,234,567` | `1234567` | funciona |
| Semana do perfil (`StreakWeek.tsx:39-40`) | começa na segunda, fixo | começa na segunda, fixo | funciona, com aspereza onde o sistema começa no domingo |
| Semana da liga (`leagueWeek.ts:14-18`) | segunda, 00:00 UTC | segunda, 00:00 UTC | funciona: a regra é do placar, e a tela mostra o tempo que falta |
| Decimal da bancada (`BenchControlRow.tsx:30`, `labModels.ts:19`) | ponto | vírgula | funciona |

- **D4 — data ambígua fora dos EUA.** `src/localization/catalog.ts:107` usa `en-US` com
  dia e mês em dois dígitos. `01/05/2027` é 5 de janeiro no app e 1º de maio para quem
  lê no Reino Unido, Austrália, Nova Zelândia, Irlanda, Índia ou Nigéria. Aparece na
  **renovação, no fim e na expiração da assinatura** (`SubscriptionScreen.tsx:244` e
  `:291`, `SubscriptionCard.tsx:29`), na revisão agendada (`JourneyTrail.tsx:887`) e no
  último backup (`ICloudBackupCard.tsx:64`). O formato do sistema nas Filipinas é o
  mesmo do app; no Canadá e na África do Sul, o sistema começa pelo ano.

Primeiro dia da semana do sistema, no mesmo simulador: **segunda** em `en-GB`, `en-AU`,
`en-NZ`, `en-IE`, `en-NG` e `pt-AO`; **domingo** em `en-CA`, `fr-CA`, `en-PH`, `fil-PH`,
`en-ZA`, `en-IN`, `pt-PT` e `pt-MZ`. O Brasil e os EUA também são domingo, e o app já
mostra segunda neles.

**Só no Node × Hermes:** a hora em inglês sai `03:07 PM` no Node e `3:07 PM` no Hermes.
`Intl.PluralRules` não existe no Hermes; `formats.ts:4-8` já tem a reserva.

A tela inicial antiga fixa `pt-BR` na data
(`src/features/home/services/createLocalHomeDashboardService.ts:12`), mas não é
alcançável: `ENABLE_LEARNING_ROAD` está ligada em produção (`eas.json:83`).

**Não verificado:** a hora com o ajuste "24 horas" do aparelho ligado; as telas.

## Lista final

### Impede abrir

**No app: nada, em nenhum dos doze países.** A abertura não pede versão nova por causa
do código (decisão I7 do plano).

**Fora do app, resolver antes de abrir país de língua inglesa:**

1. **L1** — a política em inglês exclui quem não está nos EUA. Corrige-se na página, sem
   build. É recomendação desta task pela contradição do texto; **se a lei de cada país
   exige mais, quem diz é a INT-B1.**

### Só aspereza

Em ordem de valor para uma próxima versão:

1. **D4** — data ambígua, inclusive a de renovação da assinatura. É a mais séria, porque
   a pessoa pode entender outro mês.
2. **D1** — widget em português com o app em inglês.
3. **L3** — suporte em português desatualizado no ar. Só publicação, sem versão.
4. **L2** — política em português só com a LGPD, para Portugal, Angola e Moçambique. A
   INT-B1 pode promover a impeditivo em Portugal.
5. **D2** — nome do ícone em inglês para `[pt-PT, en-GB]`.
6. **D3** — símbolo da moeda no equivalente mensal.
7. Hora em 12 h e semana começando na segunda.
8. Falta de teste do resolvedor para as 14 listas, e de formatação para oito moedas.

### Por país

| País | Impede no app | Asperezas que aparecem |
| --- | --- | --- |
| Nova Zelândia, Austrália | nada | D4, D3 |
| Canadá | nada | D4, D3; D1 com aparelho só em francês |
| Filipinas | nada | D1 com aparelho só em filipino |
| Reino Unido | nada | D4, hora em 12 h |
| Irlanda | nada | D4, hora em 12 h; D1 com aparelho só em irlandês |
| Portugal | nada | D2, D3, L2, L3 |
| África do Sul | nada | D4, D3, hora em 12 h; D1 com aparelho só em outra língua |
| Índia | nada | D4; D1 com aparelho só em outra língua |
| Nigéria | nada | D4, D3, hora em 12 h; D1 com aparelho só em outra língua |
| Angola, Moçambique | nada | L2, L3 |

## Apêndice — roteiro que remede

Salve como `medir.sh` fora do repositório e rode na raiz dele, no Node 20. O primeiro
argumento é a pasta `radiant-app` que tem `ios/Pods` (o checkout principal); o segundo,
uma pasta temporária. Pede Xcode com o simulador do iOS 26.5. Cria e apaga um simulador
próprio e não compila o app. O `~` na saída é um espaço inquebrável.

```bash
#!/bin/bash
# uso, na raiz do repositório: bash medir.sh <pasta com ios/Pods/hermes-engine> <pasta temporária>
set -eu
APP="$PWD/radiant-app"; HERMES="$1/ios/Pods/hermes-engine/destroot"; T="$2"; mkdir -p "$T"
FW="$HERMES/Library/Frameworks/universal/hermes.xcframework/ios-arm64_x86_64-simulator"
# 1. A função da tela, copiada do fonte sem mudança, e o resolvedor e os formatadores do catálogo.
{ echo "import { copyFor, type AppLocale } from '$APP/src/localization/catalog'; type StoreProduct = any;"
  echo "export { monthlyEquivalent };"
  sed -n '/^function monthlyEquivalent(/,/^}/p' "$APP/src/features/subscription/screens/SubscriptionScreen.tsx"; } > "$T/equiv.ts"
cat > "$T/entry.ts" <<EOF
import { monthlyEquivalent } from './equiv';
import { resolveLocale, formatShortDate } from '$APP/src/localization/catalog';
import { formatCount } from '$APP/src/localization/formats';
const out: string[] = [];
const show = (s: any) => String(s).replace(/[\u00a0\u202f]/g, '~');
for (const tag of 'en-GB en-AU en-NZ en-CA fr-CA en-PH fil-PH en-IE en-ZA en-IN en-NG pt-PT pt-AO pt-MZ'.split(' '))
  out.push('idioma ' + tag + ' -> ' + resolveLocale([{ languageTag: tag }]));
const prices: [string, number][] = [['GBP',22.99],['AUD',39.99],['NZD',39.99],['CAD',29.99],['PHP',1490],['EUR',24.99],['ZAR',499.99],['INR',2299],['NGN',39900],['USD',22.99],['USD',49.99],['BRL',149.9]];
for (const [currencyCode, price] of prices) for (const l of ['en-US', 'pt-BR'] as const)
  out.push('anual ' + currencyCode + ' ' + price + ' ' + l + ' -> ' + show(monthlyEquivalent({ period: 'annual', price, currencyCode }, l)));
const d = new Date(2027, 0, 5, 15, 7);
for (const l of ['en-US', 'pt-BR'] as const)
  out.push('data ' + l + ' -> ' + formatShortDate(d.toISOString(), l) + ' | ' + show(new Intl.DateTimeFormat(l, { hour: '2-digit', minute: '2-digit' }).format(d)) + ' | ' + formatCount(1234567, l) + ' | ' + new Intl.NumberFormat(l).format(1234567));
out.push('PluralRules ' + typeof Intl.PluralRules);
(globalThis as any).__out = out.join('\n');
EOF
"$APP/node_modules/.bin/esbuild" "$T/entry.ts" --bundle --target=es2016 --format=iife --footer:js='globalThis.__out' --outfile="$T/probe.js" --log-level=error
# 2. Hospedeiro mínimo do Hermes do app, para o simulador.
cat > "$T/host.mm" <<'EOF'
#import <Foundation/Foundation.h>
#include <hermes/hermes.h>
#include <jsi/jsi.h>
int main(int, char **argv) { @autoreleasepool {
  NSString *src = [NSString stringWithContentsOfFile:@(argv[1]) encoding:NSUTF8StringEncoding error:nil];
  auto rt = facebook::hermes::makeHermesRuntime();
  auto v = rt->evaluateJavaScript(std::make_shared<facebook::jsi::StringBuffer>(std::string(src.UTF8String)), "probe.js");
  printf("%s\n", v.toString(*rt).utf8(*rt).c_str());
} return 0; }
EOF
# 3. Nome do app escolhido pelo sistema e idioma do widget (RadiantWidgets.swift:106-108).
A="$T/Sonda.app"; mkdir -p "$A/en-US.lproj" "$A/pt-BR.lproj"
echo 'CFBundleDisplayName = "RadTech Daily";' > "$A/en-US.lproj/InfoPlist.strings"
echo 'CFBundleDisplayName = "Radiant";' > "$A/pt-BR.lproj/InfoPlist.strings"
echo '{"CFBundleIdentifier":"sonda.inta1","CFBundleExecutable":"sys","CFBundlePackageType":"APPL","CFBundleDevelopmentRegion":"en","CFBundleDisplayName":"Radiant","CFBundleLocalizations":["pt-BR","en-US"]}' > "$A/Info.plist"
plutil -convert xml1 "$A/Info.plist"
cat > "$T/sys.swift" <<'EOF'
import Foundation
let language = Locale.preferredLanguages.lazy
    .compactMap { Locale(identifier: $0).language.languageCode?.identifier }
    .first { $0 == "pt" || $0 == "en" } ?? "pt"
let nome = Bundle.main.localizedInfoDictionary?["CFBundleDisplayName"] as? String ?? "?"
let df = DateFormatter(); df.dateStyle = .short; df.timeStyle = .short
let d = Calendar(identifier: .gregorian).date(from: DateComponents(year: 2027, month: 1, day: 5, hour: 15, minute: 7))!
let moeda = Decimal(string: "22.99")!.formatted(.currency(code: Locale.current.currency?.identifier ?? "USD"))
print("sistema \(Locale.preferredLanguages.joined(separator: "+")) -> nome \(nome) | widget \(language) | 1o dia \(Calendar.current.firstWeekday) | \(df.string(from: d)) | \(moeda)")
EOF
xcrun -sdk iphonesimulator clang++ -std=c++20 -fobjc-arc -arch arm64 -mios-simulator-version-min=15.1 -I "$HERMES/include" -F "$FW" -framework hermes -framework Foundation -Wl,-rpath,"$FW" "$T/host.mm" -o "$T/host"
xcrun -sdk iphonesimulator swiftc -target arm64-apple-ios17.0-simulator "$T/sys.swift" -o "$A/sys"
codesign -f -s - "$T/host" "$A" 2>/dev/null
# 4. Simulador próprio, criado e apagado aqui; não precisa ligar.
U=$(xcrun simctl create INT-A1-sonda com.apple.CoreSimulator.SimDeviceType.iPhone-17 com.apple.CoreSimulator.SimRuntime.iOS-26-5)
trap 'xcrun simctl delete "$U"' EXIT
echo "== Node $(node --version)"; node -e '(0,eval)(require("fs").readFileSync(process.argv[1],"utf8"));console.log(__out)' "$T/probe.js" | tee "$T/node.txt"
echo "== Hermes, iOS 26.5 (simulador)"; xcrun simctl spawn -s "$U" "$T/host" "$T/probe.js" -AppleLanguages '(en-GB)' -AppleLocale en_GB 2>/dev/null | tee "$T/hermes.txt"
echo "== Diferença Node x Hermes"; diff "$T/node.txt" "$T/hermes.txt" || true
echo "== Sistema"
for l in en-GB en-AU en-NZ en-CA fr-CA en-PH fil-PH en-IE en-ZA en-IN en-NG pt-PT pt-AO pt-MZ en-US pt-BR; do
  xcrun simctl spawn -s "$U" "$A/sys" -AppleLanguages "(\"$l\")" -AppleLocale "${l/-/_}" 2>/dev/null; done
for par in fr-CA,en-CA fil-PH,en-PH pt-PT,en-GB; do
  xcrun simctl spawn -s "$U" "$A/sys" -AppleLanguages "(\"${par%,*}\",\"${par#*,}\")" -AppleLocale "$(echo "${par%,*}" | tr - _)" 2>/dev/null; done
```
