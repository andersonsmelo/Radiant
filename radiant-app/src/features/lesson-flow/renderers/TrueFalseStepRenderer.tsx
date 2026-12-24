import React from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import type { TrueFalsePayload } from '../../../types/learningActivity';
import { decodeTrueFalseValue } from './InteractionAnswerValue';
import { EnterView, TapChip, f2Styles } from './TapChip';
import { useCopy } from '../../../localization/localization';

type Props = { payload: TrueFalsePayload; value?: string; onChange: (value: string) => void; submitted?: boolean };

/**
 * Certo ou errado, uma afirmação por vez. Julgar é a decisão daquela
 * afirmação: o retorno dela aparece na hora e o julgamento não volta atrás.
 * Quando todas estão julgadas, o player confere o conjunto, cobra a vida uma
 * vez só se alguma estiver errada e anuncia o resultado.
 */
/** A afirmação sem o ponto final, para emendar em outra frase sem "dose.: certo" nem "dose.. Você". */
export const statementStem = (text: string): string => text.replace(/[.…\s]+$/u, '');

export function TrueFalseStepRenderer({ payload, value, onChange, submitted = false }: Props) {
    const t = useCopy();
    const rightLabel = t('lessonTrueFalseRightLabel');
    const wrongLabel = t('lessonTrueFalseWrongLabel');
    const rightLower = t('lessonTrueFalseRightLower');
    const wrongLower = t('lessonTrueFalseWrongLower');
    const judged = decodeTrueFalseValue(value).slice(0, payload.statements.length);
    const current = payload.statements[judged.length];
    const judge = (verdict: boolean) => {
        if (submitted || !current) return;
        const right = verdict === current.isTrue;
        AccessibilityInfo.announceForAccessibility(`${right ? t('lessonHit') : t('lessonMiss')} ${current.explanation}`);
        onChange(JSON.stringify([...judged, verdict]));
    };

    return (
        <EnterView>
            <Text style={f2Styles.prompt}>{payload.prompt}</Text>
            <Text style={f2Styles.secondary}>{t('lessonStatementCounter', { current: Math.min(judged.length + 1, payload.statements.length), total: payload.statements.length })}</Text>
            {/* A afirmação da vez vem primeiro, ao alcance sem rolar; abaixo, só o retorno da última julgada. */}
            {current && !submitted ? (
                <EnterView key={current.id}>
                    <Text style={f2Styles.section}>{current.text}</Text>
                    <View style={f2Styles.wrap}>
                        <TapChip testID="true-false-certo" label={rightLabel} accessibilityLabel={`${rightLabel}: ${current.text}`}
                            accessibilityHint={t('lessonTrueFalseJudgeHint')} onPress={() => judge(true)} />
                        <TapChip testID="true-false-errado" label={wrongLabel} accessibilityLabel={`${wrongLabel}: ${current.text}`}
                            accessibilityHint={t('lessonTrueFalseJudgeHint')} onPress={() => judge(false)} />
                    </View>
                </EnterView>
            ) : null}
            {payload.statements.slice(0, judged.length).map((statement, index) => index !== judged.length - 1 ? null : (() => {
                const right = judged[index] === statement.isTrue;
                return (
                    <View key={statement.id} style={f2Styles.column} accessible accessibilityLabel={
                        t('lessonTrueFalseVerdictA11y', {
                            index: index + 1,
                            stem: statementStem(statement.text),
                            choice: judged[index] ? rightLower : wrongLower,
                            result: right ? t('lessonHit') : t('lessonMiss'),
                            explanation: statement.explanation,
                        })}>
                        <Text style={f2Styles.body}>{statement.text}</Text>
                        <TapChip label={t('lessonTrueFalseYouMarked', { choice: judged[index] ? rightLabel : wrongLabel, result: right ? t('lessonHitShort') : t('lessonMissShort') })}
                            accessibilityLabel={t('lessonTrueFalseYouMarkedA11y', { choice: judged[index] ? rightLower : wrongLower })} disabled selected
                            verdict={right ? 'correct' : 'incorrect'} />
                        <Text style={f2Styles.secondary}>{statement.explanation}</Text>
                    </View>
                );
            })())}
        </EnterView>
    );
}
