import React, { useEffect } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { SurfaceCard } from '../../../components/ui/SurfaceCard';
import { XrayPanel } from '../../../components/ui/XrayPanel';
import { UI_CONFIG } from '../../../constants/quiz';
import type { QuizQuestion as QuizQuestionModel } from '../../../types/quiz';
import { useCardEnter } from '../../../ui/motion';
import { feedbackColors, galaxyColors } from '../../../ui/theme';
import { semanticColors } from '../../../ui/semantic-colors';
import { radius, space, typography } from '../../../ui/styles';
import { useCopy } from '../../../localization/localization';

const galaxy = semanticColors.galaxy;

interface QuizQuestionProps {
  question: QuizQuestionModel;
  selectedAnswerIndex: number | null;
  correctAnswerIndex?: number;
  isAnswered: boolean;
  onSelectAnswer: (answerIndex: number) => void;
}

export function QuizQuestion({
  question,
  selectedAnswerIndex,
  correctAnswerIndex,
  isAnswered,
  onSelectAnswer,
}: QuizQuestionProps) {
  const t = useCopy();
  const cardEnter = useCardEnter();

  useEffect(() => {
    cardEnter.reset();
    cardEnter.animateIn();
  }, [cardEnter, question.id]);

  return (
    <Animated.View style={cardEnter.animatedStyle}>
      <SurfaceCard variant="galaxy" style={styles.card}>
        <Text style={styles.prompt}>{question.prompt}</Text>

        {question.type === 'image' ? (
          <XrayPanel height={220} highlight={{ x: 230, y: 110, r: 18 }} />
        ) : null}

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            const isSelectedOption = selectedAnswerIndex === index;
            const isCorrectOption = correctAnswerIndex !== undefined && correctAnswerIndex === index;
            const isWrongSelected = isAnswered && isSelectedOption && !isCorrectOption;
            const isCorrectHighlight = isAnswered && isCorrectOption;

            return (
              <Pressable
                key={`${question.id}:${index}:${option.label}`}
                onPress={() => !isAnswered && onSelectAnswer(index)}
                disabled={isAnswered}
                accessibilityRole="button"
                accessibilityLabel={option.label}
                accessibilityHint={isAnswered ? t('quizOptionLockedHint') : t('quizOptionSelectHint')}
                accessibilityState={{ selected: isSelectedOption, disabled: isAnswered }}
                style={({ pressed }) => [
                  styles.optionButton,
                  isSelectedOption && !isAnswered && styles.optionButtonSelected,
                  isCorrectHighlight && styles.optionButtonCorrect,
                  isWrongSelected && styles.optionButtonWrong,
                  pressed && !isAnswered && styles.optionButtonPressed,
                ]}
              >
                <View style={[styles.optionMarker, isSelectedOption && styles.optionMarkerSelected]} />
                <Text style={[styles.optionText, isSelectedOption && styles.optionTextSelected]}>{option.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </SurfaceCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space.s3,
  },
  prompt: {
    ...typography.h2,
    color: galaxyColors.textPrimary,
    textAlign: 'center',
    marginVertical: space.s5,
  },
  image: {
    width: '100%',
    height: UI_CONFIG.IMAGE_MAX_HEIGHT,
    borderRadius: radius.rLg,
    backgroundColor: galaxyColors.surfaceMuted,
  },
  optionsContainer: {
    gap: space.s2,
  },
  optionButton: {
    minHeight: UI_CONFIG.BUTTON_HEIGHT,
    width: '100%',
    borderRadius: radius.rLg,
    backgroundColor: galaxyColors.surfaceMuted,
    borderWidth: 1,
    borderColor: galaxyColors.border,
    paddingHorizontal: space.s3,
    paddingVertical: space.s3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.s2,
  },
  optionButtonSelected: {
    backgroundColor: galaxyColors.ctaGradientStart,
    borderColor: galaxy.statusInformation,
  },
  optionButtonPressed: {
    opacity: 0.72,
  },
  optionButtonCorrect: {
    backgroundColor: feedbackColors.success.surface,
    borderColor: galaxy.statusSuccess,
  },
  optionButtonWrong: {
    backgroundColor: feedbackColors.error.surface,
    borderColor: galaxyColors.critical,
  },
  optionMarker: {
    width: space.s2,
    height: space.s2,
    borderRadius: radius.rSm,
    borderWidth: 2,
    borderColor: galaxyColors.borderActive,
    backgroundColor: 'transparent',
  },
  optionMarkerSelected: {
    borderColor: galaxy.textOnAccent,
    backgroundColor: galaxy.textOnAccent,
  },
  optionText: {
    ...typography.bodyRegular,
    color: galaxyColors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  optionTextSelected: {
    color: galaxy.textOnAccent,
    fontWeight: '700',
  },
});
