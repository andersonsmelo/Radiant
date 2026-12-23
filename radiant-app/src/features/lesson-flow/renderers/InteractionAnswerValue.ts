import type { BenchControl, LearningInteractionV2 } from '../../../types/learningActivity';
import { isExposureReference } from '../../../types/learningActivity';
import { exposureModel, subjectContrast } from '../../bench/exposureModel';
import { isOnLabGrid } from '../../parameter-lab/labModels';

/**
 * O contrato do player transporta uma resposta como `string`. Interações com
 * mais de uma posição usam uma lista JSON de ids: é determinística, não depende
 * de texto visível e continua atravessando o mesmo contrato controlado dos
 * renderizadores simples.
 */
export function encodeInteractionIdSequence(ids: string[]): string {
    return JSON.stringify(ids);
}

export function decodeInteractionIdSequence(value: string | undefined): string[] {
    if (!value) {
        return [];
    }

    try {
        const parsed: unknown = JSON.parse(value);
        return Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')
            ? parsed
            : [];
    } catch {
        return [];
    }
}

/** Os valores dos controles da bancada, indexados pelo id do controle. */
export type BenchValues = Record<string, number>;

/** A bancada transporta os controles como objeto JSON, ex.: `{"kv":70,"mas":10}`. */
export function encodeBenchValue(values: BenchValues): string {
    return JSON.stringify(values);
}

function parseBenchObject(value: string | undefined): Record<string, unknown> | null {
    if (!value) {
        return null;
    }

    try {
        const parsed: unknown = JSON.parse(value);
        return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
            ? (parsed as Record<string, unknown>)
            : null;
    } catch {
        return null;
    }
}

/**
 * Nunca lança. Cada controle ausente, não numérico ou fora de [min, max] volta
 * ao `initial`, e um valor que não é objeto JSON devolve todos os `initial`.
 */
export function decodeBenchValue(value: string | undefined, controls: BenchControl[]): BenchValues {
    const parsed = parseBenchObject(value);

    return Object.fromEntries(
        controls.map((control) => {
            const candidate = parsed?.[control.id];
            const usable = typeof candidate === 'number'
                && Number.isFinite(candidate)
                && candidate >= control.min
                && candidate <= control.max;
            return [control.id, usable ? candidate : control.initial];
        }),
    );
}

/** Contraste e fundo da imagem simulada, as duas medidas que o `match` compara. */
function benchImage(kv: number, mas: number): { contrast: number; background: number } {
    const out = exposureModel({ kv, mas });
    return { contrast: subjectContrast(out), background: out.background };
}

function isBenchGoalMet(interaction: Extract<LearningInteractionV2, { type: 'bench' }>, value: string): boolean {
    const { controls, goal } = interaction.payload;
    const values = decodeBenchValue(value, controls);

    if (goal.kind === 'reach') {
        const current = values[goal.control];
        return current !== undefined
            && (goal.atLeast === undefined || current >= goal.atLeast)
            && (goal.atMost === undefined || current <= goal.atMost);
    }

    // `match` sem referência válida, ou fora da bancada de exposição, é conteúdo
    // defeituoso (`invalid-goal`): nunca acerta, em vez de lançar, comparar contra
    // NaN ou comparar um contraste que a colimação não muda.
    if (interaction.payload.simulator !== 'exposure' || !isExposureReference(goal.reference)) {
        return false;
    }

    // Controle que a bancada não oferece fica na referência: só se compara o que o aluno ajusta.
    const student = benchImage(values.kv ?? goal.reference.kv, values.mas ?? goal.reference.mas);
    const target = benchImage(goal.reference.kv, goal.reference.mas);
    return Math.abs(student.contrast - target.contrast) <= goal.tolerance
        && Math.abs(student.background - target.background) <= goal.tolerance;
}

/**
 * Para que lado o aluno errou. Em `reach`, olha o controle do alvo (o kV, o mAs
 * ou um lado do campo). Em `match`, olha o kV, que é quem move o contraste:
 * abaixo da referência é `tooLow`.
 * Quem alcança o alvo, e qualquer interação que não seja a bancada, é `ok`.
 */
