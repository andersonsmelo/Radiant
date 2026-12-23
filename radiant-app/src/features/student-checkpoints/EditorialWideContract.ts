import { AUTHORED_EVIDENCE_KINDS, type LearningActivityV2, type LearningInteractionV2 } from '../../types/learningActivity';
import { DIAGRAMS, parseDiagramRef } from '../../ui/diagrams/diagramRegistry';
import { explainerIssues } from '../../ui/diagrams/explainerSteps';
import { encodeBenchValue, isCorrectInteractionValue } from '../lesson-flow/renderers/InteractionAnswerValue';
import { LAB_MODEL_IDS, isOnLabGrid } from '../parameter-lab/labModels';
import type { CheckpointItemCandidateV1, ClaimProvenanceV1, EditorialWideCandidateV1 } from './EditorialCurriculumCandidate';

/**
 * Fonte do contrato amplo (ADR-2026-11-05, decisão 3). `factual-reference`
 * sustenta o fato com redação própria, sem reproduzir trecho; por isso não há
 * hash do corpo recuperado, que só fazia sentido para material adaptado.
 */
export type EditorialWideSourceV1 = Readonly<{
    id: string;
    title: string;
    publisher: string;
    url: string;
    accessedAt: string;
    use: 'cc-by-4.0' | 'factual-reference';
    licenseNote: string;
}>;

export type EditorialWideRecoveryV1 = Readonly<{
    competencyId: string;
    /** Frase-gancho que abre a recuperação guiada. */
    hook: string;
    guided: CheckpointItemCandidateV1;
    transfer: CheckpointItemCandidateV1;
}>;

/** Imagem de acervo aberto. O crédito do autor e a licença viajam com o lote. */
export type EditorialLicensedImageV1 = Readonly<{
    id: string;
    file: string;
    sourcePage: string;
    author: string;
    license: string;
    licenseUrl: string;
    retrievedAt: string;
    sha256Original: string;
    sha256Asset: string;
    modification: string;
    alt: string;
    width: number;
    height: number;
}>;

export type EditorialWideContractV1 = Readonly<{
    schemaVersion: 1;
    namespace: 'rtg-2026';
    /** Um par de itens por competência, para depois de uma conferência reprovada. */
    recovery: readonly EditorialWideRecoveryV1[];
    /** Só as imagens que alguma comparação, hotspot, rotular ou caça ao erro desta unidade usa. */
    images?: readonly EditorialLicensedImageV1[];
}>;

export const WIDE_ACTIVITY_FAMILIES = ['multiple-choice', 'case-decision', 'ordering', 'matching', 'comparison',
    'cloze', 'true-false', 'categorize', 'multi-select', 'hotspot', 'label', 'risk-hunt', 'conversation', 'blitz', 'bench', 'parameter-lab', 'explainer'] as const;
export const WIDE_MIN_INTERACTIONS = 3;
export const WIDE_MAX_INTERACTIONS = 8;
const SOURCE_KEYS = ['id', 'title', 'publisher', 'url', 'accessedAt', 'use', 'licenseNote'];
const PAYLOAD_KEYS: Record<string, readonly string[]> = {
    'multiple-choice': ['prompt', 'options', 'correctOptionId'],
    'case-decision': ['context', 'prompt', 'options', 'correctOptionId'],
    ordering: ['prompt', 'items', 'correctOrder'],
    matching: ['prompt', 'pairs'],
    comparison: ['prompt', 'options', 'correctOptionId'],
    cloze: ['prompt', 'segments', 'blanks', 'tokens'],
    'true-false': ['prompt', 'statements'],
    categorize: ['prompt', 'categories', 'items'],
    'multi-select': ['prompt', 'options', 'correctOptionIds'],
    hotspot: ['prompt', 'imageRef', 'regions', 'correctRegionIds'],
    label: ['prompt', 'imageRef', 'points', 'labels'],
    'risk-hunt': ['prompt', 'imageRef', 'regions', 'riskRegionIds'],
    conversation: ['prompt', 'speaker', 'name', 'turns'],
    blitz: ['prompt', 'statements', 'passCount'],
    bench: ['prompt', 'simulator', 'mode', 'controls', 'goal', 'phantomLabel', 'hints'],
    'parameter-lab': ['prompt', 'model', 'start', 'goal', 'hints'],
    explainer: ['prompt', 'diagramId', 'steps', 'question', 'options', 'correctOptionId'],
};
// Política de figuras do projeto: CC0, domínio público declarado ou CC BY.
const ALLOWED_IMAGE_LICENSE = /^(CC0 1\.0|Domínio público|CC BY \d\.\d)$/;
const SHA256 = /^[0-9a-f]{64}$/;
const filled = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const https = (value: string) => { try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; } catch { return false; } };
const date = (value: unknown) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

