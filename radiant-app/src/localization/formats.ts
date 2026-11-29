import type { AppLocale } from './catalog';

/** O Hermes usado no piloto iOS pode não expor Intl.PluralRules. */
export function isSingularCount(count: number, locale: AppLocale): boolean {
    return count > 0 && (typeof Intl.PluralRules === 'function'
        ? new Intl.PluralRules(locale).select(count) === 'one'
        : count === 1);
}

export function formatCount(count: number, locale: AppLocale): string {
    return new Intl.NumberFormat(locale, { useGrouping: locale !== 'pt-BR' }).format(count);
}

export function formatRank(rank: number, locale: AppLocale): string {
    if (locale === 'pt-BR') return `${formatCount(rank, locale)}º`;
    const lastTwo = rank % 100;
    const suffix = lastTwo >= 11 && lastTwo <= 13 ? 'th'
        : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[rank % 10] ?? 'th';
    return `${formatCount(rank, locale)}${suffix}`;
}
