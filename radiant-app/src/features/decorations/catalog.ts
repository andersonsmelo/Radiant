/**
 * Catálogo das decorações do perfil (F6 da 1.6, ADR 2026-11-15). Cosméticas: não
 * mudam o estudo, o XP nem as vidas. Toda cor sai de um token do tema e o selo é
 * desenhado em SVG (`DecorationArt.tsx`), sem asset binário.
 */
import { copyFor, defaultLocale, type AppLocale } from '../../localization/catalog';
import { galaxyColors, medalColors } from '../../ui/theme';

export type DecorationSlot = 'moldura' | 'selo' | 'cartao';

/** Regra de desbloqueio lida do estado que o app já guarda. */
export type UnlockRule =
    | { kind: 'aulas'; count: number }
    | { kind: 'unidades'; count: number }
    | { kind: 'sequencia'; days: number }
    | { kind: 'missoes-do-dia' }
    | { kind: 'nivel'; level: number }
    | { kind: 'assinante' };

export type BadgeShape = 'faisca' | 'estrela' | 'escudo' | 'cometa';

type Art =
    | { type: 'moldura'; ring: string; inner?: string }
    | { type: 'selo'; shape: BadgeShape; fill: string; stroke: string }
    | { type: 'cartao'; background: string; border: string };

export type Decoration = { id: string; slot: DecorationSlot; name: string; description: string; rule: UnlockRule; art: Art };

const t = copyFor(defaultLocale);
const subscriptionName = t('subscriptionName', { appName: t('appName') });

export const DECORATIONS: readonly Decoration[] = [
    { id: 'moldura-aurora', slot: 'moldura', name: t('decorationMolduraAurora'), description: t('decorationMolduraAuroraDescription'),
        rule: { kind: 'aulas', count: 1 }, art: { type: 'moldura', ring: medalColors.unit.face } },
    { id: 'moldura-orbita', slot: 'moldura', name: t('decorationMolduraOrbita'), description: t('decorationMolduraOrbitaDescription'),
        rule: { kind: 'sequencia', days: 7 }, art: { type: 'moldura', ring: galaxyColors.streakColor, inner: galaxyColors.xpColor } },
    { id: 'moldura-nebulosa', slot: 'moldura', name: t('decorationMolduraNebulosa'), description: t('decorationMolduraNebulosaDescription'),
        rule: { kind: 'unidades', count: 3 }, art: { type: 'moldura', ring: medalColors.silver.face } },
    { id: 'moldura-ouro', slot: 'moldura', name: t('decorationMolduraOuro'), description: t('decorationMolduraOuroDescription', { name: subscriptionName }),
        rule: { kind: 'assinante' }, art: { type: 'moldura', ring: medalColors.gold.face, inner: medalColors.gold.lip } },

    { id: 'selo-faisca', slot: 'selo', name: t('decorationSeloFaisca'), description: t('decorationSeloFaiscaDescription'),
        rule: { kind: 'sequencia', days: 3 }, art: { type: 'selo', shape: 'faisca', fill: galaxyColors.streakColor, stroke: galaxyColors.background } },
    { id: 'selo-estrela', slot: 'selo', name: t('decorationSeloEstrela'), description: t('decorationSeloEstrelaDescription'),
        rule: { kind: 'missoes-do-dia' }, art: { type: 'selo', shape: 'estrela', fill: medalColors.gold.face, stroke: medalColors.gold.lip } },
    { id: 'selo-escudo', slot: 'selo', name: t('decorationSeloEscudo'), description: t('decorationSeloEscudoDescription'),
        rule: { kind: 'unidades', count: 1 }, art: { type: 'selo', shape: 'escudo', fill: medalColors.unit.face, stroke: medalColors.unit.lip } },
    { id: 'selo-cometa', slot: 'selo', name: t('decorationSeloCometa'), description: t('decorationSeloCometaDescription', { name: subscriptionName }),
        rule: { kind: 'assinante' }, art: { type: 'selo', shape: 'cometa', fill: galaxyColors.navBlue, stroke: galaxyColors.background } },

    { id: 'cartao-noite', slot: 'cartao', name: t('decorationCartaoNoite'), description: t('decorationCartaoNoiteDescription'),
        rule: { kind: 'nivel', level: 3 }, art: { type: 'cartao', background: galaxyColors.surfaceActive, border: galaxyColors.borderActive } },
    { id: 'cartao-cometa', slot: 'cartao', name: t('decorationCartaoCometa'), description: t('decorationCartaoCometaDescription'),
        rule: { kind: 'unidades', count: 5 }, art: { type: 'cartao', background: galaxyColors.surfaceMuted, border: medalColors.unit.face } },
    { id: 'cartao-dourado', slot: 'cartao', name: t('decorationCartaoDourado'), description: t('decorationCartaoDouradoDescription', { name: subscriptionName }),
        rule: { kind: 'assinante' }, art: { type: 'cartao', background: galaxyColors.surfaceMuted, border: medalColors.gold.face } },
];

export const DECORATION_SLOTS: readonly { slot: DecorationSlot; title: string }[] = [
    { slot: 'moldura', title: t('decorationFrameSlot') },
    { slot: 'selo', title: t('decorationBadgeSlot') },
    { slot: 'cartao', title: t('decorationCardSlot') },
];

const decorationCopyKeys = {
    'moldura-aurora': ['decorationMolduraAurora', 'decorationMolduraAuroraDescription'],
    'moldura-orbita': ['decorationMolduraOrbita', 'decorationMolduraOrbitaDescription'],
    'moldura-nebulosa': ['decorationMolduraNebulosa', 'decorationMolduraNebulosaDescription'],
    'moldura-ouro': ['decorationMolduraOuro', 'decorationMolduraOuroDescription'],
    'selo-faisca': ['decorationSeloFaisca', 'decorationSeloFaiscaDescription'],
    'selo-estrela': ['decorationSeloEstrela', 'decorationSeloEstrelaDescription'],
    'selo-escudo': ['decorationSeloEscudo', 'decorationSeloEscudoDescription'],
    'selo-cometa': ['decorationSeloCometa', 'decorationSeloCometaDescription'],
    'cartao-noite': ['decorationCartaoNoite', 'decorationCartaoNoiteDescription'],
    'cartao-cometa': ['decorationCartaoCometa', 'decorationCartaoCometaDescription'],
    'cartao-dourado': ['decorationCartaoDourado', 'decorationCartaoDouradoDescription'],
} as const;

export function decorationText(item: Decoration, locale: AppLocale) {
    const keys = decorationCopyKeys[item.id as keyof typeof decorationCopyKeys];
    if (!keys) return { name: item.name, description: item.description };
    const t = copyFor(locale);
    const [name, description] = keys;
    return {
        name: t(name),
        description: description === 'decorationMolduraOuroDescription'
            || description === 'decorationSeloCometaDescription' || description === 'decorationCartaoDouradoDescription'
            ? t(description, { name: t('subscriptionName', { appName: t('appName') }) })
            : t(description),
    };
}
