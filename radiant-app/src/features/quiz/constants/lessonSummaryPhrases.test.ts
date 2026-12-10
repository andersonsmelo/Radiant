import { copyFor } from '../../../localization/catalog';
import { LESSON_SUMMARY_PHRASE_KEYS, pickSummaryPhraseKey } from './lessonSummaryPhrases';

const stars = [0, 1, 2, 3] as const;
const expectedPtBR = [
  [
    'Desta vez não veio. Refazer agora é o caminho mais curto.',
    'O erro mostra onde rever. A segunda passada costuma render.',
    'Zero desta vez — rever agora fixa melhor do que seguir.',
  ],
  [
    'Você conseguiu. Vamos continuar assim!',
    'Passou! Dá para apertar o resultado repetindo.',
    'Lição fechada. O próximo passo já está liberado.',
  ],
  [
    'Muito bom. Faltou pouco para a marca cheia.',
    'Resultado forte — quase tudo certo.',
    'Você está perto do domínio completo desta lição.',
  ],
  [
    'Perfeito. Nenhum erro nesta lição.',
    'Marca cheia! Leitura impecável.',
    'Três estrelas. Nada passou despercebido.',
  ],
];
const expectedEnUS = [
  [
    'Try this lesson again while it’s fresh.',
    'Use your mistakes to see what to review.',
    'Review this lesson now to make it stick.',
  ],
  [
    'You did it. Keep going!',
    'You passed! Try again to improve your score.',
    'Lesson complete. The next step is unlocked.',
  ],
  [
    'Well done. You nearly got a perfect score.',
    'Good work. You got most answers right.',
    'You’re close to mastering this lesson.',
  ],
  [
    'Perfect. You got every answer right.',
    'A perfect score. Great work!',
    'Three stars. You caught every detail.',
  ],
];

const locales = [['pt-BR', expectedPtBR], ['en-US', expectedEnUS]] as const;

describe.each(locales)('lessonSummaryPhrases (%s)', (locale, expected) => {
  const t = copyFor(locale);

  it.each(stars)('escolhe e resolve as três frases da faixa de %s estrelas na ordem original', (count) => {
    const keys = LESSON_SUMMARY_PHRASE_KEYS[count];
    const phrases = keys.map((_, index) => t(pickSummaryPhraseKey(count, null, () => index)));
    expect(phrases).toEqual(expected[count]);
  });

  it('não repete a frase anterior', () => {
    const previous = pickSummaryPhraseKey(2, null, () => 0);
    expect(t(pickSummaryPhraseKey(2, previous, () => 0))).toBe(expected[2][1]);
  });

  // Zero estrelas conta como aula concluída e significa zero acertos.
  it('orienta a revisão na faixa zero sem celebrar nem insinuar que faltou pouco', () => {
    const inappropriate = /parabéns|metade|faltou pouco|quase|não fechou|congratulations|halfway|almost|nearly|didn’t finish/i;
    for (const key of LESSON_SUMMARY_PHRASE_KEYS[0]) {
      expect(t(key)).not.toMatch(inappropriate);
    }
  });
});
