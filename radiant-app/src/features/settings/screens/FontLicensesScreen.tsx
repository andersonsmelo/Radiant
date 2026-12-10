import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { soraLicense } from '../../../localization/fontLicenses';
import { useCopy } from '../../../localization/localization';
import { space, typography } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';

export default function FontLicensesScreen() {
    const t = useCopy();
    return <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <View style={styles.header}>
            <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('settingsBack')} style={styles.back}>
                <IconSymbol name="chevron.left" size={20} color={galaxyColors.navBlue} />
                <Text style={styles.backLabel}>{t('settingsTitle')}</Text>
            </Pressable>
            <Text testID="font-licenses-title" style={styles.title} accessibilityRole="header">{t('settingsFontLicenses')}</Text>
        </View>
        <ScrollView contentContainerStyle={styles.body}>
            <Text style={styles.title} accessibilityRole="header">{t('settingsSoraTitle')}</Text>
            <Text style={styles.detail}>{t('settingsSoraNotice')}</Text>
            <Text style={styles.detail} selectable accessibilityLanguage="en-US">{soraLicense}</Text>
        </ScrollView>
    </SafeAreaView>;
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: galaxyColors.background },
    header: { paddingHorizontal: space.s3, paddingTop: space.s1, paddingBottom: space.s3, gap: space.s0 },
    back: { minHeight: 48, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space.s0 },
    backLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.navBlue },
    title: { ...typography.h2, lineHeight: undefined, color: galaxyColors.textPrimary },
    body: { gap: space.s2, paddingHorizontal: space.s3, paddingBottom: space.s4 },
    detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
});
