import React from 'react';
import { Image, Platform, StyleSheet } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { AppConfig } from '../../../config';
import { resetActiveLocale } from '../../../localization/activeLocale';
import type { AppLocale } from '../../../localization/catalog';
import { videoAlt } from '../../../localization/diagramCopy';
import { LocalizationProvider } from '../../../localization/localization';
import { useStepVideo } from '../../../ui/motion';
import { RTG_ANIMATIONS } from '../../student-checkpoints/batches/rtgAnimations';
import { ConceptVideo } from './ConceptVideo';

let mockReduced = false;
jest.mock('../../../ui/accessibility/useReducedMotionPreference', () => ({
    ...jest.requireActual('../../../ui/accessibility/useReducedMotionPreference'),
    useReducedMotionPreferenceState: () => ({ reducedMotionEnabled: mockReduced, resolved: true }),
}));
let mockMoving = false;
jest.mock('../../../ui/motion', () => ({ ...jest.requireActual('../../../ui/motion'), useStepVideo: jest.fn() }));

const ID = 'inverso-do-quadrado';
const HIDDEN = { includeHiddenElements: true };
const last = RTG_ANIMATIONS[ID].pauses.at(-1)!;
const player = useStepVideo as jest.Mock;
const mount = (locale: AppLocale = 'pt-BR') => render(<LocalizationProvider locales={[{ languageTag: locale }]}><ConceptVideo id={ID} /></LocalizationProvider>);
const shownStills = () => screen.getAllByTestId(/^explainer-still-/, HIDDEN).filter(image => StyleSheet.flatten(image.props.style).opacity !== 0).map(image => image.props.source);
/** Só o quadro parado da última pausa: nenhum vídeo aberto e nada para tocar. */
const expectStill = () => {
    expect(player.mock.calls.length).toBeGreaterThan(0);
    expect(player.mock.calls.every(([source]) => source === null)).toBe(true);
    expect(shownStills()).toEqual([last.still]);
    expect(screen.getByLabelText(videoAlt['pt-BR'][ID]).props.accessibilityRole).toBe('image');
    expect(screen.queryByTestId('concept-video-replay')).toBeNull();
};

describe('ConceptVideo', () => {
    beforeEach(() => {
        mockReduced = false;
        mockMoving = false;
        player.mockReset().mockImplementation(() => ({ frame: { value: null }, moving: mockMoving }));
        // No Jest o ativo é um objeto com `testUri`; no app, o resolvedor devolve o endereço local do arquivo.
        jest.spyOn(Image, 'resolveAssetSource').mockImplementation(source => ({ uri: (source as unknown as { testUri: string }).testUri, width: 0, height: 0, scale: 1 }));
    });
    afterEach(() => { jest.restoreAllMocks(); resetActiveLocale(); });

    it('toca sozinho, de uma vez, do primeiro quadro até dentro da última pausa, e o toque recomeça', () => {
        mount();
        const [source, first] = player.mock.lastCall;
        expect(source).toMatch(/inverso-do-quadrado\.mp4/);
        expect(first).toMatchObject({ fromMs: 0, play: expect.any(Number) });
        expect(first.toMs).toBeGreaterThan(last.startMs);
        expect(first.toMs).toBeLessThan(last.endMs);
        fireEvent.press(screen.getByTestId('concept-video-replay'));
        const again = player.mock.lastCall[1];
        expect(again).toEqual({ ...first, play: expect.any(Number) });
        expect(again.play).not.toBe(first.play);
    });

    it('tocando, o vídeo cobre a figura; no fim, fica o quadro parado da última pausa', () => {
        mockMoving = true;
        mount();
        expect(screen.getByTestId('explainer-canvas', HIDDEN)).toBeTruthy();
        mockMoving = false;
        fireEvent.press(screen.getByTestId('concept-video-replay'));
        expect(screen.queryByTestId('explainer-canvas', HIDDEN)).toBeNull();
        expect(shownStills()).toEqual([last.still]);
    });

    it('com "reduzir movimento" mostra só o quadro parado da última pausa', () => {
        mockReduced = true;
        mount();
        expectStill();
    });

    it('no Android mostra só o quadro parado da última pausa, como a animação explicativa', () => {
        const os = jest.replaceProperty(Platform, 'OS', 'android');
        try { mount(); expectStill(); } finally { os.restore(); }
    });

    it.each(['pt-BR', 'en-US', 'es'] as const)('o leitor de tela lê a descrição em %s', locale => {
        jest.replaceProperty(AppConfig, 'ENABLE_SPANISH', true);
        mount(locale);
        expect(screen.getByLabelText(videoAlt[locale][ID])).toBeTruthy();
    });

    it('id fora do cadastro não desenha nada e não lança', () => {
        expect(render(<ConceptVideo id="video-que-nao-existe" />).toJSON()).toBeNull();
    });
});
