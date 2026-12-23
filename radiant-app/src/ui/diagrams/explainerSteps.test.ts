import { EXPLAINER_SAMPLE } from '../../test/fixtures/explainerSample';
import { DIAGRAMS } from './diagramRegistry';
import type { DiagramSpec } from './diagramTypes';
import { explainerIssues, explainerSegment } from './explainerSteps';

const spec = DIAGRAMS['inverso-do-quadrado-passos'];
const { steps } = EXPLAINER_SAMPLE['pt-BR'];
const words = (n: number) => Array.from({ length: n }, (_, i) => `p${i}`).join(' ');
const withStep = (change: Partial<(typeof steps)[number]>) => [{ ...steps[0], ...change }, ...steps.slice(1)];
const withLayer = (index: number, change: Partial<DiagramSpec['layers'][number]>): DiagramSpec =>
  ({ ...spec, layers: spec.layers.map((layer, i) => (i === index ? { ...layer, ...change } : layer)) });
const codes = (...args: Parameters<typeof explainerIssues>) => explainerIssues(...args).map(({ code, step }) => (step === undefined ? code : `${code}@${step}`));

describe('régua da animação explicativa', () => {
  it.each(['pt-BR', 'en-US'] as const)('a amostra passa em %s', locale => {
    expect(explainerIssues(EXPLAINER_SAMPLE[locale].steps, spec)).toEqual([]);
  });

  it('os trechos cobrem o relógio de 0 a 1, sem buraco', () => {
    expect([0, 1, 2, 3].map(index => explainerSegment(index, 4))).toEqual([
      { from: 0, to: 0.25 }, { from: 0.25, to: 0.5 }, { from: 0.5, to: 0.75 }, { from: 0.75, to: 1 },
    ]);
  });

  it('de 3 a 6 passos', () => {
    expect(codes(steps.slice(0, 2), undefined)).toEqual(['step-count']);
    expect(codes([...steps, ...steps.slice(0, 2)], undefined)).toEqual([]);
    expect(codes([...steps, ...steps.slice(0, 3)], undefined)).toEqual(['step-count']);
  });

  it('legenda de até 20 palavras e descrição de até 40', () => {
    expect(codes(withStep({ caption: words(20), description: words(40) }), spec)).toEqual([]);
    expect(codes(withStep({ caption: words(21) }), spec)).toEqual(['caption-words@0']);
    expect(codes(withStep({ description: words(41) }), spec)).toEqual(['description-words@0']);
  });

  it('a descrição não repete a legenda', () => {
    expect(codes(withStep({ description: ` ${steps[0].caption.toUpperCase()}` }), spec)).toEqual(['description-repeats-caption@0']);
  });

  it.each(['<text x="1" y="1">2d</text>', '<g><tspan>1</tspan></g>', '<image href="x"/>'])('diagrama com texto ou imagem dentro reprova: %s', svg => {
    expect(codes(steps, withLayer(1, { svg }))).toEqual(['diagram-text']);
  });

  it('diagrama em laço reprova', () => {
    const { motion } = spec.layers[0];
    expect(codes(steps, { ...spec, periodMs: 3000 })).toEqual(['diagram-loop']);
    expect(codes(steps, withLayer(0, { motion: { ...motion!, mode: 'loop' } }))).toEqual(['diagram-loop']);
  });

  it('cada passo move exatamente uma camada e termina diferente de como começou', () => {
    const fade = spec.layers[2].motion!;
    // Dois movimentos no terceiro passo.
    expect(codes(steps, withLayer(2, { motion: { ...fade, range: [0.5, 1] } }))).toEqual(['step-motion@2']);
    // Nenhum no quarto.
    expect(codes(steps, withLayer(2, { motion: undefined }))).toEqual(['step-motion@3']);
    // Pisca e volta ao começo: com movimento reduzido o quadro parado seria igual ao anterior.
    expect(codes(steps, withLayer(2, { motion: { ...fade, keys: [[0, 0], [0.5, 1], [1, 0]] } }))).toEqual(['step-motion@3']);
  });
});
