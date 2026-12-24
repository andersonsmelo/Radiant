import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { RTG_FIGURE_CREDITS, RTG_IMAGES } from '../../student-checkpoints/batches/rtgImages';
import { creditsMetadataEnUS, creditsMetadataEs, localizeCreditAuthorEnUS, localizeCreditAuthorEs } from '../../../localization/creditsMetadata';
import { formatCount } from '../../../localization/formats';
import { useCopy, useLocale } from '../../../localization/localization';
import { radius, space, typography } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';

/** CC BY exige o crédito: nenhuma build com imagem CC BY sai sem esta tela. */
export default function ImageCreditsScreen(): React.ReactElement {
  const locale = useLocale();
  const t = useCopy();
  return <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
    <View style={styles.header}>
      <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('settingsBack')} style={styles.back}>
        <IconSymbol name="chevron.left" size={20} color={galaxyColors.navBlue} />
        <Text style={styles.backLabel}>{t('settingsTitle')}</Text>
      </Pressable>
      <Text style={styles.title} accessibilityRole="header" testID="image-credits-title">{t('settingsCredits')}</Text>
    </View>
    <ScrollView contentContainerStyle={styles.list}>
      {[
        { type: 'radiograph', items: RTG_IMAGES },
        { type: 'illustration', items: RTG_FIGURE_CREDITS },
      ].flatMap(({ type, items }) => items.map((credit, index) => {
        const image = type === 'radiograph';
        const number = formatCount(index + 1, locale);
        const { metadata = credit, author } = {
          'pt-BR': { metadata: credit, author: credit.author },
          'en-US': { metadata: creditsMetadataEnUS[credit.id], author: localizeCreditAuthorEnUS(credit.author) },
          es: { metadata: creditsMetadataEs[credit.id], author: localizeCreditAuthorEs(credit.author) },
        }[locale];
        const license = credit.license === 'Domínio público' ? t('creditsPublicDomain') : credit.license;
        return <View key={credit.id} style={styles.card}>
          <Text style={styles.name}>{t(image ? 'creditsRadiograph' : 'creditsIllustration', { number })}</Text>
          <Text style={styles.detail}>{metadata.alt}</Text>
          <Text style={styles.detail}>{t('creditsAuthor', { author })}</Text>
          <Text style={styles.detail}>{t('creditsLicense', { license })}</Text>
          <Text style={styles.detail}>{t('creditsModification', { modification: metadata.modification })}</Text>
          {/* O cadastro junta duas páginas de origem com " e "; cada uma ganha o seu link, numerado. */}
          {credit.sourcePage.split(' e ').map((page, position, pages) => {
            const suffix = pages.length > 1 ? ` ${formatCount(position + 1, locale)}` : '';
            const sourceLabel = t(image ? 'creditsOpenRadiographSource' : 'creditsOpenIllustrationSource', { number });
            return <Pressable key={page} accessibilityRole="link" accessibilityLabel={suffix ? `${sourceLabel} (${suffix.trim()})` : sourceLabel}
              onPress={() => { void Linking.openURL(page).catch(() => undefined); }} style={styles.link}>
              <Text style={styles.linkLabel}>{t('creditsViewSource')}{suffix}</Text>
            </Pressable>;
          })}
          <Pressable accessibilityRole="link" accessibilityLabel={t(image ? 'creditsOpenRadiographLicense' : 'creditsOpenIllustrationLicense', { number })}
            onPress={() => { void Linking.openURL(credit.licenseUrl).catch(() => undefined); }} style={styles.link}>
            <Text style={styles.linkLabel}>{t('creditsViewLicense')}</Text>
          </Pressable>
        </View>;
      }))}
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: galaxyColors.background },
  header: { paddingHorizontal: space.s3, paddingTop: space.s1, paddingBottom: space.s3, gap: space.s2 },
  back: { minHeight: 48, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space.s0 },
  backLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.navBlue },
  title: { ...typography.h2, lineHeight: undefined, color: galaxyColors.textPrimary },
  list: { paddingHorizontal: space.s3, paddingBottom: space.s4, gap: space.s2 },
  card: { padding: space.s3, gap: space.s1, borderRadius: radius.rXl, borderWidth: 1, borderColor: galaxyColors.border, backgroundColor: galaxyColors.surfaceActive },
  name: { ...typography.bodyRegular, lineHeight: undefined, fontWeight: '700', color: galaxyColors.textPrimary },
  detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
  link: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  linkLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.navBlue },
});
