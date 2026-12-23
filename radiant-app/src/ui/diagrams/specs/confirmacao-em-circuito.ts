import { P } from '../diagramPalette';
import type { DiagramSpec } from '../diagramTypes';

// Quadro 320x240, dirigido por passos (`explainer`, 3 passos de 1/3 do relógio).
// Cada seta cresce a partir da cauda. O anel nasce fora do quadro (3 vezes maior) e se fecha
// passando pelos dois círculos, com as duas setas dentro.
const arrow = (tail: number, head: number, y: number) => {
  const back = head - Math.sign(head - tail) * 16;
  return `<line x1="${tail}" y1="${y}" x2="${back}" y2="${y}" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/>
<polygon points="${head},${y} ${back},${y - 10} ${back},${y + 10}" fill="${P.line}" stroke="${P.line}" stroke-width="2" stroke-linejoin="round"/>`;
};
const person = (x: number) => `<circle cx="${x}" cy="120" r="28" fill="${P.fill}" stroke="${P.line}" stroke-width="3"/>`;

export const confirmacaoEmCircuito: DiagramSpec = {
  id: 'confirmacao-em-circuito',
  alt: 'Dois círculos ligados por uma seta de ida, em cima, e uma de volta, embaixo. Um anel amarelo passa pelos dois círculos e envolve as setas.',
  width: 320,
  height: 240,
  posterAt: 1,
  layers: [
    {
      // Passo 3: o anel se fecha em torno das setas.
      svg: `<rect x="56" y="56" width="208" height="128" rx="64" fill="none" stroke="${P.beam}" stroke-width="4.5"/>`,
      motion: { kind: 'scale', from: 3, to: 1, cx: 160, cy: 120, mode: 'once', range: [2 / 3, 1], ease: 'inOut' },
    },
    { svg: `${person(56)}${person(264)}` },
    // Passo 1: a seta de ida.
    { svg: arrow(100, 220, 98), motion: { kind: 'scale', from: 0, to: 1, cx: 100, cy: 98, mode: 'once', range: [0, 1 / 3] } },
    // Passo 2: a seta de volta.
    { svg: arrow(220, 100, 142), motion: { kind: 'scale', from: 0, to: 1, cx: 220, cy: 142, mode: 'once', range: [1 / 3, 2 / 3] } },
  ],
};
