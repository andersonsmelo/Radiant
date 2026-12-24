import React, { useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import type { ExplainerPayload } from '../../../types/learningActivity';
import { useCopy } from '../../../localization/localization';
import { ExplainerVideo } from './ExplainerVideo';
import { MultipleChoiceStepRenderer } from './MultipleChoiceStepRenderer';
import { TapChip, f2Styles } from './TapChip';

type Props = { payload: ExplainerPayload; value?: string; onChange: (value: string) => void; submitted?: boolean; confirmationLabel?: string };

/**
 * Animação explicativa: cada passo mostra a pausa dele no vídeo, com a legenda
 * embaixo. A pergunta aparece quando o aluno chega ao último passo e continua na
 * tela se ele voltar para rever. Só a resposta sobe por `onChange`; o passo em
 * que o aluno está é estado da tela. Quem volta com resposta dada vê o fim.
 */
export function ExplainerStepRenderer({ payload, value, onChange, submitted = false, confirmationLabel }: Props) {
    const t = useCopy();
    const { steps } = payload;
    const last = steps.length - 1;
    const [current, setCurrent] = useState(value || submitted ? last : 0);
    const [reachedEnd, setReachedEnd] = useState(current === last);
    const step = steps[current];

    const show = (index: number) => {
        setCurrent(index);
        const questionIsNew = index === last && !reachedEnd;
        if (questionIsNew) setReachedEnd(true);
        // O foco do leitor de tela fica no botão: a etapa nova é anunciada, com o que o desenho mostra.
        AccessibilityInfo.announceForAccessibility([
            t('lessonExplainerPart', { current: index + 1, total: steps.length }), steps[index].caption, steps[index].description,
            ...(questionIsNew ? [t('lessonExplainerReady')] : []),
        ].join(' '));
    };

    return (
        <View style={f2Styles.activity}>
            <Text style={f2Styles.prompt}>{payload.prompt}</Text>
            <View testID="explainer-figure" accessible accessibilityRole="image" accessibilityLabel={step.description}>
                <ExplainerVideo videoId={payload.videoId} index={current} />
            </View>
            <Text style={f2Styles.secondary}>{t('lessonExplainerPart', { current: current + 1, total: steps.length })}</Text>
            <Text testID="explainer-caption" style={f2Styles.body}>{step.caption}</Text>
            <View style={f2Styles.wrap}>
                <View style={current === 0 ? styles.off : undefined}>
                    <TapChip testID="explainer-back" label={t('lessonExplainerBack')} accessibilityLabel={t('lessonExplainerBackA11y')}
                        disabled={current === 0} onPress={() => show(current - 1)} />
                </View>
                <View style={current === last ? styles.off : undefined}>
                    <TapChip testID="explainer-next" label={t('lessonExplainerNext')} accessibilityLabel={t('lessonExplainerNextA11y')}
                        disabled={current === last} onPress={() => show(current + 1)} />
                </View>
            </View>
            {reachedEnd ? (
                <MultipleChoiceStepRenderer
                    payload={{ prompt: payload.question, options: payload.options, correctOptionId: payload.correctOptionId, explanation: '' }}
                    selectedOptionId={value} onSelect={onChange} submitted={submitted} confirmationLabel={confirmationLabel}
                />
            ) : (
                <Text style={f2Styles.secondary}>{t('lessonExplainerPending')}</Text>
            )}
        </View>
    );
}

// O TapChip não muda de cara desativado; aqui o extremo da sequência precisa ser visto.
const styles = StyleSheet.create({ off: { opacity: 0.4 } });
