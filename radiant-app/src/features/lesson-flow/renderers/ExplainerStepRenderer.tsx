import React, { useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import type { ExplainerPayload } from '../../../types/learningActivity';
import { useReducedMotionPreference } from '../../../ui/accessibility/useReducedMotionPreference';
import { useCopy } from '../../../localization/localization';
import { ExplainerVideo, explainerPlays, type ExplainerView } from './ExplainerVideo';
import { MultipleChoiceStepRenderer } from './MultipleChoiceStepRenderer';
import { TapChip, f2Styles } from './TapChip';

type Props = { payload: ExplainerPayload; value?: string; onChange: (value: string) => void; submitted?: boolean; confirmationLabel?: string };

/**
 * Animação explicativa: cada passo toca o vídeo até a pausa dele e para, com a legenda
 * embaixo. Voltar mostra a pausa anterior, sem tocar. A pergunta aparece quando o aluno chega ao último passo e continua na
 * tela se ele voltar para rever. Só a resposta sobe por `onChange`; o passo em
 * que o aluno está é estado da tela. Quem volta com resposta dada vê o fim.
 */
export function ExplainerStepRenderer({ payload, value, onChange, submitted = false, confirmationLabel }: Props) {
    const t = useCopy();
    const reducedMotion = useReducedMotionPreference();
    const { steps } = payload;
    const last = steps.length - 1;
    const [view, setView] = useState<ExplainerView>(() => (value || submitted ? { index: last, from: last, play: null } : { index: 0, from: 0, play: 0 }));
    const [reachedEnd, setReachedEnd] = useState(view.index === last);
    const step = steps[view.index];

    const plays = useRef(0);
    const show = (index: number, play = true) => {
        plays.current += 1;
        setView({ index, from: view.index, play: play ? plays.current : null });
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
                <ExplainerVideo videoId={payload.videoId} view={view} />
            </View>
            <Text style={f2Styles.secondary}>{t('lessonExplainerPart', { current: view.index + 1, total: steps.length })}</Text>
            <Text testID="explainer-caption" style={f2Styles.body}>{step.caption}</Text>
            <View style={f2Styles.wrap}>
                <View style={view.index === 0 ? styles.off : undefined}>
                    <TapChip testID="explainer-back" label={t('lessonExplainerBack')} accessibilityLabel={t('lessonExplainerBackA11y')}
                        disabled={view.index === 0} onPress={() => show(view.index - 1, false)} />
                </View>
                {/* Com "reduzir movimento" o passo é um quadro parado: não há o que repetir. */}
                {reducedMotion || !explainerPlays() ? null : (
                    <TapChip testID="explainer-replay" label={t('lessonExplainerReplay')} accessibilityLabel={t('lessonExplainerReplayA11y')}
                        onPress={() => show(view.index)} />
                )}
                <View style={view.index === last ? styles.off : undefined}>
                    <TapChip testID="explainer-next" label={t('lessonExplainerNext')} accessibilityLabel={t('lessonExplainerNextA11y')}
                        disabled={view.index === last} onPress={() => show(view.index + 1)} />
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
