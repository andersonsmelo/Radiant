// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/animacoes.json.
// Não edite à mão: mude o cadastro e rode o gerador.

export type RtgAnimation = Readonly<{ width: number; height: number; durationMs: number; video: number; pauses: readonly Readonly<{ startMs: number; endMs: number; still: number }>[] }>;

/** Vídeos mudos da animação explicativa. Em cada pausa, de `startMs` a `endMs`, nada se move. */
export const RTG_ANIMATIONS: Readonly<Record<string, RtgAnimation>> = {
  "inverso-do-quadrado": {
    width: 1080, height: 810, durationMs: 10400,
    video: require('../../../../assets/content/rtg-2026/animacoes/inverso-do-quadrado.mp4'),
    pauses: [
      { startMs: 1767, endMs: 2367, still: require('../../../../assets/content/rtg-2026/animacoes/inverso-do-quadrado-1.jpg') },
      { startMs: 4300, endMs: 4900, still: require('../../../../assets/content/rtg-2026/animacoes/inverso-do-quadrado-2.jpg') },
      { startMs: 6900, endMs: 7500, still: require('../../../../assets/content/rtg-2026/animacoes/inverso-do-quadrado-3.jpg') },
      { startMs: 9700, endMs: 10400, still: require('../../../../assets/content/rtg-2026/animacoes/inverso-do-quadrado-4.jpg') },
    ],
  },
  "mediana-em-fila": {
    width: 1080, height: 810, durationMs: 9600,
    video: require('../../../../assets/content/rtg-2026/animacoes/mediana-em-fila.mp4'),
    pauses: [
      { startMs: 2100, endMs: 2733, still: require('../../../../assets/content/rtg-2026/animacoes/mediana-em-fila-1.jpg') },
      { startMs: 5767, endMs: 6400, still: require('../../../../assets/content/rtg-2026/animacoes/mediana-em-fila-2.jpg') },
      { startMs: 8967, endMs: 9600, still: require('../../../../assets/content/rtg-2026/animacoes/mediana-em-fila-3.jpg') },
    ],
  },
  "aliasing-em-fase": {
    width: 1080, height: 810, durationMs: 9733,
    video: require('../../../../assets/content/rtg-2026/animacoes/aliasing-em-fase.mp4'),
    pauses: [
      { startMs: 2033, endMs: 2667, still: require('../../../../assets/content/rtg-2026/animacoes/aliasing-em-fase-1.jpg') },
      { startMs: 5500, endMs: 6133, still: require('../../../../assets/content/rtg-2026/animacoes/aliasing-em-fase-2.jpg') },
      { startMs: 9100, endMs: 9733, still: require('../../../../assets/content/rtg-2026/animacoes/aliasing-em-fase-3.jpg') },
    ],
  },
  "confirmacao-em-circuito": {
    width: 1080, height: 810, durationMs: 9467,
    video: require('../../../../assets/content/rtg-2026/animacoes/confirmacao-em-circuito.mp4'),
    pauses: [
      { startMs: 2567, endMs: 3200, still: require('../../../../assets/content/rtg-2026/animacoes/confirmacao-em-circuito-1.jpg') },
      { startMs: 5367, endMs: 6000, still: require('../../../../assets/content/rtg-2026/animacoes/confirmacao-em-circuito-2.jpg') },
      { startMs: 8833, endMs: 9467, still: require('../../../../assets/content/rtg-2026/animacoes/confirmacao-em-circuito-3.jpg') },
    ],
  },
  "barreira-na-triagem": {
    width: 1080, height: 810, durationMs: 9600,
    video: require('../../../../assets/content/rtg-2026/animacoes/barreira-na-triagem.mp4'),
    pauses: [
      { startMs: 2567, endMs: 3200, still: require('../../../../assets/content/rtg-2026/animacoes/barreira-na-triagem-1.jpg') },
      { startMs: 6033, endMs: 6667, still: require('../../../../assets/content/rtg-2026/animacoes/barreira-na-triagem-2.jpg') },
      { startMs: 8900, endMs: 9600, still: require('../../../../assets/content/rtg-2026/animacoes/barreira-na-triagem-3.jpg') },
    ],
  },
  "marca-na-matriz": {
    width: 1080, height: 810, durationMs: 9600,
    video: require('../../../../assets/content/rtg-2026/animacoes/marca-na-matriz.mp4'),
    pauses: [
      { startMs: 2500, endMs: 3133, still: require('../../../../assets/content/rtg-2026/animacoes/marca-na-matriz-1.jpg') },
      { startMs: 5500, endMs: 6133, still: require('../../../../assets/content/rtg-2026/animacoes/marca-na-matriz-2.jpg') },
      { startMs: 8900, endMs: 9600, still: require('../../../../assets/content/rtg-2026/animacoes/marca-na-matriz-3.jpg') },
    ],
  },
  "tempo-em-comum": {
    width: 1080, height: 810, durationMs: 9500,
    video: require('../../../../assets/content/rtg-2026/animacoes/tempo-em-comum.mp4'),
    pauses: [
      { startMs: 2433, endMs: 3067, still: require('../../../../assets/content/rtg-2026/animacoes/tempo-em-comum-1.jpg') },
      { startMs: 5433, endMs: 6067, still: require('../../../../assets/content/rtg-2026/animacoes/tempo-em-comum-2.jpg') },
      { startMs: 8800, endMs: 9500, still: require('../../../../assets/content/rtg-2026/animacoes/tempo-em-comum-3.jpg') },
    ],
  },
};
