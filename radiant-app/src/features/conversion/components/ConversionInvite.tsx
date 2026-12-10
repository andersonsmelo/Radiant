import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useCopy } from '../../../localization/localization';
import { AppButton } from '../../../components/ui/AppButton';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import { SAMPLE_MINUTES, type ConversionMoment } from '../ConversionService';

type Props = {
    moment: ConversionMoment;
    sampleAvailable: boolean;
    onLearnMore: () => void;
    /** Sem ele não há amostra: as vidas novas precisam chegar à tela que montou o convite. */
    onSample?: () => void;
    busy?: boolean;
};

/**
 * Convite de assinatura da F8 (ADR 2026-11-15): diz o que o aluno ganha, uma
 * vez, sem preço, prazo nem culpa. Quem o monta mantém a saída de sempre
 * ("Voltar", "Continuar") como ação principal; não há animação.
 */
export function ConversionInvite({ moment, sampleAvailable, onLearnMore, onSample, busy }: Props) {
    const t = useCopy();
    const subscriptionName = t('subscriptionName', { appName: t('appName') });
    if (moment === 'unit-complete') {
        return (
            <View style={styles.box}>
                <Text style={styles.body}>{t('previewNextUnit', { subscriptionName })}</Text>
                <AppButton label={t('previewLearnMore')} variant="ghost" onPress={onLearnMore} accessibilityHint={t('previewLearnMoreHint')} />
            </View>
        );
    }
    return (
        <View style={styles.box}>
            <Text style={styles.title}>{t('previewPitch', { subscriptionName })}</Text>
            <Text style={styles.body}>{t('previewNoWait')}</Text>
            <AppButton label={t('previewLearnMore')} variant="secondary" onPress={onLearnMore} accessibilityHint={t('previewLearnMoreHint')} />
            {sampleAvailable && onSample ? (
                <>
                    <AppButton label={t('previewStart', { minutes: SAMPLE_MINUTES })} variant="ghost" disabled={busy} onPress={onSample} />
                    <Text style={styles.caption}>{t('previewNoCharge')}</Text>
                </>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    box: { gap: space.s2 },
    title: { ...typography.bodyStrong, color: galaxyColors.textPrimary, textAlign: 'center' },
    body: { ...typography.bodyRegular, color: galaxyColors.textSecondary, textAlign: 'center' },
    caption: { ...typography.caption, color: galaxyColors.textSecondary, textAlign: 'center' },
});
