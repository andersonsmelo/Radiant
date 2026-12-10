import type { PixelExpression } from '../../ui/characters/pixelExpressions';
import { activeCopy } from '../../localization/activeLocale';
import type { pixelPtBR } from '../../localization/pixelCopy';

export type PixelMoment =
  | 'abriu-o-app'
  | 'voltou-depois-de-sumir'
  | 'acertou-em-sequencia'
  | 'errou-duas-vezes'
  | 'fechou-unidade';

export interface PixelMomentSpec {
  expression: PixelExpression;
  phrases: readonly string[];
}

/**
 * Critério de tom, e é o que separa colega sarcástico de app que zoa quem está
 * aprendendo: nenhuma frase julga a capacidade do usuário. A piada é sempre o
 * Pixel ou a situação. As duas que chegam mais perto — "zero tato" e "robôs são
 * péssimos nisso" — desarmam na mesma frase. Os textos moram em
 * localization/pixelCopy.ts; aqui ficam as chaves, lidas no idioma ativo.
 */
const moment = (expression: PixelExpression, keys: readonly (keyof typeof pixelPtBR)[]): PixelMomentSpec => ({
  expression,
  get phrases() { const t = activeCopy(); return keys.map((key) => t(key)); },
});

export const PIXEL_MOMENTS: Record<PixelMoment, PixelMomentSpec> = {
  'abriu-o-app': moment('feliz', ['pixelOpenChest', 'pixelOpenAwake', 'pixelOpenSeventeen', 'pixelOpenArrived', 'pixelOpenReady']),
  'voltou-depois-de-sumir': moment('emburrado', ['pixelBackRemembered', 'pixelBackCounted', 'pixelBackPretend', 'pixelBackFlashcard', 'pixelBackSarcasm']),
  'acertou-em-sequencia': moment('orgulhoso', ['pixelStreakSuspect', 'pixelStreakJob', 'pixelStreakDecoration', 'pixelStreakPraise']),
  'errou-duas-vezes': moment('revirando', ['pixelMissSameQuestion', 'pixelMissWe', 'pixelMissForgot']),
  'fechou-unidade': moment('feliz', ['pixelUnitSpeech', 'pixelUnitMemory', 'pixelUnitCalculated']),
};

/** Dias de silêncio a partir dos quais a volta vira "voltou depois de sumir". */
export const DIAS_PARA_AUSENCIA = 3;
