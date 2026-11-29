import React from 'react';
import { StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';

import { copyFor, formatShortDate } from '../../../localization/catalog';
import { useLocale } from '../../../localization/localization';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import { GroupedList } from '../../../ui/components/GroupedList';
import { isLargeTextScale } from '../../../ui/accessibility/useLargeTextLayout';
import type { BackupState } from '../progressSync.types';

type ICloudBackupCardProps = {
    /** `null` enquanto o estado ainda não foi lido: esqueleto, nunca branco. */
    state: BackupState | null;
    onToggle: (enabled: boolean) => void;
    busy?: boolean;
    /** Capacidade do binário, distinta de falha temporária de conta/rede. */
    available?: boolean;
};

function errorCopy(error: BackupState['lastError'], t: ReturnType<typeof copyFor>): string | null {
    switch (error) {
        case 'cloud-unavailable':
            return t('settingsBackupCloudError');
        case 'failed':
            return t('settingsBackupFailure');
        case 'incompatible':
            // Não é defeito nem falha passageira: há um backup na nuvem feito
            // por uma versão mais nova do app. Ele NÃO foi sobrescrito, e dizer
            // isso importa — a ação útil é atualizar, não tentar de novo.
            return t('settingsBackupIncompatible', { appName: t('appName') });
        default:
            return null;
    }
}

/**
 * Cartão **Backup no iCloud** do Perfil (spec §7): um interruptor, a data do
 * último backup e um erro que informa sem bloquear. Nenhuma outra tela fala
 * de backup.
 */
export function ICloudBackupCard({ state, onToggle, busy = false, available = true }: ICloudBackupCardProps) {
    const locale = useLocale();
    const t = copyFor(locale);
    const { fontScale } = useWindowDimensions();
    const large = isLargeTextScale(fontScale);
    if (!available) return <GroupedList header={t('settingsProgress')} footer={t('settingsProgressLocal')}>
        <View style={styles.row} accessible accessibilityLabel={t('settingsBackupSoonLabel')} accessibilityState={{ disabled: true }}>
            <Text key={`unavailable-${fontScale}`} style={styles.detail}>{t('settingsBackup')}</Text>
            <Text key={`soon-${fontScale}`} style={styles.detail}>{t('settingsBackupSoon')}</Text>
        </View>
    </GroupedList>;
    if (state === null) return <GroupedList header={t('settingsProgress')}><View style={styles.row} accessibilityRole="progressbar" accessibilityLabel={t('settingsBackupLoadingLabel')}>
        <Text key={`loading-${fontScale}`} style={styles.detail}>{t('settingsBackupLoading')}</Text>
    </View></GroupedList>;
    const error = errorCopy(state.lastError, t);
    return <GroupedList header={t('settingsProgress')}><View style={styles.content}>
        <View style={[styles.row, large && styles.stacked]}>
            <Text key={`label-${fontScale}`} style={styles.label}>{t('settingsBackup')}</Text>
            <Switch accessibilityLabel={t('settingsBackup')} accessibilityHint={t('settingsBackupHint')}
                value={state.enabled} onValueChange={onToggle} disabled={busy}
                trackColor={{ true: galaxyColors.nodeCompletedAccent, false: galaxyColors.surfaceActive }} />
        </View>
        <Text key={`date-${fontScale}`} style={styles.detail}>{state.lastBackupAt ? t('settingsBackupLast', { date: formatShortDate(state.lastBackupAt, locale), time: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(state.lastBackupAt)) }) : t('settingsBackupNone')}</Text>
        {error ? <Text key={`error-${fontScale}`} style={styles.detail} accessibilityRole="alert">{error}</Text> : null}
    </View></GroupedList>;
}
const styles = StyleSheet.create({
    content: { paddingVertical: space.s2, gap: space.s1 },
    row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.s2, flexWrap: 'wrap' },
    stacked: { flexDirection: 'column', alignItems: 'flex-start' },
    label: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary, flexShrink: 1 },
    detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
});
