import { copyFor, defaultLocale, type AppLocale } from '../../localization/catalog';
import { MAX_HEARTS, REFILL_MIN } from '../hearts/HeartsService';

export type PlanComparisonRow = { label: string; free: string; plus: string };

/** Compara a mecânica de vidas. A tela lista os demais benefícios da assinatura. */
export function planComparison(locale: AppLocale = defaultLocale): PlanComparisonRow[] {
    const t = copyFor(locale);
    const format = new Intl.NumberFormat(locale);
    return [{
        label: t('comparisonLives'),
        free: t('comparisonFree', { hearts: format.format(MAX_HEARTS), minutes: format.format(REFILL_MIN) }),
        plus: t('comparisonUnlimited'),
    }];
}
