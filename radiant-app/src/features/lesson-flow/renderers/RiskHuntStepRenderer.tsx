import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NormalizedRegion, RiskHuntPayload } from '../../../types/learningActivity';
import { semanticColors } from '../../../ui/semantic-colors';
import { CheckIcon } from '../../../ui/components/VerdictIcons';
import { galaxyColors } from '../../../ui/theme';
import { radius } from '../../../ui/styles';
import { InteractionFigure, isFigureAvailable } from './InteractionFigure';
import type { InteractionImageResolver } from './InteractionImageSource';
import { decodeInteractionIdSequence, encodeInteractionIdSequence } from './InteractionAnswerValue';
import { badgeBoxes, badgeStyle, touchSlop } from './hotspotTouch';
import { EnterView, TapChip, f2Styles } from './TapChip';
import { useCopy } from '../../../localization/localization';

type Props = {
    payload: RiskHuntPayload;
    accessibilityLabel: string;
    value?: string;
    onChange: (value: string) => void;
    resolveImageSource?: InteractionImageResolver;
    submitted?: boolean;
    confirmationLabel?: string;
};

const place = (region: NormalizedRegion) => ({
    left: `${region.x * 100}%` as `${number}%`, top: `${region.y * 100}%` as `${number}%`,
    width: `${region.width * 100}%` as `${number}%`, height: `${region.height * 100}%` as `${number}%`,
});

/**
 * Caça ao erro: marque todas as regiões de risco da cena. Cada região é uma
 * caixa de seleção sobre a figura e, equivalente, uma ficha na lista abaixo.
 * Depois de conferir, cada região diz se faltou marcar ou se foi marcada a mais.
 */
export function RiskHuntStepRenderer({ payload, accessibilityLabel, value, onChange, resolveImageSource, submitted = false, confirmationLabel }: Props) {
    const t = useCopy();
    const confirm = confirmationLabel ?? t('lessonCheckAnswer');
    if (!isFigureAvailable(payload.imageRef, resolveImageSource)) return <Text>{t('lessonImageUnavailableActivity')}</Text>;

    const regionIds = new Set(payload.regions.map(region => region.id));
    const chosen = decodeInteractionIdSequence(value).filter((id, index, all) => regionIds.has(id) && all.indexOf(id) === index);
    const toggle = (id: string) => {
        if (submitted) return;
        onChange(encodeInteractionIdSequence(chosen.includes(id) ? chosen.filter(entry => entry !== id) : [...chosen, id]));
    };
    const isRisk = (id: string) => payload.riskRegionIds.includes(id);
    // Só há veredito onde o aluno marcou ou onde havia risco: a situação correta deixada em branco não pede marca.
    const verdictOf = (id: string) => (submitted && (chosen.includes(id) || isRisk(id)) ? (chosen.includes(id) === isRisk(id) ? 'correct' : 'incorrect') : undefined);
    const spokenState = (id: string) => (!submitted ? '' : isRisk(id) && chosen.includes(id) ? t('lessonOptionMarkedCorrectA11y') : isRisk(id) ? t('lessonOptionMissedWrongA11y')
        : chosen.includes(id) ? t('lessonOptionExtraWrongA11y') : t('lessonOptionUnmarkedCorrectA11y'));
    const note = (id: string) => (!submitted ? '' : isRisk(id) && !chosen.includes(id) ? t('lessonOptionMissedNote') : !isRisk(id) && chosen.includes(id) ? t('lessonOptionExtraNote') : '');

    return (
        <EnterView>
            <Text style={f2Styles.prompt}>{payload.prompt}</Text>
            <Text style={f2Styles.secondary}>{t('lessonRiskHuntHint')}</Text>
            <InteractionFigure
                imageRef={payload.imageRef}
                // O rótulo da interação vale também para o diagrama: a descrição dele nomearia as situações.
                alt={accessibilityLabel}
                resolveImage={resolveImageSource}
            >
                {frame => {
                    const seals = badgeBoxes(payload.regions, frame);
                    return <>
                        {payload.regions.map(region => {
                    const on = chosen.includes(region.id);
                    return (
                        <Pressable
                            key={region.id}
                            testID={`risk-region-${region.label}`}
                            onPress={() => toggle(region.id)}
                            disabled={submitted}
                            // Alvo de 44 pt centrado na região: a parte visível continua sendo a região.
                            hitSlop={touchSlop(region, frame)}
                            // Fora da árvore de acessibilidade: a lista abaixo é o caminho completo do leitor de tela, e o toque aqui continua valendo.
                            accessible={false}
                            accessibilityElementsHidden
                            importantForAccessibility="no-hide-descendants"
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: on, ...(submitted ? { disabled: true } : {}) }}
                            style={[styles.region, place(region), on && styles.regionOn]}
                        />
                    );
                        })}
                        {/* A marca é irmã das regiões: fica fora da caixa da região, e a marca não recebe toque. */}
                        {payload.regions.map((region, index) => chosen.includes(region.id) ? (
                            <View
                                key={`marca-${region.id}`}
                                testID="risk-hunt-selected-mark"
                                pointerEvents="none"
                                accessible={false}
                                accessibilityElementsHidden
                                importantForAccessibility="no-hide-descendants"
                                style={[styles.badge, badgeStyle(seals[index])]}
                            >
                                <CheckIcon size={20} color={galaxy.textPrimary} />
                            </View>
                        ) : null)}
                    </>;
                }}
            </InteractionFigure>

            <Text accessibilityLiveRegion="polite" style={f2Styles.gold}>{chosen.length === 1 ? t('lessonRiskHuntOneMarked') : t('lessonRiskHuntManyMarked', { count: chosen.length })}</Text>

            <View style={f2Styles.column}>
                <Text style={f2Styles.section}>{t('lessonRiskHuntListTitle')}</Text>
                {payload.regions.map(region => (
                    <TapChip key={region.id} role="checkbox" testID={`risk-hunt-${region.label}`} label={`${region.label}${note(region.id)}`}
                        selected={chosen.includes(region.id)} disabled={submitted} onPress={() => toggle(region.id)}
                        accessibilityLabel={`${region.label}${spokenState(region.id)}`}
                        accessibilityHint={submitted ? undefined : t('lessonToggleOptionHint', { confirm })}
                        verdict={verdictOf(region.id)} />
                ))}
            </View>
        </EnterView>
    );
}

const galaxy = semanticColors.galaxy;

const styles = StyleSheet.create({
    region: {
        position: 'absolute',
        borderRadius: radius.rMd,
        borderWidth: 2,
        borderColor: galaxy.statusInformation,
        backgroundColor: galaxyColors.imageScrim,
    },
    // Só a borda muda: um fundo opaco apagaria a situação escolhida.
    regionOn: { borderWidth: 3, borderColor: galaxy.statusSuccess },
    badge: {
        backgroundColor: galaxyColors.background,
        borderRadius: radius.rMd,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
