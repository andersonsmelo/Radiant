import React from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { Path } from 'react-native-svg';
import { depth, galaxyColors, medalColors } from '../../../ui/theme';
import { JourneyTrail } from './JourneyTrail';
import { JourneyMedal } from './JourneyMedal';
import { JourneyUnitNavigation } from './JourneyUnitNavigation';
import { JourneyPathSegment } from './JourneyPathSegment';
import {
  MEDAL_RADIUS,
  NEXT_MEDAL_RADIUS,
  TRAIL_LEAD,
  TRAIL_MEDAL_TOP,
  TRAIL_SEAM_PHASE,
  TRAIL_SIDE_GAP,
  outgoingPath,
} from './trailLayout';
import { TRAIL_MOMENT_MS } from '../../../ui/motion';
import { readMotionStyle as getAnimatedStyle } from '../../../test/readMotionStyle';
import { space } from '../../../ui/styles';
import { useReducedMotionPreferenceState } from '../../../ui/accessibility/useReducedMotionPreference';
import type { CurriculumSegment } from '../services/JourneyCurriculumService';
import type { JourneyNode, JourneyNodeStatus, JourneyUnit } from '../../../types/journey';
import type { LessonStars } from '../../quiz/services/resolveLessonStars';

// Tamanho de fonte do sistema simulado: `fontScale` é o que o iOS entrega a
// `useWindowDimensions` quando o aluno aumenta o texto (XXXL ≈ 1,35; AX5 ≈ 3,1).
const mockWindow = { width: 402, height: 874, scale: 3, fontScale: 1 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: () => mockWindow,
}));
afterEach(() => {
  mockWindow.fontScale = 1;
});

jest.mock('../../../components/ui/DecorativeIcon', () => ({ DecorativeIcon: () => null }));
// O Jest não rasteriza Skia nem toca Lottie: a ilustração da medalha é um dublê.
jest.mock('../../../ui/illustrations/ThemeIllustration', () => ({ ThemeIllustration: () => null }));
// A preferência de "reduzir movimento" resolve depois do primeiro quadro; aqui
// ela já nasce resolvida, para o anel da próxima não atualizar fora do `act`.
jest.mock('../../../ui/accessibility/useReducedMotionPreference', () => ({
  useReducedMotionPreference: jest.fn(() => false),
  useReducedMotionPreferenceState: jest.fn(() => ({ reducedMotionEnabled: false, resolved: true })),
}));

// O rótulo do título fica fora da árvore de acessibilidade (a medalha já o
// diz), e a biblioteca de testes, por padrão, não acha o que está escondido.
const HIDDEN = { includeHiddenElements: true };

function unit(id: string, title: string, statuses: JourneyNodeStatus[], extra: Partial<JourneyUnit> = {}) {
  return {
    id,
    title,
    ...extra,
    nodes: statuses.map((status, index): JourneyNode => ({
      id: `${id}-node-${index}`,
      unitId: id,
      type: 'lesson' as const,
      title: `${title} — nó ${index + 1}`,
      status,
    })),
  };
}

function segment(
  trackId: string,
  trackTitle: string,
  units: ReturnType<typeof unit>[],
  overrides: Partial<CurriculumSegment> = {},
): CurriculumSegment {
  return {
    trackId,
    trackTitle,
    order: 0,
    unlocked: true,
    completed: false,
    units,
    ...overrides,
  };
}

const onNodePress = jest.fn();
const isNodeDisabled = (node: { status: JourneyNodeStatus }) => node.status === 'locked';

type TrailProps = Partial<React.ComponentProps<typeof JourneyTrail>>;

function renderTrail(segments: CurriculumSegment[], recommendedNodeId?: string, props: TrailProps = {}) {
  return render(
    <JourneyTrail
      segments={segments}
      recommendedNodeId={recommendedNodeId}
      onNodePress={onNodePress}
      isNodeDisabled={isNodeDisabled as never}
      {...props}
    />,
  );
}

/** A lista mede 400 de largura: meia-largura 200, medalhas a ±70 do centro. */
function medirLargura(screen: ReturnType<typeof render>, width = 400) {
  fireEvent(screen.getByTestId('journey-trail'), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width, height: 800 } },
  });
}

/** O trecho que sai de cada nó precisa da altura da linha, que o Jest não mede. */
function medirLinhas(screen: ReturnType<typeof render>, height = 180) {
  for (const row of screen.queryAllByTestId(/^journey-trail-row-/u, HIDDEN)) {
    fireEvent(row, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height } } });
  }
}

type SegmentProps = React.ComponentProps<typeof JourneyPathSegment>;

function pathPieces(screen: ReturnType<typeof render>, part: SegmentProps['part']): SegmentProps[] {
  return screen.UNSAFE_queryAllByType(JourneyPathSegment)
    .map((element) => element.props as SegmentProps)
    .filter((props) => props.part === part);
}

/** O estado de cada trecho entre nós, de cima para baixo, conferindo as duas partes. */
function traveledStates(screen: ReturnType<typeof render>): boolean[] {
  medirLinhas(screen);
  const outgoing = pathPieces(screen, 'out').map((props) => props.traveled);
  const incoming = pathPieces(screen, 'in').map((props) => props.traveled);
  expect(outgoing).toEqual(incoming);
  return incoming;
}

function medalProps(screen: ReturnType<typeof render>, nodeId: string) {
  const medal = screen.UNSAFE_getAllByType(JourneyMedal).find((element) => element.props.node.id === nodeId);
  if (!medal) throw new Error(`medalha ${nodeId} não encontrada`);
  return medal.props as React.ComponentProps<typeof JourneyMedal>;
}

function offsetOf(screen: ReturnType<typeof render>, nodeId: string): number {
  const style = StyleSheet.flatten(screen.getByTestId(`journey-anchor-${nodeId}`, HIDDEN).props.style);
  const transform = (style.transform ?? []) as { translateX?: number }[];
  return transform.find((entry) => entry.translateX !== undefined)?.translateX ?? 0;
}

function nativeParents(node: ReturnType<ReturnType<typeof render>['getByTestId']>) {
  const result = [];
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (typeof parent.type === 'string') result.push(parent);
  }
  return result;
}

describe('JourneyTrail — um caminho só, do começo ao fim do currículo', () => {
  // O JourneyMap que este componente substituiu quebrava o percurso em seções:
  // uma por unidade, cada uma com título próprio e trilho próprio. O aluno via
  // trechos separados, não um caminho.

  it('renderiza os nós de todos os segmentos, na ordem', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available'])]),
      segment('t2', 'Tórax', [unit('u2', 'Unidade 2', ['locked'])], { unlocked: false, order: 1 }),
    ]);

    const titles = screen.getAllByText(/— nó \d$/u, HIDDEN).map((text) => text.props.children);
    expect(titles).toEqual(['Unidade 1 — nó 1', 'Unidade 1 — nó 2', 'Unidade 2 — nó 1']);
  });

  it('não acrescenta navegação de unidades ao percurso legado de uma unidade por área', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [
        unit('u1', 'Unidade 1', ['completed']),
      ]),
    ]);

    expect(screen.queryByText('Unidade 1')).toBeNull();
    expect(screen.queryByText('Unidade 2')).toBeNull();
  });

  it('mostra a faixa de próximo nível entre segmentos, e não depois do último', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed'])]),
      segment('t2', 'Tórax', [unit('u2', 'Unidade 2', ['locked'])], { unlocked: false, order: 1 }),
    ]);

    expect(screen.getByText('Tórax')).toBeTruthy();
    expect(screen.getAllByTestId(/^journey-level-band-/)).toHaveLength(1);
    expect(screen.queryByTestId('journey-level-band-t1')).toBeNull();
  });

  it('a faixa fechada nomeia a trilha anterior como o que falta', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['available'])]),
      segment('t2', 'Tórax', [unit('u2', 'Unidade 2', ['locked'])], { unlocked: false, order: 1 }),
    ]);

    expect(screen.getByText('Abre ao concluir Fundamentos')).toBeTruthy();
  });

  it('não desenha faixa nenhuma quando há um único segmento', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed'])]),
    ]);

    expect(screen.queryAllByTestId(/^journey-level-band-/)).toHaveLength(0);
  });

  it('usa uma lista virtualizada como superfície rolável', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available'])]),
    ]);

    expect(screen.UNSAFE_getByType(FlatList)).toBeTruthy();
  });
});

describe('JourneyTrail — o zigue-zague', () => {
  it('alterna as medalhas entre esquerda e direita, a 35% da meia-largura medida', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'available', 'locked', 'locked'])]),
    ], 'u1-node-2');
    medirLargura(screen);

    expect([0, 1, 2, 3, 4].map((index) => offsetOf(screen, `u1-node-${index}`)))
      .toEqual([-70, 70, -70, 70, -70].map((value) => expect.closeTo(value, 6)));
  });

  it('segue o índice do percurso inteiro, sem reiniciar a cada unidade', () => {
    // Duas unidades de um nó cada. Se o índice reiniciasse por unidade, os dois
    // nós cairiam do mesmo lado; num caminho só, o segundo alterna.
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [
        unit('u1', 'Unidade 1', ['completed']),
        unit('u2', 'Unidade 2', ['available']),
      ]),
    ]);
    medirLargura(screen);

    expect(offsetOf(screen, 'u1-node-0')).toBeCloseTo(-70, 6);
    expect(offsetOf(screen, 'u2-node-0')).toBeCloseTo(70, 6);
  });

  it('cada trecho sai da lateral de um nó e a descida continua no topo do seguinte, na mesma vertical', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'available', 'locked', 'locked'])]),
    ], 'u1-node-2');
    medirLargura(screen);
    medirLinhas(screen, 180);

    const outgoing = pathPieces(screen, 'out');
    const incoming = pathPieces(screen, 'in');
    expect(outgoing.map(({ fromX, toX }) => [Math.round(fromX), Math.round(toX)]))
      .toEqual([[-70, 70], [70, -70], [-70, 70], [70, -70]]);
    expect(incoming.map(({ toX }) => Math.round(toX))).toEqual([70, -70, 70, -70]);
    // A parte que sai começa no centro da medalha (meio traço acima, para a
    // ponta redonda) e vai até a borda de baixo da linha.
    expect(outgoing[0].fromRadius).toBe(34);
    expect(outgoing[1].fromRadius).toBe(34);
    expect(outgoing[2].fromRadius).toBe(40);
    expect(outgoing[0].height).toBe(180 - (25 + 34 - 5));
    expect(outgoing[2].height).toBe(180 - (25 + 40 - 5));
  });

  it('o trecho que sai só aparece depois de a linha ser medida', () => {
    const screen = renderTrail([segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available'])])], 'u1-node-1');

    expect(pathPieces(screen, 'out')).toHaveLength(0);
    medirLinhas(screen);
    expect(pathPieces(screen, 'out')).toHaveLength(1);
  });
});

