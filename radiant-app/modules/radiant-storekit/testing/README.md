# Arquivos de StoreKit Testing

Locais, escritos à mão, sem sincronia com o App Store Connect. A guarda
`src/features/subscription/storekitTestingConfig.contract.test.ts` amarra os IDs e
os períodos dos dois arquivos a `subscriptionProducts.ts`.

| Arquivo | Loja | Idioma | Preço | Ask to Buy |
| --- | --- | --- | --- | --- |
| `RadiantIlimitado.storekit` | `BRA` | `pt_BR` | R$ 19,90 e R$ 149,90 | ligado |
| `RadiantUnlimited-US.storekit` | `USA` | `en_US` | US$ 6.99 e US$ 49.99 | desligado |

**Preço decidido pelo dono em 2026-12-17 (D6):** US$ 6.99 por mês e US$ 49.99 por ano
(`docs/plans/2026-11-29-lancamento-eua.md`). O preço que vale é o cadastrado no App Store
Connect; este arquivo só o repete para o teste local. O arquivo `.storekit` é JSON e não
aceita comentário, por isso o aviso mora aqui e na guarda.

## Como usar o arquivo dos EUA sem tocar o brasileiro

`radiant-app/ios/` é gerada e ignorada pelo git. O esquema `Radiant` segue
apontando para o arquivo brasileiro. Para a loja dos EUA, crie um segundo esquema
local, que não entra no repositório:

1. Copie `ios/Radiant.xcodeproj/xcshareddata/xcschemes/Radiant.xcscheme` para
   `Radiant-US.xcscheme`, na mesma pasta.
2. No `LaunchAction` da cópia, troque a referência por:

   ```xml
   <StoreKitConfigurationFileReference
      identifier = "../../modules/radiant-storekit/testing/RadiantUnlimited-US.storekit">
   </StoreKitConfigurationFileReference>
   ```

   O caminho é relativo ao `Radiant.xcodeproj`.
3. Compile o Debug com `xcodebuild`, sem `-derivedDataPath`, escolha o esquema
   `Radiant-US` no Xcode e lance com **Product → Perform Action → Run Without
   Building**. Lançado pelo `simctl` ou pelo Maestro, o arquivo não vale
   (`docs/evidence/2026-09-27-ask-to-buy-storekit-testing.md`).

Medido em 2026-12-05 (EUA-A10p): lançar o esquema pelo AppleScript do Xcode
(`debug … with skip building`) abre o app instalado, mas não aplica o arquivo de
StoreKit, nem o brasileiro. A tela de planos com preço em dólar ainda não foi
vista; o caminho que resta é o dos três passos acima, pela janela do Xcode.