const normalized = (value: string) => value.trim().toLocaleLowerCase('pt-BR');
/** "A certa não é sempre a mais longa", na régua da múltipla escolha do verificador: até 1,2× o maior distrator. */
const longestIsCorrect = (correct: readonly string[], others: readonly string[]) =>
    correct.length > 0 && others.length > 0 && Math.max(...correct.map(label => label.length)) > Math.max(...others.map(label => label.length)) * 1.2;

/**
 * A sequência de grupos na tela entrega a resposta pela posição? Sim quando os
 * itens vêm em blocos contíguos (AABB) ou num ciclo que se repete (ABAB, CBACBA):
 * quem acerta o começo deduz o resto.
 */
export function isGroupOrderBiased(groups: readonly string[], groupCount: number): boolean {
    const changes = groups.slice(1).filter((group, index) => group !== groups[index]).length;
    const periodic = Array.from({ length: Math.floor(groups.length / 2) }, (_, index) => index + 1)
        .some(period => groups.every((group, index) => index < period || group === groups[index - period]));
    return changes <= groupCount - 1 || periodic;
}

/**
 * As garantias das famílias de escolha (resposta constante, viés de posição,
 * correta mais longa, retorno de erro próprio) aplicadas às famílias da 1.6.
 */
function newFamilyIssues(interaction: LearningInteractionV2): string[] {
    const codes: string[] = [];
    if (interaction.type === 'cloze') {
        const { segments, blanks, tokens } = interaction.payload;
        const answers = blanks.map(blank => blank.correctTokenId);
        const labels = new Set(tokens.map(token => normalized(token.label)));
        if (blanks.length < 1 || blanks.length > 2 || segments.length !== blanks.length + 1 || tokens.length - blanks.length < 2
            || tokens.length - blanks.length > 4 || labels.size !== tokens.length) codes.push('invalid-wide-shape');
        if (answers.every((tokenId, index) => tokens[index]?.id === tokenId)) codes.push('wide-answer-position-bias');
        if (longestIsCorrect(tokens.filter(token => answers.includes(token.id)).map(token => token.label),
            tokens.filter(token => !answers.includes(token.id)).map(token => token.label))) codes.push('wide-longest-is-correct');
    } else if (interaction.type === 'true-false') {
        const { statements } = interaction.payload;
        if (statements.length < 3 || statements.length > 4 || new Set(statements.map(statement => normalized(statement.text))).size !== statements.length
            || new Set(statements.map(statement => normalized(statement.explanation))).size !== statements.length) codes.push('invalid-wide-shape');
        if (statements.every(statement => statement.isTrue === statements[0]?.isTrue)) codes.push('wide-constant-answer');
        else if (longestIsCorrect(statements.filter(statement => statement.isTrue).map(statement => statement.text),
            statements.filter(statement => !statement.isTrue).map(statement => statement.text))) codes.push('wide-longest-is-correct');
    } else if (interaction.type === 'categorize') {
        const { categories, items } = interaction.payload;
        if (categories.length < 2 || categories.length > 3 || items.length < 4 || items.length > 6
            || categories.some(category => !items.some(item => item.categoryId === category.id))
            || new Set(items.map(item => normalized(item.label))).size !== items.length) codes.push('invalid-wide-shape');
        // Em blocos contíguos, a posição entrega o grupo.
        if (isGroupOrderBiased(items.map(item => item.categoryId), categories.length)) codes.push('wide-answer-position-bias');
        if (items.some(item => categories.some(category => normalized(item.label).includes(normalized(category.label))))) codes.push('wide-label-gives-answer');
    } else if (interaction.type === 'multi-select') {
        const { options, correctOptionIds } = interaction.payload;
        if (options.length < 4 || options.length > 6 || new Set(options.map(option => normalized(option.label))).size !== options.length
            || options.some(option => !filled(option.explanation))
            || new Set(options.map(option => normalized(option.explanation ?? ''))).size !== options.length) codes.push('invalid-wide-shape');
        if (correctOptionIds.length < 2 || correctOptionIds.length > options.length - 1) codes.push('wide-constant-answer');
        if (options.slice(0, correctOptionIds.length).every(option => correctOptionIds.includes(option.id))) codes.push('wide-answer-position-bias');
        if (longestIsCorrect(options.filter(option => correctOptionIds.includes(option.id)).map(option => option.label),
            options.filter(option => !correctOptionIds.includes(option.id)).map(option => option.label))) codes.push('wide-longest-is-correct');
    } else if (interaction.type === 'blitz') {
        const { statements, passCount } = interaction.payload;
        const truths = statements.filter(statement => statement.isTrue).length;
        if (statements.length < 6 || statements.length > 8 || passCount !== statements.length - 1
            || new Set(statements.map(statement => statement.id)).size !== statements.length
            || new Set(statements.map(statement => normalized(statement.text))).size !== statements.length
            || statements.some(statement => !filled(statement.explanation))
            || new Set(statements.map(statement => normalized(statement.explanation))).size !== statements.length) codes.push('invalid-wide-shape');
        // Quase todas verdadeiras (ou falsas) deixa a resposta constante: a rodada se acerta sem ler.
        if (truths < 2 || truths > statements.length - 2) codes.push('wide-constant-answer');
        // Três iguais seguidas no começo entregam o padrão da rodada.
        if ((statements.length >= 3 && statements.slice(0, 3).every(statement => statement.isTrue === statements[0].isTrue))
            || statements.every((statement, index) => index === 0 || statement.isTrue !== statements[index - 1].isTrue)) codes.push('wide-answer-position-bias');
    } else if (interaction.type === 'bench') {
        const { controls, goal, hints } = interaction.payload;
        const target = goal.kind === 'reach' ? controls.find(control => control.id === goal.control) : undefined;
        if (controls.length < 1 || controls.length > 2 || new Set(controls.map(control => control.id)).size !== controls.length
            || !filled(hints?.tooLow) || !filled(hints?.tooHigh) || normalized(hints.tooLow) === normalized(hints.tooHigh)) codes.push('invalid-wide-shape');
        // Sem mexer em nada o aluno já cumpriria o alvo: a bancada se responderia sozinha.
        if (goal.kind === 'reach' && target && (goal.atLeast === undefined || target.initial >= goal.atLeast)
            && (goal.atMost === undefined || target.initial <= goal.atMost)) codes.push('wide-constant-answer');
        // O `match` só tem imagem de referência no desafio, e também não pode se cumprir sozinho.
        if (goal.kind === 'match' && interaction.payload.mode !== 'challenge') codes.push('invalid-wide-shape');
        else if (goal.kind === 'match' && isCorrectInteractionValue(interaction, encodeBenchValue(Object.fromEntries(controls.map(control => [control.id, control.initial]))))) codes.push('wide-constant-answer');
    } else if (interaction.type === 'parameter-lab') {
        const { model, start, goal, hints } = interaction.payload;
        const known = (LAB_MODEL_IDS as readonly unknown[]).includes(model);
        const limits = [goal?.atLeast, goal?.atMost].filter((limit): limit is number => limit !== undefined);
        if (!known || !isOnLabGrid(model, start) || limits.length === 0 || limits.some(limit => !isOnLabGrid(model, limit))
            || (goal.atLeast !== undefined && goal.atMost !== undefined && goal.atLeast > goal.atMost)
            || !filled(hints?.tooLow) || !filled(hints?.tooHigh) || normalized(hints.tooLow) === normalized(hints.tooHigh)) codes.push('invalid-wide-shape');
        // Sem mexer em nada o aluno já cumpriria a meta: o laboratório se responderia sozinho.
        else if ((goal.atLeast === undefined || start >= goal.atLeast) && (goal.atMost === undefined || start <= goal.atMost)) codes.push('wide-constant-answer');
    } else if (interaction.type === 'conversation') {
        const { speaker, name, turns } = interaction.payload;
        const positions = turns.map(turn => turn.options.findIndex(option => option.id === turn.correctOptionId));
        const ids = [...turns.map(turn => turn.id), ...turns.flatMap(turn => turn.options.map(option => option.id))];
        if (turns.length < 2 || turns.length > 3 || !['lia', 'caio', 'duda', 'paciente'].includes(speaker) || (speaker === 'paciente' && !filled(name)) || new Set(ids).size !== ids.length
            || turns.some(turn => turn.options.length < 2 || turn.options.length > 3 || positions[turns.indexOf(turn)] < 0
                || new Set(turn.options.map(option => normalized(option.label))).size !== turn.options.length
                || turn.options.some(option => !filled(option.reply)))) codes.push('invalid-wide-shape');
        // A correta no mesmo lugar em todos os turnos entrega a resposta pela posição.
        if (new Set(positions).size === 1) codes.push('wide-answer-position-bias');
        if (turns.some(turn => longestIsCorrect(turn.options.filter(option => option.id === turn.correctOptionId).map(option => option.label),
            turn.options.filter(option => option.id !== turn.correctOptionId).map(option => option.label)))) codes.push('wide-longest-is-correct');
    } else if (interaction.type === 'risk-hunt') {
        const { regions, riskRegionIds } = interaction.payload;
        const known = new Set(regions.map(region => region.id));
        if (regions.length < 4 || regions.length > 6 || known.size !== regions.length || new Set(regions.map(region => normalized(region.label))).size !== regions.length
            || regions.some(region => !filled(region.explanation)) || new Set(regions.map(region => normalized(region.explanation))).size !== regions.length
            || riskRegionIds.some(id => !known.has(id)) || new Set(riskRegionIds).size !== riskRegionIds.length) codes.push('invalid-wide-shape');
        // Todas de risco, ou menos de duas: a resposta se deduz sem olhar a cena.
        if (riskRegionIds.length < 2 || riskRegionIds.length > regions.length - 1) codes.push('wide-constant-answer');
        // Os riscos todos no topo da lista entregam a resposta pela posição.
        else if (regions.slice(0, riskRegionIds.length).every(region => riskRegionIds.includes(region.id))) codes.push('wide-answer-position-bias');
    } else if (interaction.type === 'label') {
        const { points, labels } = interaction.payload;
        const answers = points.map(point => point.correctLabelId);
        const known = new Set(labels.map(entry => entry.id));
        if (points.length < 3 || points.length > 6 || labels.length < points.length || labels.length > points.length + 2
            || known.size !== labels.length || new Set(labels.map(entry => normalized(entry.label))).size !== labels.length
            || points.some(point => !filled(point.where)) || answers.some(id => !known.has(id)) || new Set(answers).size !== answers.length) codes.push('invalid-wide-shape');
        // As fichas certas, na ordem em que aparecem, não podem repetir a ordem dos pontos.
        if (labels.filter(entry => answers.includes(entry.id)).map(entry => entry.id).join() === answers.join()) codes.push('wide-answer-position-bias');
    } else if (interaction.type === 'explainer') {
        // Passos, legendas e diagrama: a mesma régua do verificador (`explainerSteps.ts`).
        const { diagramId, steps } = interaction.payload;
        const spec = Object.hasOwn(DIAGRAMS, diagramId) ? DIAGRAMS[diagramId] : undefined;
        codes.push(...new Set(explainerIssues(steps, spec).map(issue => `wide-explainer-${issue.code}`)));
    } else {
        return codes;
    }
    if (normalized(interaction.feedback.correct) === normalized(interaction.feedback.incorrect)) codes.push('wide-feedback-not-distinct');
    return codes;
}