describe('JourneyTrail — o caminho percorrido', () => {
  it('com cinco nós desenha quatro trechos, os dois primeiros percorridos quando o recomendado é o terceiro', () => {
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'available', 'locked', 'locked'])])],
      'u1-node-2',
    );

    expect(traveledStates(screen)).toEqual([true, true, false, false]);
  });

  it('não listra o caminho quando um nó pendente aparece no meio do trecho já andado', () => {
    // O defeito que este caso trava, visto no simulador em 2026-08-21: colorir
    // cada trecho pelo estado do nó vizinho produzia aceso-apagado-aceso,
    // porque revisões bloqueadas se intercalam entre lições concluídas. A
    // informação está na FRONTEIRA, e duas fronteiras não são fronteira nenhuma.
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'locked', 'completed', 'available', 'locked'])])],
      'u1-node-3',
    );

    const estados = traveledStates(screen);
    expect(estados).toEqual([true, true, true, false]);
    expect(estados.filter((estado, i) => i > 0 && estado !== estados[i - 1])).toHaveLength(1);
  });

  it('unidade inserida atrás do aluno: faixa "Disponível" e só o concluído conta como andado', () => {
    // Regra de 2026-11-13: a trilha inserida antes da ativa abre sem ser a
    // próxima. Desenhá-la como percorrida diria que o aluno passou por ela.
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed'])], { completed: true }),
      segment('t2', 'Inserida', [unit('u2', 'Unidade 2', ['available', 'locked'])]),
      segment('t3', 'Tórax', [unit('u3', 'Unidade 3', ['completed', 'available'])]),
    ], 'u3-node-1');

    expect(traveledStates(screen)).toEqual([false, false, true, true]);
    expect(screen.getByLabelText('Disponível: Inserida.')).toBeTruthy();
    expect(screen.getByLabelText('Próximo nível: Tórax.')).toBeTruthy();
  });

  it('sem nó recomendado, acende até o último concluído', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'locked'])]),
    ]);

    expect(traveledStates(screen)).toEqual([true, false]);
  });

  it('não desenha caminho nenhum num percurso de um nó só', () => {
    const screen = renderTrail([
      segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['available'])]),
    ]);

    medirLinhas(screen);
    expect(screen.UNSAFE_queryAllByType(JourneyPathSegment)).toHaveLength(0);
  });

  it('liga o caminho ATRAVÉS da fronteira entre trilhas e entre unidades', () => {
    // A costura entre segmentos é onde o percurso mais corre risco de voltar a
    // parecer dois pedaços.
    const screen = renderTrail(
      [
        segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed']), unit('u3', 'Unidade 3', ['completed'])]),
        segment('t2', 'Tórax', [unit('u2', 'Unidade 2', ['available'])], { order: 1 }),
      ],
      'u2-node-0',
    );

    expect(traveledStates(screen)).toEqual([true, true]);
  });
});

describe('JourneyTrail — a medalha de cada nó', () => {
  it('o recomendado pulsa, mede 40 e diz "<título>. Próximo passo."', () => {
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available', 'locked'])])],
      'u1-node-1',
    );

    const next = medalProps(screen, 'u1-node-1');
    expect(next.pulsing).toBe(true);
    expect(next.state).toBe('next');
    expect(next.size).toBe(40);
    expect(screen.getByRole('button', { name: 'Unidade 1 — nó 2. Próximo passo.' })).toBeTruthy();
    expect(medalProps(screen, 'u1-node-0').pulsing).toBe(false);
    expect(medalProps(screen, 'u1-node-2').pulsing).toBe(false);
    expect(medalProps(screen, 'u1-node-0').state).toBe('done');
    expect(medalProps(screen, 'u1-node-2').state).toBe('locked');
  });

  it('o rótulo da revisão devida continua "Revisar <título>. Revisão devida · 2 devidas."', () => {
    const review = unit('u1', 'Unidade 1', ['completed', 'due-review']);
    review.nodes[1] = { ...review.nodes[1], type: 'review', title: 'Revisar Fundamentos de Radiologia' };
    const screen = renderTrail([segment('t1', 'Fundamentos', [review])], 'u1-node-1', {
      recommendationReason: 'due-review',
      dueReviewCount: 2,
    });

    expect(screen.getByRole('button', { name: 'Revisar Fundamentos de Radiologia. Revisão devida · 2 devidas.' })).toBeTruthy();
  });

  it('explica a retomada sem substituir o título da lição', () => {
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'resumable'])])],
      'u1-node-1',
      { recommendationReason: 'paused-lesson' },
    );

    expect(screen.getByRole('button', { name: 'Unidade 1 — nó 2. Continuar de onde parou.' })).toBeTruthy();
  });

  it('mostra o instante da revisão futura ao leitor de tela e mantém o botão desativado', () => {
    const clock = jest.spyOn(Date, 'now').mockReturnValue(new Date(2026, 9, 12, 23, 59).getTime());
    try {
      const pending = unit('u1', 'Unidade 1', ['completed', 'locked']);
      pending.nodes[1] = {
        ...pending.nodes[1],
        type: 'review',
        title: 'Revisar Fundamentos de Radiologia',
        reviewAvailableAtMs: new Date(2026, 9, 13, 0, 5).getTime(),
      };
      const screen = renderTrail([segment('t1', 'Fundamentos', [pending])]);
      const button = screen.getByRole('button', {
        name: 'Revisar Fundamentos de Radiologia. Disponível em 13/10/2026 às 00:05.',
      });

      expect(button.props.accessibilityState.disabled).toBe(true);
    } finally {
      clock.mockRestore();
    }
  });

  it('cada nó é um botão só: o título, o caminho e o encaixe do Pixel ficam fora do leitor de tela', () => {
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available', 'locked'])])],
      'u1-node-1',
      { pixelSlot: (nodeId) => (nodeId === 'u1-node-1' ? <View testID="pixel-no-encaixe" /> : null) },
    );

    medirLinhas(screen);
    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(screen.queryByText('Unidade 1 — nó 1')).toBeNull();
    expect(screen.getByText('Unidade 1 — nó 1', HIDDEN)).toBeTruthy();
    expect(screen.queryByTestId(/^journey-path-/u)).toBeNull();
    expect(screen.getAllByTestId('journey-path-in', HIDDEN)).toHaveLength(2);
    expect(screen.getAllByTestId('journey-path-out', HIDDEN)).toHaveLength(2);
    expect(screen.queryByTestId('pixel-no-encaixe')).toBeNull();
    expect(screen.getByTestId('pixel-no-encaixe', HIDDEN)).toBeTruthy();
  });

  it('não dispara navegação a partir de um nó bloqueado, e dispara do liberado', () => {
    onNodePress.mockClear();
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['available', 'locked'])])],
      'u1-node-0',
    );

    const locked = screen.getByRole('button', { name: 'Unidade 1 — nó 2. Bloqueado.' });
    expect(locked.props.accessibilityState.disabled).toBe(true);
    fireEvent.press(locked);
    expect(onNodePress).not.toHaveBeenCalled();

    fireEvent.press(screen.getByRole('button', { name: 'Unidade 1 — nó 1. Próximo passo.' }));
    expect(onNodePress).toHaveBeenCalledWith(expect.objectContaining({ id: 'u1-node-0' }));
  });

  it('não apaga o título do nó bloqueado com opacidade global', () => {
    // `opacity` apagaria o título junto, e o contrato de contraste não pega
    // isso porque calcula tokens, não runtime. O título continua legível: é o
    // que permite decidir se vale a pena destravar aquele ponto.
    const screen = renderTrail([segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['available', 'locked'])])]);
    const title = screen.getByText('Unidade 1 — nó 2', HIDDEN);

    for (let node: typeof title | null = title; node; node = node.parent) {
      const style = StyleSheet.flatten(node.props.style);
      expect(style?.opacity).toBeUndefined();
    }
    expect(StyleSheet.flatten(title.props.style).color).toBe(galaxyColors.textSecondary);
  });

  it('dá a cada medalha o tema do nó e, sem ele, o da unidade', () => {
    const themed = unit('u1', 'Unidade 1', ['completed', 'available'], { theme: 'tubo' });
    themed.nodes[1] = { ...themed.nodes[1], theme: 'tomografia' };
    const screen = renderTrail([segment('t1', 'Fundamentos', [themed])]);

    expect(medalProps(screen, 'u1-node-0').theme).toBe('tubo');
    expect(medalProps(screen, 'u1-node-1').theme).toBe('tomografia');
  });

  it('o checkpoint traz o número da unidade dentro da área', () => {
    const second = unit('u2', 'Segunda', ['available']);
    second.nodes[0] = { ...second.nodes[0], type: 'checkpoint' };
    const screen = renderTrail([segment('t1', 'Área', [unit('u1', 'Primeira', ['completed']), second])]);

    expect(medalProps(screen, 'u2-node-0').unitNumber).toBe(2);
  });
});

describe('JourneyTrail — estrelas', () => {
  function withLessons() {
    const lessons = unit('u1', 'Unidade 1', ['completed', 'completed', 'available']);
    lessons.nodes = lessons.nodes.map((node, index) => ({ ...node, lessonId: `lesson-${index + 1}` as never }));
    return [segment('t1', 'Fundamentos', [lessons])];
  }

  it('passa o recorde só às lições concluídas', () => {
    const stars: Record<string, LessonStars> = { 'lesson-1': 2, 'lesson-3': 3 };
    const screen = renderTrail(withLessons(), 'u1-node-2', { starsByLessonId: stars });

    expect(medalProps(screen, 'u1-node-0').stars).toBe(2);
    // Concluída sem tentativa registrada: ouro sem estrela, nunca zero estrelas.
    expect(medalProps(screen, 'u1-node-1').stars).toBeUndefined();
    // Não concluída: o recorde de uma tentativa antiga não aparece.
    expect(medalProps(screen, 'u1-node-2').stars).toBeUndefined();
  });

  it('sem o mapa, nenhuma medalha desenha estrela', () => {
    const screen = renderTrail(withLessons(), 'u1-node-2');

    expect(medalProps(screen, 'u1-node-0').stars).toBeUndefined();
  });
});

