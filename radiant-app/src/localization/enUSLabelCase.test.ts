import { catalogs } from './catalog';

/**
 * EUA-A10p: a mesma ação tem a mesma grafia em todo o catálogo en-US.
 *
 * Regra adotada, do guia de estilo (§ 4, exemplos `Start Review`, `Check Answer`,
 * `Restore Purchases`): rótulo de botão em Title Case. Quando o mesmo texto
 * aparecia com duas grafias, valeu a Title Case.
 */
const en = catalogs['en-US'] as Record<string, string>;

// Pares de propósito: a forma minúscula entra no meio de uma frase, ou é lida pelo leitor de tela.
const INLINE_VARIANTS = new Set([
    'leagueLocalPlayerSpoken', 'lessonLabHalfLifeMany', 'lessonChoiceVerdictCorrect', 'lessonHitShort', 'lessonClozeEmpty',
    'lessonLabelWithValue', 'lessonMissShort', 'lessonTrueFalseRightLower', 'lessonTrueFalseWrongLower',
    'lessonBlitzTrueLower', 'lessonBlitzFalseLower', 'castRolePatient', 'settingsTierMissing',
    // Título de retorno, não ação: 'Correct answer' na aula e 'Correct Answer' na revisão. Registrado no retorno da EUA-A10p.
    'lessonFeedbackCorrectTitle', 'lessonCorrectAnnounce',
]);

test('nenhum rótulo en-US aparece com duas grafias de maiúsculas', () => {
    const spellings = new Map<string, Map<string, string[]>>();
    for (const [key, value] of Object.entries(en)) {
        if (INLINE_VARIANTS.has(key)) continue;
        const label = value.replace(/[.!…]+$/, '');
        const variants = spellings.get(label.toLowerCase()) ?? new Map<string, string[]>();
        variants.set(label, [...(variants.get(label) ?? []), key]);
        spellings.set(label.toLowerCase(), variants);
    }
    const mixed = [...spellings.values()].filter(variants => variants.size > 1).map(variants => Object.fromEntries(variants));
    expect(mixed).toEqual([]);
});

test.each(['appTryAgain', 'checkpointRetry', 'leagueRetry', 'lessonSummaryRetry', 'rewardRetry', 'subscriptionRetry'])('%s é "Try Again"', key => {
    expect(en[key]).toBe('Try Again');
});

test('as ações repetidas seguem a Title Case do guia', () => {
    expect([en.checkpointStartCta, en.journeyActionAssessment]).toEqual(['Start Assessment', 'Start Assessment']);
    expect([en.homeStartReview, en.journeyActionReview, en.reviewStart]).toEqual(['Start Review', 'Start Review', 'Start Review']);
    expect([en.lessonCheckAnswer, en.reviewConfirm]).toEqual(['Check Answer', 'Check Answer']);
    expect([en.appAcknowledge, en.homeClosureGotIt]).toEqual(['Got It', 'Got It']);
});

test('a decoração tem o nome do glossário na tela de decorações e na de planos', () => {
    expect(en.decorationCartaoDourado).toBe(en.subscriptionGoldCard);
    expect(en.decorationCartaoDourado).toBe('Gold Card');
    expect(en.decorationMolduraOuro).toBe(en.subscriptionGoldFrame);
});
