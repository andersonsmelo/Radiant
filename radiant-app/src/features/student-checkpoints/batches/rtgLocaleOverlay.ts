import type { AppLocale } from '../../../localization/catalog';
import type { LearningActivityV2, LearningInteractionV2, LearningStepV2 } from '../../../types/learningActivity';
import type { CheckpointItemCandidateV1 } from '../EditorialCurriculumCandidate';
import type { ProductionBatchV1 } from '../ProductionBatch';
import type { ProductionCatalogEntry } from '../createProductionCurriculumCatalog';

export type RtgPresentationOverlay = Readonly<{
    title: string;
    description: string;
    unitTitle: string;
    reward: Readonly<{ title: string; description: string }>;
}>;

/** O marco de fim de unidade. É texto do app, não da aula: segue o idioma do app mesmo na unidade ainda sem tradução. */
export function rtgRewardCopy(locale: AppLocale, unitTitle: string): RtgPresentationOverlay['reward'] {
    return {
        'pt-BR': { title: 'Unidade concluída', description: `Você concluiu a unidade ${unitTitle}.` },
        'en-US': { title: 'Unit complete', description: `You completed the unit ${unitTitle}.` },
        es: { title: 'Unidad completada', description: `Completaste la unidad ${unitTitle}.` },
    }[locale];
}

export type RtgChoiceOverlay = Readonly<{
    prompt: string;
    options: Readonly<Record<string, string>>;
    feedback: Readonly<{ correct: string; incorrect: string }>;
}>;

export type RtgPresentationStepOverlay = Readonly<{
    kind: 'presentation';
    title: string;
    body: string;
    keyPoints?: readonly string[];
    dialogue?: Readonly<{
        setting?: string;
        lines: readonly Readonly<{ text: string; name?: string }>[];
    }>;
}>;

export type RtgInteractionStepOverlay = Readonly<{
    kind: 'interaction';
    accessibilityLabel: string;
    help?: string;
    feedback: Readonly<{ correct: string; incorrect: string }>;
    prompt: string;
    context?: string;
    options?: Readonly<Record<string, Readonly<{ label: string; explanation?: string; imageAlt?: string }>>>;
    items?: Readonly<Record<string, string>>;
    pairs?: Readonly<Record<string, Readonly<{ left: string; right: string }>>>;
    segments?: readonly string[];
    tokens?: Readonly<Record<string, string>>;
    statements?: Readonly<Record<string, Readonly<{ text: string; explanation: string }>>>;
    categories?: Readonly<Record<string, string>>;
    regions?: Readonly<Record<string, string | Readonly<{ label: string; explanation: string }>>>;
    points?: Readonly<Record<string, string>>;
    labels?: Readonly<Record<string, string>>;
    name?: string;
    turns?: Readonly<Record<string, Readonly<{ line: string; options: Readonly<Record<string, Readonly<{ label: string; reply: string }>>> }>>>;
    question?: string;
    steps?: Readonly<Record<string, Readonly<{ caption: string; description: string }>>>;
    phantomLabel?: string;
    controls?: Readonly<Record<string, Readonly<{ label: string; unit: string }>>>;
    hints?: Readonly<{ tooLow: string; tooHigh: string }>;
}>;

export type RtgStepOverlay = RtgPresentationStepOverlay | RtgInteractionStepOverlay;

export type RtgUnitLocaleOverlay = Readonly<{
    batchId: string;
    unitId: string;
    contentVersion: string;
    locale: Exclude<AppLocale, 'pt-BR'>;
    materialSha256: string;
    presentation: RtgPresentationOverlay;
    activities: Readonly<Record<string, Readonly<Record<string, RtgStepOverlay>>>>;
    checkpoint: Readonly<Record<string, RtgChoiceOverlay>>;
    recovery: Readonly<Record<string, Readonly<{
        hook: string;
        guided: RtgChoiceOverlay;
        transfer: RtgChoiceOverlay;
    }>>>;
}>;

function extractChoiceOverlay(item: CheckpointItemCandidateV1): RtgChoiceOverlay {
    return {
        prompt: item.prompt,
        options: Object.fromEntries(item.options.map(option => [option.id, option.label])),
        feedback: { correct: item.feedback.correct, incorrect: item.feedback.incorrect },
    };
}