describe('JourneyTrail — o encaixe do Pixel', () => {
  it('pergunta pelo encaixe de cada nó e desenha o que vier ao lado da medalha', () => {
    const pixelSlot = jest.fn((nodeId: string) => (nodeId === 'u1-node-1' ? <View testID="pixel-no-encaixe" /> : null));
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available'])])],
      'u1-node-1',
      { pixelSlot },
    );

    expect(pixelSlot.mock.calls.map(([nodeId]) => nodeId)).toEqual(expect.arrayContaining(['u1-node-0', 'u1-node-1']));
    const pixel = screen.getByTestId('pixel-no-encaixe', HIDDEN);
    let insideAnchor = false;
    for (let node = pixel.parent; node; node = node.parent) {
      if (node.props.testID === 'journey-anchor-u1-node-1') insideAnchor = true;
    }
    expect(insideAnchor).toBe(true);
  });

  it('fica do lado de fora da trilha, porque do lado de dentro corre o pontilhado', () => {
    const slot = (nodeId: string) => <View testID={`pixel-${nodeId}`} />;
    const screen = renderTrail(
      [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available'])])],
      'u1-node-1',
      { pixelSlot: slot },
    );
    medirLargura(screen);
    // O estilo do encaixe que envolve o que a tela passou.
    const side = (nodeId: string) => {
      for (let node = screen.getByTestId(`pixel-${nodeId}`, HIDDEN).parent; node; node = node.parent) {
        const style = StyleSheet.flatten(node.props.style);
        if (style?.position === 'absolute') return style;
      }
      throw new Error(`encaixe de ${nodeId} sem posição`);
    };

    // u1-node-0 está à esquerda: o encaixe vai à esquerda dela; u1-node-1, à direita.
    expect(side('u1-node-0').right).toBe(MEDAL_RADIUS * 2 + space.s1);
    expect(side('u1-node-1').left).toBe(NEXT_MEDAL_RADIUS * 2 + space.s1);
  });
});

