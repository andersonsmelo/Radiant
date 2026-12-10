import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { copyFor } from '../../../localization/catalog';
import { formatCount } from '../../../localization/formats';
import { useLocale } from '../../../localization/localization';
import { HeartIcon } from '../../../ui/components/HudIcons';
import { AppButton } from '../../../components/ui/AppButton';
import { galaxyColors } from '../../../ui/theme';
import { radius, space, typography } from '../../../ui/styles';
import type { HeartsSnapshot } from '../hearts.types';
import { useNow } from '../../../ui/useNow';
import type { ConversionService } from '../../conversion/ConversionService';
import { ConversionInvite } from '../../conversion/components/ConversionInvite';
import { useConversionInvite } from '../../conversion/useConversionInvite';

type HeartsSheetProps = {
  visible: boolean;
  snapshot: HeartsSnapshot;
  dueReviewCount: number;
  storeAvailable: boolean;
  onClose: () => void;
  onReview: () => void;
  onSubscribe: () => void;
  nowMs?: number;
  /**
   * F8: recebe as vidas da amostra. A tela passa a guardá-las e fecha a folha;
   * sem esta prop, a amostra não é oferecida.
   */
  onHeartsChanged?: (snapshot: HeartsSnapshot) => void;
  /**
   * F8: a tela diz que o estudo está numa pausa (entre um passo e outro, ou o
   * contador da Estude). Sem isso não há convite: ele nunca entra no meio de
   * uma questão (revisão da F8).
   */
  inviteAllowed?: boolean;
  conversion?: Pick<ConversionService, 'peekInvite' | 'markInviteSeen' | 'takeSample'>;
};

function waitCopy(snapshot: HeartsSnapshot, nowMs: number, t: ReturnType<typeof copyFor>): string {
  if (snapshot.status === 'full') return t('heartsFull');
  if (snapshot.status === 'unlimited') return t('heartsUnlimitedStatus');
  if (snapshot.nextRefillAt === null) return t('heartsRefillSoon');

  const remainingMs = Math.max(0, Date.parse(snapshot.nextRefillAt) - nowMs);
  const minutes = Math.max(1, Math.ceil(remainingMs / 60_000));
  return t('heartsRefillIn', { minutes });
}

export function HeartsSheet({
  visible,
  snapshot,
  dueReviewCount,
  storeAvailable,
  onClose,
  onReview,
  onSubscribe,
  nowMs,
  onHeartsChanged,
  inviteAllowed = false,
  conversion,
}: HeartsSheetProps) {
  const locale = useLocale();
  const t = copyFor(locale);
  const now = useNow(visible && nowMs === undefined && snapshot.nextRefillAt !== null);
  // Só sem vidas: é o momento em que a assinatura muda algo agora (ADR 2026-11-15).
  const { invite, takeSample } = useConversionInvite('hearts-empty', visible && inviteAllowed && storeAvailable && snapshot.status === 'empty', conversion);
  const [sampling, setSampling] = React.useState(false);
  if (snapshot.status === 'unlimited') return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('heartsClose')}
        />
        <View style={styles.sheet} accessibilityViewIsModal>
          <View style={styles.handle} />
          <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            <Text accessibilityRole="header" style={styles.title}>
              {t(snapshot.count === 0 ? 'heartsEmpty' : 'heartsTitle')}
            </Text>
            <View style={styles.hearts} accessible accessibilityLabel={t('heartsCount', { count: formatCount(snapshot.count, locale) })}>
              {[0, 1, 2, 3, 4].map(index => (
                <HeartIcon key={index} size={40} filled={index < snapshot.count} />
              ))}
            </View>
            <Text style={styles.body}>
              {t('heartsOptions')}
            </Text>

            <Text style={styles.waitText}>{waitCopy(snapshot, nowMs ?? now, t)}</Text>

            {dueReviewCount > 0 ? (
              <AppButton label={t('heartsReviewNow')} variant="galaxy" onPress={onReview} />
            ) : null}

            {storeAvailable && invite ? (
              <ConversionInvite
                moment="hearts-empty"
                sampleAvailable={invite.sampleAvailable}
                onLearnMore={onSubscribe}
                busy={sampling}
                onSample={onHeartsChanged ? () => {
                  setSampling(true);
                  void takeSample().then((next) => { if (next) onHeartsChanged(next); }).finally(() => setSampling(false));
                } : undefined}
              />
            ) : storeAvailable ? (
              <Pressable accessibilityRole="link" onPress={onSubscribe} style={styles.subscribe}>
                <Text style={styles.subscribeText}>{t('subscriptionUnlimitedLives')}</Text>
              </Pressable>
            ) : (
              <Text style={styles.unavailable}>{t('heartsStoreUnavailable')}</Text>
            )}

            <AppButton label={t('heartsBack')} variant={dueReviewCount > 0 ? 'ghost' : 'galaxy'} onPress={onClose} />
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: galaxyColors.scrim,
  },
  sheet: {
    borderTopLeftRadius: radius.rLg,
    borderTopRightRadius: radius.rLg,
    borderWidth: 1,
    borderColor: galaxyColors.border,
    backgroundColor: galaxyColors.backgroundAlt,
    maxHeight: '100%',
    flexShrink: 1,
    paddingTop: space.s2,
  },
  scroll: { flexShrink: 1 },
  content: { padding: space.s3, paddingBottom: space.s4, gap: space.s2 },
  hearts: { flexDirection: 'row', justifyContent: 'center', gap: space.s1 },
  subscribe: { minHeight: 48, justifyContent: 'center', alignItems: 'center' },
  subscribeText: { ...typography.body, color: galaxyColors.navBlue, textDecorationLine: 'underline', textAlign: 'center' },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: galaxyColors.border,
  },
  title: { ...typography.h2, color: galaxyColors.textPrimary },
  body: { ...typography.bodyRegular, color: galaxyColors.textSecondary },
  waitText: { ...typography.bodyRegular, color: galaxyColors.textSecondary },
  unavailable: { ...typography.caption, color: galaxyColors.textSecondary, textAlign: 'center' },
});
