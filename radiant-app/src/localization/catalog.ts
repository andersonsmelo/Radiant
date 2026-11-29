import { firstRunEnUS, firstRunPtBR } from './firstRunCopy';
import { subscriptionEnUS, subscriptionPtBR } from './subscriptionCopy';

export type AppLocale = 'pt-BR' | 'en-US';
export const defaultLocale: AppLocale = 'pt-BR';

const ptBR = {
    appName: 'Radiant',
    studyChannelName: 'Lembretes de estudo',
    ...firstRunPtBR,
    ...subscriptionPtBR,
} as const;

type CopyKey = keyof typeof ptBR;
type Placeholders<Message extends string> =
    Message extends `${string}{${infer Name}}${infer Rest}` ? Name | Placeholders<Rest> : never;
type CopyArguments<Key extends CopyKey> =
    [Placeholders<typeof ptBR[Key]>] extends [never]
        ? []
        : [values: Record<Placeholders<typeof ptBR[Key]>, string | number>];

const enUS = {
    // Provisório até a escolha do nome nos EUA na porta P2. Atualizar também os recursos nativos.
    appName: 'Radiant',
    studyChannelName: 'Study reminders',
    ...firstRunEnUS,
    ...subscriptionEnUS,
} satisfies Record<CopyKey, string>;

export const catalogs: Record<AppLocale, Readonly<Record<CopyKey, string>>> = { 'pt-BR': ptBR, 'en-US': enUS };

export function resolveLocale(locales: readonly { languageTag: string }[]): AppLocale {
    for (const { languageTag } of locales) {
        const language = languageTag.split(/[-_]/, 1)[0].toLowerCase();
        if (language === 'pt') return 'pt-BR';
        if (language === 'en') return 'en-US';
    }
    return defaultLocale;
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
    return new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

export function formatDecorationHeading(count: number, locale: AppLocale): string {
    const t = copyFor(locale);
    // O Hermes do piloto iOS tem NumberFormat, mas pode não ter PluralRules.
    // Para a contagem inteira de decorações, singular é 1 nos dois idiomas.
    const singular = count > 0 && (typeof Intl.PluralRules === 'function'
        ? new Intl.PluralRules(locale).select(count) === 'one'
        : count === 1);
    const number = new Intl.NumberFormat(locale).format(count);
    return t(singular ? 'subscriptionDecorationOne' : 'subscriptionDecorations', { count: number });
}