export function benchDirection(
    interaction: LearningInteractionV2,
    value: string | undefined,
): 'ok' | 'tooLow' | 'tooHigh' {
    if (interaction.type !== 'bench' || value === undefined || isBenchGoalMet(interaction, value)) {
        return 'ok';
    }

    const { controls, goal } = interaction.payload;
    const values = decodeBenchValue(value, controls);

    if (goal.kind === 'reach') {
        const current = values[goal.control];
        if (current !== undefined && goal.atLeast !== undefined && current < goal.atLeast) {
            return 'tooLow';
        }
        return 'tooHigh';
    }

    // Sem referência válida, ou fora da exposição, não há lado a indicar; o
    // retorno cai no genérico.
    if (interaction.payload.simulator !== 'exposure' || !isExposureReference(goal.reference)) {
        return 'ok';
    }

    const kv = values.kv ?? goal.reference.kv;
    return kv < goal.reference.kv ? 'tooLow' : 'tooHigh';
}

/** O valor do controle do laboratório, ou `null` se não for um número na grade do modelo. */
function labValue(interaction: Extract<LearningInteractionV2, { type: 'parameter-lab' }>, value: string | undefined): number | null {
    const parsed = value === undefined || value.trim() === '' ? Number.NaN : Number(value);
    return isOnLabGrid(interaction.payload.model, parsed) ? parsed : null;
}

/** Para que lado o aluno do laboratório parou: abaixo ou acima da meta. Dentro dela, e fora do contrato, é `ok`. */
export function labDirection(interaction: LearningInteractionV2, value: string | undefined): 'ok' | 'tooLow' | 'tooHigh' {
    if (interaction.type !== 'parameter-lab') return 'ok';
    const current = labValue(interaction, value);
    const { atLeast, atMost } = interaction.payload.goal;
    if (current === null) return 'ok';
    if (atLeast !== undefined && current < atLeast) return 'tooLow';
    return atMost !== undefined && current > atMost ? 'tooHigh' : 'ok';
}

function isExactPermutation(actual: string[], expected: string[]): boolean {
    if (actual.length !== expected.length || new Set(actual).size !== actual.length) {
        return false;
    }

    const expectedIds = new Set(expected);
    return actual.every((id) => expectedIds.has(id));
}

/** Mapa item → grupo da categorização; `{}` para qualquer valor que não seja objeto de textos. */
export function decodeCategorizeValue(value: string | undefined): Record<string, string> {
    const parsed = parseBenchObject(value);
    if (!parsed) return {};
    return Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, string] => typeof entry[1] === 'string'));
}

/** Julgamentos do certo ou errado, na ordem das afirmações; `[]` para valor inválido. */
export function decodeTrueFalseValue(value: string | undefined): boolean[] {
    try {
        const parsed: unknown = value ? JSON.parse(value) : [];
        return Array.isArray(parsed) && parsed.every(item => typeof item === 'boolean') ? parsed : [];
    } catch {
        return [];
    }
}

/** Respostas da rodada rápida, na ordem das afirmações: `true`, `false` ou `null` (tempo esgotado); `[]` para valor inválido. */
export function decodeBlitzValue(value: string | undefined): (boolean | null)[] {
    try {
        const parsed: unknown = value ? JSON.parse(value) : [];
        return Array.isArray(parsed) && parsed.every(item => item === null || typeof item === 'boolean') ? parsed as (boolean | null)[] : [];
    } catch {
        return [];
    }
}

function isDistinctSubset(actual: string[], allowed: string[]): boolean {
    const allowedIds = new Set(allowed);
    return new Set(actual).size === actual.length && actual.every(id => allowedIds.has(id));
}

