import { layerStateAt } from './diagramMotion';
import type { DiagramLayer, DiagramSpec } from './diagramTypes';

// Régua da animação explicativa (`explainer`): os passos dividem o relógio do
// diagrama em partes iguais, e cada parte move uma camada só. Módulo puro: o
// verificador (rtg-lesson-lint.mjs), o contrato do lote e a tela leem daqui.

export const EXPLAINER_LIMITS = { minSteps: 3, maxSteps: 6, captionWords: 20, descriptionWords: 40 } as const;

/** O trecho 0..1 do relógio do diagrama que o passo `index` percorre. */
export function explainerSegment(index: number, total: number): { from: number; to: number } {
  return { from: index / total, to: (index + 1) / total };
}

export type ExplainerIssueCode =
  | 'step-count' | 'caption-words' | 'description-words' | 'description-repeats-caption'
  | 'diagram-text' | 'diagram-loop' | 'step-motion';
export type ExplainerIssue = { code: ExplainerIssueCode; step?: number };

const wordCount = (value: unknown) => String(value ?? '').trim().split(/\s+/).filter(Boolean).length;
// shortcut: texto convertido em `<path>` passa por aqui; só a prévia revisada por gente o pega.
const TEXT_IN_SVG = /<(?:text|tspan|textPath|image|foreignObject)\b/i;

/** `held`: a camada termina o passo num estado diferente do que começou (o que o quadro parado mostra). */
function layerChange(motion: DiagramLayer['motion'], from: number, to: number): { moves: boolean; held: boolean } {
  const start = layerStateAt(motion, from);
  const differs = (progress: number) => {
    const state = layerStateAt(motion, progress);
    return (Object.keys(start) as (keyof typeof start)[]).some(key => Math.abs(state[key] - start[key]) > 1e-6);
  };
  return { moves: Array.from({ length: 20 }, (_, k) => from + ((to - from) * (k + 1)) / 20).some(differs), held: differs(to) };
}

/** Tudo o que reprova os passos ou o diagrama deles. Sem `spec` (diagrama fora do registro), só o texto é conferido. */
export function explainerIssues(steps: readonly { caption: string; description: string }[], spec: DiagramSpec | undefined): ExplainerIssue[] {
  const issues: ExplainerIssue[] = [];
  const total = steps.length;
  const countOk = total >= EXPLAINER_LIMITS.minSteps && total <= EXPLAINER_LIMITS.maxSteps;
  if (!countOk) issues.push({ code: 'step-count' });
  steps.forEach((step, index) => {
    if (wordCount(step?.caption) > EXPLAINER_LIMITS.captionWords) issues.push({ code: 'caption-words', step: index });
    if (wordCount(step?.description) > EXPLAINER_LIMITS.descriptionWords) issues.push({ code: 'description-words', step: index });
    if (String(step?.caption).trim().toLowerCase() === String(step?.description).trim().toLowerCase()) issues.push({ code: 'description-repeats-caption', step: index });
  });
  if (!spec) return issues;
  if (spec.layers.some(layer => TEXT_IN_SVG.test(layer.svg))) issues.push({ code: 'diagram-text' });
  // Só `once` segue o relógio dos passos: `loop` volta ao começo no progresso 1.
  if (spec.periodMs !== undefined || spec.layers.some(layer => layer.motion && layer.motion.mode !== 'once')) issues.push({ code: 'diagram-loop' });
  else if (countOk) steps.forEach((_, index) => {
    const { from, to } = explainerSegment(index, total);
    const moving = spec.layers.map(layer => layerChange(layer.motion, from, to)).filter(change => change.moves);
    if (moving.length !== 1 || !moving[0].held) issues.push({ code: 'step-motion', step: index });
  });
  return issues;
}
