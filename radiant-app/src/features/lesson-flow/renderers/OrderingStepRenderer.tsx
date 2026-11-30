import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { OrderingPayload } from '../../../types/learningActivity';
import { galaxyColors } from '../../../ui/theme';
import { semanticColors } from '../../../ui/semantic-colors';
import { pieceRelief, radius, space, typography } from '../../../ui/styles';
import { AppButton } from '../../../components/ui/AppButton';
import { CheckIcon } from '../../../ui/components/VerdictIcons';
import { decodeInteractionIdSequence, encodeInteractionIdSequence } from './InteractionAnswerValue';
import { useCopy } from '../../../localization/localization';

type OrderingStepRendererProps = {
    payload: OrderingPayload;
    value?: string;
    onChange: (value: string) => void;
    submitted?: boolean;
    confirmationLabel?: string;
};

export function OrderingStepRenderer({ payload, value, onChange, submitted = false, confirmationLabel }: OrderingStepRendererProps) {
    const t = useCopy();
    const confirm = confirmationLabel ?? t('lessonContinue');
    // Arrows beside the label leave a column so narrow that large text breaks words into syllables.
    const stacked = useWindowDimensions().fontScale >= 1.3;
    const decoded = decodeInteractionIdSequence(value);
    const itemIds = payload.items.map((item) => item.id);
    const currentOrder = decoded.length === itemIds.length && decoded.every((id) => itemIds.includes(id))
        ? decoded
        : itemIds;

    const move = (index: number, direction: -1 | 1) => {
        const destination = index + direction;
        if (submitted || destination < 0 || destination >= currentOrder.length) {
            return;
        }
        const next = [...currentOrder];
        [next[index], next[destination]] = [next[destination], next[index]];
        onChange(encodeInteractionIdSequence(next));
    };

    return (
        <View style={styles.activity}>
            <Text style={styles.prompt}>{payload.prompt}</Text>
            <View style={styles.list}>
                {currentOrder.map((id, index) => {
                    const item = payload.items.find((candidate) => candidate.id === id);
                    if (!item) return null;
                    const first = index === 0;
                    const last = index === currentOrder.length - 1;
                    return (
                        <View key={id} style={styles.relief}>
                        <View testID="ordering-item-lip" pointerEvents="none" style={styles.lip} />
                        <View style={[styles.itemRow, stacked && styles.itemRowStacked]}>
                            <Text style={styles.position}>{index + 1}</Text>
                            <Text style={[styles.itemLabel, stacked && styles.itemLabelStacked]}>{item.label}</Text>
                            <View style={styles.controls}>
                                <Pressable
                                    onPress={() => move(index, -1)}
                                    disabled={submitted || first}
                                    accessibilityRole="button"
                                    accessibilityLabel={t('lessonOrderingMoveUpA11y', { label: item.label })}
                                    accessibilityState={{ disabled: submitted || first }}
                                    style={[styles.moveButton, (submitted || first) && styles.disabled]}
                                >
                                    <Text style={styles.moveLabel}>↑</Text>
                                </Pressable>
                                <Pressable
                                    onPress={() => move(index, 1)}
                                    disabled={submitted || last}
                                    accessibilityRole="button"
                                    accessibilityLabel={t('lessonOrderingMoveDownA11y', { label: item.label })}
                                    accessibilityState={{ disabled: submitted || last }}
                                    style={[styles.moveButton, (submitted || last) && styles.disabled]}
                                >
                                    <Text style={styles.moveLabel}>↓</Text>
                                </Pressable>
                            </View>
                        </View>
                        </View>
                    );
                })}
            </View>
            {/* Botão, e não a peça de alternativa: igual aos itens, ele parecia mais um item da lista. */}
            <AppButton
                variant="secondary"
                label={value === undefined ? t('lessonOrderingSelectCta') : t('lessonOrderingSelectedCta')}
                icon={value === undefined ? undefined : (
                    <View testID="ordering-selected-mark" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                        <CheckIcon size={16} color={galaxy.statusInformation} />
                    </View>
                )}
                disabled={submitted}
                onPress={() => { if (!submitted) onChange(encodeInteractionIdSequence(currentOrder)); }}
                // O rótulo lido não muda (roteiros e leitores o conhecem); a dica diz que já está escolhida.
                accessibilityLabel={t('lessonOrderingSelectCta')}
                accessibilityHint={submitted ? t('lessonAnswerAlreadyCheckedHint') : value === undefined ? t('lessonOrderingSelectHint', { confirm }) : t('lessonOrderingSelectedHint', { confirm })}
            />
        </View>
    );
}

const galaxy = semanticColors.galaxy;

const styles = StyleSheet.create({
    activity: { gap: space.s3 },
    prompt: { ...typography.h3, color: galaxy.textPrimary },
    list: { gap: space.s2 },
    // Mesmo lábio das peças de resposta (`pieceRelief`); o item não desce porque quem se toca são as setas.
    relief: pieceRelief(radius.rLg).wrap,
    lip: { ...pieceRelief(radius.rLg).lip, backgroundColor: galaxyColors.backgroundAlt },
    itemRow: {
        minHeight: 60,
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.s2,
        paddingLeft: space.s3,
        borderRadius: radius.rLg,
        borderWidth: 2,
        borderColor: galaxy.border,
        backgroundColor: galaxyColors.surface,
        overflow: 'hidden',
    },
    position: { ...typography.bodyStrong, color: galaxy.statusInformation },
    itemLabel: { ...typography.bodyRegular, color: galaxy.textPrimary, flex: 1, paddingVertical: space.s2 },
    itemRowStacked: { flexDirection: 'column', alignItems: 'stretch', paddingTop: space.s2 },
    itemLabelStacked: { flex: 0 },
    controls: { flexDirection: 'row' },
    moveButton: {
        minWidth: 44,
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderLeftWidth: 1,
        borderColor: galaxy.border,
    },
    disabled: { opacity: 0.32 },
    moveLabel: { ...typography.bodyStrong, color: galaxy.textPrimary },
});
