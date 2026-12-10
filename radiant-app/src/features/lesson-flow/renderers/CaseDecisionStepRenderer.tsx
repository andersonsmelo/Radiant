import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { CaseDecisionPayload } from '../../../types/learningActivity';
import { semanticColors } from '../../../ui/semantic-colors';
import { layout, typography } from '../../../ui/styles';
import { MultipleChoiceStepRenderer } from './MultipleChoiceStepRenderer';
import { useCopy } from '../../../localization/localization';

export function CaseDecisionStepRenderer({ payload, selectedOptionId, onSelect, submitted = false, confirmationLabel }: {
    payload: CaseDecisionPayload;
    selectedOptionId?: string;
    onSelect: (id: string) => void;
    submitted?: boolean;
    confirmationLabel?: string;
}) {
    const t = useCopy();
    const phaseLabels = {
        decision: t('lessonCasePhaseDecision'),
        reason: t('lessonCasePhaseReason'),
        support: t('lessonCasePhaseSupport'),
    };
    return <View style={layout.stackSm}>
        {payload.phase ? <Text accessibilityRole="header" style={styles.phase}>{phaseLabels[payload.phase]}</Text> : null}
        {payload.context ? <Text style={styles.context}>{payload.context}</Text> : null}
        <MultipleChoiceStepRenderer
            payload={{ prompt: payload.prompt, options: payload.options, correctOptionId: payload.correctOptionId, explanation: '' }}
            selectedOptionId={selectedOptionId} onSelect={onSelect}
            submitted={submitted} confirmationLabel={confirmationLabel ?? t('lessonCheckAnswer')}
        />
    </View>;
}

const styles = StyleSheet.create({
    phase: { ...typography.caption, color: semanticColors.galaxy.textSecondary },
    context: { ...typography.bodyRegular, color: semanticColors.galaxy.textPrimary },
});