function extractInteractionOverlay(interaction: LearningInteractionV2): RtgInteractionStepOverlay {
    const base = {
        kind: 'interaction' as const,
        accessibilityLabel: interaction.accessibility.label,
        ...(interaction.help !== undefined ? { help: interaction.help } : {}),
        feedback: { correct: interaction.feedback.correct, incorrect: interaction.feedback.incorrect },
        prompt: interaction.payload.prompt,
    };

    switch (interaction.type) {
        case 'multiple-choice':
        case 'multi-select':
            return {
                ...base,
                options: Object.fromEntries(interaction.payload.options.map(option => [
                    option.id,
                    { label: option.label, ...(option.explanation !== undefined ? { explanation: option.explanation } : {}) },
                ])),
            };
        case 'case-decision':
            return {
                ...base,
                context: interaction.payload.context,
                options: Object.fromEntries(interaction.payload.options.map(option => [
                    option.id,
                    { label: option.label, ...(option.explanation !== undefined ? { explanation: option.explanation } : {}) },
                ])),
            };
        case 'comparison':
            return {
                ...base,
                options: Object.fromEntries(interaction.payload.options.map(option => [
                    option.id,
                    {
                        label: option.label,
                        ...(option.explanation !== undefined ? { explanation: option.explanation } : {}),
                        ...(option.imageAlt !== undefined ? { imageAlt: option.imageAlt } : {}),
                    },
                ])),
            };
        case 'ordering':
            return {
                ...base,
                items: Object.fromEntries(interaction.payload.items.map(item => [item.id, item.label])),
            };
        case 'matching':
            return {
                ...base,
                pairs: Object.fromEntries(interaction.payload.pairs.map(pair => [pair.id, { left: pair.left, right: pair.right }])),
            };
        case 'cloze':
            return {
                ...base,
                segments: [...interaction.payload.segments],
                tokens: Object.fromEntries(interaction.payload.tokens.map(token => [token.id, token.label])),
            };
        case 'true-false':
        case 'blitz':
            return {
                ...base,
                statements: Object.fromEntries(interaction.payload.statements.map(statement => [
                    statement.id,
                    { text: statement.text, explanation: statement.explanation },
                ])),
            };
        case 'categorize':
            return {
                ...base,
                categories: Object.fromEntries(interaction.payload.categories.map(category => [category.id, category.label])),
                items: Object.fromEntries(interaction.payload.items.map(item => [item.id, item.label])),
            };
        case 'hotspot':
            return {
                ...base,
                regions: Object.fromEntries(interaction.payload.regions.map(region => [region.id, region.label])),
            };
        case 'label':
            return {
                ...base,
                points: Object.fromEntries(interaction.payload.points.map(point => [point.id, point.where])),
                labels: Object.fromEntries(interaction.payload.labels.map(label => [label.id, label.label])),
            };
        case 'risk-hunt':
            return {
                ...base,
                regions: Object.fromEntries(interaction.payload.regions.map(region => [
                    region.id,
                    { label: region.label, explanation: region.explanation },
                ])),
            };
        case 'conversation':
            return {
                ...base,
                ...(interaction.payload.name !== undefined ? { name: interaction.payload.name } : {}),
                turns: Object.fromEntries(interaction.payload.turns.map(turn => [
                    turn.id,
                    {
                        line: turn.line,
                        options: Object.fromEntries(turn.options.map(option => [option.id, { label: option.label, reply: option.reply }])),
                    },
                ])),
            };
        case 'explainer':
            return {
                ...base,
                question: interaction.payload.question,
                steps: Object.fromEntries(interaction.payload.steps.map(step => [step.id, { caption: step.caption, description: step.description }])),
                options: Object.fromEntries(interaction.payload.options.map(option => [
                    option.id,
                    { label: option.label, ...(option.explanation !== undefined ? { explanation: option.explanation } : {}) },
                ])),
            };
        case 'bench':
            return {
                ...base,
                phantomLabel: interaction.payload.phantomLabel,
                controls: Object.fromEntries(interaction.payload.controls.map(control => [control.id, { label: control.label, unit: control.unit }])),
                hints: { tooLow: interaction.payload.hints.tooLow, tooHigh: interaction.payload.hints.tooHigh },
            };
        case 'parameter-lab':
            return {
                ...base,
                hints: { tooLow: interaction.payload.hints.tooLow, tooHigh: interaction.payload.hints.tooHigh },
            };
    }
}

