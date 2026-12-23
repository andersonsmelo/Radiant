import { P } from '../diagramPalette';
import type { DiagramSpec } from '../diagramTypes';

// Quadro 320x240, dirigido por passos (`explainer`, 4 passos de 1/4 do relógio).
// Fonte em (26, 118); um plano a cada 84 unidades: d em x=110, 2d em 194, 3d em 278.
// Cada plano é um quadrado visto em projeção oblíqua (18 de largura, 56 de altura e
// 10 de subida, por quadrado). Nessa projeção, ampliar em torno da fonte é o mesmo
// que levar a luz de d para 2d e 3d, então a camada da luz tem um movimento só.
const S = { x: 26, y: 118 };
const D = 84;

/** Os cantos de um retalho do plano a `n` distâncias; `u` e `v` contam quadrados a partir do centro. */
const corner = (n: number, u: number, v: number) => `${S.x + n * D + 18 * u},${S.y + 56 * v - 10 * u}`;
const patch = (n: number, u: number, v: number, size: number) =>
  [corner(n, u, v), corner(n, u + size, v), corner(n, u + size, v + size), corner(n, u, v + size)].join(' ');

/** O plano a `n` distâncias dividido em n x n quadrados iguais. */
const grid = (n: number) => {
  const h = n / 2;
  const lines = Array.from({ length: n - 1 }, (_, i) => i + 1 - h).map((k) =>
    `<polyline points="${corner(n, k, -h)} ${corner(n, k, h)}"/><polyline points="${corner(n, -h, k)} ${corner(n, h, k)}"/>`).join('');
  return `<g fill="none" stroke="${P.muted}" stroke-width="1.5" stroke-linejoin="round"><polygon points="${patch(n, -h, -h, n)}"/>${lines}</g>`;
};
const tick = (n: number) => `<line x1="${S.x + n * D}" y1="224" x2="${S.x + n * D}" y2="234" stroke="${P.muted}" stroke-width="2"/>`;

export const inversoDoQuadradoPassos: DiagramSpec = {
  id: 'inverso-do-quadrado-passos',
  alt: 'Fonte à esquerda e três planos cada vez mais longe. O mesmo feixe cobre 1 quadrado no primeiro, 4 no segundo e 9 no terceiro.',
  width: 320,
  height: 240,
  posterAt: 1,
  layers: [
    {
      // A luz, desenhada a 3d: cresce da fonte até d, 2d e 3d nos três primeiros passos.
      svg: `<polygon points="${S.x},${S.y} ${corner(3, 1.5, -1.5)} ${corner(3, 1.5, 1.5)} ${corner(3, -1.5, 1.5)}" fill="${P.beam}" fill-opacity="0.2"/>
<polygon points="${patch(3, -1.5, -1.5, 3)}" fill="${P.beam}" fill-opacity="0.5" stroke="${P.beam}" stroke-width="2.5" stroke-linejoin="round"/>`,
      motion: { kind: 'scale', from: 0, to: 1, cx: S.x, cy: S.y, mode: 'once', range: [0, 0.75] },
    },
    {
      // Fonte, planos quadriculados e régua com a mesma distância entre as marcas.
      svg: `${grid(1)}${grid(2)}${grid(3)}
<circle cx="${S.x}" cy="${S.y}" r="9" fill="${P.beam}" stroke="${P.line}" stroke-width="2.5"/>
<line x1="${S.x}" y1="229" x2="${S.x + 3 * D}" y2="229" stroke="${P.muted}" stroke-width="2"/>${[0, 1, 2, 3].map(tick).join('')}`,
    },
    {
      // Passo 4: o mesmo quadrado a d (contorno) e a 3d (cheio), para comparar.
      svg: `<polygon points="${patch(1, -0.5, -0.5, 1)}" fill="none" stroke="${P.accent}" stroke-width="3" stroke-linejoin="round"/>
<polygon points="${patch(3, -0.5, -0.5, 1)}" fill="${P.accent}" stroke="${P.line}" stroke-width="2.5" stroke-linejoin="round"/>`,
      motion: { kind: 'fade', from: 0, to: 1, mode: 'once', range: [0.75, 1] },
    },
  ],
};
