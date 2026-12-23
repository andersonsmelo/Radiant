/**
 * A amostra da animação explicativa (TRI-A1), nos dois idiomas da rodada 1. Fica
 * fora da trilha publicada: é usada pela história do Storybook e pelos testes.
 */
import type { ExplainerPayload } from '../../types/learningActivity';

const base = { diagramId: 'inverso-do-quadrado-passos', correctOptionId: 'c' } as const;

export const EXPLAINER_SAMPLE: Record<'pt-BR' | 'en-US', ExplainerPayload> = {
    'pt-BR': {
        ...base,
        prompt: 'Acompanhe o feixe e veja o que a distância faz com a intensidade.',
        steps: [
            { id: 's1', caption: 'A radiação sai da fonte e se abre. No primeiro plano, ela cobre 1 quadrado.', description: 'O feixe sai da fonte, à esquerda, e chega ao primeiro plano, que é um quadrado só, todo iluminado.' },
            { id: 's2', caption: 'No dobro da distância, a mesma radiação cobre 4 quadrados.', description: 'O feixe avança até o segundo plano, duas vezes mais longe, e ilumina 2 fileiras de 2 quadrados.' },
            { id: 's3', caption: 'No triplo da distância, ela cobre 9 quadrados.', description: 'O feixe avança até o terceiro plano, três vezes mais longe, e ilumina 3 fileiras de 3 quadrados.' },
            { id: 's4', caption: 'Um quadrado do mesmo tamanho recebe agora só um nono da radiação.', description: 'O contorno azul marca o quadrado do primeiro plano. No terceiro plano, um quadrado azul igual ocupa 1 dos 9 iluminados.' },
        ],
        question: 'O ponto de medida passa de 1 m para 4 m da fonte. O que acontece com a intensidade nele?',
        options: [
            { id: 'a', label: 'Cai a 1/4', explanation: 'Um quarto é o resultado de dobrar a distância. De 1 m para 4 m ela ficou quatro vezes maior.' },
            { id: 'b', label: 'Cai a 1/9', explanation: 'Um nono é o resultado de triplicar a distância. De 1 m para 4 m ela ficou quatro vezes maior.' },
            { id: 'c', label: 'Cai a 1/16', explanation: 'Quatro vezes mais longe, a mesma radiação cobre 4 × 4 = 16 quadrados. Vale para fonte pequena, sem barreira no caminho.' },
            { id: 'd', label: 'Não muda', explanation: 'A radiação total é a mesma, mas se espalha por uma área maior, e cada ponto recebe menos.' },
        ],
    },
    'en-US': {
        ...base,
        prompt: 'Follow the beam and see what distance does to intensity.',
        steps: [
            { id: 's1', caption: 'Radiation leaves the source and spreads. On the first plane, it covers 1 square.', description: 'The beam leaves the source on the left and reaches the first plane, a single square, fully lit.' },
            { id: 's2', caption: 'At twice the distance, the same radiation covers 4 squares.', description: 'The beam moves on to the second plane, twice as far away, and lights 2 rows of 2 squares.' },
            { id: 's3', caption: 'At three times the distance, it covers 9 squares.', description: 'The beam moves on to the third plane, three times as far away, and lights 3 rows of 3 squares.' },
            { id: 's4', caption: 'A square of the same size now gets only one ninth of the radiation.', description: 'A blue outline marks the square on the first plane. On the third plane, an identical blue square takes up 1 of the 9 lit squares.' },
        ],
        question: 'The measuring point moves from 1 m to 4 m from the source. What happens to the intensity there?',
        options: [
            { id: 'a', label: 'It falls to 1/4', explanation: 'One quarter is what you get when the distance doubles. From 1 m to 4 m it became four times greater.' },
            { id: 'b', label: 'It falls to 1/9', explanation: 'One ninth is what you get when the distance triples. From 1 m to 4 m it became four times greater.' },
            { id: 'c', label: 'It falls to 1/16', explanation: 'Four times farther away, the same radiation covers 4 × 4 = 16 squares. This holds for a small source with no barrier in the way.' },
            { id: 'd', label: 'It does not change', explanation: 'The total radiation is the same, but it spreads over a larger area, so each point gets less.' },
        ],
    },
};
