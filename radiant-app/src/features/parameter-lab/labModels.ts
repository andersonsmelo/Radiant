// Modelos puros do formato `parameter-lab`: o aluno move um controle e o
// diagrama (dirigido por `progress`) e as leituras mostram o efeito.
import { activeCopy, getActiveLocale } from '../../localization/activeLocale';

type LabCopyKey = Parameters<ReturnType<typeof activeCopy>>[0];

export const LAB_MODEL_IDS = ['inverse-square', 'shielding', 'decay'] as const;
export type LabModelId = (typeof LAB_MODEL_IDS)[number];

type LabModel = {
  parameter: { label: string; unit: string; /** A unidade com o valor 1 ("1 camada"). */ unitSingular: string; min: number; max: number; step: number };
  diagramId: string;
  /** 0 no mínimo, 1 no máximo, linear. */
  progress(value: number): number;
  readouts(value: number): { label: string; value: string }[];
};

/** Separador decimal do idioma ativo: vírgula em pt-BR e es, ponto em en-US. */
const num = (x: number) => (getActiveLocale() === 'en-US' ? String(x) : String(x).replace('.', ','));

/** No máximo uma casa: 100 -> "100%", 44,44 -> "44,4%". Em espanhol, com espaço antes do símbolo. */
const percent = (x: number) => `${num(Number(x.toFixed(1)))}${getActiveLocale() === 'es' ? '\u00a0' : ''}%`;

/** Os textos do modelo são lidos do catálogo a cada uso, no idioma ativo. */
function model(
  { label, unit, unitSingular, ...range }: { label: LabCopyKey; unit: LabCopyKey | 'm'; unitSingular: LabCopyKey | 'm'; min: number; max: number; step: number },
  diagramId: string,
  readoutLabel: LabCopyKey,
  percentAt: (value: number) => number,
): LabModel {
  const text = (key: LabCopyKey | 'm') => (key === 'm' ? key : activeCopy()(key as never));
  // Sem espalhamento: o Babel copia o valor dos getters ao espalhar, e o texto ficaria preso ao idioma da carga.
  const parameter: LabModel['parameter'] = {
    min: range.min,
    max: range.max,
    step: range.step,
    get label() { return text(label); },
    get unit() { return text(unit); },
    get unitSingular() { return text(unitSingular); },
  };
  return {
    parameter,
    diagramId,
    progress: (value) => (value - parameter.min) / (parameter.max - parameter.min),
    readouts: (value) => [{ label: text(readoutLabel), value: percent(percentAt(value)) }],
  };
}

export const LAB_MODELS: Record<LabModelId, LabModel> = {
  'inverse-square': model(
    { label: 'lessonLabDistance', unit: 'm', unitSingular: 'm', min: 1, max: 4, step: 0.5 },
    'inverso-do-quadrado',
    'lessonLabRelativeIntensity',
    (d) => 100 / (d * d),
  ),
  shielding: model(
    { label: 'lessonLabHalfValueLayers', unit: 'lessonLabLayerMany', unitSingular: 'lessonLabLayerOne', min: 0, max: 5, step: 1 },
    'blindagem-camadas',
    'lessonLabRadiationThrough',
    (n) => 100 / 2 ** n,
  ),
  decay: model(
    { label: 'lessonLabHalfLives', unit: 'lessonLabHalfLifeMany', unitSingular: 'lessonLabHalfLifeOne', min: 0, max: 6, step: 1 },
    'decaimento-radioativo',
    'lessonLabRemainingActivity',
    (n) => 100 / 2 ** n,
  ),
};

/** Dentro de [mínimo, máximo] e múltiplo do passo a partir do mínimo (tolera erro de ponto flutuante). */
export function isOnLabGrid(id: LabModelId, value: number): boolean {
  if (!Object.hasOwn(LAB_MODELS, id)) return false;
  const { min, max, step } = LAB_MODELS[id].parameter;
  if (!Number.isFinite(value) || value < min - 1e-9 || value > max + 1e-9) return false;
  const steps = (value - min) / step;
  return Math.abs(steps - Math.round(steps)) < 1e-9;
}

/** A meta em texto curto, com a unidade do modelo: "2 m ou mais", "até 1,5 m", "de 3 a 5 camadas", "1 camada ou mais". */
export function labGoalText(id: LabModelId, goal: { atLeast?: number; atMost?: number }): string {
  if (!Object.hasOwn(LAB_MODELS, id)) return '';
  const { unit, unitSingular } = LAB_MODELS[id].parameter;
  const { atLeast, atMost } = goal;
  const t = activeCopy();
  const withUnit = (x: number) => `${num(x)} ${x === 1 ? unitSingular : unit}`;
  if (atLeast !== undefined && atMost !== undefined) {
    return atLeast === atMost ? withUnit(atLeast) : t('lessonLabGoalRange', { from: num(atLeast), to: withUnit(atMost) });
  }
  return atLeast !== undefined ? t('lessonLabGoalAtLeast', { value: withUnit(atLeast) }) : t('lessonLabGoalAtMost', { value: withUnit(atMost as number) });
}
