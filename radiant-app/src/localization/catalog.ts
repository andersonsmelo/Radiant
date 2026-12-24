import { heartsEnUS, heartsEs, heartsPtBR } from './heartsCopy';
import { appEnUS, appEs, appPtBR } from './appCopy';
import { settingsEnUS, settingsEs, settingsPtBR } from './settingsCopy';
import { leagueEnUS, leagueEs, leaguePtBR } from './leagueCopy';
import { pushEnUS, pushEs, pushPtBR } from './pushCopy';
import { creditsEnUS, creditsEs, creditsPtBR } from './creditsCopy';
import { profileEnUS, profileEs, profilePtBR } from './profileCopy';
import { reviewEnUS, reviewEs, reviewPtBR } from './reviewCopy';
import { journeyEnUS, journeyEs, journeyPtBR } from './journeyCopy';
import { missionsEnUS, missionsEs, missionsPtBR } from './missionsCopy';
import { isSingularCount } from './formats';
import { firstRunEnUS, firstRunEs, firstRunPtBR } from './firstRunCopy';
import { subscriptionEnUS, subscriptionEs, subscriptionPtBR } from './subscriptionCopy';
import { lessonFlowEnUS, lessonFlowEs, lessonFlowPtBR } from './lessonFlowCopy';
import { checkpointEnUS, checkpointEs, checkpointPtBR } from './checkpointCopy';
import { homeEnUS, homeEs, homePtBR } from './homeCopy';
import { quizEnUS, quizEs, quizPtBR } from './quizCopy';
import { rewardsEnUS, rewardsEs, rewardsPtBR } from './rewardsCopy';
import { diagramEnUS, diagramEs, diagramPtBR } from './diagramCopy';
import { pixelEnUS, pixelEs, pixelPtBR } from './pixelCopy';

export type AppLocale = 'pt-BR' | 'en-US' | 'es';
export const defaultLocale: AppLocale = 'pt-BR';

const ptBR = {
    appName: 'Radiant',
    studyChannelName: 'Lembretes de estudo',
    ...firstRunPtBR,
    ...subscriptionPtBR,
    ...heartsPtBR,
    ...missionsPtBR,
    ...journeyPtBR,
    ...reviewPtBR,
    ...profilePtBR,
    ...creditsPtBR,
    ...pushPtBR,
    ...leaguePtBR,
    ...settingsPtBR,
    ...appPtBR,
    ...lessonFlowPtBR,
    ...checkpointPtBR,
    ...homePtBR,
    ...quizPtBR,
    ...rewardsPtBR,
    ...diagramPtBR,
    ...pixelPtBR,
} as const;

type CopyKey = keyof typeof ptBR;
type Placeholders<Message extends string> =
    Message extends `${string}{${infer Name}}${infer Rest}` ? Name | Placeholders<Rest> : never;
type CopyArguments<Key extends CopyKey> =
    [Placeholders<typeof ptBR[Key]>] extends [never]
        ? []
        : [values: Record<Placeholders<typeof ptBR[Key]>, string | number>];

const enUS = {
    // D2, decidido em 2026-12-11: o nome nos EUA é RadTech Daily. Único lugar do nome no catálogo en-US.
    // native/en-US.json é conferido contra ele (localization.test.tsx); enUSBrandName.test.ts reprova "Radiant" à mão.
    appName: 'RadTech Daily',
    studyChannelName: 'Study reminders',
    ...firstRunEnUS,
    ...subscriptionEnUS,
    ...heartsEnUS,
    ...missionsEnUS,
    ...journeyEnUS,
    ...reviewEnUS,
    ...profileEnUS,
    ...creditsEnUS,
    ...pushEnUS,
    ...leagueEnUS,
    ...settingsEnUS,
    ...appEnUS,
    ...lessonFlowEnUS,
    ...checkpointEnUS,
    ...homeEnUS,
    ...quizEnUS,
    ...rewardsEnUS,
    ...diagramEnUS,
    ...pixelEnUS,
} satisfies Record<CopyKey, string>;

