import { heartsEnUS, heartsPtBR } from './heartsCopy';
import { appEnUS, appPtBR } from './appCopy';
import { settingsEnUS, settingsPtBR } from './settingsCopy';
import { leagueEnUS, leaguePtBR } from './leagueCopy';
import { pushEnUS, pushPtBR } from './pushCopy';
import { creditsEnUS, creditsPtBR } from './creditsCopy';
import { profileEnUS, profilePtBR } from './profileCopy';
import { reviewEnUS, reviewPtBR } from './reviewCopy';
import { journeyEnUS, journeyPtBR } from './journeyCopy';
import { missionsEnUS, missionsPtBR } from './missionsCopy';
import { isSingularCount } from './formats';
import { firstRunEnUS, firstRunPtBR } from './firstRunCopy';
import { subscriptionEnUS, subscriptionPtBR } from './subscriptionCopy';
import { lessonFlowEnUS, lessonFlowPtBR } from './lessonFlowCopy';
import { checkpointEnUS, checkpointPtBR } from './checkpointCopy';
import { homeEnUS, homePtBR } from './homeCopy';
import { quizEnUS, quizPtBR } from './quizCopy';
import { rewardsEnUS, rewardsPtBR } from './rewardsCopy';
import { diagramEnUS, diagramPtBR } from './diagramCopy';
import { pixelEnUS, pixelPtBR } from './pixelCopy';

export type AppLocale = 'pt-BR' | 'en-US';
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

export const catalogs: Record<AppLocale, Readonly<Record<CopyKey, string>>> = { 'pt-BR': ptBR, 'en-US': enUS };

export function resolveLocale(locales: readonly { languageTag: string }[]): AppLocale {
    for (const { languageTag } of locales) {
        const language = languageTag.split(/[-_]/, 1)[0].toLowerCase();
        if (language === 'pt') return 'pt-BR';
        if (language === 'en') return 'en-US';
    }
    // Sem português nem inglês na lista, vale o inglês (decisão do dono em 2026-12-10, ADR de localização).
    // `defaultLocale` segue pt-BR: é o idioma-fonte do catálogo, não o do aparelho.
    return 'en-US';
}

export function copyFor(locale: AppLocale) {
    return <Key extends CopyKey>(key: Key, ...values: CopyArguments<Key>): string => {
        const args: Readonly<Record<string, string | number>> | undefined = values[0];
        const template = catalogs[locale][key] ?? ptBR[key];
        return template.replace(/\{(\w+)\}/g, (token, name: string) => String(args?.[name] ?? token));
    };
}

export function formatShortDate(iso: string, locale: AppLocale): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    // Em inglês o mês vai por extenso: "01/05/2027" se lê 1º de maio fora dos EUA (INT-A2, D4 da INT-A1).
    const options: Intl.DateTimeFormatOptions = locale === 'en-US'
        ? { day: 'numeric', month: 'short', year: 'numeric' }
        : { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Intl.DateTimeFormat(locale, options).format(date);
}

export function formatDecorationHeading(count: number, locale: AppLocale): string {
    const t = copyFor(locale);
    const number = new Intl.NumberFormat(locale).format(count);
    return t(isSingularCount(count, locale) ? 'subscriptionDecorationOne' : 'subscriptionDecorations', { count: number });
}