export function extractRtgUnitOverlay(
    entry: ProductionCatalogEntry,
    locale: RtgUnitLocaleOverlay['locale'] = 'en-US',
): RtgUnitLocaleOverlay {
    const { batch, presentation } = entry;
    const activities: Record<string, Record<string, RtgStepOverlay>> = {};
    for (const activity of batch.activities) {
        const steps: Record<string, RtgStepOverlay> = {};
        for (const step of activity.steps) {
            if (step.kind === 'presentation') {
                steps[step.id] = {
                    kind: 'presentation',
                    title: step.payload.title,
                    body: step.payload.body ?? '',
                    ...(step.payload.keyPoints !== undefined ? { keyPoints: [...step.payload.keyPoints] } : {}),
                    ...(step.payload.dialogue !== undefined
                        ? {
                            dialogue: {
                                ...(step.payload.dialogue.setting !== undefined ? { setting: step.payload.dialogue.setting } : {}),
                                lines: step.payload.dialogue.lines.map(line => ({
                                    text: line.text,
                                    ...(line.name !== undefined ? { name: line.name } : {}),
                                })),
                            },
                        }
                        : {}),
                };
            } else {
                steps[step.interaction.id] = extractInteractionOverlay(step.interaction);
            }
        }
        activities[activity.id] = steps;
    }

    const checkpoint = Object.fromEntries(batch.checkpoint.items.map(item => [item.id, extractChoiceOverlay(item)]));
    const recovery = Object.fromEntries((batch.wide?.recovery ?? []).map(entryRecovery => [
        entryRecovery.competencyId,
        {
            hook: entryRecovery.hook,
            guided: extractChoiceOverlay(entryRecovery.guided),
            transfer: extractChoiceOverlay(entryRecovery.transfer),
        },
    ]));

    return {
        batchId: batch.batchId,
        unitId: batch.unitId,
        contentVersion: batch.contentVersion,
        locale,
        materialSha256: batch.materialSha256,
        presentation: {
            title: presentation.title,
            description: presentation.description,
            unitTitle: presentation.unitTitle,
            reward: {
                title: presentation.reward.title,
                description: presentation.reward.description,
            },
        },
        activities,
        checkpoint,
        recovery,
    };
}

function applyChoiceOverlay(item: CheckpointItemCandidateV1, overlay?: RtgChoiceOverlay): CheckpointItemCandidateV1 {
    if (!overlay) return item;
    return {
        ...item,
        prompt: overlay.prompt,
        options: item.options.map(option => ({ ...option, label: overlay.options[option.id] ?? option.label })),
        feedback: { correct: overlay.feedback.correct, incorrect: overlay.feedback.incorrect },
    };
}

