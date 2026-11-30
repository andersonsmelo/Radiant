import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { AppButton } from '../../../components/ui/AppButton';
import { Confetti } from '../../../components/ui/Confetti';
import { DecorativeIcon } from '../../../components/ui/DecorativeIcon';
import { JourneyMedal } from '../../journey/components/JourneyMedal';
import type { IllustrationTheme } from '../../../ui/illustrations/illustrationPlayback';
import { MotionView, useMedalMint, useResultStar } from '../../../ui/motion';
import { motionMsFor } from '../../../ui/feedback/lessonFeedback';
import { isLargeTextScale } from '../../../ui/accessibility/useLargeTextLayout';
import { space, typography } from '../../../ui/styles';
import { galaxyColors, medalColors } from '../../../ui/theme';
import type { LessonStars } from '../services/resolveLessonStars';
import { SummaryHero, useFixedFooter } from './SummaryHero';
import { useCopy } from '../../../localization/localization';

export type LessonSummaryProps = {
  /** Título autoral do catálogo/abertura. Ausente apenas se a fonte não o possui. */
  title?: string;
  theme: IllustrationTheme;
  /** Estrelas DESTA tentativa (ADR de 2026-10-16). */
  stars: LessonStars;
  /** O recorde da lição; aparece à parte quando é maior que esta tentativa. */
  recordStars?: LessonStars;
  /** Revisão da trilha não é aula: muda o subtítulo e não pede avaliação. */
  kind?: 'lesson' | 'review';
  starsImproved: boolean;
  phrase: string;
  xpAwarded: number | null;
  correctAnswers: number;
  totalQuestions: number;
  unitCompleted: number;
  unitTotal: number;
  habitLine: string | null;
  nextReviewInDays?: number | null;
  currentRating: number | null;
  onRate: (rating: number) => void;
  onContinue: () => void;
  onRetry?: () => void;
  continueHint?: string;
  /**
   * Confete na conclusão (plano de 2026-11-05, frente C). Quem pede é a aula da
   * trilha; mesmo pedido, só aparece com pelo menos uma estrela. Não captura
   * toque, então o Continuar responde enquanto ele cai, e some com "Reduzir
   * movimento" (o `Confetti` decide).
   */
  celebrate?: boolean;
  /** F3 (`ENABLE_RICH_FEEDBACK`): cunha a medalha em toda conclusão com estrela, não só no recorde. */
  mintOnComplete?: boolean;
};

const TOTAL_STARS = 3;
const STAR_SLOTS = Array.from({ length: TOTAL_STARS }, (_, index) => index);
const RATING_MAX = 5;
const RATING_SLOTS = Array.from({ length: RATING_MAX }, (_, index) => index + 1);

/** Cada estrela possui seu hook; somente a preenchida encena ganho real. */
function SummaryStar({ filled, animate, index }: { filled: boolean; animate: boolean; index: number }) {
  const style = useResultStar(animate && filled, index);
  return (
    <MotionView style={style}>
      <DecorativeIcon
        name={filled ? 'star' : 'star-border'}
        size={36}
        color={filled ? medalColors.gold.face : galaxyColors.textTertiary}
      />
    </MotionView>
  );
}

function StarRow({ stars, animate }: { stars: LessonStars; animate: boolean }) {
  const t = useCopy();
  return (
    <View
      style={styles.starRow}
      accessible
      accessibilityRole="text"
      accessibilityLabel={t('lessonSummaryStarsA11y', { stars, total: TOTAL_STARS })}
    >
      {STAR_SLOTS.map((index) => (
        <SummaryStar key={index} index={index} filled={index < stars} animate={animate} />
      ))}
    </View>
  );
}

/** Uma linha pode empilhar com texto ampliado; o corpo continua sem teto de escala. */
function ResultRow({ label, value, stacked, fontScale }: { label: string; value: string; stacked: boolean; fontScale: number }) {
  return (
    <View
      style={[styles.resultRow, stacked && styles.resultRowStacked]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`${label}: ${value}`}
    >
      <Text key={`label-${fontScale}`} style={[styles.resultLabel, stacked && styles.resultTextStacked]}>{label}</Text>
      <Text key={`value-${fontScale}`} style={[styles.resultValue, stacked && styles.resultTextStacked]}>{value}</Text>
    </View>
  );
}

