/**
 * Regras puras de desbloqueio. O ganho é gravado e não volta atrás (a sequência
 * atual zera e as missões só guardam o dia): `newlyEarned` diz o que passou a
 * valer agora, e o serviço o grava em silêncio, sem celebração.
 */
import { copyFor, defaultLocale, type AppLocale } from '../../localization/catalog';
import { formatCount, isSingularCount } from '../../localization/formats';
import { DECORATIONS, type Decoration, type DecorationSlot, type UnlockRule } from './catalog';

export type DecorationProgress = {
    lessonsCompleted: number;
    unitsCompleted: number;
    streakDays: number;
    allMissionsDoneToday: boolean;
    level: number;
};

export type EquippedIds = Partial<Record<DecorationSlot, string>>;
export type EquippedDecorations = Record<DecorationSlot, Decoration | null>;

export function meetsRule(rule: UnlockRule, p: DecorationProgress): boolean {
    switch (rule.kind) {
        case 'aulas': return p.lessonsCompleted >= rule.count;
        case 'unidades': return p.unitsCompleted >= rule.count;
        case 'sequencia': return p.streakDays >= rule.days;
        case 'missoes-do-dia': return p.allMissionsDoneToday;
        case 'nivel': return p.level >= rule.level;
        case 'assinante': return false; // decidido ao vivo pela assinatura, nunca gravado
    }
}

export function newlyEarned(progress: DecorationProgress, unlocked: readonly string[]): string[] {
    return DECORATIONS.filter(d => !unlocked.includes(d.id) && meetsRule(d.rule, progress)).map(d => d.id);
}

export function availableIds(unlocked: readonly string[], subscriber: boolean): Set<string> {
    // Exclusivo vale só pela assinatura, nunca por estar gravado (um backup editado não o libera).
    return new Set(DECORATIONS.filter(d => d.rule.kind === 'assinante' ? subscriber : unlocked.includes(d.id)).map(d => d.id));
}

export function resolveEquipped(equipped: EquippedIds, available: ReadonlySet<string>): EquippedDecorations {
    const pick = (slot: DecorationSlot) =>
        DECORATIONS.find(d => d.slot === slot && d.id === equipped[slot] && available.has(d.id)) ?? null;
    return { moldura: pick('moldura'), selo: pick('selo'), cartao: pick('cartao') };
}

export function howToEarn(rule: UnlockRule, locale: AppLocale = defaultLocale): string {
    const t = copyFor(locale);
    switch (rule.kind) {
        case 'aulas': return isSingularCount(rule.count, locale) ? t('decorationFirstLesson') : t('decorationLessons', { count: formatCount(rule.count, locale) });
        case 'unidades': return isSingularCount(rule.count, locale) ? t('decorationFirstUnit') : t('decorationUnits', { count: formatCount(rule.count, locale) });
        case 'sequencia': return t('decorationStreak', { days: formatCount(rule.days, locale) });
        case 'missoes-do-dia': return t('decorationMissions');
        case 'nivel': return t('decorationLevel', { level: formatCount(rule.level, locale) });
        case 'assinante': return t('decorationSubscriber', { name: t('subscriptionName', { appName: t('appName') }) });
    }
}
