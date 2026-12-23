import React from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import { render } from '@testing-library/react-native';

import {
  useReducedMotionPreferenceState,
  type ReducedMotionPreference,
} from '../accessibility/useReducedMotionPreference';
import { useScreenFocused } from '../useScreenFocused';
import { DiagramView } from './DiagramView';
import { diagramSvgAt, layerOrigin } from './diagramMotion';
import { P } from './diagramPalette';
import { DIAGRAMS, DIAGRAM_IDS } from './diagramRegistry';
import { DiagramLayerMotion } from '../motion';
import { LocalizationProvider } from '../../localization/localization';
import { resetActiveLocale } from '../../localization/activeLocale';
import { diagramAltEnUS } from '../../localization/diagramCopy';

jest.mock('../accessibility/useReducedMotionPreference', () => ({
  useReducedMotionPreferenceState: jest.fn(),
}));

jest.mock('../useScreenFocused', () => ({ useScreenFocused: jest.fn() }));

const setPreference = (value: ReducedMotionPreference) =>
  (useReducedMotionPreferenceState as jest.Mock).mockReturnValue(value);
const HIDDEN = { includeHiddenElements: true };
// O leitor de `transformOrigin` que o app usa em execução; não publica tipos.
const processTransformOrigin: (value: unknown) => (string | number)[] =
  jest.requireActual('react-native/Libraries/StyleSheet/processTransformOrigin').default;

