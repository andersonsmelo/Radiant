import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { ExternalLink } from '../../../../components/external-link';
import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { useCopy, useLocale } from '../../../localization/localization';
import { legalLinksFor } from '../../../config/legal';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import { GroupedList } from '../../../ui/components/GroupedList';

interface LegalLinksCardProps { footer?: React.ReactNode }

export function LegalLinksCard({ footer }: LegalLinksCardProps = {}) {
  const t = useCopy();
  const links = legalLinksFor(useLocale());
  const settingsLinks = [{ ...links.privacy, label: t('settingsLegalPrivacy') }, links.terms, links.support];
  const { fontScale } = useWindowDimensions();
  return <GroupedList>
    {settingsLinks.map(link => <ExternalLink key={link.href} href={link.href} asChild>
      {/* O Link com asChild descarta estilo em função: a linha fica numa View, senão a seta cai para baixo do rótulo. */}
      <Pressable accessibilityRole="link" accessibilityLabel={link.label} accessibilityHint={link.accessibilityHint}>
        {({ pressed }) => <View testID="legal-link-row" style={[styles.row, pressed && styles.pressed]}>
          <Text key={`label-${fontScale}`} style={styles.label}>{link.label}</Text>
          <IconSymbol name="chevron.right" size={20} color={galaxyColors.textSecondary} />
        </View>}
      </Pressable>
    </ExternalLink>)}
    {footer}
  </GroupedList>;
}
const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: space.s2, paddingVertical: space.s2 },
  label: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary, flex: 1 },
  pressed: { opacity: 0.7 },
});
