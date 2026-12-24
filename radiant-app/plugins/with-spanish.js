/**
 * Recursos nativos em espanhol: nome sob o ícone e pedido de notificação (ADR 2026-12-23).
 *
 * Só age quando a build liga o espanhol (`EXPO_PUBLIC_ENABLE_SPANISH`, a mesma
 * variável que o `AppConfig` lê). Com a chave desligada a config sai intacta: um
 * `es.lproj` no binário faria o iOS oferecer espanhol e pedir a permissão nele
 * com o app em inglês. O widget também se guia pela presença do `es.lproj`.
 */
function spanishEnabled(env = process.env) {
    // Mesma leitura do `readBooleanFlag` do app: só "true" liga, padrão desligado.
    return String(env.EXPO_PUBLIC_ENABLE_SPANISH ?? '').trim().toLowerCase() === 'true';
}

function withSpanish(config) {
    if (!spanishEnabled()) return config;
    const infoPlist = config.ios?.infoPlist ?? {};
    return {
        ...config,
        locales: { ...config.locales, es: './src/localization/native/es.json' },
        // Roda depois do expo-localization, que grava a lista do app.json.
        ios: { ...config.ios, infoPlist: { ...infoPlist, CFBundleLocalizations: [...(infoPlist.CFBundleLocalizations ?? []), 'es'] } },
    };
}

module.exports = withSpanish;
module.exports.spanishEnabled = spanishEnabled;
