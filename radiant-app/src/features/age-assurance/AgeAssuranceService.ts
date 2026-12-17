import { requireOptionalNativeModule } from 'expo-modules-core';

/** Espelho do contrato de `modules/radiant-agerange/index.ts`. */
export type AgeRangeResult =
    | { status: 'notRequired' }
    | { status: 'declined' }
    | { status: 'shared'; lowerBound: number | null; upperBound: number | null }
    | { status: 'unavailable'; reason: string };

type AgeRangeNative = { requestAgeRange(): Promise<AgeRangeResult> };

const NOT_REQUIRED: AgeRangeResult = { status: 'notRequired' };

/**
 * Faixa etária declarada da Apple (lei do Texas SB 2420 e semelhantes).
 *
 * O app não tem conteúdo restrito por idade; a obrigação é obter o sinal quando a
 * Apple diz que a regra vale para o usuário. O resultado fica só na memória deste
 * processo: nada é gravado nem enviado.
 */
export function createAgeAssuranceService(resolve: () => AgeRangeNative | null = resolveNative) {
    let asked: Promise<AgeRangeResult> | null = null;
    return {
        /** Pergunta no máximo uma vez por abertura do app; nunca lança. */
        requestOnce(): Promise<AgeRangeResult> {
            asked ??= (async () => {
                try {
                    return (await resolve()?.requestAgeRange()) ?? NOT_REQUIRED;
                } catch (cause) {
                    return { status: 'unavailable', reason: String(cause) };
                }
            })();
            return asked;
        },
    };
}

function resolveNative(): AgeRangeNative | null {
    try {
        return requireOptionalNativeModule<AgeRangeNative>('RadiantAgeRange');
    } catch {
        return null;
    }
}

export const AgeAssuranceService = createAgeAssuranceService();
