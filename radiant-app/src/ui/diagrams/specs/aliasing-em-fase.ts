import { P } from '../diagramPalette';
import type { DiagramSpec } from '../diagramTypes';

// Quadro 320x240, dirigido por passos (`explainer`, 3 passos de 1/3 do relógio).
// O trecho vai de x=24 a x=296. Em 0, 1/4, 1/2 e 3/4 dele, sen(3 ciclos) e -sen(1 ciclo) têm o mesmo valor:
// as duas curvas e os pontos saem da mesma conta. O motor não traça curva; cada uma é revelada por uma
// cortina da cor do fundo, e a curva lenta fica embaixo para a cortina dela não esconder a fina.
const X = 24;
const W = 272;
const wave = (cycles: number, sign: 1 | -1, t: number) => 120 - sign * 78 * Math.sin(2 * Math.PI * cycles * t);
const at = (cycles: number, sign: 1 | -1, t: number) => `${(X + W * t).toFixed(1)},${wave(cycles, sign, t).toFixed(1)}`;
const curve = (cycles: number, sign: 1 | -1, color: string, width: number) =>
  `<polyline points="${Array.from({ length: 121 }, (_, i) => at(cycles, sign, i / 120)).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const curtain = `<rect x="0" y="0" width="320" height="240" fill="${P.bg}"/>`;
const sample = (t: number) => {
  const [x, y] = at(3, 1, t).split(',');
  return `<line x1="${x}" y1="28" x2="${x}" y2="212" stroke="${P.muted}" stroke-width="2" stroke-dasharray="3 6"/>
<circle cx="${x}" cy="${y}" r="8.5" fill="${P.line}" stroke="${P.bg}" stroke-width="3"/>`;
};

export const aliasingEmFase: DiagramSpec = {
  id: 'aliasing-em-fase',
  alt: 'Curva fina de três ciclos com quatro pontos a distâncias iguais. Uma curva amarela de um só ciclo, invertida, passa pelos mesmos quatro pontos.',
  width: 320,
  height: 240,
  posterAt: 1,
  layers: [
    { svg: curve(1, -1, P.beam, 4.5) },
    // Passo 3: a cortina descobre a curva lenta, da esquerda para a direita.
    { svg: curtain, motion: { kind: 'translate', dx: 320, dy: 0, mode: 'once', range: [2 / 3, 1] } },
    { svg: curve(3, 1, P.line, 2.5) },
    // Passo 1: a cortina descobre a curva fina.
    { svg: curtain, motion: { kind: 'translate', dx: 320, dy: 0, mode: 'once', range: [0, 1 / 3] } },
    { svg: `<line x1="${X}" y1="120" x2="${X + W}" y2="120" stroke="${P.muted}" stroke-width="1.5"/>` },
    // Passo 2: as quatro amostras.
    { svg: [0, 0.25, 0.5, 0.75].map(sample).join(''), motion: { kind: 'fade', from: 0, to: 1, mode: 'once', range: [1 / 3, 2 / 3] } },
  ],
};