/** Licença permitida e crédito completo. O gerador aplica a todo o cadastro, usado ou não. */
export function isValidLicensedImage(image: EditorialLicensedImageV1): boolean {
    return ALLOWED_IMAGE_LICENSE.test(image.license) && filled(image.file) && filled(image.author) && filled(image.alt)
        && filled(image.modification) && filled(image.sourcePage) && https(image.sourcePage)
        && filled(image.licenseUrl) && https(image.licenseUrl) && date(image.retrievedAt)
        && SHA256.test(image.sha256Original) && SHA256.test(image.sha256Asset)
        && image.width > 0 && image.height > 0;
}

export function wideResponseIds(interaction: LearningInteractionV2): string[] {
    switch (interaction.type) {
        case 'multiple-choice': case 'case-decision': case 'comparison': return interaction.payload.options.map(option => option.id);
        case 'ordering': return interaction.payload.items.map(item => item.id);
        case 'matching': return interaction.payload.pairs.map(pair => pair.id);
        case 'cloze': return [...interaction.payload.blanks.map(blank => blank.id), ...interaction.payload.tokens.map(token => token.id)];
        case 'true-false': return interaction.payload.statements.map(statement => statement.id);
        case 'categorize': return [...interaction.payload.categories.map(category => category.id), ...interaction.payload.items.map(item => item.id)];
        case 'multi-select': return interaction.payload.options.map(option => option.id);
        case 'hotspot': return interaction.payload.regions.map(region => region.id);
        case 'risk-hunt': return interaction.payload.regions.map(region => region.id);
        case 'label': return [...interaction.payload.points.map(point => point.id), ...interaction.payload.labels.map(entry => entry.id)];
        case 'blitz': return interaction.payload.statements.map(statement => statement.id);
        case 'explainer': return [...interaction.payload.steps.map(step => step.id), ...interaction.payload.options.map(option => option.id)];
        case 'conversation': return interaction.payload.turns.flatMap(turn => [turn.id, ...turn.options.map(option => option.id)]);
        default: return [];
    }
}

