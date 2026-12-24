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
};