export function LessonSummary({
  title,
  theme,
  stars,
  recordStars,
  kind = 'lesson',
  starsImproved,
  phrase,
  xpAwarded,
  correctAnswers,
  totalQuestions,
  unitCompleted,
  unitTotal,
  habitLine,
  nextReviewInDays = null,
  currentRating,
  onRate,
  onContinue,
  onRetry,
  continueHint,
  celebrate = false,
  mintOnComplete = false,
}: LessonSummaryProps) {
  const t = useCopy();
  const resolvedContinueHint = continueHint ?? t('lessonSummaryContinueHintDefault');
  const { fontScale } = useWindowDimensions();
  // Rodapé irmão da rolagem (como na recompensa): a rolagem guarda só um respiro.
  const fixedFooter = useFixedFooter();
  const largeText = isLargeTextScale(fontScale);
  const isZeroStars = stars === 0;
  const earned = starsImproved && !isZeroStars;
  const mintStyle = useMedalMint(earned || (mintOnComplete && !isZeroStars),
    mintOnComplete ? motionMsFor('lesson_complete') : undefined);
  // A nova régua reconhece acertos parciais sem prometer aprovação ou domínio.
  const resultPhrase = stars > 0 && correctAnswers < totalQuestions
    ? t('lessonSummaryPartialPhrase')
    : phrase;
  const xpResult = xpAwarded === null
    ? t('lessonSummaryNoXp')
    : xpAwarded === 0
      ? t('lessonSummaryProgressRecorded')
      : t('lessonSummaryXpGained', { xp: xpAwarded });

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.body, { paddingBottom: fixedFooter.scrollPaddingBottom }]} showsVerticalScrollIndicator={false}>
        <SummaryHero
          pixel={kind === 'lesson' ? {
            state: isZeroStars ? 'guide' : 'celebrate',
            expression: isZeroStars ? 'neutro' : 'orgulhoso',
            accessibilityLabel: isZeroStars ? t('lessonSummaryPixelRetryA11y') : t('lessonSummaryPixelCelebrateA11y'),
          } : undefined}
        >
          <MotionView style={mintStyle}>
            <JourneyMedal
              node={{ id: 'lesson-summary', type: 'lesson' }}
              theme={theme}
              state="done"
              appearance={isZeroStars ? 'neutral' : undefined}
              pulsing={false}
              size={68}
              accessibilityLabel={title ? t('lessonSummaryMedalWithTitleA11y', { title }) : t('lessonSummaryMedalDefaultA11y')}
            />
          </MotionView>
        </SummaryHero>
        <StarRow stars={stars} animate={earned} />
        {/* No cliente iOS, mudar Dynamic Type com o resultado aberto pode
            reutilizar a medição dos parágrafos. Renova só os Text: conquista,
            scroll, controles e seus efeitos continuam montados. */}
        {title ? <Text key={`title-${fontScale}`} style={styles.title} accessibilityRole="header">{title}</Text> : null}
        <Text key={`phrase-${fontScale}`} style={styles.phrase}>{resultPhrase}</Text>
        {/* Com 0 estrela a lição também conta como concluída na trilha: o
            subtítulo diz o estado, e a faixa, o Pixel e a frase dizem o resultado. */}
        <React.Fragment key={`subtitle-${fontScale}`}>
          {kind !== 'review' ? (
            <Text style={styles.subtitle}>{t('lessonSummaryLessonCompleted')}</Text>
          ) : (
            <Text style={styles.subtitle}>{t('lessonSummaryReviewCompleted')}</Text>
          )}
        </React.Fragment>
        {recordStars !== undefined && recordStars > stars ? (
          <Text key={`record-${fontScale}`} style={styles.record}>
            {recordStars === 1
              ? t('lessonSummaryRecordOne', { count: recordStars })
              : t('lessonSummaryRecordMany', { count: recordStars })}
          </Text>
        ) : null}

        <View accessible accessibilityRole="text" accessibilityLabel={t('lessonSummaryXpA11y', { result: xpResult })} style={styles.xp}>
          <Text key={`xp-${fontScale}`} style={xpAwarded !== null && xpAwarded > 0 ? styles.xpAmount : styles.xpStatus}>
            {xpAwarded !== null && xpAwarded > 0 ? `+${xpAwarded} XP` : xpResult}
          </Text>
        </View>

        <View style={styles.results}>
          <ResultRow label={t('lessonSummaryCorrectLabel')} value={t('lessonSummaryCorrectValue', { correct: correctAnswers, total: totalQuestions })} stacked={largeText} fontScale={fontScale} />
          {/* O total inclui lições, checkpoints e conquista; o rótulo continua sendo etapas. */}
          {unitTotal > 0 ? (
            <ResultRow label={t('lessonSummaryUnitProgressLabel')} value={t('lessonSummaryUnitProgressValue', { completed: unitCompleted, total: unitTotal })} stacked={largeText} fontScale={fontScale} />
          ) : null}
        </View>

        {habitLine ? <Text key={`habit-${fontScale}`} style={styles.habitLine}>{habitLine}</Text> : null}

        {nextReviewInDays !== null ? (
          <Text key={`schedule-${fontScale}`} style={styles.reviewSchedule}>
            {nextReviewInDays === 1
              ? t('lessonSummaryNextReviewOne', { days: nextReviewInDays })
              : t('lessonSummaryNextReviewMany', { days: nextReviewInDays })}
          </Text>
        ) : null}

        {kind === 'review' ? null : currentRating === null ? (
          <View style={styles.ratingSection}>
            <Text key={`rating-label-${fontScale}`} style={styles.ratingLabel}>{t('lessonSummaryRateTitle')}</Text>
            <Text key={`rating-optional-${fontScale}`} style={styles.ratingOptional}>{t('lessonSummaryRateOptional')}</Text>
            <View style={styles.ratingRow}>
              {RATING_SLOTS.map((n) => (
                <Pressable
                  key={n}
                  onPress={() => onRate(n)}
                  accessibilityRole="button"
                  accessibilityLabel={t('lessonSummaryRateButtonA11y', { rating: n })}
                  style={styles.ratingButton}
                >
                  <DecorativeIcon name="star" size={28} color={galaxyColors.textSecondary} />
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <Text key={`rating-given-${fontScale}`} style={styles.ratingGiven}>{t('lessonSummaryRatedGiven', { rating: currentRating })}</Text>
        )}
      </ScrollView>

      <View testID="lesson-summary-footer" style={[styles.footer, fixedFooter.footerStyle]}>
        <AppButton testID="lesson-summary-continue" label={t('lessonSummaryContinue')} accessibilityHint={resolvedContinueHint} onPress={onContinue} variant="galaxy" />
        {/* Continuar segue como a ação principal; Refazer é a alternativa. */}
        {kind === 'lesson' && correctAnswers < totalQuestions && onRetry ? (
          <AppButton testID="lesson-summary-retry" label={t('lessonSummaryRetry')} onPress={onRetry} variant="secondary" />
        ) : null}
      </View>
      {/* Zero estrela é zero acerto: nada a comemorar, e a frase já diz o resultado. */}
      {celebrate && !isZeroStars ? <Confetti count={36} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: galaxyColors.background,
  },
  title: {
    ...typography.h2,
    // Em texto ampliado, o parágrafo usa as métricas naturais da Sora.
    lineHeight: undefined,
    color: galaxyColors.textPrimary,
    textAlign: 'center',
  },
  xp: {
    alignItems: 'center',
    paddingVertical: space.s2,
  },
  xpAmount: {
    ...typography.h1,
    color: medalColors.gold.face,
    textAlign: 'center',
  },
  xpStatus: {
    ...typography.bodyRegular,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  body: {
    padding: space.s3,
    gap: space.s3,
  },
  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space.s2,
  },
  phrase: {
    ...typography.bodyRegular,
    lineHeight: undefined,
    color: galaxyColors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodyRegular,
    lineHeight: undefined,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  record: {
    ...typography.caption,
    color: galaxyColors.textTertiary,
    textAlign: 'center',
  },
  reviewSchedule: {
    ...typography.body,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  results: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: galaxyColors.border,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s2,
    paddingVertical: space.s3,
  },
  resultRowStacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: space.s1,
  },
  resultLabel: {
    ...typography.bodyRegular,
    flex: 1,
    color: galaxyColors.textSecondary,
  },
  resultValue: {
    ...typography.bodyStrong,
    flex: 1,
    color: galaxyColors.textPrimary,
    textAlign: 'right',
  },
  resultTextStacked: {
    flex: 0,
    textAlign: 'left',
  },
  habitLine: {
    ...typography.bodyRegular,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  ratingSection: {
    gap: space.s1,
  },
  ratingLabel: {
    ...typography.bodyRegular,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  ratingOptional: {
    ...typography.caption,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space.s2,
  },
  ratingButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.s1,
  },
  ratingGiven: {
    ...typography.bodyRegular,
    color: galaxyColors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    gap: space.s2,
    padding: space.s3,
  },
});