function applyInteractionOverlay(interaction: LearningInteractionV2, overlay?: RtgStepOverlay): LearningInteractionV2 {
    if (!overlay || overlay.kind !== 'interaction') return interaction;
    const common = {
        accessibility: { ...interaction.accessibility, label: overlay.accessibilityLabel },
        ...(overlay.help !== undefined ? { help: overlay.help } : {}),
        feedback: { correct: overlay.feedback.correct, incorrect: overlay.feedback.incorrect },
    };

    switch (interaction.type) {
        case 'multiple-choice':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    options: interaction.payload.options.map(option => {
                        const translated = overlay.options?.[option.id];
                        return translated
                            ? { ...option, label: translated.label, ...(translated.explanation !== undefined ? { explanation: translated.explanation } : {}) }
                            : option;
                    }),
                },
            };
        case 'case-decision':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    context: overlay.context ?? interaction.payload.context,
                    prompt: overlay.prompt,
                    options: interaction.payload.options.map(option => {
                        const translated = overlay.options?.[option.id];
                        return translated
                            ? { ...option, label: translated.label, ...(translated.explanation !== undefined ? { explanation: translated.explanation } : {}) }
                            : option;
                    }),
                },
            };
        case 'comparison':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    options: interaction.payload.options.map(option => {
                        const translated = overlay.options?.[option.id];
                        return translated
                            ? {
                                ...option,
                                label: translated.label,
                                ...(translated.explanation !== undefined ? { explanation: translated.explanation } : {}),
                                ...(translated.imageAlt !== undefined ? { imageAlt: translated.imageAlt } : {}),
                            }
                            : option;
                    }),
                },
            };
        case 'ordering':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    items: interaction.payload.items.map(item => ({ ...item, label: overlay.items?.[item.id] ?? item.label })),
                },
            };
        case 'matching':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    pairs: interaction.payload.pairs.map(pair => {
                        const translated = overlay.pairs?.[pair.id];
                        return translated ? { ...pair, left: translated.left, right: translated.right } : pair;
                    }),
                },
            };
        case 'cloze':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    segments: overlay.segments ? [...overlay.segments] : interaction.payload.segments,
                    tokens: interaction.payload.tokens.map(token => ({ ...token, label: overlay.tokens?.[token.id] ?? token.label })),
                },
            };
        case 'true-false':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    statements: interaction.payload.statements.map(statement => {
                        const translated = overlay.statements?.[statement.id];
                        return translated ? { ...statement, text: translated.text, explanation: translated.explanation } : statement;
                    }),
                },
            };
        case 'blitz':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    statements: interaction.payload.statements.map(statement => {
                        const translated = overlay.statements?.[statement.id];
                        return translated ? { ...statement, text: translated.text, explanation: translated.explanation } : statement;
                    }),
                },
            };
        case 'categorize':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    categories: interaction.payload.categories.map(category => ({ ...category, label: overlay.categories?.[category.id] ?? category.label })),
                    items: interaction.payload.items.map(item => ({ ...item, label: overlay.items?.[item.id] ?? item.label })),
                },
            };
        case 'multi-select':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    options: interaction.payload.options.map(option => {
                        const translated = overlay.options?.[option.id];
                        return translated
                            ? { ...option, label: translated.label, ...(translated.explanation !== undefined ? { explanation: translated.explanation } : {}) }
                            : option;
                    }),
                },
            };
        case 'hotspot':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    regions: interaction.payload.regions.map(region => {
                        const translated = overlay.regions?.[region.id];
                        return typeof translated === 'string' ? { ...region, label: translated } : region;
                    }),
                },
            };
        case 'label':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    points: interaction.payload.points.map(point => ({ ...point, where: overlay.points?.[point.id] ?? point.where })),
                    labels: interaction.payload.labels.map(label => ({ ...label, label: overlay.labels?.[label.id] ?? label.label })),
                },
            };
        case 'risk-hunt':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    regions: interaction.payload.regions.map(region => {
                        const translated = overlay.regions?.[region.id];
                        return translated && typeof translated === 'object'
                            ? { ...region, label: translated.label, explanation: translated.explanation }
                            : region;
                    }),
                },
            };
        case 'conversation':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    ...(overlay.name !== undefined ? { name: overlay.name } : {}),
                    turns: interaction.payload.turns.map(turn => {
                        const translatedTurn = overlay.turns?.[turn.id];
                        if (!translatedTurn) return turn;
                        return {
                            ...turn,
                            line: translatedTurn.line,
                            options: turn.options.map(option => {
                                const translatedOption = translatedTurn.options[option.id];
                                return translatedOption
                                    ? { ...option, label: translatedOption.label, reply: translatedOption.reply }
                                    : option;
                            }),
                        };
                    }),
                },
            };
        case 'explainer':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    question: overlay.question ?? interaction.payload.question,
                    steps: interaction.payload.steps.map(step => ({ ...step, ...overlay.steps?.[step.id] })),
                    options: interaction.payload.options.map(option => ({ ...option, ...overlay.options?.[option.id] })),
                },
            };
        case 'bench':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    phantomLabel: overlay.phantomLabel ?? interaction.payload.phantomLabel,
                    controls: interaction.payload.controls.map(control => {
                        const translated = overlay.controls?.[control.id];
                        return translated ? { ...control, label: translated.label, unit: translated.unit } : control;
                    }),
                    hints: overlay.hints ?? interaction.payload.hints,
                },
            };
        case 'parameter-lab':
            return {
                ...interaction,
                ...common,
                payload: {
                    ...interaction.payload,
                    prompt: overlay.prompt,
                    hints: overlay.hints ?? interaction.payload.hints,
                },
            };
    }
}

