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
  "tubo-emitindo": {
    width: 1080, height: 810, durationMs: 10867,
    video: require('../../../../assets/content/rtg-2026/animacoes/tubo-emitindo.mp4'),
    pauses: [
      { startMs: 2833, endMs: 3467, still: require('../../../../assets/content/rtg-2026/animacoes/tubo-emitindo-1.jpg') },
      { startMs: 6500, endMs: 7133, still: require('../../../../assets/content/rtg-2026/animacoes/tubo-emitindo-2.jpg') },
      { startMs: 10167, endMs: 10867, still: require('../../../../assets/content/rtg-2026/animacoes/tubo-emitindo-3.jpg') },
    ],
  },
  "histograma-em-cubos": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/histograma-em-cubos.mp4'),
    pauses: [
      { startMs: 2633, endMs: 3267, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-em-cubos-1.jpg') },
      { startMs: 4767, endMs: 5400, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-em-cubos-2.jpg') },
      { startMs: 8433, endMs: 9067, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-em-cubos-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-em-cubos-4.jpg') },
    ],
  },
  "anodo-giratorio": {
    width: 1080, height: 810, durationMs: 9800,
    video: require('../../../../assets/content/rtg-2026/animacoes/anodo-giratorio.mp4'),
    pauses: [
      { startMs: 2567, endMs: 3200, still: require('../../../../assets/content/rtg-2026/animacoes/anodo-giratorio-1.jpg') },
      { startMs: 5500, endMs: 6133, still: require('../../../../assets/content/rtg-2026/animacoes/anodo-giratorio-2.jpg') },
      { startMs: 9100, endMs: 9800, still: require('../../../../assets/content/rtg-2026/animacoes/anodo-giratorio-3.jpg') },
    ],
  },
  "relaxacao-t1-t2": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/relaxacao-t1-t2.mp4'),
    pauses: [
      { startMs: 1833, endMs: 2467, still: require('../../../../assets/content/rtg-2026/animacoes/relaxacao-t1-t2-1.jpg') },
      { startMs: 5300, endMs: 5933, still: require('../../../../assets/content/rtg-2026/animacoes/relaxacao-t1-t2-2.jpg') },
      { startMs: 8167, endMs: 8800, still: require('../../../../assets/content/rtg-2026/animacoes/relaxacao-t1-t2-3.jpg') },
      { startMs: 10300, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/relaxacao-t1-t2-4.jpg') },
    ],
  },
  "colimador-abrindo": {
    width: 1080, height: 810, durationMs: 9533,
    video: require('../../../../assets/content/rtg-2026/animacoes/colimador-abrindo.mp4'),
    pauses: [
      { startMs: 2033, endMs: 2667, still: require('../../../../assets/content/rtg-2026/animacoes/colimador-abrindo-1.jpg') },
      { startMs: 5167, endMs: 5800, still: require('../../../../assets/content/rtg-2026/animacoes/colimador-abrindo-2.jpg') },
      { startMs: 8900, endMs: 9533, still: require('../../../../assets/content/rtg-2026/animacoes/colimador-abrindo-3.jpg') },
    ],
  },
  "feixe-atenuando": {
    width: 1080, height: 810, durationMs: 10733,
    video: require('../../../../assets/content/rtg-2026/animacoes/feixe-atenuando.mp4'),
    pauses: [
      { startMs: 1600, endMs: 2233, still: require('../../../../assets/content/rtg-2026/animacoes/feixe-atenuando-1.jpg') },
      { startMs: 4400, endMs: 5033, still: require('../../../../assets/content/rtg-2026/animacoes/feixe-atenuando-2.jpg') },
      { startMs: 7200, endMs: 7833, still: require('../../../../assets/content/rtg-2026/animacoes/feixe-atenuando-3.jpg') },
      { startMs: 10067, endMs: 10733, still: require('../../../../assets/content/rtg-2026/animacoes/feixe-atenuando-4.jpg') },
    ],
  },
  "corte-tomografico-girando": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/corte-tomografico-girando.mp4'),
    pauses: [
      { startMs: 1967, endMs: 2600, still: require('../../../../assets/content/rtg-2026/animacoes/corte-tomografico-girando-1.jpg') },
      { startMs: 5033, endMs: 5667, still: require('../../../../assets/content/rtg-2026/animacoes/corte-tomografico-girando-2.jpg') },
      { startMs: 8400, endMs: 9033, still: require('../../../../assets/content/rtg-2026/animacoes/corte-tomografico-girando-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/corte-tomografico-girando-4.jpg') },
    ],
  },
  "detector-convertendo": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/detector-convertendo.mp4'),
    pauses: [
      { startMs: 2300, endMs: 2933, still: require('../../../../assets/content/rtg-2026/animacoes/detector-convertendo-1.jpg') },
      { startMs: 4900, endMs: 5533, still: require('../../../../assets/content/rtg-2026/animacoes/detector-convertendo-2.jpg') },
      { startMs: 6900, endMs: 7533, still: require('../../../../assets/content/rtg-2026/animacoes/detector-convertendo-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/detector-convertendo-4.jpg') },
    ],
  },
  "foco-e-penumbra": {
    width: 1080, height: 810, durationMs: 10400,
    video: require('../../../../assets/content/rtg-2026/animacoes/foco-e-penumbra.mp4'),
    pauses: [
      { startMs: 2500, endMs: 3133, still: require('../../../../assets/content/rtg-2026/animacoes/foco-e-penumbra-1.jpg') },
      { startMs: 4967, endMs: 5600, still: require('../../../../assets/content/rtg-2026/animacoes/foco-e-penumbra-2.jpg') },
      { startMs: 7233, endMs: 7867, still: require('../../../../assets/content/rtg-2026/animacoes/foco-e-penumbra-3.jpg') },
      { startMs: 9700, endMs: 10400, still: require('../../../../assets/content/rtg-2026/animacoes/foco-e-penumbra-4.jpg') },
    ],
  },
  "produto-dose-area": {
    width: 1080, height: 810, durationMs: 10733,
    video: require('../../../../assets/content/rtg-2026/animacoes/produto-dose-area.mp4'),
    pauses: [
      { startMs: 1500, endMs: 2133, still: require('../../../../assets/content/rtg-2026/animacoes/produto-dose-area-1.jpg') },
      { startMs: 4833, endMs: 5467, still: require('../../../../assets/content/rtg-2026/animacoes/produto-dose-area-2.jpg') },
      { startMs: 8633, endMs: 9267, still: require('../../../../assets/content/rtg-2026/animacoes/produto-dose-area-3.jpg') },
      { startMs: 10100, endMs: 10733, still: require('../../../../assets/content/rtg-2026/animacoes/produto-dose-area-4.jpg') },
    ],
  },
  "retificacao-de-onda": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/retificacao-de-onda.mp4'),
    pauses: [
      { startMs: 3300, endMs: 3933, still: require('../../../../assets/content/rtg-2026/animacoes/retificacao-de-onda-1.jpg') },
      { startMs: 6433, endMs: 7067, still: require('../../../../assets/content/rtg-2026/animacoes/retificacao-de-onda-2.jpg') },
      { startMs: 8100, endMs: 8733, still: require('../../../../assets/content/rtg-2026/animacoes/retificacao-de-onda-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/retificacao-de-onda-4.jpg') },
    ],
  },
  "linha-do-tempo-tr-te": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/linha-do-tempo-tr-te.mp4'),
    pauses: [
      { startMs: 1167, endMs: 1800, still: require('../../../../assets/content/rtg-2026/animacoes/linha-do-tempo-tr-te-1.jpg') },
      { startMs: 2767, endMs: 3400, still: require('../../../../assets/content/rtg-2026/animacoes/linha-do-tempo-tr-te-2.jpg') },
      { startMs: 5300, endMs: 5933, still: require('../../../../assets/content/rtg-2026/animacoes/linha-do-tempo-tr-te-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/linha-do-tempo-tr-te-4.jpg') },
    ],
  },
  "histograma-e-lut": {
    width: 1080, height: 810, durationMs: 10800,
    video: require('../../../../assets/content/rtg-2026/animacoes/histograma-e-lut.mp4'),
    pauses: [
      { startMs: 2900, endMs: 3533, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-e-lut-1.jpg') },
      { startMs: 5167, endMs: 5800, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-e-lut-2.jpg') },
      { startMs: 7367, endMs: 8000, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-e-lut-3.jpg') },
      { startMs: 10167, endMs: 10800, still: require('../../../../assets/content/rtg-2026/animacoes/histograma-e-lut-4.jpg') },
    ],
  },
  "ciclo-de-testes": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/ciclo-de-testes.mp4'),
    pauses: [
      { startMs: 2300, endMs: 2933, still: require('../../../../assets/content/rtg-2026/animacoes/ciclo-de-testes-1.jpg') },
      { startMs: 5033, endMs: 5667, still: require('../../../../assets/content/rtg-2026/animacoes/ciclo-de-testes-2.jpg') },
      { startMs: 6833, endMs: 7467, still: require('../../../../assets/content/rtg-2026/animacoes/ciclo-de-testes-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/ciclo-de-testes-4.jpg') },
    ],
  },
  "compressao-de-imagem": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/compressao-de-imagem.mp4'),
    pauses: [
      { startMs: 1767, endMs: 2400, still: require('../../../../assets/content/rtg-2026/animacoes/compressao-de-imagem-1.jpg') },
      { startMs: 4367, endMs: 5000, still: require('../../../../assets/content/rtg-2026/animacoes/compressao-de-imagem-2.jpg') },
      { startMs: 6633, endMs: 7267, still: require('../../../../assets/content/rtg-2026/animacoes/compressao-de-imagem-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/compressao-de-imagem-4.jpg') },
    ],
  },
  "realce-e-suavizacao": {
    width: 1080, height: 810, durationMs: 11000,
    video: require('../../../../assets/content/rtg-2026/animacoes/realce-e-suavizacao.mp4'),
    pauses: [
      { startMs: 2033, endMs: 2667, still: require('../../../../assets/content/rtg-2026/animacoes/realce-e-suavizacao-1.jpg') },
      { startMs: 5300, endMs: 5933, still: require('../../../../assets/content/rtg-2026/animacoes/realce-e-suavizacao-2.jpg') },
      { startMs: 8567, endMs: 9200, still: require('../../../../assets/content/rtg-2026/animacoes/realce-e-suavizacao-3.jpg') },
      { startMs: 10367, endMs: 11000, still: require('../../../../assets/content/rtg-2026/animacoes/realce-e-suavizacao-4.jpg') },
    ],
  },
};
