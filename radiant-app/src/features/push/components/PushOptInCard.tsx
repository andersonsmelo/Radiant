/**
 * src/features/push/components/PushOptInCard.tsx
 */

import React, { useState } from 'react';
import { Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useCopy } from '../../../localization/localization';
import { Card } from '../../../components/ui/Card';
import { PrimaryButton } from '../../../components/ui/PrimaryButton';
import { PushService } from '../services/PushService';
import { space, typography } from '../../../ui/styles';
import { TelemetryService } from '../../telemetry/TelemetryService';
import { galaxyColors } from '../../../ui/theme';

interface Props {
    onDismiss: () => void;
}

export const PushOptInCard = ({ onDismiss }: Props) => {
    const t = useCopy();
    const [loading, setLoading] = useState(false);
    const { fontScale } = useWindowDimensions();

    const handleEnable = async () => {
        setLoading(true);
        TelemetryService.track('push_optin_accepted');
        try {
            await PushService.setOptIn(true);
            // Force a schedule check immediately since they just opted in
            await PushService.scheduleDailyIfEligible({ reason: 'optin_immediate' });
        } catch (cause) {
            // O aceite fica registrado e a próxima abertura de Estude reagenda.
            // Sem isto o cartão ficava preso em "Ativando..." (simulador,
            // 2026-10-16).
            console.error('[PushOptInCard] Falha ao ativar o lembrete:', cause);
        } finally {
            setLoading(false);
            onDismiss();
        }
    };

    const handleDismiss = async () => {
        TelemetryService.track('push_optin_declined');
        await PushService.setOptIn(false);
        onDismiss();
    };

    // Remount only native text after a scale change; keep an in-flight opt-in intact.
    return (
        <Card style={styles.card}>
            <Text key={`title-${fontScale}`} style={styles.title}>{t('pushOptInTitle')}</Text>
            <Text key={`body-${fontScale}`} style={styles.body}>
                {t('pushOptInBody')}
            </Text>

            <PrimaryButton
                onPress={handleEnable}
                style={styles.primaryBtn}
                disabled={loading}
            >
                {loading ? t('pushEnabling') : t('pushEnable')}
            </PrimaryButton>

            <TouchableOpacity onPress={handleDismiss} style={styles.secondaryBtn} accessibilityRole="button">
                <Text key={`secondary-${fontScale}`} style={styles.secondaryText}>{t('pushNotNow')}</Text>
            </TouchableOpacity>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginTop: space.s6,
        borderWidth: 1,
        borderColor: galaxyColors.border,
        backgroundColor: galaxyColors.surface,
        alignItems: 'center',
        padding: space.s5,
    },
    title: {
        ...typography.h3,
        lineHeight: undefined,
        color: galaxyColors.textPrimary,
        marginBottom: space.s2,
        textAlign: 'center',
    },
    body: {
        ...typography.body,
        color: galaxyColors.textSecondary,
        textAlign: 'center',
        marginBottom: space.s5,
        lineHeight: undefined,
    },
    primaryBtn: {
        width: '100%',
        marginBottom: space.s3,
    },
    secondaryBtn: {
        padding: space.s2,
    },
    secondaryText: {
        ...typography.body,
        color: galaxyColors.textSecondary,
    },
});
