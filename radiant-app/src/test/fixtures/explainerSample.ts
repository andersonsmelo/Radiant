/**
 * As amostras da animação explicativa, em vídeo desde a TRI-A5. Ficam fora da trilha
 * publicada: são usadas pelas histórias do Storybook e pelos testes.
 */
import type { ExplainerPayload } from '../../types/learningActivity';

const base = { videoId: 'inverso-do-quadrado', correctOptionId: 'c' } as const;

export const EXPLAINER_SAMPLE: Record<'pt-BR' | 'en-US', ExplainerPayload> = {
    'pt-BR': {
        ...base,
        prompt: 'Acompanhe o feixe e veja o que a distância faz com a intensidade.',
        steps: [
            { id: 's1', caption: 'A radiação sai da fonte em linha reta e se abre pelo caminho.', description: 'O aparelho, à esquerda, solta um feixe laranja que se alarga. Um grupo de pontos claros vai na frente dele.' },
            { id: 's2', caption: 'A 1 metro, ela cobre 1 quadrado.', description: 'O feixe chega a um painel de um quadrado só, marcado com 1 m e com o número 1. Todos os pontos caem nele.' },
            { id: 's3', caption: 'No dobro da distância, a mesma radiação se divide por 4 quadrados.', description: 'A 2 m há um painel com 2 fileiras de 2 quadrados, mais escuros que o primeiro. Acima dele aparece a fração 1/4.' },
            { id: 's4', caption: 'No triplo, são 9 quadrados, e cada um recebe um nono.', description: 'A 3 m há um painel com 3 fileiras de 3 quadrados, os mais escuros dos três. Acima dele aparece a fração 1/9.' },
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
            { id: 's1', caption: 'Radiation leaves the source in straight lines and spreads along the way.', description: 'The machine on the left sends out an orange beam that widens. A group of bright dots travels at its front.' },
            { id: 's2', caption: 'At 1 meter, it covers 1 square.', description: 'The beam reaches a panel made of a single square, marked 1 m and with the number 1. Every dot lands on it.' },
            { id: 's3', caption: 'At twice the distance, the same radiation is shared by 4 squares.', description: 'At 2 m there is a panel with 2 rows of 2 squares, darker than the first. The fraction 1/4 appears above it.' },
            { id: 's4', caption: 'At three times the distance there are 9 squares, and each one gets one ninth.', description: 'At 3 m there is a panel with 3 rows of 3 squares, the darkest of the three. The fraction 1/9 appears above it.' },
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

/** A mediana, com o texto da TRI-B2 (docs/content/trilha-mais-15/unidades/pt-BR, commit 647f122f) e as descrições do vídeo. */
export const EXPLAINER_MEDIANA: ExplainerPayload = {
    videoId: 'mediana-em-fila', correctOptionId: 'c',
    prompt: 'Avance pelos três quadros e resolva outro caso.',
    steps: [
        { id: 's1', caption: 'Cada cubo representa um pixel, com o valor dele embaixo.', description: 'Cinco cubos em quatro colunas: dois de valor 40, empilhados, e depois 90, 150 e 220, do mais escuro ao mais claro.' },
        { id: 's2', caption: 'Conserve os valores repetidos ao ordenar.', description: 'O cubo de cima desce para a fila. Agora são cinco cubos lado a lado: 40, 40, 90, 150 e 220.' },
        { id: 's3', caption: 'Há dois pixels de cada lado do centro.', description: 'Um contorno laranja envolve o terceiro cubo, de valor 90. Um colchete com o número 2 marca os cubos de cada lado.' },
    ],
    question: 'Pixels (14, 10, 30, 10, 17). Qual é o valor pedido (Mediana)?',
    options: [
        { id: 'a', label: '30', explanation: 'Máximo. O último lugar da fila ordenada cabe a 30. Na ordem crescente, o terceiro pixel vale 14.' },
        { id: 'b', label: '10', explanation: 'Moda. O único valor repetido é 10. Na ordem crescente, o terceiro pixel vale 14.' },
        { id: 'c', label: '14', explanation: 'Na ordem crescente, o terceiro pixel vale 14.' },
        { id: 'd', label: '20', explanation: 'Amplitude. Do maior ao menor há 30 − 10 = 20 unidades. Na ordem crescente, o terceiro pixel vale 14.' },
    ],
};
