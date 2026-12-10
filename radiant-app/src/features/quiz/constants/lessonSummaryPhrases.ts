import type { LessonStars } from '../services/resolveLessonStars';
import type { quizPtBR } from '../../../localization/quizCopy';

export const LESSON_SUMMARY_PHRASE_KEYS = {
  0: ['lessonSummaryZeroStarsRetry', 'lessonSummaryZeroStarsMistakes', 'lessonSummaryZeroStarsReview'],
  1: ['lessonSummaryOneStarKeepGoing', 'lessonSummaryOneStarImprove', 'lessonSummaryOneStarNext'],
  2: ['lessonSummaryTwoStarsClose', 'lessonSummaryTwoStarsStrong', 'lessonSummaryTwoStarsMastery'],
  3: ['lessonSummaryThreeStarsPerfect', 'lessonSummaryThreeStarsScore', 'lessonSummaryThreeStarsDetails'],
} as const satisfies Record<LessonStars, readonly (keyof typeof quizPtBR)[]>;

export type LessonSummaryPhraseKey = typeof LESSON_SUMMARY_PHRASE_KEYS[LessonStars][number];

export function pickSummaryPhraseKey(
  stars: LessonStars,
  previous: LessonSummaryPhraseKey | null,
  pickIndex: (length: number) => number = (length) => Math.floor(Math.random() * length),
): LessonSummaryPhraseKey {
  const all = LESSON_SUMMARY_PHRASE_KEYS[stars];
  const eligible = all.filter((key) => key !== previous);
  const pool = eligible.length > 0 ? eligible : all;
  const index = Math.min(Math.max(pickIndex(pool.length), 0), pool.length - 1);
  return pool[index];
}
