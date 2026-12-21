import Foundation

/// O idioma do widget, com a mesma regra de `resolveLocale` (`src/localization/catalog.ts`):
/// o primeiro português ou inglês da lista do aparelho; sem nenhum dos dois, inglês, como o app
/// (decisão do dono de 2026-12-10). Antes caía em "pt", e o widget ficava em português com o app
/// em inglês num aparelho só em `fr-CA` ou `fil-PH` (INT-A2, D1 da INT-A1).
/// Jest não roda Swift: os casos estão no harness da evidência `a2-codigo-1-9-0.md`.
func widgetLanguage(_ preferred: [String]) -> String {
    preferred.lazy
        .compactMap { Locale(identifier: $0).language.languageCode?.identifier }
        .first { $0 == "pt" || $0 == "en" } ?? "en"
}