export function applyPresentationOverlay(
    presentation: ProductionCatalogEntry['presentation'],
    overlay?: RtgPresentationOverlay,
): ProductionCatalogEntry['presentation'] {
    if (!overlay) return presentation;
    return {
        ...presentation,
        title: overlay.title,
        description: overlay.description,
        unitTitle: overlay.unitTitle,
        reward: {
            ...presentation.reward,
            title: overlay.reward.title,
            description: overlay.reward.description,
        },
    };
}

/**
 * Aplica textos traduzidos sobre a entrada canônica `pt-BR`.
 * Preserva 100% dos IDs, gabaritos, ordem de opções/itens, geometria, mídia e `contentVersion`.
 */
export function applyRtgLocaleOverlay(
    entry: ProductionCatalogEntry,
    overlay?: RtgUnitLocaleOverlay,
    presentationOverride?: RtgPresentationOverlay,
): ProductionCatalogEntry {
    if (!overlay) {
        if (!presentationOverride) return entry;
        return {
            batch: entry.batch,
            presentation: applyPresentationOverlay(entry.presentation, presentationOverride),
        };
    }

    const activities: LearningActivityV2[] = entry.batch.activities.map(activity => {
        const stepOverlays = overlay.activities[activity.id];
        if (!stepOverlays) return activity;
        const steps: LearningStepV2[] = activity.steps.map(step => {
            if (step.kind === 'presentation') {
                const translated = stepOverlays[step.id];
                if (!translated || translated.kind !== 'presentation') return step;
                return {
                    ...step,
                    payload: {
                        ...step.payload,
                        title: translated.title,
                        body: translated.body,
                        ...(translated.keyPoints !== undefined ? { keyPoints: [...translated.keyPoints] } : {}),
                        ...(step.payload.dialogue && translated.dialogue
                            ? {
                                dialogue: {
                                    ...step.payload.dialogue,
                                    ...(translated.dialogue.setting !== undefined ? { setting: translated.dialogue.setting } : {}),
                                    lines: step.payload.dialogue.lines.map((line, index) => {
                                        const translatedLine = translated.dialogue?.lines[index];
                                        return translatedLine
                                            ? {
                                                ...line,
                                                text: translatedLine.text,
                                                ...(translatedLine.name !== undefined ? { name: translatedLine.name } : {}),
                                            }
                                            : line;
                                    }),
                                },
                            }
                            : {}),
                    },
                };
            }
            return {
                kind: 'interaction',
                interaction: applyInteractionOverlay(step.interaction, stepOverlays[step.interaction.id]),
            };
        });
        return { ...activity, steps };
    });

    const batch: ProductionBatchV1 = {
        ...entry.batch,
        activities,
        checkpoint: {
            ...entry.batch.checkpoint,
            items: entry.batch.checkpoint.items.map(item => applyChoiceOverlay(item, overlay.checkpoint[item.id])),
        },
        ...(entry.batch.wide
            ? {
                wide: {
                    ...entry.batch.wide,
                    recovery: entry.batch.wide.recovery.map(recoveryEntry => {
                        const translated = overlay.recovery[recoveryEntry.competencyId];
                        if (!translated) return recoveryEntry;
                        return {
                            ...recoveryEntry,
                            hook: translated.hook,
                            guided: applyChoiceOverlay(recoveryEntry.guided, translated.guided),
                            transfer: applyChoiceOverlay(recoveryEntry.transfer, translated.transfer),
                        };
                    }),
                },
            }
            : {}),
    };

    return {
        batch,
        presentation: applyPresentationOverlay(entry.presentation, overlay.presentation),
    };
}
