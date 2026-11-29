import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AnimatedProgressBar } from '../../../components/ui/AnimatedProgressBar';
import { DecorativeIcon } from '../../../components/ui/DecorativeIcon';
import { HeartsCountPill } from '../../../ui/components/HUD';
import { galaxyColors } from '../../../ui/theme';
import { radius, space, typography } from '../../../ui/styles';
import { useCopy } from '../../../localization/localization';

type QuizTopBarProps = {
  questionIndex: number;
  totalQuestions: number;
  hearts: number;
  maxHearts: number;
  /**
   * `HeartsSnapshot.status === 'unlimited'` — o mesmo predicado que faz o
   * `spend` não descontar. Não é o `SubscriptionStatus`: o cache da assinatura
   * só vira vidas ilimitadas quando `applyToHearts` roda, e ler o cache aqui
   * mostraria ∞ numa janela em que errar ainda custa.
   */
  unlimited?: boolean;
  onClose: () => void;
};

/**
 * Linha única no topo do quiz: fechar, progresso e vidas.
 *
 * Substitui a barra + texto "5/5" + anel de progresso que a tela declarava
 * separadamente. A barra aqui não carrega `accessibilityLabel` de progresso —
 * quem anuncia a posição é a contagem visível "Pergunta X de Y" da Task 6.
 * Duas fontes anunciariam a mesma coisa duas vezes.
 */
export function QuizTopBar({
  questionIndex,
  totalQuestions,
  hearts,
  maxHearts,
  unlimited = false,
  onClose,
}: QuizTopBarProps) {
  const t = useCopy();
  return (
    <View style={styles.row}>
      <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel={t('quizTopBarCloseA11y')} style={styles.iconButton}>
        <DecorativeIcon name="close" size={22} color={galaxyColors.textPrimary} />
      </Pressable>
      <View style={styles.barSlot}>
        <AnimatedProgressBar ratio={(questionIndex + 1) / Math.max(1, totalQuestions)} height={10} />
      </View>
      {/* Assinante não vê corações: a spec troca as vidas por ∞, e mostrar os
          dois juntos sugeriria que ainda há o que perder. */}
      {unlimited ? (
        <Text style={styles.infinity} accessibilityRole="text" accessibilityLabel={t('quizTopBarUnlimitedLivesA11y')}>
          ∞
        </Text>
      ) : (
        <HeartsCountPill hearts={hearts} maxHearts={maxHearts} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.s2, width: '100%' },
  barSlot: { flex: 1 },
  infinity: { ...typography.h3, color: galaxyColors.heartFull },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: radius.rXl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: galaxyColors.surfaceActive,
    borderWidth: 1,
    borderColor: galaxyColors.border,
  },
});