describe('JourneyTrail — a ação sob a medalha recomendada', () => {
  const trilha = () => [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available', 'locked'])])];
  const acao = <Pressable testID="acao" accessibilityRole="button" accessibilityLabel="Continuar trilha" />;

  it('fica sob a medalha recomendada, e só nela', () => {
    const screen = renderTrail(trilha(), 'u1-node-1', { recommendedAction: acao });

    const action = screen.getByTestId('acao');
    let anchor: string | undefined;
    for (let node = action.parent; node; node = node.parent) {
      if (/^journey-anchor-/u.test(node.props.testID ?? '')) { anchor = node.props.testID; break; }
    }
    expect(anchor).toBe('journey-anchor-u1-node-1');
    expect(screen.getAllByTestId('acao', HIDDEN)).toHaveLength(1);
  });

  it('o leitor de tela alcança o botão, fora do bloco escondido do Pixel', () => {
    const screen = renderTrail(trilha(), 'u1-node-1', {
      recommendedAction: acao,
      pixelSlot: (nodeId) => (nodeId === 'u1-node-1' ? <View testID="pixel" /> : null),
    });

    // Sem `includeHiddenElements`: o que está escondido não é achado.
    expect(screen.getByRole('button', { name: 'Continuar trilha' })).toBeTruthy();
    expect(screen.queryByTestId('pixel')).toBeNull();
  });

  it('sem recomendado, não há ação', () => {
    const screen = renderTrail(trilha(), undefined, { recommendedAction: acao });

    expect(screen.queryByTestId('acao', HIDDEN)).toBeNull();
  });
});

// O momento (spec, seção 4): ao voltar de uma aula concluída, o trecho até a
// próxima acende, o Pixel percorre o caminho e para ao lado da medalha, a
// medalha cresce e o botão aparece. Com "reduzir movimento", troca instantânea.
describe('JourneyTrail — o momento do Pixel', () => {
  const mockedPreference = useReducedMotionPreferenceState as jest.Mock;
  // A cabeça do Pixel no tamanho `sm`: 48 de largura, 46 de altura.
  const HEAD = { width: 48, height: 46 };
  const ROW = 180;
  /** Meia-largura 200: as medalhas ficam a ±70 do centro. */
  const OFFSET = 70;

  beforeEach(() => { jest.useFakeTimers(); });
  afterEach(() => {
    jest.useRealTimers();
    mockedPreference.mockReturnValue({ reducedMotionEnabled: false, resolved: true });
  });

  function trilha() {
    // u1-node-0 à esquerda, u1-node-1 à direita (acabou de ser concluído) e
    // u1-node-2 à esquerda, o novo recomendado.
    return [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'available'])])];
  }

  function renderMoment(moment?: { fromNodeId: string; toNodeId: string }, onDone = jest.fn()) {
    const screen = renderTrail(trilha(), 'u1-node-2', {
      pixelSlot: (nodeId) => (nodeId === 'u1-node-2' ? <View testID="pixel" /> : null),
      recommendedAction: <Pressable testID="acao" accessibilityRole="button" accessibilityLabel="Continuar trilha" />,
      moment: moment ? { ...moment, onDone } : undefined,
    });
    medirLargura(screen);
    medirLinhas(screen, ROW);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    // Medir a cabeça pode reservar respiro na coluna e remontar a origem.
    medirLinhas(screen, ROW);
    // O estilo animado chega à vista no quadro seguinte: o primeiro quadro do momento.
    act(() => { jest.advanceTimersByTime(16); });
    return { screen, onDone };
  }

  type Transform = { translateX?: number; translateY?: number; scale?: number }[];
  const styleOf = (screen: ReturnType<typeof render>, testID: string) =>
    getAnimatedStyle(screen.getByTestId(testID, HIDDEN)) as { opacity?: number; transform?: Transform };
  const transformOf = (screen: ReturnType<typeof render>, testID: string) => {
    const entries = styleOf(screen, testID).transform ?? [];
    return {
      x: entries.find((entry) => entry.translateX !== undefined)?.translateX ?? 0,
      y: entries.find((entry) => entry.translateY !== undefined)?.translateY ?? 0,
      scale: entries.find((entry) => entry.scale !== undefined)?.scale ?? 1,
    };
  };

  // Onde a cabeça descansa, em relação ao centro da trilha e ao topo da linha:
  // do lado de fora da medalha recomendada (à esquerda), centrada na caixa da
  // medalha com o lábio.
  const rest = {
    x: -OFFSET - (NEXT_MEDAL_RADIUS + space.s1 + HEAD.width / 2),
    y: TRAIL_MEDAL_TOP + (2 * NEXT_MEDAL_RADIUS + depth.medalLip) / 2,
  };
  /** O centro da cabeça agora, nas mesmas coordenadas. */
  const pixelCenter = (screen: ReturnType<typeof render>) => {
    const { x, y } = transformOf(screen, 'journey-pixel-slot-u1-node-2');
    return { x: rest.x + x, y: rest.y + y };
  };
  /** A linha do trecho que sai do nó concluído, na altura do centro dele. */
  const lineY = -ROW + TRAIL_MEDAL_TOP + MEDAL_RADIUS;
  const advance = (ms: number) => act(() => { jest.advanceTimersByTime(ms); });

  it.each([370, 400])('o encaixe nativo usa a caixa da medalha, não os % da linha de %i pt', width => {
    const { screen } = renderMoment();
    medirLargura(screen, width);
    const slot = screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN);
    const [holderNode, boxNode] = nativeParents(slot);
    const holder = StyleSheet.flatten(holderNode.props.style);
    const box = StyleSheet.flatten(boxNode.props.style);
    expect(box).toMatchObject({ position: 'relative', width: NEXT_MEDAL_RADIUS * 2 });
    expect(holder.right).toBe(NEXT_MEDAL_RADIUS * 2 + space.s1);
    expect(holder.left).toBeUndefined();
    // Caixa real: centro da linha + offset da medalha − raio − folga − cabeça.
    const left = width / 2 + offsetOf(screen, 'u1-node-2') - box.width / 2
      + box.width - holder.right - HEAD.width;
    expect(left).toBeGreaterThanOrEqual(0);
    expect(left + HEAD.width).toBeLessThan(width);
  });

  it('descarta a altura em cache da recomendada anterior antes de congelar a rota', () => {
    const onDone = jest.fn();
    const pixelSlot = (id: string) => <View testID={`pixel-${id}`} />;
    const action = <Pressable testID="acao" />;
    const before = [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available', 'locked'])])];
    const screen = renderTrail(before, 'u1-node-1', { pixelSlot, recommendedAction: action });
    medirLargura(screen);
    medirLinhas(screen, 260);
    const staleLayout = screen.getByTestId('journey-trail-row-u1-node-1', HIDDEN).props.onLayout;
    screen.rerender(<JourneyTrail segments={trilha()} recommendedNodeId="u1-node-2"
      onNodePress={onNodePress} isNodeDisabled={isNodeDisabled as never} pixelSlot={pixelSlot}
      recommendedAction={action} starsByLessonId={{ 'u1-node-1': 3 }}
      moment={{ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2', onDone }} />);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    act(() => staleLayout({ nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 260 } } }));
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    medirLinhas(screen, ROW);
    advance(16);
    const out = screen.getByTestId('journey-moment-segment-out', HIDDEN);
    const start = /^M([^,]+),([^ ]+)/u.exec(out.findByType(Path).props.d)!;
    const pathTop = StyleSheet.flatten(nativeParents(out)[0].props.style).top;
    expect(pixelCenter(screen).y + HEAD.height / 2).toBeCloseTo(-ROW + pathTop + Number(start[2]) + 4, 1);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('fora do momento, tudo está no estado final: o Pixel ao lado da medalha e o botão à vista', () => {
    const { screen } = renderMoment();

    expect(transformOf(screen, 'journey-pixel-slot-u1-node-2')).toMatchObject({ x: 0, y: 0 });
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(1);
    expect(screen.queryByTestId(/^journey-moment-segment-/u, HIDDEN)).toBeNull();
  });

  it('o Pixel parte do lado da medalha concluída, montado no pontilhado', () => {
    const { screen } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    const start = pixelCenter(screen);

    // Do lado de dentro da medalha concluída (à direita, em +70), virado para
    // a próxima, sem cobrir a medalha.
    expect(start.x).toBeCloseTo(OFFSET - (MEDAL_RADIUS + TRAIL_SIDE_GAP) - HEAD.width / 2, 1);
    // Em cima da linha: o centro acima dela, e a base encostando nela.
    expect(start.y).toBeLessThan(lineY);
    expect(start.y + HEAD.height / 2).toBeGreaterThanOrEqual(lineY);
  });

  it('percorre o caminho: corre na horizontal, desce a vertical da próxima e para ao lado dela', () => {
    const { screen, onDone } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    const start = pixelCenter(screen);
    const samples: { x: number; y: number }[] = [];
    // Até o último quadro antes do fim (o primeiro já passou em `renderMoment`).
    for (let elapsed = 16; elapsed < TRAIL_MOMENT_MS - 16; elapsed += 16) {
      advance(16);
      samples.push(pixelCenter(screen));
    }

    // A perna horizontal, na altura da linha, entre a concluída e a próxima.
    expect(samples.some(({ x, y }) => x < start.x - 20 && x > -OFFSET + 20 && Math.abs(y - start.y) < 1)).toBe(true);
    // A descida, na vertical da próxima, entre a linha e o topo da linha dela.
    expect(samples.some(({ x, y }) => Math.abs(x + OFFSET) < 1 && y > start.y + 20 && y < TRAIL_LEAD)).toBe(true);
    // Nunca volta para trás nem sai do caminho para o lado de dentro.
    for (const { x } of samples) {
      expect(x).toBeLessThanOrEqual(start.x + 0.5);
      expect(x).toBeGreaterThanOrEqual(rest.x - 0.5);
    }
    expect(pixelCenter(screen).x).toBeCloseTo(rest.x, 1);
    expect(pixelCenter(screen).y).toBeCloseTo(rest.y, 1);
    expect(onDone).not.toHaveBeenCalled();

    advance(50);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('em sequência: o trecho acende, o Pixel anda, a medalha cresce e volta, e o botão entra', () => {
    const { screen } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    const lit = () => screen.getAllByTestId(/^journey-moment-segment-/u, HIDDEN)
      .map((node) => (getAnimatedStyle(node) as { opacity: number }).opacity);

    // As duas partes do trecho: a que sai da concluída e a que chega à próxima.
    expect(screen.getByTestId('journey-moment-segment-out', HIDDEN)).toBeTruthy();
    expect(screen.getByTestId('journey-moment-segment-in', HIDDEN)).toBeTruthy();
    // O primeiro quadro: o trecho começa a acender, o botão ainda não entrou.
    for (const opacity of lit()) expect(opacity).toBeLessThan(0.3);
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(0);

    advance(304);
    expect(lit()).toEqual([1, 1]);
    expect(transformOf(screen, 'journey-medal-u1-node-2').scale).toBe(1);

    // O Pixel chega aos 750 ms; a medalha cresce até 1,08 e volta.
    let peak = 1;
    for (let elapsed = 336; elapsed <= 1136; elapsed += 16) {
      advance(16);
      peak = Math.max(peak, transformOf(screen, 'journey-medal-u1-node-2').scale);
    }
    expect(peak).toBeCloseTo(1.08, 2);
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(0);

    advance(TRAIL_MOMENT_MS - 1136 + 16);
    expect(transformOf(screen, 'journey-medal-u1-node-2').scale).toBe(1);
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(1);
    expect(transformOf(screen, 'journey-action-u1-node-2').y).toBe(0);
  });

  it('durante o momento, o trecho debaixo do aceso é o apagado', () => {
    const { screen } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    const lit = screen.getAllByTestId(/^journey-moment-segment-/u, HIDDEN)
      .flatMap((node) => node.findAllByType(JourneyPathSegment).map((piece: { props: SegmentProps }) => piece.props.traveled));

    expect(lit).toEqual([true, true]);
    // Em ordem: o trecho entre u1-node-0 e u1-node-1, andado há tempo, segue
    // percorrido; o do momento fica apagado embaixo, com a camada acesa por cima.
    expect(pathPieces(screen, 'out').map((props) => props.traveled)).toEqual([true, false, true]);
    expect(pathPieces(screen, 'in').map((props) => props.traveled)).toEqual([true, false, true]);
  });

  it('se há outro nó entre concluído e próximo, ilumina todos os conectores e parte da origem', () => {
    const { screen } = renderMoment({ fromNodeId: 'u1-node-0', toNodeId: 'u1-node-2' });
    const start = pixelCenter(screen);

    expect(start.x).toBeCloseTo(-OFFSET + MEDAL_RADIUS + TRAIL_SIDE_GAP + HEAD.width / 2, 1);
    expect(start.y).toBeLessThan(-ROW);
    expect(screen.getAllByTestId('journey-moment-segment-out', HIDDEN)).toHaveLength(2);
    expect(screen.getAllByTestId('journey-moment-segment-in', HIDDEN)).toHaveLength(2);
  });

  function topology() {
    const current = unit('u1', 'Unidade 1', ['completed', 'locked', 'available']);
    current.nodes[1] = { ...current.nodes[1], type: 'review', title: 'Revisão futura com data e título completos', reviewAvailableAtMs: new Date(2035, 8, 20, 13, 56).getTime() };
    return [segment('t1', 'Fundamentos', [current])];
  }

  it.each([false, true])('reserva corredores estáveis para cabeça48×46 antes/depois do momento, coluna=%s', column => {
    mockWindow.fontScale = column ? 1.65 : 1;
    const screen = renderTrail(topology(), 'u1-node-2', { pixelSlot: () => <View /> });
    medirLargura(screen, 320);
    const row = StyleSheet.flatten(screen.getByTestId('journey-trail-row-u1-node-1', HIDDEN).props.style);
    const anchor = StyleSheet.flatten(screen.getByTestId('journey-anchor-u1-node-1', HIDDEN).props.style);
    if (column) {
      const width = anchor.width ?? 320;
      expect(width).toBeLessThanOrEqual(320 - 2 * (HEAD.width + 16));
      expect(anchor.alignSelf).toBe('center');
      expect(screen.getByText('Revisão futura com data e título completos', HIDDEN).props.numberOfLines).toBeUndefined();
    } else {
      // Troca de lado acima do corpo: caixa y=-27..19; o título anterior
      // deve terminar até-31, deixando4pt antes do topo da cabeça.
      expect(row.paddingBottom).toBeGreaterThanOrEqual(HEAD.height - TRAIL_LEAD - 4 + 4);
    }
  });

  it.each([
    { column: false, window: 352, scale: 1, heights: [180, 220, 200] },
    { column: true, window: 320, scale: 3.1, heights: [480, 760, 600] },
    { column: true, window: 390, scale: 2, heights: [480, 760, 600] },
    { column: true, window: 402, scale: 3.1, heights: [480, 760, 600] },
    { column: true, window: 412, scale: 2, heights: [480, 760, 600] },
  ])('contorna revisão futura com cabeça inteira em rota/travessia/salto; W$window escala$scale', ({ column, window, scale, heights }) => {
    mockWindow.fontScale = scale;
    const width = window - 32;
    const middleHeight = heights[1];
    const screen = renderTrail(topology(), 'u1-node-2', {
      pixelSlot: id => id === 'u1-node-2' ? <View /> : null,
      moment: { fromNodeId: 'u1-node-0', toNodeId: 'u1-node-2', onDone: jest.fn() },
    });
    medirLargura(screen, width);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, ...HEAD } } });
    for (const [index, height] of heights.entries()) fireEvent(screen.getByTestId(`journey-trail-row-u1-node-${index}`, HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
    advance(16);
    const destination = offsetOf(screen, 'u1-node-2');
    const final = { x: destination - NEXT_MEDAL_RADIUS - space.s1 - HEAD.width / 2, y: rest.y };
    const center = () => {
      const transform = transformOf(screen, 'journey-pixel-slot-u1-node-2');
      return { x: final.x + transform.x, y: final.y + transform.y };
    };
    const start = center();
    expect(start.y).toBeLessThan(-middleHeight);
    const anchor = StyleSheet.flatten(screen.getByTestId('journey-anchor-u1-node-1', HIDDEN).props.style);
    const row = StyleSheet.flatten(screen.getByTestId('journey-trail-row-u1-node-1', HIDDEN).props.style);
    const nodeX = offsetOf(screen, 'u1-node-1');
    const blockWidth = column ? anchor.width as number : 144;
    const tailPadding = screen.getAllByTestId('journey-path-out', HIDDEN)
      .flatMap(path => nativeParents(path).map(parent => StyleSheet.flatten(parent.props.style)?.paddingTop))
      .find(value => value !== undefined) ?? 0;
    const block = { left: nodeX - blockWidth / 2, right: nodeX + blockWidth / 2,
      top: -middleHeight + TRAIL_MEDAL_TOP, bottom: column ? -24 - tailPadding : -row.paddingBottom };
    const samples = [start];
    for (let elapsed = 16; elapsed < TRAIL_MOMENT_MS; elapsed += 4) { advance(4); samples.push(center()); }
    for (const point of samples) {
      const box = { left: point.x - 24, right: point.x + 24, top: point.y - 23, bottom: point.y + 23 };
      expect(box.left).toBeGreaterThanOrEqual(-width / 2);
      expect(box.right).toBeLessThanOrEqual(width / 2);
      expect(box.right <= block.left - 4 || box.left >= block.right + 4
        || box.bottom <= block.top - 4 || box.top >= block.bottom + 4).toBe(true);
      if (column) {
        // A travessia parte abaixo de toda a origem, depois contorna o
        // intermediário. No salto, a cabeça inteira evita o texto-alvo.
        const obstacles = [
          { left: -blockWidth / 2, right: blockWidth / 2,
            top: -heights[0] - middleHeight + TRAIL_MEDAL_TOP,
            bottom: -middleHeight - 24 - tailPadding, gap: 4 },
          { left: -blockWidth / 2, right: blockWidth / 2,
            top: TRAIL_MEDAL_TOP + 80 + depth.medalLip + space.s0, bottom: heights[2], gap: 4 },
        ];
        for (const obstacle of obstacles) {
          const clear = box.right <= obstacle.left - obstacle.gap || box.left >= obstacle.right + obstacle.gap
            || box.bottom <= obstacle.top - obstacle.gap || box.top >= obstacle.bottom + obstacle.gap;
          if (!clear) throw new Error(`Cabeça invade obstáculo: ${JSON.stringify({ box, obstacle })}`);
        }
        // A janela retangular da cabeça inclui cantos transparentes. Seu AABB
        // não prova colisão da silhueta com a medalha circular durante o salto;
        // esse limite visual exige conferência nativa. Aqui o envelope inteiro
        // continua guardado contra viewport e blocos de texto/data/CTA.
      }
    }
    // Depois do contorno, chega à parte vertical real do próximo pontilhado.
    expect(samples.some(point => Math.abs(point.x - destination) < 1 && point.y > -30 && point.y < -4)).toBe(true);
    expect(center().x).toBeCloseTo(final.x, 1);
    expect(center().y).toBeCloseTo(final.y, 1);
    expect(screen.getAllByTestId('journey-moment-segment-out', HIDDEN)).toHaveLength(2);
    expect(screen.getAllByTestId('journey-moment-segment-in', HIDDEN)).toHaveLength(2);
    screen.unmount();
  });

  it.each([
    { change: 'normal para máximo', initialScale: 1 },
    { change: 'grande para máximo', initialScale: 2 },
    { change: 'data futura', initialScale: 3.1 },
    { change: 'título', initialScale: 3.1 },
    { change: 'largura', initialScale: 3.1 },
  ])('invalida alturas antes da partida após $change com a lista montada', ({ change, initialScale }) => {
    mockWindow.fontScale = initialScale;
    const onDone = jest.fn();
    let segments = topology();
    const pixelSlot = (id: string) => id === 'u1-node-2' ? <View /> : null;
    const props = { recommendedNodeId: 'u1-node-2', onNodePress, isNodeDisabled, pixelSlot };
    const screen = render(<JourneyTrail {...props} segments={segments} />);
    medirLargura(screen, 358);
    medirLinhas(screen, 180);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, ...HEAD } } });
    const staleLayouts = [0, 1, 2].map(index => screen.getByTestId(`journey-trail-row-u1-node-${index}`, HIDDEN).props.onLayout);
    if (change.endsWith('máximo')) mockWindow.fontScale = 3.1;
    if (change === 'data futura' || change === 'título') {
      segments = topology();
      const node = segments[0].units[0].nodes[1];
      if (change === 'data futura') node.reviewAvailableAtMs = new Date(2036, 10, 25, 14, 57).getTime();
      else node.title = 'Princípios de Tomografia Computadorizada';
    }
    screen.rerender(<JourneyTrail {...props} segments={segments}
      moment={{ fromNodeId: 'u1-node-0', toNodeId: 'u1-node-2', onDone }} />);
    if (change === 'largura') medirLargura(screen, 288);
    // Eventos que pertenciam à tipografia/copy antiga não liberam a rota nova.
    for (const stale of staleLayouts) act(() => stale({ nativeEvent: { layout: { x: 0, y: 0, width: 358, height: 180 } } }));
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    medirLinhas(screen, 760);
    advance(16); // A aplicação do novo estilo animado só ocorre no quadro seguinte.
    expect(transformOf(screen, 'journey-pixel-slot-u1-node-2').y).toBeLessThan(-760);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
    screen.unmount();
  });

  it('não congela rota nem consome tempo enquanto a revisão intermediária não tem altura atual', () => {
    const onDone = jest.fn();
    const screen = renderTrail(topology(), 'u1-node-2', {
      pixelSlot: () => <View />, moment: { fromNodeId: 'u1-node-0', toNodeId: 'u1-node-2', onDone },
    });
    medirLargura(screen);
    for (const index of [0, 2]) fireEvent(screen.getByTestId(`journey-trail-row-u1-node-${index}`, HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 180 } } });
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, ...HEAD } } });
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    fireEvent(screen.getByTestId('journey-trail-row-u1-node-1', HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 220 } } });
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('não aceita altura0 de montagem como geometria válida do percurso', () => {
    const onDone = jest.fn();
    const screen = renderTrail(topology(), 'u1-node-2', {
      pixelSlot: () => <View />, moment: { fromNodeId: 'u1-node-0', toNodeId: 'u1-node-2', onDone },
    });
    medirLargura(screen);
    medirLinhas(screen, 0);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', { nativeEvent: { layout: { x: 0, y: 0, ...HEAD } } });
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    medirLinhas(screen, ROW);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('espera o destino virtualizado medir antes de consumir o tempo do momento', () => {
    const onDone = jest.fn();
    const screen = renderTrail(trilha(), 'u1-node-2', {
      pixelSlot: nodeId => nodeId === 'u1-node-2' ? <View testID="pixel" /> : null,
      recommendedAction: <Pressable testID="acao" />,
      moment: { fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2', onDone },
    });
    medirLargura(screen);
    medirLinhas(screen, ROW);
    // Uma lista longa pode montar/medir o encaixe depois de toda a duração.
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    advance(16);
    expect(pixelCenter(screen).y).toBeLessThan(lineY);
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(0);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  // Medido no AVD em 2026-10-23, em 2 de 4 gravações sem instrumentação: o
  // momento esperava a medição com as camadas escondidas no estado FINAL. Ao
  // tirar o `held`, o React chegava à tela antes do reinício no thread de UI, e
  // um quadro mostrava o Pixel no destino, o botão e o trecho aceso.
  const heldOpacity = (screen: ReturnType<typeof render>, testID: string) =>
    StyleSheet.flatten(nativeParents(screen.getByTestId(testID, HIDDEN))[0].props.style).opacity;

  it('enquanto espera a medição, o que está escondido já é o começo do momento', () => {
    const onDone = jest.fn();
    const screen = renderTrail(trilha(), 'u1-node-2', {
      pixelSlot: nodeId => nodeId === 'u1-node-2' ? <View testID="pixel" /> : null,
      recommendedAction: <Pressable testID="acao" />,
      moment: { fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2', onDone },
    });
    medirLargura(screen);
    medirLinhas(screen, ROW);
    advance(16);

    // Ainda escondido: sem isso, o estado das camadas não importaria.
    expect(heldOpacity(screen, 'journey-pixel-slot-u1-node-2')).toBe(0);
    expect(heldOpacity(screen, 'journey-action-u1-node-2')).toBe(0);
    // E por baixo já está o começo: o botão apagado e o Pixel invisível sem
    // rota. O trecho não é conferido aqui: as peças dele montam depois do
    // começo, e no Jest o Reanimated copia para a vista nova o estilo inicial
    // do hook (`style.initial`, em `AnimatedComponent`), sem rodar o mapa.
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(0);
    expect(styleOf(screen, 'journey-pixel-slot-u1-node-2').opacity).toBe(0);

    // A medição chega e o momento corre inteiro, até o estado final.
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    advance(16);
    expect(heldOpacity(screen, 'journey-pixel-slot-u1-node-2')).not.toBe(0);
    expect(pixelCenter(screen).y).toBeLessThan(lineY);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('o segundo momento não espera escondido com a rota do primeiro', () => {
    const pixelSlot = (nodeId: string) => <View testID={`pixel-${nodeId}`} />;
    const action = <Pressable testID="acao" />;
    const quatro = (statuses: JourneyNodeStatus[]) => [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', statuses)])];
    const firstDone = jest.fn();
    const screen = renderTrail(quatro(['completed', 'completed', 'available', 'locked']), 'u1-node-2', {
      pixelSlot, recommendedAction: action,
      moment: { fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2', onDone: firstDone },
    });
    medirLargura(screen);
    medirLinhas(screen, ROW);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    advance(TRAIL_MOMENT_MS + 32);
    expect(firstDone).toHaveBeenCalledTimes(1);

    screen.rerender(<JourneyTrail segments={quatro(['completed', 'completed', 'completed', 'available'])}
      recommendedNodeId="u1-node-3" onNodePress={onNodePress} isNodeDisabled={isNodeDisabled as never}
      pixelSlot={pixelSlot} recommendedAction={action}
      moment={{ fromNodeId: 'u1-node-2', toNodeId: 'u1-node-3', onDone: jest.fn() }} />);
    medirLinhas(screen, ROW);
    advance(16);

    expect(heldOpacity(screen, 'journey-pixel-slot-u1-node-3')).toBe(0);
    expect(styleOf(screen, 'journey-pixel-slot-u1-node-3').opacity).toBe(0);
    expect(styleOf(screen, 'journey-action-u1-node-3').opacity).toBe(0);
  });

  it('espera também a origem adjacente medir, mesmo com o destino já montado', () => {
    const onDone = jest.fn();
    const screen = renderTrail(trilha(), 'u1-node-2', {
      pixelSlot: nodeId => nodeId === 'u1-node-2' ? <View testID="pixel" /> : null,
      moment: { fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2', onDone },
    });
    medirLargura(screen);
    fireEvent(screen.getByTestId('journey-pixel-slot-u1-node-2', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, ...HEAD } },
    });
    advance(TRAIL_MOMENT_MS + 500);
    expect(onDone).not.toHaveBeenCalled();
    medirLinhas(screen, ROW);
    advance(16);
    expect(pixelCenter(screen).y).toBeLessThan(lineY);
    advance(TRAIL_MOMENT_MS + 32);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('uma nova medição da origem não reposiciona o Pixel depois da partida', () => {
    const { screen } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    // O trecho ainda acende: a cabeça espera no início, já com a rota fixada.
    advance(100);
    const before = pixelCenter(screen);
    fireEvent(screen.getByTestId('journey-trail-row-u1-node-1', HIDDEN), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 400, height: ROW + 80 } },
    });
    // O estilo do novo layout chega à vista no próximo quadro.
    advance(16);
    expect(pixelCenter(screen)).toEqual(before);
  });

  it('com texto grande, parte da cauda desenhada depois do título e segue a coluna', () => {
    mockWindow.fontScale = 1.65;
    const { screen } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });
    const tail = screen.getByTestId('journey-moment-segment-out', HIDDEN);
    const tailHeight = tail.findByType(JourneyPathSegment).props.height as number;
    // Coordenada do primeiro ponto do traçado efetivamente entregue ao SVG,
    // não a borda da medalha nem um espelho da rota do Pixel.
    const d = tail.findByType(Path).props.d as string;
    const firstPoint = /^M([^,]+),([^ ]+)/u.exec(d);
    expect(firstPoint).not.toBeNull();
    const lineStartY = -tailHeight + Number(firstPoint![2]);
    const columnRest = {
      x: -(NEXT_MEDAL_RADIUS + space.s1 + HEAD.width / 2),
      y: rest.y,
    };
    const center = () => {
      const transform = transformOf(screen, 'journey-pixel-slot-u1-node-2');
      return { x: columnRest.x + transform.x, y: columnRest.y + transform.y };
    };
    const start = center();
    expect(start.x).toBeCloseTo(0, 1);
    // A base da cabeça apoia 4pt sobre a linha (mesmo apoio do zigue-zague).
    expect(start.y + HEAD.height / 2).toBeCloseTo(lineStartY + 4, 1);
    const padding = nativeParents(tail).map(parent => StyleSheet.flatten(parent.props.style)?.paddingTop)
      .find(value => value !== undefined) ?? 0;
    // O título/estrelas terminam antes do respiro real da cauda. A caixa toda,
    // e não só seu apoio, precisa ficar abaixo dele com pelo menos 4pt livres.
    const previousBlockBottom = -tailHeight - padding;
    expect(start.y - HEAD.height / 2).toBeGreaterThanOrEqual(previousBlockBottom + 4);
    const samples: { x: number; y: number }[] = [];
    for (let elapsed = 16; elapsed < TRAIL_MOMENT_MS; elapsed += 16) {
      advance(16);
      samples.push(center());
    }
    // Nunca sobe para a região anterior à cauda (o bloco de título/estrelas).
    expect(samples.every(point => point.y >= start.y - 0.5)).toBe(true);
    expect(samples.some(point => Math.abs(point.x) < 1 && point.y > start.y + 10)).toBe(true);
    expect(center().x).toBeCloseTo(columnRest.x, 1);
    expect(center().y).toBeCloseTo(columnRest.y, 1);
  });

  it('com "reduzir movimento", o primeiro quadro já é o final e o momento acaba na hora', () => {
    mockedPreference.mockReturnValue({ reducedMotionEnabled: true, resolved: true });
    const { screen, onDone } = renderMoment({ fromNodeId: 'u1-node-1', toNodeId: 'u1-node-2' });

    expect(transformOf(screen, 'journey-pixel-slot-u1-node-2')).toMatchObject({ x: 0, y: 0 });
    expect(styleOf(screen, 'journey-pixel-slot-u1-node-2').opacity).toBe(1);
    expect(transformOf(screen, 'journey-medal-u1-node-2').scale).toBe(1);
    expect(styleOf(screen, 'journey-action-u1-node-2').opacity).toBe(1);
    for (const node of screen.getAllByTestId(/^journey-moment-segment-/u, HIDDEN)) {
      expect((getAnimatedStyle(node) as { opacity: number }).opacity).toBe(1);
    }
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});

describe('JourneyPathSegment', () => {
  function strokeOf(traveled: boolean, part: SegmentProps['part'] = 'out') {
    const screen = render(<JourneyPathSegment part={part} fromX={-70} toX={70} height={120} traveled={traveled} />);
    return screen.UNSAFE_getByType(Path).props;
  }

  it('linha de 10 com traço 1 e intervalo 18 de ponta redonda: pontos redondos de 10 a cada 19', () => {
    const path = strokeOf(true);

    expect(path.strokeWidth).toBe(10);
    expect(path.strokeDasharray).toBe('1 18');
    expect(path.strokeLinecap).toBe('round');
  });

  it('o percorrido é da cor da unidade, e o restante, apagado, nas duas partes', () => {
    expect(strokeOf(true).stroke).toBe(medalColors.unit.face);
    expect(strokeOf(false).stroke).toBe(galaxyColors.surfaceMuted);
    expect(strokeOf(true, 'in').stroke).toBe(medalColors.unit.face);
    expect(strokeOf(false, 'in').stroke).toBe(galaxyColors.surfaceMuted);
  });

  it('a parte que sai acerta o passo dos pontos para a costura com a de baixo', () => {
    const screen = render(<JourneyPathSegment part="out" fromX={-70} toX={70} height={120} traveled />);
    const path = outgoingPath(-70, 70, 34, 120);

    expect(screen.UNSAFE_getByType(Path).props.d).toBe(path.d);
    expect(screen.UNSAFE_getByType(Path).props.strokeDashoffset).toBeCloseTo(path.dashOffset, 6);
    expect(strokeOf(true, 'in').strokeDashoffset).toBe(TRAIL_SEAM_PHASE);
  });

  it('ocupa a altura pedida e fica fora do leitor de tela', () => {
    const screen = render(<JourneyPathSegment part="in" fromX={70} toX={70} height={15} traveled={false} />);
    const view = screen.getByTestId('journey-path-in', HIDDEN);

    expect(StyleSheet.flatten(view.props.style).height).toBe(15);
    expect(view.props.accessibilityElementsHidden).toBe(true);
    expect(view.props.importantForAccessibility).toBe('no-hide-descendants');
  });
});

// Achado 2 do gate H4 (2026-09-24): com texto grande, o zigue-zague partia as
// palavras. Nos tamanhos grandes a trilha vira uma coluna centrada, sem
// deslocamento, com o título sem limite de linhas.
describe('JourneyTrail — texto grande', () => {
  const trilha = () => [segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'available', 'locked'])])];

  it('vira coluna: nenhuma medalha sai do centro e o caminho desce reto', () => {
    mockWindow.fontScale = 1.65;
    const screen = renderTrail(trilha(), 'u1-node-1');
    medirLargura(screen);
    medirLinhas(screen);

    expect([0, 1, 2].map((index) => offsetOf(screen, `u1-node-${index}`))).toEqual([0, 0, 0]);
    const pieces = screen.UNSAFE_getAllByType(JourneyPathSegment).map((element) => element.props as SegmentProps);
    expect(pieces).toHaveLength(4);
    expect(pieces.every(({ fromX, toX }) => fromX === 0 && toX === 0)).toBe(true);
    expect(screen.getByText('Unidade 1 — nó 2', HIDDEN).props.numberOfLines).toBeUndefined();
  });

  it('mantém o zigue-zague e o limite de linhas no tamanho padrão', () => {
    const screen = renderTrail(trilha(), 'u1-node-1');
    medirLargura(screen);

    expect(offsetOf(screen, 'u1-node-1')).toBeCloseTo(70, 6);
    expect(screen.getByText('Unidade 1 — nó 2', HIDDEN).props.numberOfLines).toBe(2);
  });

  it('no zigue-zague o título vai até a meia-largura menos 16, em até duas linhas', () => {
    const screen = renderTrail(trilha(), 'u1-node-1');
    medirLargura(screen);
    const title = screen.getByText('Unidade 1 — nó 2', HIDDEN);

    expect(StyleSheet.flatten(title.props.style).maxWidth).toBe(200 - 16);
    expect(title.props.numberOfLines).toBe(2);
  });
});

describe('JourneyTrail — visibilidade e revisão agendada', () => {
  it('só liga as medalhas efetivamente visíveis, inclusive ao sair e voltar ao viewport', () => {
    const screen = renderTrail([segment('t1', 'Trilha', [unit('u1', 'Unidade', ['completed', 'available', 'completed'])])], 'u1-node-1');
    medirLargura(screen);
    fireEvent(screen.getByTestId('journey-trail-cell-node:u1-node-1'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 200, width: 400, height: 400 } },
    });
    const list = screen.UNSAFE_getByType(FlatList);
    expect(medalProps(screen, 'u1-node-0').visible).toBe(false);
    const item = list.props.data.find((entry: { key: string }) => entry.key === 'node:u1-node-1');
    act(() => list.props.onViewableItemsChanged({ viewableItems: [{ item, isViewable: true }], changed: [] }));
    expect(medalProps(screen, 'u1-node-1').visible).toBe(true);
    expect(medalProps(screen, 'u1-node-0').visible).toBe(false);
    // A linha segue visível pelo título longo, mas a medalha já saiu por cima.
    fireEvent(screen.getByTestId('journey-trail'), 'scroll', {
      nativeEvent: { contentOffset: { x: 0, y: 400 }, layoutMeasurement: { width: 400, height: 800 }, contentSize: { width: 400, height: 1600 } },
    });
    expect(medalProps(screen, 'u1-node-1').visible).toBe(false);
    act(() => list.props.onViewableItemsChanged({ viewableItems: [], changed: [{ item, isViewable: false }] }));
    expect(medalProps(screen, 'u1-node-1').visible).toBe(false);
  });

  it('desenha a data futura como Text, mesmo com o nó desativado', () => {
    const future = new Date(2035, 8, 20, 13, 56).getTime();
    const review: JourneyNode = { id: 'review', unitId: 'u1', type: 'review', title: 'Revisão da aula', status: 'locked', reviewAvailableAtMs: future };
    const screen = renderTrail([segment('t1', 'Trilha', [{ ...unit('u1', 'Unidade', []), nodes: [review] }])]);
    const text = screen.getByText('Disponível em 20/09/2035 às 13:56', HIDDEN);
    expect(text.type).toBe('Text');
    expect(screen.getByLabelText('Revisão da aula. Disponível em 20/09/2035 às 13:56.').props.accessibilityState.disabled).toBe(true);
  });

  it.each([false, true])('em320pt a data completa recebe largura e quebra estruturais sem provar glifos; coluna=%s', column => {
    mockWindow.fontScale = column ? 1.65 : 1;
    const future = new Date(2035, 8, 20, 13, 56).getTime();
    const reviews = [0, 1].map((index): JourneyNode => ({
      id: `review-${index}`, unitId: 'u1', type: 'review', title: `Revisão ${index}`,
      status: 'locked', reviewAvailableAtMs: future,
    }));
    const screen = renderTrail([segment('t1', 'Trilha', [{ ...unit('u1', 'Unidade', []), nodes: reviews }])]);
    medirLargura(screen, 320);
    const dates = screen.getAllByText(column ? 'Dis\u00adpo\u00adní\u00advel em 20/\u200b09/\u200b2035 às 13:56' : 'Disponível em 20/09/2035 às 13:56', HIDDEN);
    expect(dates).toHaveLength(2);
    dates.forEach((date, index) => {
      const style = StyleSheet.flatten(date.props.style);
      const title = screen.getByText(`Revisão ${index}`, HIDDEN);
      const titleWidth = StyleSheet.flatten(title.props.style).maxWidth;
      // Contrato de layout; Jest não mede avanços nem quebra nativa dos glifos.
      expect(style.maxWidth).toBe(titleWidth);
      expect(style.maxWidth).toBe(column ? '100%' : 144);
      expect(date.props.numberOfLines).toBeUndefined();
      const anchor = StyleSheet.flatten(screen.getByTestId(`journey-anchor-review-${index}`, HIDDEN).props.style);
      const width = column ? anchor.width as number : style.maxWidth as number;
      const center = 160 + offsetOf(screen, `review-${index}`);
      expect(center - width / 2).toBeGreaterThanOrEqual(0);
      expect(center + width / 2).toBeLessThanOrEqual(320);
    });
  });
});

