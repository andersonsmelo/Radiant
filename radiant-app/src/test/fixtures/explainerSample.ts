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

/**
 * Os três diagramas da TRI-A3, com o texto em português da entrega da TRI-B2
 * (docs/content/trilha-mais-15/unidades/pt-BR, commit 647f122f). As unidades ainda não estão no manifesto.
 */
export const EXPLAINER_LOTE_2 = {
    medianaEmFila: {
        diagramId: 'mediana-em-fila', correctOptionId: 'c',
        prompt: 'Avance pelos três quadros e resolva outro caso.',
        steps: [
            { id: 's1', caption: 'Cada ponto representa um pixel.', description: 'Quatro colunas surgem com dois, um, um e um pontos.' },
            { id: 's2', caption: 'Conserve os valores repetidos ao ordenar.', description: 'Os cinco pontos se alinham do menor ao maior, com dois iguais no início.' },
            { id: 's3', caption: 'Há dois pixels de cada lado do centro.', description: 'Um anel envolve o terceiro ponto da fila de cinco.' },
        ],
        question: 'Pixels (14, 10, 30, 10, 17). Qual é o valor pedido (Mediana)?',
        options: [
            { id: 'a', label: '30', explanation: 'Máximo. O último lugar da fila ordenada cabe a 30. Na ordem crescente, o terceiro pixel vale 14.' },
            { id: 'b', label: '10', explanation: 'Moda. O único valor repetido é 10. Na ordem crescente, o terceiro pixel vale 14.' },
            { id: 'c', label: '14', explanation: 'Na ordem crescente, o terceiro pixel vale 14.' },
            { id: 'd', label: '20', explanation: 'Amplitude. Do maior ao menor há 30 − 10 = 20 unidades. Na ordem crescente, o terceiro pixel vale 14.' },
        ],
    },
    aliasingEmFase: {
        diagramId: 'aliasing-em-fase', correctOptionId: 'a',
        prompt: 'Avance pelos três quadros e resolva outro caso.',
        steps: [
            { id: 's1', caption: 'O padrão fino completa três ciclos.', description: 'Uma curva fina aparece com três cristas em um trecho.' },
            { id: 's2', caption: 'A grade colhe quatro amostras por trecho.', description: 'Quatro pontos igualmente espaçados na horizontal aparecem sobre a curva.' },
            { id: 's3', caption: 'Uma onda mais lenta também passa pelos pontos.', description: 'Surge uma segunda curva de um ciclo com fase invertida, coincidindo nas quatro amostras.' },
        ],
        question: 'Amostras por mm e ciclos reais por mm (40 · 30). Qual é o valor pedido (Ciclos aparentes por mm)?',
        options: [
            { id: 'a', label: '10', explanation: 'O padrão observado tem 40 − 30 = 10 ciclos por mm.' },
            { id: 'b', label: '40', explanation: 'Pontos coletados por mm. A grade coleta 40 pontos por mm, cada um em uma posição. O padrão observado tem 40 − 30 = 10 ciclos por mm.' },
            { id: 'c', label: '30', explanation: 'Ciclos originais por mm. A entrada de 30 ciclos por mm ultrapassa o limite de 20. O padrão observado tem 40 − 30 = 10 ciclos por mm.' },
            { id: 'd', label: '20', explanation: 'Nyquist em ciclos por mm. A metade de 40 marca a dobra em 20 ciclos por mm. O padrão observado tem 40 − 30 = 10 ciclos por mm.' },
        ],
    },
    confirmacaoEmCircuito: {
        diagramId: 'confirmacao-em-circuito', correctOptionId: 'c',
        prompt: 'Avance pelos três quadros e resolva outro caso.',
        steps: [
            { id: 's1', caption: 'Lia pede a Caio que confira os freios.', description: 'Uma seta liga dois círculos, da esquerda para a direita.' },
            { id: 's2', caption: 'Caio repete qual tarefa entendeu.', description: 'Uma seta de retorno liga o círculo direito ao esquerdo por baixo.' },
            { id: 's3', caption: 'Lia confirma que ouviu o pedido de volta como o fez.', description: 'Um anel se fecha em torno das duas setas.' },
        ],
        question: 'Após ouvir “Lia, confira a lista”, Lia diz “Vou conferir a lista”. Que etapa é essa?',
        options: [
            { id: 'a', label: 'Pedido', explanation: 'Quem solicita inicia a troca nomeando a ação e o colega. O destinatário devolve em voz alta o que pretende fazer.' },
            { id: 'b', label: 'Ação feita', explanation: 'O colega relata algo já realizado, depois de combinar a tarefa. O destinatário devolve em voz alta o que pretende fazer.' },
            { id: 'c', label: 'Repetição', explanation: 'O destinatário devolve em voz alta o que pretende fazer.' },
            { id: 'd', label: 'Confirmação', explanation: 'Quem iniciou a conversa valida a interpretação do colega. O destinatário devolve em voz alta o que pretende fazer.' },
        ],
    },
} satisfies Record<string, ExplainerPayload>;