// Espanhol neutro (guia em docs/content/es/). O nome em espanhol não foi decidido pelo dono: até lá, é o do inglês.
const es = {
    appName: enUS.appName,
    studyChannelName: 'Recordatorios de estudio',
    ...firstRunEs,
    ...subscriptionEs,
    ...heartsEs,
    ...missionsEs,
    ...journeyEs,
    ...reviewEs,
    ...profileEs,
    ...creditsEs,
    ...pushEs,
    ...leagueEs,
    ...settingsEs,
    ...appEs,
    ...lessonFlowEs,
    ...checkpointEs,
    ...homeEs,
    ...quizEs,
    ...rewardsEs,
    ...diagramEs,
    ...pixelEs,
} satisfies Record<CopyKey, string>;

export const catalogs: Record<AppLocale, Readonly<Record<CopyKey, string>>> = { 'pt-BR': ptBR, 'en-US': enUS, es };

/**
 * O idioma do app, pela lista do aparelho. `spanishEnabled` é `AppConfig.ENABLE_SPANISH`, passado por quem chama:
 * o gerador de lotes carrega este módulo sem `process.env`. Desligado, espanhol não é reconhecido, como antes dele existir.
 */
export function resolveLocale(locales: readonly { languageTag: string }[], spanishEnabled = false): AppLocale {
    for (const { languageTag } of locales) {
        const language = languageTag.split(/[-_]/, 1)[0].toLowerCase();
        if (language === 'pt') return 'pt-BR';
        if (language === 'en') return 'en-US';
        if (language === 'es' && spanishEnabled) return 'es';
    }
    // Sem português nem inglês na lista, vale o inglês (decisão do dono em 2026-12-10, ADR de localização).
    // `defaultLocale` segue pt-BR: é o idioma-fonte do catálogo, não o do aparelho.
    return 'en-US';
}

/**
 * O nome do app pela mesma regra com que o iOS escolhe o `.lproj` do nome sob o ícone: o primeiro
 * português ou inglês da lista. Só o português do Brasil (ou sem região) é "Radiant"; todo outro
 * português é RadTech Daily, pela marca RadiAnt na UE (decisão do dono em 2026-12-23, INT-A4).
 * O texto segue o catálogo de `resolveLocale`: pt-PT continua lendo o pt-BR.
 */
export function resolveAppName(locales: readonly { languageTag: string }[]): string {
    for (const { languageTag } of locales) {
        const [language, ...rest] = languageTag.split(/[-_]/);
        const region = rest.find(part => part.length === 2)?.toUpperCase();
        if (language.toLowerCase() === 'pt') return region === undefined || region === 'BR' ? ptBR.appName : enUS.appName;
        if (language.toLowerCase() === 'en') return enUS.appName;
    }
    return enUS.appName;
}

// O nome que o catálogo pt-BR devolve neste aparelho. Gravado pelo LocalizationProvider, como o
// idioma ativo, para que toda chamada de `copyFor`, dentro ou fora da árvore React, diga o mesmo nome.
let portugueseAppName: string = ptBR.appName;

export function setDeviceAppName(locales: readonly { languageTag: string }[]): void {
    portugueseAppName = resolveAppName(locales);
}

export function copyFor(locale: AppLocale) {
    return <Key extends CopyKey>(key: Key, ...values: CopyArguments<Key>): string => {
        const args: Readonly<Record<string, string | number>> | undefined = values[0];
        const template = (key === 'appName' && locale === 'pt-BR' ? portugueseAppName : catalogs[locale][key]) ?? ptBR[key];
        return template.replace(/\{(\w+)\}/g, (token, name: string) => String(args?.[name] ?? token));
    };
}

export function formatShortDate(iso: string, locale: AppLocale): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    // Em inglês e em espanhol o mês vai por extenso: "01/05/2027" muda de sentido entre países (INT-A2, D4 da INT-A1).
    const options: Intl.DateTimeFormatOptions = locale === 'pt-BR'
        ? { day: '2-digit', month: '2-digit', year: 'numeric' }
        : { day: 'numeric', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat(locale, options).format(date);
}

export function formatDecorationHeading(count: number, locale: AppLocale): string {
    const t = copyFor(locale);
    const number = new Intl.NumberFormat(locale).format(count);
    return t(isSingularCount(count, locale) ? 'subscriptionDecorationOne' : 'subscriptionDecorations', { count: number });
}
