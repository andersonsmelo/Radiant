/**
 * Ponto de entrada do módulo Expo local `radiant-agerange`.
 *
 * O `AgeAssuranceService` não importa este arquivo: resolve o módulo pelo nome,
 * com `requireOptionalNativeModule`, para que a ausência do binário nativo
 * (Android, Jest, Expo Go) seja caminho normal.
 */
export type RadiantAgeRangeResult =
    | { status: 'notRequired' }
    | { status: 'declined' }
    | { status: 'shared'; lowerBound: number | null; upperBound: number | null }
    | { status: 'unavailable'; reason: string };

export interface RadiantAgeRangeModule {
    /** Pergunta à Apple só quando a regra vale para este usuário; nunca lança. */
    requestAgeRange(): Promise<RadiantAgeRangeResult>;
}

export const RADIANT_AGERANGE_MODULE = 'RadiantAgeRange';
