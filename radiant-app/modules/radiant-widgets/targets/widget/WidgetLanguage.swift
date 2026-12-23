import Foundation

/// O idioma do widget, com a mesma regra de `resolveLocale` (`src/localization/catalog.ts`):
/// o primeiro português ou inglês da lista do aparelho; sem nenhum dos dois, inglês, como o app
/// (decisão do dono de 2026-12-10). Antes caía em "pt", e o widget ficava em português com o app
/// em inglês num aparelho só em `fr-CA` ou `fil-PH` (INT-A2, D1 da INT-A1).
/// Espanhol só conta com `spanishEnabled`, que vale a presença do `es.lproj` no app (chave ENABLE_SPANISH na build).
/// Jest não roda Swift: os casos estão no harness da evidência `a2-codigo-1-9-0.md`.
func widgetLanguage(_ preferred: [String], spanishEnabled: Bool = false) -> String {
    preferred.lazy
        .compactMap { Locale(identifier: $0).language.languageCode?.identifier }
        .first { $0 == "pt" || $0 == "en" || (spanishEnabled && $0 == "es") } ?? "en"
}

/// A pasta de onde o widget lê o nome do app, entre as duas portuguesas, pela mesma regra com que o
/// iOS escolhe o nome sob o ícone: pt-BR ou `pt` sem região leem "Radiant"; todo outro português lê
/// pt-PT, "RadTech Daily" (decisão do dono em 2026-12-23, INT-A4). O texto do widget segue em pt-BR.
func widgetPortugueseNameTag(_ preferred: [String]) -> String {
    Bundle.preferredLocalizations(from: ["pt-BR", "pt-PT"], forPreferences: preferred).first ?? "pt-BR"
}