/** As afirmações esperadas saem da interação escrita, nunca de um gabarito paralelo. */
export function wideInteractionClaims(interaction: LearningInteractionV2, sourceIds: readonly string[]): ClaimProvenanceV1[] {
    const claims: ClaimProvenanceV1[] = [];
    const add = (claimId: string, claimKind: ClaimProvenanceV1['claimKind'], distractor = false) => claims.push({
        claimId, claimKind, provenanceKind: distractor ? 'authorial-distractor' : 'source-backed', sourceIds: distractor ? [] : sourceIds,
    });
    add(`${interaction.id}:prompt`, 'prompt');
    if (interaction.type === 'multiple-choice' || interaction.type === 'case-decision' || interaction.type === 'comparison') {
        const { options, correctOptionId } = interaction.payload;
        options.forEach(option => add(option.id, option.id === correctOptionId ? 'correct-answer' : 'distractor', option.id !== correctOptionId));
    } else if (interaction.type === 'multi-select') {
        const correct = new Set(interaction.payload.correctOptionIds);
        interaction.payload.options.forEach(option => add(option.id, correct.has(option.id) ? 'correct-answer' : 'distractor', !correct.has(option.id)));
    } else if (interaction.type === 'true-false' || interaction.type === 'blitz') {
        // A afirmação errada é redação do autor, como o distrator; só a certa cita a fonte.
        interaction.payload.statements.forEach(statement => add(statement.id, statement.isTrue ? 'prompt' : 'distractor', !statement.isTrue));
        add(`${interaction.id}:answer`, 'correct-answer');
    } else if (interaction.type === 'cloze') {
        // A palavra que completa a frase é afirmação da fonte; a que sobra no banco é distrator autoral.
        const answers = new Set(interaction.payload.blanks.map(blank => blank.correctTokenId));
        interaction.payload.blanks.forEach(blank => add(blank.id, 'prompt'));
        interaction.payload.tokens.forEach(token => add(token.id, answers.has(token.id) ? 'correct-answer' : 'distractor', !answers.has(token.id)));
    } else if (interaction.type === 'conversation') {
        // A fala do personagem é cena; a resposta certa de cada turno é da fonte, e as outras são distratores autorais.
        interaction.payload.turns.forEach(turn => {
            add(turn.id, 'prompt');
            turn.options.forEach(option => add(option.id, option.id === turn.correctOptionId ? 'correct-answer' : 'distractor', option.id !== turn.correctOptionId));
        });
    } else if (interaction.type === 'explainer') {
        // Cada passo e a pergunta afirmam a física da fonte; alternativa errada é distrator autoral.
        interaction.payload.steps.forEach(step => add(step.id, 'prompt'));
        interaction.payload.options.forEach(option => add(option.id, option.id === interaction.payload.correctOptionId ? 'correct-answer' : 'distractor', option.id !== interaction.payload.correctOptionId));
    } else if (interaction.type === 'risk-hunt') {
        // A região de risco é afirmação da fonte; a situação correta, que sobra na cena, é distrator autoral.
        const risks = new Set(interaction.payload.riskRegionIds);
        interaction.payload.regions.forEach(region => add(region.id, risks.has(region.id) ? 'correct-answer' : 'distractor', !risks.has(region.id)));
    } else if (interaction.type === 'label') {
        // O texto de cada ficha certa é da fonte; a que sobra no banco é distrator autoral.
        const answers = new Set(interaction.payload.points.map(point => point.correctLabelId));
        interaction.payload.points.forEach(point => add(point.id, 'prompt'));
        interaction.payload.labels.forEach(entry => add(entry.id, answers.has(entry.id) ? 'correct-answer' : 'distractor', !answers.has(entry.id)));
    } else {
        wideResponseIds(interaction).forEach(id => add(id, 'prompt'));
        add(`${interaction.id}:answer`, 'correct-answer');
    }
    add(`${interaction.id}:feedback:correct`, 'feedback');
    add(`${interaction.id}:feedback:incorrect`, 'feedback');
    return claims;
}