// O cabeçalho que a tela passa à trilha rola junto com ela (achado 2 do gate H4:
// fixo acima, com texto grande, ele ocupava a tela e escondia a trilha).
describe('JourneyTrail — cabeçalho na rolagem', () => {
  it('renderiza o cabeçalho dentro da lista rolável', () => {
    const screen = render(
      <JourneyTrail
        segments={[segment('t1', 'Trilha', [unit('u1', 'Unidade', ['available'])])]}
        header={<Text>Cabeçalho do estágio</Text>}
        onNodePress={jest.fn()}
        isNodeDisabled={() => false}
      />,
    );
    let insideScroll = false;
    for (let node = screen.getByText('Cabeçalho do estágio').parent; node; node = node.parent) {
      if (node.type === 'RCTScrollView') insideScroll = true;
    }

    expect(insideScroll).toBe(true);
  });
});

// Pedido do dono em 2026-10-16, conferido no simulador: a trilha abria sempre
// no topo, e o nó PRÓXIMO ficava abaixo da dobra. A Home precisa levar o aluno
// ao ponto em que ele está. Jest não faz layout, então a asserção é sobre o
// pedido de rolagem que a lista recebe, que é o que determina a posição.
describe('JourneyTrail — abre no ponto do aluno', () => {
  const trilhaComDuasTrilhas = () => [
    segment('t1', 'Fundamentos', [unit('u1', 'Unidade 1', ['completed', 'completed', 'completed'])]),
    segment('t2', 'Tórax', [unit('u2', 'Unidade 2', ['completed', 'available'])], { order: 1 }),
  ];

  let scrollToIndex: jest.SpyInstance;

  beforeEach(() => {
    scrollToIndex = jest.spyOn(FlatList.prototype, 'scrollToIndex').mockImplementation(() => {});
  });

  afterEach(() => {
    scrollToIndex.mockRestore();
  });

  function medirConteudo(screen: ReturnType<typeof render>) {
    fireEvent(screen.getByTestId('journey-trail'), 'contentSizeChange', 402, 3000);
  }

  it('centraliza o nó recomendado quando o conteúdo é medido', () => {
    // Itens: 3 nós de t1, a faixa de Tórax, e os 2 nós de t2. O PRÓXIMO é o 6º.
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
    medirConteudo(screen);

    expect(scrollToIndex).toHaveBeenCalledTimes(1);
    expect(scrollToIndex).toHaveBeenCalledWith({ index: 5, viewPosition: 0.5, animated: false });
  });

  it('não volta a centralizar enquanto a recomendação é a mesma', () => {
    // O conteúdo muda de tamanho a cada lote virtualizado. Recentralizar a cada
    // medição arrancaria o aluno do lugar para onde ele rolou.
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
    medirConteudo(screen);
    medirConteudo(screen);

    expect(scrollToIndex).toHaveBeenCalledTimes(1);
  });

  it('não volta a centralizar quando a largura medida desloca as medalhas', () => {
    // A primeira medida da largura troca o zigue-zague estimado pelo real; isso
    // muda posições, não a recomendação.
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
    medirConteudo(screen);
    medirLargura(screen, 360);
    medirConteudo(screen);

    expect(scrollToIndex).toHaveBeenCalledTimes(1);
  });

  it('centraliza o novo PRÓXIMO quando a recomendação muda', () => {
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-0');
    medirConteudo(screen);
    screen.rerender(
      <JourneyTrail
        segments={trilhaComDuasTrilhas()}
        recommendedNodeId="u2-node-1"
        onNodePress={onNodePress}
        isNodeDisabled={isNodeDisabled as never}
      />,
    );
    medirConteudo(screen);

    expect(scrollToIndex).toHaveBeenCalledTimes(2);
    expect(scrollToIndex).toHaveBeenLastCalledWith({ index: 5, viewPosition: 0.5, animated: false });
  });

  it('centraliza o novo PRÓXIMO mesmo quando o conteúdo não muda de tamanho', () => {
    // Concluir uma lição troca rótulos, não alturas: a lista já medida não
    // recebe nova medição, e a recomendação nova ficaria fora da tela.
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-0');
    medirConteudo(screen);
    screen.rerender(
      <JourneyTrail
        segments={trilhaComDuasTrilhas()}
        recommendedNodeId="u2-node-1"
        onNodePress={onNodePress}
        isNodeDisabled={isNodeDisabled as never}
      />,
    );

    expect(scrollToIndex).toHaveBeenCalledTimes(2);
    expect(scrollToIndex).toHaveBeenLastCalledWith({ index: 5, viewPosition: 0.5, animated: false });
  });

  it('volta ao PRÓXIMO quando o tamanho do texto muda com a trilha aberta', () => {
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
    medirConteudo(screen);
    mockWindow.fontScale = 3.1;
    screen.rerender(<JourneyTrail segments={trilhaComDuasTrilhas()} recommendedNodeId="u2-node-1"
      onNodePress={onNodePress} isNodeDisabled={isNodeDisabled as never} />);

    expect(scrollToIndex).toHaveBeenCalledTimes(2);
  });

  it('com as medidas paradas, volta a centralizar só se o PRÓXIMO saiu da tela', () => {
    jest.useFakeTimers();
    try {
      const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
      medirLargura(screen);
      medirConteudo(screen);
      fireEvent(screen.getByTestId('journey-trail-cell-node:u2-node-1'), 'layout', {
        nativeEvent: { layout: { x: 0, y: 900, width: 400, height: 240 } },
      });
      expect(scrollToIndex).toHaveBeenCalledTimes(2);
      // A lista está no topo, e o alvo, em 900: fora da tela de 800.
      act(() => { jest.advanceTimersByTime(600); });
      expect(scrollToIndex).toHaveBeenCalledTimes(3);
      fireEvent(screen.getByTestId('journey-trail'), 'scroll', { nativeEvent: {
        contentOffset: { x: 0, y: 620 }, layoutMeasurement: { width: 400, height: 800 }, contentSize: { width: 400, height: 3000 },
      } });
      act(() => { jest.advanceTimersByTime(5000); });
      expect(scrollToIndex).toHaveBeenCalledTimes(3);
    } finally {
      jest.useRealTimers();
    }
  });

  it('não centraliza antes de a lista ser medida', () => {
    // Sem medida, `scrollToIndex` falha e gasta as tentativas à toa.
    renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');

    expect(scrollToIndex).not.toHaveBeenCalled();
  });

  it('sem nó recomendado, não rola', () => {
    const screen = renderTrail(trilhaComDuasTrilhas());
    medirConteudo(screen);

    expect(scrollToIndex).not.toHaveBeenCalled();
  });

  it('recomendação que não está na trilha não vira índice inválido', () => {
    // O snapshot e o currículo são lidos em paralelo; um id que o currículo não
    // tem daria `scrollToIndex(-1)`.
    const screen = renderTrail(trilhaComDuasTrilhas(), 'no-que-nao-existe');
    medirConteudo(screen);

    expect(scrollToIndex).not.toHaveBeenCalled();
  });

  it.each([
    ['centraliza de novo quando a altura real do PRÓXIMO chega', false, 2],
    ['não puxa de volta o aluno que rolou antes de essa altura chegar', true, 1],
  ])('%s', (_, dragged, calls) => {
    const screen = renderTrail(trilhaComDuasTrilhas(), 'u2-node-1');
    medirConteudo(screen);
    if (dragged) fireEvent(screen.getByTestId('journey-trail'), 'scrollBeginDrag');
    fireEvent(screen.getByTestId('journey-trail-cell-node:u2-node-1'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 900, width: 400, height: 240 } },
    });

    expect(scrollToIndex).toHaveBeenCalledTimes(calls);
    expect(scrollToIndex).toHaveBeenLastCalledWith({ index: 5, viewPosition: 0.5, animated: false });
  });
});


