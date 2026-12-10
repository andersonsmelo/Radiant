import { activeCopy } from '../../localization/activeLocale';
import type { pixelPtBR } from '../../localization/pixelCopy';

/**
 * Reforço curto nos marcos da aula (F3 da 1.6): sequência de acertos, acerto
 * logo depois de um erro e aula sem erro. Nunca pune: o erro já tem o seu
 * acolhimento no retorno ("Vamos reforçar" e o Pixel preocupado).
 */
export type EncouragementMoment =
  | { kind: 'sequencia'; milestone: 3 | 5 | 10 }
  | { kind: 'retomada' }
  | { kind: 'aula-sem-erro' };

type EncouragementKey = keyof typeof pixelPtBR;

const SEQUENCIA: Readonly<Record<3 | 5 | 10, readonly EncouragementKey[]>> = {
  3: ['encouragementStreak3Rhythm', 'encouragementStreak3Keep'],
  5: ['encouragementStreak5Reading', 'encouragementStreak5Constancy'],
  10: ['encouragementStreak10Consistency', 'encouragementStreak10Settling'],
};

const RETOMADA: readonly EncouragementKey[] = ['encouragementRecoveryCourse', 'encouragementRecoveryReview', 'encouragementRecoveryGood'];

const AULA_SEM_ERRO: readonly EncouragementKey[] = ['encouragementPerfectNoMistake', 'encouragementPerfectStartToFinish', 'encouragementPerfectNone'];

function phrasesFor(moment: EncouragementMoment): readonly EncouragementKey[] {
  if (moment.kind === 'sequencia') return SEQUENCIA[moment.milestone];
  return moment.kind === 'retomada' ? RETOMADA : AULA_SEM_ERRO;
}

/**
 * A frase do momento. `turn` faz o rodízio: quem chama passa quantos
 * incentivos deste tipo já mostrou (um contador por tipo), e em turnos
 * seguidos do mesmo momento a frase muda.
 */
export function encouragementFor(moment: EncouragementMoment, turn: number): string {
  const phrases = phrasesFor(moment);
  return activeCopy()(phrases[Math.abs(Math.trunc(turn)) % phrases.length]);
}
