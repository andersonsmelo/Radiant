import {
    normalizeUrl,
    readBooleanFlag,
    resolveEnvironment,
} from './config/contracts';

const environment = resolveEnvironment(process.env.EXPO_PUBLIC_APP_ENV);

export const AppConfig = {
    // metadata
    VERSION: process.env.EXPO_PUBLIC_APP_VERSION ?? '1.0.0',
    APP_ENV: environment,
    IS_DEV: __DEV__,
    IS_BETA: environment !== 'production',

    // remote integration
    API_BASE_URL: normalizeUrl(process.env.EXPO_PUBLIC_API_BASE_URL),
    ENABLE_REMOTE_SYNC: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_REMOTE_SYNC, false),
    ENABLE_REMOTE_CONTENT_CATALOG: readBooleanFlag(
        process.env.EXPO_PUBLIC_ENABLE_REMOTE_CONTENT_CATALOG,
        false
    ),
    SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN?.trim() ?? '',
    ENABLE_CRASH_REPORTING: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_CRASH_REPORTING, false),

    // Convites de assinatura da F8 (ADR 2026-11-15). Desligados por padrão:
    // ligar é decisão do dono, por build ou OTA. Desligados, o app é o da `main`.
    ENABLE_CONVERSION_PROMPTS: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_CONVERSION_PROMPTS, false),

    // release controls
    SHOW_DEV_TOOLS: __DEV__ || readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_DEV_TOOLS, false),
    ENABLE_TELEMETRY_DEBUG_SCREEN:
        __DEV__ || readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_TELEMETRY_DEBUG_SCREEN, false),
    // A Learning Road é a home oficial (ADR 2026-07-27). O default acompanha a
    // produção de propósito: quando ele divergia, o E2E validava uma tela que o
    // build distribuído não renderizava. A flag permanece como kill switch.
    ENABLE_LEARNING_ROAD: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_LEARNING_ROAD, true),

    // Kill switch do pedido de avaliação: desligável por build ou OTA, como o
    // ENABLE_LEARNING_ROAD. Os antigos ENABLE_GAMIFICATION, ENABLE_ONBOARDING e
    // ENABLE_HEURISTICS eram constantes fixas que ninguém lia e saíram
    // (ADR 2026-09-23, decisões do dono).
    ENABLE_REVIEW: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_REVIEW, true),

    // F6 da 1.6 (ADR 2026-11-15): lembrete com o contexto do aluno e decorações
    // do perfil. Desligadas, o app é o da 1.5.0; só o dono as liga.
    ENABLE_PERSONALIZED_NOTIFICATIONS: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_PERSONALIZED_NOTIFICATIONS, false),
    ENABLE_DECORATIONS: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_DECORATIONS, false),

    // Liga semanal no Game Center (ADR 2026-11-13). Desligada por padrão até o
    // dono criar o placar `radiant.liga.semanal.xp` no App Store Connect
    // (runbook 2026-11-13). Lida em build: o plugin `with-game-center` usa a
    // mesma variável para pôr a permissão do Game Center no binário.
    ENABLE_LEAGUE: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_LEAGUE, false),

    // F3 da 1.6: retorno rico da aula (sons de ficha e de fala, vibração ao
    // avançar, elenco no retorno, incentivo e conclusão com medalha). Desligado,
    // a aula é a da base (ADR 2026-11-15).
    ENABLE_RICH_FEEDBACK: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_RICH_FEEDBACK, false),

    // Widgets da tela inicial do iOS (ADR 2026-11-15). Desligada por padrão; a
    // mesma variável liga o alvo no prebuild (`plugins/with-widgets.js`).
    ENABLE_WIDGETS: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_WIDGETS, false),

    // Espanhol no app inteiro (ADR 2026-12-23). Desligada por padrão: aparelho em
    // espanhol continua em inglês até a trilha estar traduzida. Lida em build: o
    // plugin `with-spanish` usa a mesma variável para os recursos nativos.
    ENABLE_SPANISH: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_SPANISH, false),

    // beta access control
    ENABLE_BETA_GATE: readBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_BETA_GATE, environment !== 'production'),
    BETA_INVITE_CODE: process.env.EXPO_PUBLIC_BETA_INVITE_CODE ?? 'RADIANT2025',
};
