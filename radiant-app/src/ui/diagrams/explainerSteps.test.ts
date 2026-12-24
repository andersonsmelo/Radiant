import { EXPLAINER_MEDIANA, EXPLAINER_SAMPLE } from '../../test/fixtures/explainerSample';
import { explainerIssues } from './explainerSteps';

const { steps } = EXPLAINER_SAMPLE['pt-BR'];
const words = (n: number) => Array.from({ length: n }, (_, i) => `p${i}`).join(' ');
const withStep = (change: Partial<(typeof steps)[number]>) => [{ ...steps[0], ...change }, ...steps.slice(1)];
const codes = (list: Parameters<typeof explainerIssues>[0]) => explainerIssues(list).map(({ code, step }) => (step === undefined ? code : `${code}@${step}`));

describe('régua do texto da animação explicativa', () => {
  it('as amostras passam', () => {
    for (const sample of [...Object.values(EXPLAINER_SAMPLE), EXPLAINER_MEDIANA]) expect(explainerIssues(sample.steps)).toEqual([]);
  });

  it('de 3 a 6 passos', () => {
    expect(codes(steps.slice(0, 2))).toEqual(['step-count']);
    expect(codes([...steps, ...steps.slice(0, 2)])).toEqual([]);
    expect(codes([...steps, ...steps.slice(0, 3)])).toEqual(['step-count']);
  });

  it('legenda de até 20 palavras e descrição de até 40', () => {
    expect(codes(withStep({ caption: words(20), description: words(40) }))).toEqual([]);
    expect(codes(withStep({ caption: words(21) }))).toEqual(['caption-words@0']);
    expect(codes(withStep({ description: words(41) }))).toEqual(['description-words@0']);
  });

  it('a descrição não repete a legenda', () => {
    expect(codes(withStep({ description: ` ${steps[0].caption.toUpperCase()}` }))).toEqual(['description-repeats-caption@0']);
  });
});
