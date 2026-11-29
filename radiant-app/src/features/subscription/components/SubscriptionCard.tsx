import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { GroupedList } from '../../../ui/components/GroupedList';
import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import type { SubscriptionStatus } from '../subscription.types';
import { copyFor, formatShortDate, type AppLocale } from '../../../localization/catalog';
import { useLocale } from '../../../localization/localization';
import { MAX_HEARTS } from '../../hearts/HeartsService';

type SubscriptionCardProps = {
    /** `null` enquanto o cache ainda não foi lido: esqueleto, nunca branco. */
    status: SubscriptionStatus | null;
    onOpen: () => void;
};

function describe(status: SubscriptionStatus, locale: AppLocale): { headline: string; detail: string; action: string } {
    const t = copyFor(locale);
    const name = t('subscriptionName', { appName: t('appName') });
    switch (status.kind) {
        case 'none':
            return { headline: name, detail: t('subscriptionIntro'), action: t('subscriptionCardKnow') };
        case 'pending':
            // O sistema não avisa a recusa. A tela precisa continuar acessível.
            return { headline: name, detail: t('subscriptionCardPending'), action: t('subscriptionCardView') };
        case 'unlimited': {
            const date = formatShortDate(status.expiresAt, locale);
            const key = status.willRenew === null ? 'subscriptionCardActive'
                : status.willRenew ? 'subscriptionCardRenewing' : 'subscriptionCardCancelled';
            return { headline: t('subscriptionCardActiveTitle'), detail: t(key, { date }), action: t('subscriptionCardManage') };
        }
        case 'expired':
            return {
                headline: t('subscriptionCardExpired'),
                detail: t('subscriptionCardRefill', { count: new Intl.NumberFormat(locale).format(MAX_HEARTS) }),
                action: t('subscriptionCardRenew'),
            };
    }
}

/**
 * Cartão **Assinatura** do Perfil (spec §3.5): estado e a porta para a tela
 * de assinatura. Sem palavra de infraestrutura — nada de loja, recibo ou
 * transação; só o que o aluno tem e quando renova.
 */
export function SubscriptionCard({ status, onOpen }: SubscriptionCardProps) {
    const { fontScale } = useWindowDimensions();
    const locale = useLocale();
    const t = copyFor(locale);
    if (status === null) return <GroupedList><View style={styles.row} accessibilityRole="progressbar" accessibilityLabel={t('subscriptionCardLoadingLabel')}>
        <Text key={`loading-${fontScale}`} style={styles.detail}>{t('subscriptionCardLoading')}</Text>
    </View></GroupedList>;
    const { headline, detail, action } = describe(status, locale);
    return <GroupedList><Pressable onPress={onOpen} accessibilityRole="button" accessibilityLabel={action}
        accessibilityHint={t('subscriptionCardHint', { headline, detail })} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
        <View style={styles.copy}>
            <Text key={`title-${fontScale}`} style={styles.headline}>{headline}</Text>
            <Text key={`detail-${fontScale}`} style={styles.detail}>{detail}</Text>
        </View>
        <IconSymbol name="chevron.right" size={20} color={galaxyColors.textSecondary} />
    </Pressable></GroupedList>;
}
const styles = StyleSheet.create({
    row: { minHeight: 56, paddingVertical: space.s2, flexDirection: 'row', alignItems: 'center', gap: space.s2 },
    copy: { flex: 1, minWidth: 0, gap: space.s0 },
    headline: { ...typography.bodyStrong, lineHeight: undefined, color: galaxyColors.textPrimary },
    detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
    pressed: { opacity: 0.7 },
});