// Defeito medido no simulador em 2026-12-24: com a M33 iniciada, a Home abria na
// M17. A lista só deixa rolar até a última linha que já mediu, e cada tentativa
// media mais um lote. Os testes acima trocam `scrollToIndex` por um dublê e não
// veem isso; aqui a FlatList é a real, e o dublê é só o lado nativo.
describe('JourneyTrail — abre no ponto do aluno numa trilha longa', () => {
  const VIEWPORT = 700;
  const UNITS = 46;
  type Host = ReturnType<ReturnType<typeof render>['getByTestId']>;

  let scrollTo: jest.SpyInstance;
  beforeEach(() => { jest.useFakeTimers(); });
  afterEach(() => { scrollTo.mockRestore(); jest.useRealTimers(); });

  const trilhaLonga = () => [segment('t1', 'Área', Array.from({ length: UNITS }, (_, index) =>
    unit(`u${index}`, `Unidade ${index}`, Array.from({ length: 8 }, () => 'available' as const))))];

  const hostChildren = (host: Host): Host[] => host.children.flatMap((child: Host | string) => (
    typeof child === 'string' ? [] : typeof child.type === 'string' ? [child] : hostChildren(child)));

  /**
   * O que o lado nativo faz: empilha o que a lista montou, avisa as medidas,
   * prende a rolagem ao fim do conteúdo e, com `maintainVisibleContentPosition`,
   * segura a primeira linha visível quando algo acima dela muda de altura.
   */
  function ladoNativo(screen: ReturnType<typeof render>, escala: number) {
    let offset = 0;
    let content = 0;
    let frames = new Map<string, { y: number; height: number }>();
    const trail = () => screen.getByTestId('journey-trail');
    const emitScroll = () => fireEvent(trail(), 'scroll', { nativeEvent: {
      contentOffset: { x: 0, y: offset },
      layoutMeasurement: { width: 400, height: VIEWPORT },
      contentSize: { width: 400, height: content },
    } });
    let moved = false;
    scrollTo.mockImplementation(({ y }: { y: number }) => {
      offset = Math.max(0, Math.min(y, content - VIEWPORT));
      moved = true;
    });

    const layout = () => {
      const next = new Map<string, { y: number; height: number }>();
      const anchor = [...frames].find(([key, frame]) => key !== 'header' && frame.y + frame.height > offset);
      let y = 0;
      const events: (() => void)[] = [];
      hostChildren(hostChildren(trail())[0]).forEach((child, index) => {
        const testID: string | undefined = child.props.testID;
        const styled = StyleSheet.flatten(child.props.style)?.height;
        // Nós com título de uma e de duas linhas, e cabeçalhos mais baixos.
        const height = testID?.includes('unit:') ? 110 * escala : testID ? (Number(testID.slice(-1)) % 2 ? 196 : 172) * escala
          : typeof styled === 'number' ? styled : 320;
        const key = testID ?? (index === 0 ? 'header' : undefined);
        const frame = { y, height };
        y += height;
        const before = key ? frames.get(key) : undefined;
        if (key) next.set(key, frame);
        if (child.props.onLayout && (before?.y !== frame.y || before.height !== frame.height)) {
          events.push(() => child.props.onLayout({ nativeEvent: { layout: { x: 0, width: 400, ...frame } } }));
        }
      });
      const kept = anchor && next.get(anchor[0]);
      if (kept && trail().props.maintainVisibleContentPosition && kept.y !== anchor[1].y) {
        offset += kept.y - anchor[1].y;
        moved = true;
      }
      frames = next;
      // No iOS, o tamanho do conteúdo chega antes da medida das linhas.
      if (y !== content) {
        content = y;
        fireEvent(trail(), 'contentSizeChange', 400, content);
      }
      act(() => events.forEach((event) => event()));
      if (moved) {
        moved = false;
        emitScroll();
      }
    };

    fireEvent(trail(), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: VIEWPORT } } });
    return {
      assentar: () => {
        for (let round = 0; round < 60; round += 1) {
          layout();
          act(() => { jest.advanceTimersByTime(50); });
        }
      },
      /** O centro da linha, medido a partir do topo da tela. */
      centro: (key: string) => {
        const frame = frames.get(`journey-trail-cell-${key}`);
        return frame ? frame.y + frame.height / 2 - offset : undefined;
      },
    };
  }

  function abrir(recommendedNodeId: string, escala = 1) {
    scrollTo = jest.spyOn(ScrollView.prototype as unknown as { scrollTo: (to: { y: number }) => void }, 'scrollTo');
    const screen = renderTrail(trilhaLonga(), recommendedNodeId, { header: <View /> });
    const nativo = ladoNativo(screen, escala);
    nativo.assentar();
    return { screen, nativo };
  }

  it.each([
    ['começo', 'u0-node-0', 1], ['começo', 'u1-node-0', 1], ['meio', 'u16-node-3', 1], ['fim', 'u35-node-0', 1],
    ['última', 'u45-node-7', 1], ['fim, com as linhas altas do texto grande', 'u35-node-0', 3],
  ])('abre com o PRÓXIMO à vista: %s (%s)', (onde, nodeId, escala) => {
    const { screen, nativo } = abrir(nodeId, escala);

    expect(nativo.centro(`node:${nodeId}`)).toBeGreaterThan(0);
    expect(nativo.centro(`node:${nodeId}`)).toBeLessThan(VIEWPORT);
    // No começo, segurar a linha empurraria o cabeçalho para fora quando ele cresce.
    const { maintainVisibleContentPosition } = screen.getByTestId('journey-trail').props;
    expect(maintainVisibleContentPosition === undefined).toBe(onde === 'começo');
  });

  it.each([
    ['para a frente', 'u1-node-0', 'u35-node-0'], ['para trás', 'u35-node-0', 'u10-node-0'], ['ao lado', 'u35-node-0', 'u35-node-1'],
  ])('na volta de uma aula, vai à nova recomendação: %s', (_, from, to) => {
    const { screen, nativo } = abrir(from);
    screen.rerender(<JourneyTrail segments={trilhaLonga()} recommendedNodeId={to} header={<View />}
      onNodePress={onNodePress} isNodeDisabled={isNodeDisabled as never} />);
    nativo.assentar();

    expect(nativo.centro(`node:${to}`)).toBeGreaterThan(VIEWPORT / 2 - 100);
    expect(nativo.centro(`node:${to}`)).toBeLessThan(VIEWPORT / 2 + 100);
  });

  it.each([['para a frente', 'u1-node-0', 40], ['para trás', 'u35-node-0', 5]])('o atalho leva à unidade distante: %s', (_, from, target) => {
    const { screen, nativo } = abrir(from);
    const list = screen.UNSAFE_getAllByType(FlatList).find(({ props }) => props.testID === 'journey-trail')!;
    const key = `unit:t1:u${target}`;
    const destinations = screen.UNSAFE_getByType(JourneyUnitNavigation);
    act(() => destinations.props.onSelect(list.props.data.findIndex((item: { key: string }) => item.key === key)));
    nativo.assentar();

    // O cabeçalho da unidade encosta no topo: o centro fica a meia altura dele.
    expect(nativo.centro(key)).toBeCloseTo(55, 0);
  });
});