export function wideActivityClaims(activity: LearningActivityV2): ClaimProvenanceV1[] {
    return activity.steps.flatMap(step => step.kind === 'presentation'
        ? [{ claimId: `${step.id}:presentation`, claimKind: 'prompt' as const, provenanceKind: 'source-backed' as const, sourceIds: activity.provenance.sourceIds }]
        : wideInteractionClaims(step.interaction, activity.provenance.sourceIds));
}

/**
 * Só o que a extensão `wide` acrescenta. Identidade única, proveniência por
 * afirmação, cobertura da conferência, resposta constante e viés de posição
 * continuam no contrato genérico. Não concede nenhum dos seis aceites.
 */
export function validateEditorialWideContract(candidate: EditorialWideCandidateV1): string[] {
    const { wide } = candidate;
    const issues: string[] = [];
    const add = (code: string, id?: string) => issues.push(id ? `${code}:${id}` : code);
    if (wide.schemaVersion !== 1 || wide.namespace !== 'rtg-2026' || !Array.isArray(wide.recovery)) add('invalid-wide-envelope');
    if ((candidate as { pilot?: unknown }).pilot !== undefined) add('conflicting-contract-extensions');
    const identity = (value: string) => {
        if (typeof value !== 'string' || !/^[a-z-]+:rtg-2026:[a-z0-9-]+(?::[a-z0-9-]+)*$/.test(value)) add('invalid-wide-identity', String(value));
    };
    [candidate.trackId, candidate.unitId, candidate.checkpoint.id, ...candidate.competencyIds,
        ...candidate.sources.map(source => source.id)].forEach(identity);
    if (!/^rtg-2026-[a-z0-9.-]+$/.test(candidate.contentVersion)) add('invalid-wide-version');
    const sourceIds = new Set(candidate.sources.map(source => source.id));
    const sources = (ids: readonly string[]) => Array.isArray(ids) && ids.length > 0 && new Set(ids).size === ids.length && ids.every(id => sourceIds.has(id));
    const competencies = new Set(candidate.competencyIds);
    const competency = (ids: readonly string[]) => Array.isArray(ids) && ids.length === 1 && competencies.has(ids[0]);
    const images = wide.images ?? [];
    const registeredImages = new Set(images.map(image => image.id));
    const usedImages = new Set<string>();
    for (const image of images) {
        identity(image.id);
        if (!isValidLicensedImage(image)) add('invalid-licensed-image', image.id);
    }
    for (const source of candidate.sources) {
        if (Object.keys(source).some(key => !SOURCE_KEYS.includes(key))
            || !filled(source.title) || !filled(source.publisher) || !filled(source.licenseNote)
            || !filled(source.url) || !https(source.url) || !date(source.accessedAt)
            || (source.use !== 'cc-by-4.0' && source.use !== 'factual-reference')) add('invalid-source-metadata', source.id);
    }
    for (const activity of candidate.activities) {
        identity(activity.id);
        const interactions = activity.steps.flatMap(step => step.kind === 'interaction' ? [step.interaction] : []);
        activity.steps.forEach(step => identity(step.kind === 'interaction' ? step.interaction.id : step.id));
        // O diagrama do conceito mora no app, como o das figuras de interação.
        activity.steps.forEach(step => {
            if (step.kind === 'presentation' && step.role === 'concept' && step.payload.visual !== undefined && !Object.hasOwn(DIAGRAMS, step.payload.visual)) add('unregistered-diagram', step.id);
        });
        if (interactions.length < WIDE_MIN_INTERACTIONS || interactions.length > WIDE_MAX_INTERACTIONS) add('invalid-wide-interaction-count', activity.id);
        if (!competency(activity.competencyIds) || !sources(activity.provenance.sourceIds)) add('invalid-activity-contract', activity.id);
        for (const interaction of interactions) {
            const allowed = PAYLOAD_KEYS[interaction.type];
            if (!WIDE_ACTIVITY_FAMILIES.some(type => type === interaction.type) || !allowed) { add('unsupported-activity-family', activity.id); continue; }
            wideResponseIds(interaction).forEach(identity);
            if (!competency(interaction.competencyIds) || interaction.competencyIds[0] !== activity.competencyIds[0]
                || !AUTHORED_EVIDENCE_KINDS.some(kind => kind === interaction.evidenceKind)) add('invalid-activity-contract', activity.id);
            if (interaction.completionRule !== 'confirmed') add('unconfirmed-wide-interaction', interaction.id);
            if (interaction.type === 'comparison') {
                interaction.payload.options.forEach(option => { if (option.imageRef) usedImages.add(option.imageRef); });
                if (interaction.payload.options.some(option => !option.imageRef || !registeredImages.has(option.imageRef))) add('unregistered-licensed-image', interaction.id);
            }
            if (interaction.type === 'hotspot' || interaction.type === 'label' || interaction.type === 'risk-hunt') {
                const { imageRef } = interaction.payload;
                const diagramId = parseDiagramRef(imageRef);
                // Diagrama mora no app; imagem licenciada precisa estar no cadastro da unidade e conta como usada.
                if (diagramId !== null) { if (!Object.hasOwn(DIAGRAMS, diagramId)) add('unregistered-diagram', interaction.id); }
                else { usedImages.add(imageRef); if (!registeredImages.has(imageRef)) add('unregistered-licensed-image', interaction.id); }
            }
            if (interaction.type === 'explainer' && !Object.hasOwn(DIAGRAMS, interaction.payload.diagramId)) add('unregistered-diagram', interaction.id);
            const labels: unknown[] = interaction.type === 'ordering' ? interaction.payload.items.map(item => item.label)
                : interaction.type === 'matching' ? interaction.payload.pairs.flatMap(pair => [pair.left, pair.right])
                    : interaction.type === 'multiple-choice' || interaction.type === 'case-decision' || interaction.type === 'comparison'
                        || interaction.type === 'multi-select' ? interaction.payload.options.map(option => option.label)
                        : interaction.type === 'cloze' ? interaction.payload.tokens.map(token => token.label)
                            : interaction.type === 'hotspot' ? interaction.payload.regions.map(region => region.label)
                            : interaction.type === 'label' ? interaction.payload.labels.map(entry => entry.label)
                            : interaction.type === 'risk-hunt' ? interaction.payload.regions.map(region => region.label)
                            : interaction.type === 'conversation' ? interaction.payload.turns.flatMap(turn => [turn.line, ...turn.options.flatMap(option => [option.label, option.reply])])
                            : interaction.type === 'explainer' ? [interaction.payload.question, ...interaction.payload.steps.flatMap(step => [step.caption, step.description]), ...interaction.payload.options.map(option => option.label)]
                            : interaction.type === 'bench' ? [...interaction.payload.controls.map(control => control.label), interaction.payload.phantomLabel]
                            : interaction.type === 'true-false' || interaction.type === 'blitz' ? interaction.payload.statements.map(statement => statement.text)
                                : interaction.type === 'categorize' ? [...interaction.payload.categories.map(category => category.label), ...interaction.payload.items.map(item => item.label)] : [];
            const choiceImages = (interaction.type === 'multiple-choice' || interaction.type === 'case-decision')
                && interaction.payload.options.some(option => option.imageRef !== undefined);
            newFamilyIssues(interaction).forEach(code => add(code, interaction.id));
            if (Object.keys(interaction.payload).some(key => !allowed.includes(key)) || choiceImages
                || labels.some(label => !filled(label))) add('unsupported-wide-payload', interaction.id);
        }
    }
    for (const id of registeredImages) if (!usedImages.has(id)) add('unused-licensed-image', id);
    for (const item of candidate.checkpoint.items) { identity(item.id); item.options.forEach(option => identity(option.id)); }
    for (const id of candidate.competencyIds) {
        const entries = wide.recovery.filter(entry => entry.competencyId === id);
        if (entries.length !== 1) add('missing-wide-recovery', id);
    }
    for (const entry of wide.recovery) {
        const valid = competencies.has(entry.competencyId) && filled(entry.hook) && [entry.guided, entry.transfer].every(item => item
            && competency(item.competencyIds) && item.competencyIds[0] === entry.competencyId && sources(item.sourceIds)
            && filled(item.prompt) && filled(item.feedback?.correct) && filled(item.feedback?.incorrect)
            && Array.isArray(item.options) && item.options.length >= 2 && item.options.every(option => filled(option.label))
            && item.options.some(option => option.id === item.correctOptionId));
        if (!valid) { add('invalid-wide-recovery', entry.competencyId); continue; }
        for (const item of [entry.guided, entry.transfer]) { identity(item.id); item.options.forEach(option => identity(option.id)); }
    }
    return issues;
}