export function isCompleteInteractionValue(
    interaction: LearningInteractionV2,
    value: string | undefined,
): boolean {
    if (value === undefined) {
        return false;
    }

    switch (interaction.type) {
        case 'multiple-choice':
        case 'comparison':
        case 'case-decision':
        case 'explainer':
            return interaction.payload.options.some((option) => option.id === value);
        case 'hotspot':
            return interaction.payload.regions.some((region) => region.id === value);
        case 'matching':
            return isExactPermutation(
                decodeInteractionIdSequence(value),
                interaction.payload.pairs.map((pair) => pair.id),
            );
        case 'ordering':
            return isExactPermutation(
                decodeInteractionIdSequence(value),
                interaction.payload.items.map((item) => item.id),
            );
        case 'bench':
            return parseBenchObject(value) !== null;
        case 'parameter-lab':
            return labValue(interaction, value) !== null;
        case 'cloze': {
            // Uma posição por lacuna; '' é lacuna vazia.
            const ids = decodeInteractionIdSequence(value);
            return ids.length === interaction.payload.blanks.length
                && isDistinctSubset(ids, interaction.payload.tokens.map(token => token.id));
        }
        case 'true-false':
            return decodeTrueFalseValue(value).length === interaction.payload.statements.length;
        case 'categorize': {
            const assigned = decodeCategorizeValue(value);
            const categoryIds = new Set(interaction.payload.categories.map(category => category.id));
            return interaction.payload.items.every(item => categoryIds.has(assigned[item.id]));
        }
        case 'multi-select': {
            const ids = decodeInteractionIdSequence(value);
            return ids.length > 0 && isDistinctSubset(ids, interaction.payload.options.map(option => option.id));
        }
        case 'risk-hunt': {
            const ids = decodeInteractionIdSequence(value);
            return ids.length > 0 && isDistinctSubset(ids, interaction.payload.regions.map(region => region.id));
        }
        case 'blitz':
            return decodeBlitzValue(value).length === interaction.payload.statements.length;
        case 'conversation': {
            // Um id válido por turno: a conversa só fecha com todos os turnos respondidos.
            const ids = decodeInteractionIdSequence(value);
            const { turns } = interaction.payload;
            return ids.length === turns.length && turns.every((turn, index) => turn.options.some(option => option.id === ids[index]));
        }
        case 'label': {
            // Mapa ponto → rótulo: todo ponto rotulado, com rótulo do banco e sem repetir.
            const assigned = decodeCategorizeValue(value);
            return isDistinctSubset(interaction.payload.points.map(point => assigned[point.id] ?? ''), interaction.payload.labels.map(entry => entry.id));
        }
        default:
            return false;
    }
}

export function isCorrectInteractionValue(
    interaction: LearningInteractionV2,
    value: string | undefined,
): boolean {
    if (!isCompleteInteractionValue(interaction, value) || value === undefined) {
        return false;
    }

    switch (interaction.type) {
        case 'multiple-choice':
        case 'comparison':
        case 'case-decision':
        case 'explainer':
            return value === interaction.payload.correctOptionId;
        case 'hotspot':
            return interaction.payload.correctRegionIds.includes(value);
        case 'matching':
            return decodeInteractionIdSequence(value).every(
                (rightId, index) => rightId === interaction.payload.pairs[index]?.id,
            );
        case 'ordering':
            return decodeInteractionIdSequence(value).every(
                (itemId, index) => itemId === interaction.payload.correctOrder[index],
            );
        case 'bench':
            return isBenchGoalMet(interaction, value);
        case 'parameter-lab':
            return labDirection(interaction, value) === 'ok';
        case 'cloze':
            return decodeInteractionIdSequence(value).every((id, index) => id === interaction.payload.blanks[index]?.correctTokenId);
        case 'true-false':
            return decodeTrueFalseValue(value).every((judged, index) => judged === interaction.payload.statements[index]?.isTrue);
        case 'categorize': {
            const assigned = decodeCategorizeValue(value);
            return interaction.payload.items.every(item => assigned[item.id] === item.categoryId);
        }
        case 'multi-select': {
            const ids = decodeInteractionIdSequence(value);
            return ids.length === interaction.payload.correctOptionIds.length
                && interaction.payload.correctOptionIds.every(id => ids.includes(id));
        }
        case 'risk-hunt': {
            const ids = decodeInteractionIdSequence(value);
            return ids.length === interaction.payload.riskRegionIds.length && interaction.payload.riskRegionIds.every(id => ids.includes(id));
        }
        case 'blitz': {
            // O tempo esgotado (`null`) nunca é acerto.
            const given = decodeBlitzValue(value);
            return interaction.payload.statements.filter((statement, index) => given[index] === statement.isTrue).length >= interaction.payload.passCount;
        }
        case 'conversation': {
            const ids = decodeInteractionIdSequence(value);
            return interaction.payload.turns.every((turn, index) => ids[index] === turn.correctOptionId);
        }
        case 'label': {
            const assigned = decodeCategorizeValue(value);
            return interaction.payload.points.every(point => assigned[point.id] === point.correctLabelId);
        }
        default:
            return false;
    }
}
