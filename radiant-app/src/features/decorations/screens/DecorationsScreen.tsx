import React, { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';

import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { StarfieldBackground } from '../../../ui/components/StarfieldBackground';
import { radius, space, typography } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';
import { useCopy, useLocale } from '../../../localization/localization';
import { DECORATIONS, DECORATION_SLOTS, decorationText, type Decoration } from '../catalog';
import { DecorationsService, type DecorationsState } from '../DecorationsService';
import { availableIds, howToEarn } from '../unlocks';
import { DecorationBadge, cardStyle, frameStyles } from '../components/DecorationArt';

type Reading = { state: 'loading' } | { state: 'ready'; data: DecorationsState } | { state: 'unavailable' };

const slotMessages = { moldura: 'decorationFrameSlot', selo: 'decorationBadgeSlot', cartao: 'decorationCardSlot' } as const;

function Preview({ item }: { item: Decoration }) {
  if (item.art.type === 'selo') return <DecorationBadge item={item} size={28} />;
  if (item.art.type === 'cartao') return <View style={[styles.swatch, cardStyle(item), styles.swatchCard]} />;
  const frame = frameStyles(item)!;
  return <View style={frame.outer}><View style={frame.inner}><View style={styles.swatchAvatar} /></View></View>;
}

/** Escolher e equipar decorações, na rota `/decoracoes` (F6). Nada aqui muda o estudo. */
export default function DecorationsScreen() {
  const t = useCopy();
  const locale = useLocale();
  const subscriptionName = t('subscriptionName', { appName: t('appName') });
  // Padrão da casa: o texto refaz o layout quando o tamanho de fonte muda com a tela aberta.
  const { fontScale } = useWindowDimensions();
  const [reading, setReading] = useState<Reading>({ state: 'loading' });
  const [equippedIds, setEquippedIds] = useState<Record<string, string | undefined>>({});
  const busy = useRef(false);

  const load = useCallback(() => {
    let alive = true;
    DecorationsService.sync().then(data => {
      if (!alive) return;
      setReading({ state: 'ready', data });
      setEquippedIds(Object.fromEntries(Object.entries(data.equipped).map(([slot, item]) => [slot, item?.id])));
    }, () => { if (alive) setReading({ state: 'unavailable' }); });
    return () => { alive = false; };
  }, []);
  useFocusEffect(load);

  const toggle = useCallback(async (item: Decoration, isEquipped: boolean) => {
    if (busy.current) return;
    busy.current = true;
    try {
      if (await DecorationsService.equip(item.slot, isEquipped ? null : item.id)) {
        setEquippedIds(current => ({ ...current, [item.slot]: isEquipped ? undefined : item.id }));
      }
    } finally {
      busy.current = false;
    }
  }, []);

  const available = reading.state === 'ready' ? availableIds(reading.data.unlocked, reading.data.subscriber) : new Set<string>();

  return (
    <View style={styles.root}>
      <StarfieldBackground backgroundColor={galaxyColors.background} starCount={120} />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('heartsBack')} hitSlop={space.s1}
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
            <IconSymbol name="chevron.left" size={20} color={galaxyColors.navBlue} />
            <Text key={`t1-${fontScale}`} style={styles.backLabel}>{t('heartsBack')}</Text>
          </Pressable>
          <Text key={`t2-${fontScale}`} style={styles.title} accessibilityRole="header">{t('profileDecorationsTitle')}</Text>
          <Text key={`t3-${fontScale}`} style={styles.detail}>{t('decorationDescription')}</Text>
        </View>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {reading.state === 'loading' ? <Text key={`t4-${fontScale}`} style={styles.detail}>{t('decorationLoading')}</Text>
            : reading.state === 'unavailable' ? <Text key={`t5-${fontScale}`} style={styles.detail} accessibilityRole="alert">{t('decorationUnavailable')}</Text>
              : DECORATION_SLOTS.map(({ slot }) => <View key={slot} style={styles.section}>
                <Text key={`t6-${fontScale}`} style={styles.sectionTitle} accessibilityRole="header">{t(slotMessages[slot])}</Text>
                {DECORATIONS.filter(d => d.slot === slot).map(item => {
                  // Moldura é feminina e selo e cartão, masculinos; em espanhol (marco, insignia, tarjeta) é o contrário.
                  const feminine = locale === 'es' ? item.slot !== 'moldura' : item.slot === 'moldura';
                  const { name, description } = decorationText(item, locale);
                  const isEquipped = equippedIds[slot] === item.id && available.has(item.id);
                  const exclusiveLocked = !available.has(item.id) && item.rule.kind === 'assinante';
                  const locked = !available.has(item.id) && !exclusiveLocked;
                  const state = t(feminine ? 'decorationLockedFemale' : 'decorationLocked');
                  const requirement = locked ? howToEarn(item.rule, locale) : '';
                  const status = isEquipped ? t(feminine ? 'decorationEquippedFemale' : 'decorationEquipped')
                    : exclusiveLocked ? t(feminine ? 'decorationExclusiveFemale' : 'decorationExclusive', { name: subscriptionName })
                      : locked ? t('decorationLockedStatus', { state, requirement })
                        : t(feminine ? 'decorationEarnedFemale' : 'decorationEarned');
                  const body = <>
                    <View style={styles.preview}><Preview item={item} /></View>
                    <View style={styles.itemText}>
                      <Text key={`t7-${fontScale}`} style={styles.itemName}>{name}</Text>
                      <Text key={`t8-${fontScale}`} style={styles.detail}>{description}</Text>
                      <Text key={`t9-${fontScale}`} style={[styles.status, isEquipped && styles.statusOn]}>
                        {status}
                      </Text>
                    </View>
                  </>;
                  if (locked) {
                    return <View key={item.id} style={[styles.item, styles.itemLocked]} accessible
                      accessibilityLabel={t('decorationLockedLabel', { name, state, requirement })}>{body}</View>;
                  }
                  const label = t('decorationActionLabel', { name, status });
                  return <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={label}
                    accessibilityState={{ selected: isEquipped }}
                    onPress={() => exclusiveLocked ? router.push('/subscription') : void toggle(item, isEquipped)}
                    style={({ pressed }) => [styles.item, isEquipped && styles.itemEquipped, pressed && styles.pressed]}>
                    {body}
                  </Pressable>;
                })}
              </View>)}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: galaxyColors.background },
  safe: { flex: 1 },
  header: { paddingHorizontal: space.s3, paddingTop: space.s1, paddingBottom: space.s3, gap: space.s2 },
  back: { minHeight: 48, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space.s0 },
  pressed: { opacity: 0.7 },
  backLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.navBlue },
  title: { ...typography.h2, lineHeight: undefined, color: galaxyColors.textPrimary },
  detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
  scroll: { flex: 1 },
  content: { paddingHorizontal: space.s3, paddingBottom: space.s6, gap: space.s5 },
  section: { gap: space.s2 },
  sectionTitle: { ...typography.bodyStrong, lineHeight: undefined, color: galaxyColors.textSecondary },
  item: { minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: space.s3, padding: space.s3, borderRadius: radius.rMd,
    backgroundColor: galaxyColors.surface, borderWidth: 1, borderColor: galaxyColors.border },
  itemEquipped: { borderWidth: 2, borderColor: galaxyColors.navBlue },
  itemLocked: { backgroundColor: galaxyColors.backgroundAlt },
  preview: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  swatch: { width: 44, height: 32 },
  swatchCard: { padding: 0, borderRadius: radius.rMd / 2 },
  swatchAvatar: { width: 28, height: 28, borderRadius: 999, backgroundColor: galaxyColors.surfaceMuted },
  itemText: { flex: 1, minWidth: 0, gap: space.s0 },
  itemName: { ...typography.bodyStrong, lineHeight: undefined, color: galaxyColors.textPrimary },
  status: { ...typography.caption, lineHeight: undefined, color: galaxyColors.textSecondary },
  statusOn: { color: galaxyColors.textPrimary },
});
