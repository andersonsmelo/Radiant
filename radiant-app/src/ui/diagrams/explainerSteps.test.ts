import { EXPLAINER_LOTE_2, EXPLAINER_SAMPLE } from '../../test/fixtures/explainerSample';
import { diagramSvgAt } from './diagramMotion';
import { P } from './diagramPalette';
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

describe('diagramas de três passos da TRI-A3', () => {
  it.each(Object.values(EXPLAINER_LOTE_2))('$diagramId: um movimento por passo, com os passos da aula', ({ diagramId, steps: lessonSteps }) => {
    expect(DIAGRAMS[diagramId]).toBeDefined();
    expect(lessonSteps).toHaveLength(3);
    expect(explainerIssues(lessonSteps, DIAGRAMS[diagramId])).toEqual([]);
  });

  // O tom é o valor do pixel. A fila só ensina a mediana se for crescente, com os cinco lugares ocupados e o anel no do meio.
  it('mediana: no fim, cinco pontos equidistantes na mesma altura, do escuro ao claro, e o anel sobre o terceiro', () => {
    const svg = diagramSvgAt(DIAGRAMS['mediana-em-fila'], 1);
    const dots = [...svg.matchAll(/(?:<g transform="translate\(([\d.]+) ([\d.]+)\)">)?<circle cx="([\d.]+)" cy="([\d.]+)" r="19" fill="[^"]+" fill-opacity="([\d.]+)"/g)]
      .map(([, dx, dy, cx, cy, tone]) => ({ x: Number(cx) + Number(dx ?? 0), y: Number(cy) + Number(dy ?? 0), tone: Number(tone) }))
      .sort((a, b) => a.x - b.x);
    expect(dots.map(dot => dot.x)).toEqual([48, 104, 160, 216, 272]);
    expect(new Set(dots.map(dot => dot.y)).size).toBe(1);
    expect(dots[0].tone).toBe(dots[1].tone);
    for (const i of [2, 3, 4]) expect(dots[i].tone).toBeGreaterThan(dots[i - 1].tone);
    expect(svg).toContain(`<circle cx="${dots[2].x}" cy="${dots[2].y}" r="27" fill="none" stroke="${P.beam}"`);
  });

  it('aliasing: as quatro amostras são equidistantes e caem sobre a curva fina e sobre a lenta', () => {
    const svg = diagramSvgAt(DIAGRAMS['aliasing-em-fase'], 1);
    const curves = [...svg.matchAll(/<polyline points="([^"]+)"/g)].map(([, points]) => points.split(' '));
    const samples = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map(([, x, y]) => `${x},${y}`);
    expect(curves).toHaveLength(2);
    expect(curves[0]).not.toEqual(curves[1]);
    expect(samples.map(point => Number(point.split(',')[0]))).toEqual([24, 92, 160, 228]);
    for (const curve of curves) expect(curve).toEqual(expect.arrayContaining(samples));
  });

  // O quadro parado do passo não pode adiantar o que só aparece depois.
  it('confirmação: antes do passo 3 o anel está inteiro fora do quadro; no fim, envolve as setas', () => {
    const spec3 = DIAGRAMS['confirmacao-em-circuito'];
    const ring = spec3.layers.find(layer => layer.svg.includes(P.beam))!;
    const [, x, y, w, h, r] = /<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="(\d+)"/.exec(ring.svg)!.map(Number);
    if (ring.motion?.kind !== 'scale') throw new Error('o anel precisa fechar por escala');
    expect([x + w / 2, y + h / 2]).toEqual([ring.motion.cx, ring.motion.cy]);
    // Distância do canto do quadro ao centro da ponta redonda do anel, contra o raio interno dela.
    const inner = (scale: number) => (r - 2.25) * scale;
    const corner = (scale: number) => Math.hypot(spec3.width / 2 - (w / 2 - r) * scale, spec3.height / 2);
    expect(corner(ring.motion.from)).toBeLessThan(inner(ring.motion.from));
    expect(ring.motion.to).toBe(1);
    // As setas vão de x=100 a 220 e de y=88 a 152.
    expect(x).toBeLessThan(100);
    expect(x + w).toBeGreaterThan(220);
    expect(y).toBeLessThan(88);
    expect(y + h).toBeGreaterThan(152);
  });
});
