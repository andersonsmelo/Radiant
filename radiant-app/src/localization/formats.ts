import type { AppLocale } from './catalog';

/** O Hermes usado no piloto iOS pode não expor Intl.PluralRules. */
export function isSingularCount(count: number, locale: AppLocale): boolean {
    return count > 0 && (typeof Intl.PluralRules === 'function'
        ? new Intl.PluralRules(locale).select(count) === 'one'
        : count === 1);
}

export function formatCount(count: number, locale: AppLocale): string {
    // Em espanhol o milhar leva espaço, só a partir de cinco dígitos: ponto e vírgula mudam de sentido entre países (guia, § 4).
    if (locale === 'es') return count >= 10_000 ? String(count).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : String(count);
    return new Intl.NumberFormat(locale, { useGrouping: locale !== 'pt-BR' }).format(count);
}

export function formatRank(rank: number, locale: AppLocale): string {
    if (locale === 'pt-BR') return `${formatCount(rank, locale)}º`;
    const lastTwo = rank % 100;
    // Sempre antes de "lugar", masculino: 1.er, 3.er, 21.er; os demais, 2.º, 11.º.
    if (locale === 'es') return `${formatCount(rank, locale)}.${/[13]$/.test(String(rank)) && lastTwo !== 11 && lastTwo !== 13 ? 'er' : 'º'}`;
    const suffix = lastTwo >= 11 && lastTwo <= 13 ? 'th'
        : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[rank % 10] ?? 'th';
    return `${formatCount(rank, locale)}${suffix}`;
}
