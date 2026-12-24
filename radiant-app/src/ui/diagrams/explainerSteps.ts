// Régua do texto da animação explicativa (`explainer`). Módulo puro: o verificador
// (rtg-lesson-lint.mjs), o contrato do lote e o contrato da aula leem daqui.
// O vídeo e as pausas são conferidos no verificador, contra content-manifest/rtg-2026/animacoes.json.

export const EXPLAINER_LIMITS = { minSteps: 3, maxSteps: 6, captionWords: 20, descriptionWords: 40 } as const;

export type ExplainerIssueCode = 'step-count' | 'caption-words' | 'description-words' | 'description-repeats-caption';
export type ExplainerIssue = { code: ExplainerIssueCode; step?: number };

const wordCount = (value: unknown) => String(value ?? '').trim().split(/\s+/).filter(Boolean).length;

/** Tudo o que reprova o texto dos passos. */
export function explainerIssues(steps: readonly { caption: string; description: string }[]): ExplainerIssue[] {
  const issues: ExplainerIssue[] = [];
  if (steps.length < EXPLAINER_LIMITS.minSteps || steps.length > EXPLAINER_LIMITS.maxSteps) issues.push({ code: 'step-count' });
  steps.forEach((step, index) => {
    if (wordCount(step?.caption) > EXPLAINER_LIMITS.captionWords) issues.push({ code: 'caption-words', step: index });
    if (wordCount(step?.description) > EXPLAINER_LIMITS.descriptionWords) issues.push({ code: 'description-words', step: index });
    if (String(step?.caption).trim().toLowerCase() === String(step?.description).trim().toLowerCase()) issues.push({ code: 'description-repeats-caption', step: index });
  });
  return issues;
}
