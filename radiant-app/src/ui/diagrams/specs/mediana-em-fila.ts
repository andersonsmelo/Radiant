import { P } from '../diagramPalette';
import type { DiagramSpec } from '../diagramTypes';

// Quadro 320x240, dirigido por passos (`explainer`, 3 passos de 1/3 do relógio).
// Cinco lugares a cada 56 unidades; o lugar 1 nasce vazio e o do meio cai no centro do quadro.
// O tom de cada ponto é o valor do pixel: os dois mais escuros são iguais, e a fila vai do escuro ao claro.
const slot = (i: number) => 48 + 56 * i;
const BASE = 146;
const TOP = 84;
const dot = (i: number, y: number, tone: number) =>
  `<circle cx="${slot(i)}" cy="${y}" r="19" fill="${P.line}" fill-opacity="${tone}" stroke="${P.line}" stroke-width="2.5"/>`;

export const medianaEmFila: DiagramSpec = {
  id: 'mediana-em-fila',
  alt: 'Cinco pontos do mais escuro ao mais claro, em fila sobre uma linha. Os dois primeiros têm o mesmo tom, e um anel amarelo envolve o terceiro.',
  width: 320,
  height: 240,
  posterAt: 1,
  layers: [
    { svg: `${dot(0, BASE, 0.12)}${dot(2, BASE, 0.4)}${dot(3, BASE, 0.7)}${dot(4, BASE, 1)}` },
    {
      // Passo 2: o ponto de cima da primeira coluna desce para o lugar vazio.
      svg: dot(0, TOP, 0.12),
      motion: { kind: 'translate', dx: slot(1) - slot(0), dy: BASE - TOP, mode: 'once', range: [1 / 3, 2 / 3], ease: 'inOut' },
    },
    {
      // Passo 1: a cobertura da cor do fundo se apaga e as quatro colunas surgem juntas.
      svg: `<rect x="0" y="0" width="320" height="240" fill="${P.bg}"/>`,
      motion: { kind: 'fade', from: 1, to: 0, mode: 'once', range: [0, 1 / 3] },
    },
    { svg: `<line x1="20" y1="184" x2="300" y2="184" stroke="${P.muted}" stroke-width="2.5" stroke-linecap="round"/>` },
    {
      // Passo 3: o anel se abre em volta do terceiro ponto.
      svg: `<circle cx="${slot(2)}" cy="${BASE}" r="27" fill="none" stroke="${P.beam}" stroke-width="4.5"/>`,
      motion: { kind: 'scale', from: 0, to: 1, cx: slot(2), cy: BASE, mode: 'once', range: [2 / 3, 1], ease: 'inOut' },
    },
  ],
};
