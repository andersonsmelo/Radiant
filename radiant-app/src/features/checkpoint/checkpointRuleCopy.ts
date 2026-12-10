/**
 * O que o checkpoint diz ao aluno sobre a própria regra, calculado da avaliação
 * que ele vai fazer.
 *
 * Até 2026-09-24 a tela dizia "Responda 10 questões… acerte pelo menos 8" e
 * "exige 8 acertos" em texto fixo. Isso descrevia a avaliação única de dez
 * itens, anterior a 2026-08-21, e sobreviveu à repartição em cinco avaliações
 * de dois itens (achado 1 do gate H4).
 */

/**
 * Menor número de acertos que aprova.
 *
 * É a mesma conta de `UnitCheckpointService.evaluate`
 * (`floor(10000 * acertos / itens) >= limiar`), e não uma aproximação por
 * porcentagem. Assim, o texto não promete um número que a avaliação não aplica.
 */
import { copyFor, defaultLocale, type AppLocale } from '../../localization/catalog';

export function requiredCorrectItems(itemCount: number, targetScoreBasisPoints: number): number {
    for (let correct = 0; correct <= itemCount; correct += 1) {
        if (Math.floor((10000 * correct) / itemCount) >= targetScoreBasisPoints) {
            return correct;
        }
    }
    return itemCount;
}

export function checkpointIntroCopy(
    itemCount: number,
    requiredCorrect: number,
    locale: AppLocale = defaultLocale,
): string {
    const t = copyFor(locale);
    if (requiredCorrect >= itemCount) {
        return itemCount === 1
            ? t('checkpointIntroSingleAll')
            : t('checkpointIntroAll', { count: itemCount });
    }
    return itemCount === 1
        ? t('checkpointIntroThresholdOne', { count: itemCount, required: requiredCorrect })
        : t('checkpointIntroThresholdMany', { count: itemCount, required: requiredCorrect });
}

export function checkpointRequirementCopy(
    requiredCorrect: number,
    locale: AppLocale = defaultLocale,
): string {
    const t = copyFor(locale);
    return requiredCorrect === 1
        ? t('checkpointRequirementOne', { required: requiredCorrect })
        : t('checkpointRequirementMany', { required: requiredCorrect });
}