describe('JourneyTrail — navegação por unidades compostas', () => {
  it('identifica as unidades e permite consultar a bloqueada sem disparar um nó', () => {
    const scroll = jest.spyOn(FlatList.prototype, 'scrollToIndex').mockImplementation(() => {});
    try {
      onNodePress.mockClear();
      const screen = renderTrail([segment('t', 'Área', [unit('u1', 'Primeira unidade', ['completed']), unit('u2', 'Segunda unidade', ['locked'])])]);
      expect(screen.getByRole('header', { name: /Unidade 1 de 2: Primeira unidade/ })).toBeTruthy();
      expect(screen.getByRole('header', { name: /Unidade 2 de 2: Segunda unidade/ })).toBeTruthy();
      fireEvent.press(screen.getByRole('button', { name: 'Ver unidade 2 de 2: Segunda unidade. Área' }));
      // Cabeçalho u1, nó u1, cabeçalho u2: os novos cabeçalhos entram no índice.
      expect(scroll).toHaveBeenLastCalledWith({ index: 2, viewPosition: 0, animated: false });
      expect(onNodePress).not.toHaveBeenCalled();
      expect(screen.getByText(/Bloqueada/)).toBeTruthy();
    } finally { scroll.mockRestore(); }
  });

  it('o cabeçalho da unidade abre pelo título, sem etiqueta acima dele', () => {
    const screen = renderTrail([segment('t', 'Área', [unit('u1', 'Primeira unidade', ['completed']), unit('u2', 'Segunda unidade', ['locked'])])]);
    const header = screen.getByRole('header', { name: /Unidade 1 de 2: Primeira unidade/ });
    const texts = header.findAllByType(Text).map((node: { props: { children?: unknown } }) => node.props.children);

    expect(texts[0]).toBe('Primeira unidade');
  });
});