describe('DiagramView', () => {
  beforeEach(() => {
    setPreference({ reducedMotionEnabled: false, resolved: true });
    (useScreenFocused as jest.Mock).mockReturnValue(true);
  });

  it('com "reduzir movimento" desenha o pôster, sem camadas animadas', () => {
    setPreference({ reducedMotionEnabled: true, resolved: true });
    const view = render(<DiagramView id="colimador-abrindo" />);
    expect(view.queryAllByTestId('diagram-layer')).toHaveLength(0);
    expect(view.getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS['colimador-abrindo'], 0.5));
  });

  it('enquanto a preferência não resolve, também fica parado', () => {
    setPreference({ reducedMotionEnabled: false, resolved: false });
    const view = render(<DiagramView id="colimador-abrindo" />);
    expect(view.queryAllByTestId('diagram-layer')).toHaveLength(0);
  });

  it('laço com movimento liberado anima só as camadas com movimento', () => {
    const view = render(<DiagramView id="colimador-abrindo" />);
    const layers = DIAGRAMS['colimador-abrindo'].layers;
    expect(view.getAllByTestId('diagram-layer')).toHaveLength(layers.filter((l) => l.motion).length);
    // campo, cobertura do receptor e tubo: três blocos parados, separados por camadas móveis.
    expect(view.getAllByTestId('diagram-static-layer')).toHaveLength(3);
  });

  it('fora de foco desenha o pôster', () => {
    (useScreenFocused as jest.Mock).mockReturnValue(false);
    const view = render(<DiagramView id="colimador-abrindo" />);
    expect(view.queryAllByTestId('diagram-layer')).toHaveLength(0);
    expect(view.getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS['colimador-abrindo'], 0.5));
  });

  it('diagrama sem periodMs desenha parado', () => {
    const view = render(<DiagramView id="tubo-raios-x" />);
    expect(view.queryAllByTestId('diagram-layer')).toHaveLength(0);
    expect(view.getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS['tubo-raios-x'], 0));
  });

  it('com progress, quem chama dirige o quadro', () => {
    const view = render(<DiagramView id="colimador-abrindo" progress={0.25} />);
    expect(view.getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS['colimador-abrindo'], 0.25));
  });

  it('com segment, a camada móvel é animada mesmo sem periodMs; parado, o quadro é o fim do passo', () => {
    const id = 'inverso-do-quadrado-passos';
    const segment = { from: 0.25, to: 0.5 };
    const moving = render(<DiagramView id={id} segment={segment} />);
    expect(moving.getAllByTestId('diagram-layer')).toHaveLength(DIAGRAMS[id].layers.filter((l) => l.motion).length);
    setPreference({ reducedMotionEnabled: true, resolved: true });
    expect(render(<DiagramView id={id} segment={segment} />).getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS[id], 0.5));
    // Sem saber a preferência, o quadro é o do começo: o fim não aparece antes do movimento.
    setPreference({ reducedMotionEnabled: false, resolved: false });
    expect(render(<DiagramView id={id} segment={segment} />).getByTestId('diagram-still').props.xml).toBe(diagramSvgAt(DIAGRAMS[id], 0.25));
  });

  // O react-native-svg do iOS ignora `opacity="0"` e desenha a camada inteira: no quadro parado ela precisa sair do SVG.
  it('camada invisível não entra no quadro parado, e entra quando aparece', () => {
    const passos = DIAGRAMS['inverso-do-quadrado-passos'];
    expect(diagramSvgAt(passos, 0.5)).not.toContain(P.accent);
    expect(diagramSvgAt(passos, 0.8)).toContain(P.accent);
    for (const id of DIAGRAM_IDS) for (const progress of [0, 0.25, 0.5, 0.75, 1]) expect(diagramSvgAt(DIAGRAMS[id], progress)).not.toMatch(/ opacity="0"/);
  });

  // O que o React Native entende da origem, e não o que escrevemos: ele descarta a parte antes do ponto de "36.04%" em texto.
  it.each(DIAGRAM_IDS.filter((id) => DIAGRAMS[id].layers.some((l) => l.motion?.kind === 'rotate' || l.motion?.kind === 'scale')))('%s: giro e escala partem do ponto que o diagrama declara', (id) => {
    const spec = DIAGRAMS[id];
    const view = render(<DiagramView id={id} segment={{ from: 0, to: 0.5 }} />);
    const origins = view.UNSAFE_getAllByType(DiagramLayerMotion).map((layer) => {
      const { transformOrigin } = StyleSheet.flatten(layer.findAll((node: { props: { style?: ViewStyle } }) => StyleSheet.flatten(node.props.style)?.transformOrigin !== undefined)[0].props.style);
      return processTransformOrigin(transformOrigin).map((value) => parseFloat(String(value)));
    });
    expect(origins).toEqual(spec.layers.filter((l) => l.motion).map((l) => { const { x, y } = layerOrigin(l.motion, spec.width, spec.height); return [x, y, 0]; }));
  });

  it('expõe a figura com papel de imagem e o alt do diagrama', () => {
    const view = render(<DiagramView id="tubo-raios-x" />);
    expect(view.getByRole('image', { name: DIAGRAMS['tubo-raios-x'].alt })).toBeTruthy();
  });

  it('decorativo sai da árvore de acessibilidade', () => {
    const view = render(<DiagramView id="tubo-raios-x" decorative />);
    expect(view.queryByRole('image')).toBeNull();
    expect(view.getByTestId('diagram-frame', HIDDEN).props.accessibilityElementsHidden).toBe(true);
  });

  it('id desconhecido não lança e vira quadro vazio com rótulo', () => {
    const view = render(<DiagramView id="nao-existe" />);
    expect(view.getByLabelText('Figura indisponível')).toBeTruthy();
    expect(view.queryByTestId('diagram-still')).toBeNull();
  });

  it('em inglês, lê a descrição e o aviso de figura ausente em inglês', () => {
    const inEnglish = (node: React.ReactElement) =>
      render(<LocalizationProvider locales={[{ languageTag: 'en-US' }]}>{node}</LocalizationProvider>);
    expect(inEnglish(<DiagramView id="tubo-raios-x" progress={0} />).getByLabelText(diagramAltEnUS['tubo-raios-x'])).toBeTruthy();
    expect(inEnglish(<DiagramView id="inexistente" />).getByLabelText('Figure unavailable')).toBeTruthy();
    resetActiveLocale();
  });
});