describe('JourneyTrail — alternativa A: apresentação preserva o texto canônico', () => {
  it.each([1, 3.1])('hifeniza só a coluna, preservando título e rótulo acessível; escala %s', scale => {
    mockWindow.fontScale = scale;
    const title = 'Princípios de Tomografia Computadorizada';
    const future = new Date(2035, 8, 20, 13, 56).getTime();
    const review: JourneyNode = { id: 'review', unitId: 'u1', type: 'review', title, status: 'locked', reviewAvailableAtMs: future };
    const screen = renderTrail([segment('t1', 'Trilha', [{ ...unit('u1', 'Unidade', []), nodes: [review] }])]);
    medirLargura(screen, 288); // Home W320 menos 16pt em cada lado.
    const titleText = screen.getByText(scale === 1 ? title : 'Prin\u00adcí\u00adpios de To\u00admo\u00adgra\u00adfi\u00ada Com\u00adpu\u00adta\u00addo\u00adri\u00adza\u00adda', HIDDEN);
    const dateText = screen.getByText(scale === 1 ? 'Disponível em 20/09/2035 às 13:56' : 'Dis\u00adpo\u00adní\u00advel em 20/\u200b09/\u200b2035 às 13:56', HIDDEN);
    expect(screen.getByLabelText(`${title}. Disponível em 20/09/2035 às 13:56.`).props.accessibilityState.disabled).toBe(true);
    expect(titleText.props.children.replace(/\u00ad/gu, '')).toBe(title);
    expect(dateText.props.children.replace(/[\u00ad\u200b]/gu, '')).toBe('Disponível em 20/09/2035 às 13:56');
    for (const text of [titleText, dateText]) {
      expect(text.props.maxFontSizeMultiplier).toBeUndefined();
      expect(text.props.allowFontScaling).not.toBe(false);
      expect(text.props.ellipsizeMode).toBeUndefined();
      expect(StyleSheet.flatten(text.props.style).fontSize).toBe(13);
      expect(nativeParents(text).every(parent => StyleSheet.flatten(parent.props.style)?.overflow !== 'hidden')).toBe(true);
    }
    expect(titleText.props.numberOfLines).toBe(scale === 1 ? 2 : undefined);
    expect(dateText.props.numberOfLines).toBeUndefined();
    const anchor = StyleSheet.flatten(screen.getByTestId('journey-anchor-review', HIDDEN).props.style);
    if (scale > 1) expect(anchor.width).toBe(160);
    expect(review.title).toBe(title);
  });
});
