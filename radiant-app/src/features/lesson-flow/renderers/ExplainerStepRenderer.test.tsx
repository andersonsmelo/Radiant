import React, { useState } from 'react';
import { AccessibilityInfo, Image, Platform, StyleSheet } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { resetActiveLocale } from '../../../localization/activeLocale';
import { LocalizationProvider } from '../../../localization/localization';
import { EXPLAINER_SAMPLE } from '../../../test/fixtures/explainerSample';
import { INTERACTION_FAMILY_FIXTURES } from '../../../test/fixtures/interactionFamilyFixtures';
import { validateLearningActivity, type ExplainerPayload } from '../../../types/learningActivity';
import { useStepVideo } from '../../../ui/motion';
import { RTG_ANIMATIONS } from '../../student-checkpoints/batches/rtgAnimations';
import { ActivityInteractionRenderer } from './ActivityRendererRegistry';

let mockReduced = true;
jest.mock('../../../ui/accessibility/useReducedMotionPreference', () => ({
    ...jest.requireActual('../../../ui/accessibility/useReducedMotionPreference'),
    useReducedMotionPreference: () => mockReduced,
    useReducedMotionPreferenceState: () => ({ reducedMotionEnabled: mockReduced, resolved: true }),
}));
// O tocador tem teste próprio (`useStepVideo.test.tsx`); aqui interessa o trecho pedido e o que a tela mostra enquanto toca.
let mockMoving = false;
jest.mock('../../../ui/motion', () => ({ ...jest.requireActual('../../../ui/motion'), useStepVideo: jest.fn() }));

const { interaction } = INTERACTION_FAMILY_FIXTURES.explainer;
const pt = EXPLAINER_SAMPLE['pt-BR'];
const HIDDEN = { includeHiddenElements: true };
const onChange = jest.fn();

function Harness({ initial, submitted, locale = 'pt-BR' }: { initial?: string; submitted?: boolean; locale?: 'pt-BR' | 'en-US' }) {
    const [value, setValue] = useState(initial);
    return (
        <LocalizationProvider locales={[{ languageTag: locale }]}>
            <ActivityInteractionRenderer interaction={{ ...interaction, payload: EXPLAINER_SAMPLE[locale] } as typeof interaction}
                value={value} submitted={submitted} onChange={next => { onChange(next); setValue(next); }} />
        </LocalizationProvider>
    );
}
const next = () => fireEvent.press(screen.getByTestId('explainer-next'));
const back = () => fireEvent.press(screen.getByTestId('explainer-back'));
const caption = () => screen.getByTestId('explainer-caption').props.children;
const { pauses } = RTG_ANIMATIONS[pt.videoId];
/** O único quadro parado visível. */
const shownStill = () => {
    const visible = screen.getAllByTestId(/^explainer-still-/, HIDDEN).filter(image => StyleSheet.flatten(image.props.style).opacity !== 0);
    expect(visible).toHaveLength(1);
    return visible[0].props.source;
};
/** O trecho pedido ao tocador na última renderização. */
const asked = () => (useStepVideo as jest.Mock).mock.lastCall[1];
const disabled = (id: string) => screen.getByTestId(id).props.accessibilityState.disabled;

describe('ExplainerStepRenderer', () => {
    beforeEach(() => {
        mockReduced = true;
        mockMoving = false;
        (useStepVideo as jest.Mock).mockReset().mockImplementation(() => ({ frame: { value: null }, moving: mockMoving }));
        onChange.mockClear();
        jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => undefined);
    });
    afterEach(resetActiveLocale);

    it('avança e volta pelos passos, com a legenda, a contagem e os extremos desativados', () => {
        render(<Harness />);
        expect(caption()).toBe(pt.steps[0].caption);
        expect([disabled('explainer-back'), disabled('explainer-next')]).toEqual([true, false]);
        next();
        expect(caption()).toBe(pt.steps[1].caption);
        expect(screen.getByText('Etapa 2 de 4')).toBeTruthy();
        back();
        expect(caption()).toBe(pt.steps[0].caption);
        next(); next(); next();
        expect(caption()).toBe(pt.steps[3].caption);
        expect([disabled('explainer-back'), disabled('explainer-next')]).toEqual([false, true]);
    });

    it('a pergunta só aparece no último passo, e continua na tela quando o aluno volta para rever', () => {
        render(<Harness />);
        next(); next();
        expect(screen.queryByText(pt.question)).toBeNull();
        expect(screen.getByText('A pergunta aparece na última etapa.')).toBeTruthy();
        next();
        expect(screen.getByText(pt.question)).toBeTruthy();
        back();
        expect(caption()).toBe(pt.steps[2].caption);
        fireEvent.press(screen.getByTestId('lesson-option-c'));
        expect(onChange.mock.calls).toEqual([['c']]);
    });

    it('avançar, voltar e repetir nunca respondem', () => {
        mockReduced = false;
        render(<Harness />);
        next(); back(); fireEvent.press(screen.getByTestId('explainer-replay')); next(); next(); next();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('cada passo tem a própria descrição na figura, e o passo novo é anunciado com ela', () => {
        render(<Harness />);
        const announce = AccessibilityInfo.announceForAccessibility as jest.Mock;
        pt.steps.forEach((step, index) => {
            if (index) next();
            expect(screen.getByRole('image', { name: step.description })).toBeTruthy();
            if (index) expect(announce).toHaveBeenLastCalledWith(expect.stringContaining(`Etapa ${index + 1} de 4 ${step.caption} ${step.description}`));
        });
        expect(announce).toHaveBeenLastCalledWith(expect.stringContaining('A pergunta está logo abaixo.'));
    });

    it('com "reduzir movimento" não abre o vídeo: cada passo é o quadro parado dele, e não há o que repetir', () => {
        render(<Harness />);
        pt.steps.forEach((_, index) => {
            if (index) next();
            expect(shownStill()).toBe(pauses[index].still);
        });
        expect((useStepVideo as jest.Mock).mock.calls.every(([source]) => source === null)).toBe(true);
        expect(screen.queryByTestId('explainer-replay')).toBeNull();
    });

    it('avançar toca do fim da pausa anterior até dentro da pausa do passo; repetir toca o mesmo trecho; voltar não toca', () => {
        mockReduced = false;
        // No Jest o ativo é um objeto com `testUri`; no app, o resolvedor devolve o endereço local do arquivo.
        const resolve = jest.spyOn(Image, 'resolveAssetSource').mockImplementation(source => ({ uri: (source as unknown as { testUri: string }).testUri, width: 0, height: 0, scale: 1 }));
        render(<Harness />);
        const first = asked();
        expect(first).toMatchObject({ fromMs: 0, play: expect.any(Number) });
        expect((useStepVideo as jest.Mock).mock.lastCall[0]).toMatch(/inverso-do-quadrado\.mp4/);
        resolve.mockRestore();
        next();
        const second = asked();
        expect(second.fromMs).toBe(pauses[0].endMs);
        expect(second.toMs).toBeGreaterThan(pauses[1].startMs);
        expect(second.toMs).toBeLessThan(pauses[1].endMs);
        fireEvent.press(screen.getByTestId('explainer-replay'));
        const again = asked();
        expect(again).toEqual({ ...second, play: expect.any(Number) });
        expect(new Set([first.play, second.play, again.play]).size).toBe(3);
        back();
        expect(asked()).toEqual({ ...first, play: null });
        expect(shownStill()).toBe(pauses[0].still);
    });

    it('enquanto toca, o vídeo cobre o quadro parado do passo de onde o aluno saiu; parado, só o quadro do passo', () => {
        mockReduced = false;
        mockMoving = true;
        const view = render(<Harness />);
        next(); next();
        expect(screen.getByTestId('explainer-canvas', HIDDEN)).toBeTruthy();
        expect(shownStill()).toBe(pauses[1].still);
        mockMoving = false;
        view.rerender(<Harness />);
        expect(screen.queryByTestId('explainer-canvas', HIDDEN)).toBeNull();
        expect(shownStill()).toBe(pauses[2].still);
    });

    it('no Android o vídeo não toca: ficam os quadros parados, sem repetir', () => {
        mockReduced = false;
        const os = jest.replaceProperty(Platform, 'OS', 'android');
        try {
            render(<Harness />);
            next();
            expect((useStepVideo as jest.Mock).mock.calls.every(([source]) => source === null)).toBe(true);
            expect(shownStill()).toBe(pauses[1].still);
            expect(screen.queryByTestId('explainer-replay')).toBeNull();
        } finally { os.restore(); }
    });

    it('em inglês, a aula e os controles saem em inglês', () => {
        render(<Harness locale="en-US" />);
        next();
        expect(caption()).toBe(EXPLAINER_SAMPLE['en-US'].steps[1].caption);
        expect(screen.getByText('Part 2 of 4')).toBeTruthy();
        expect(screen.getByLabelText('Next part')).toBeTruthy();
    });

    it('quem volta com a resposta conferida vê a pergunta, o veredito e não troca a resposta', () => {
        mockReduced = false;
        render(<Harness initial="a" submitted />);
        expect(caption()).toBe(pt.steps[3].caption);
        expect(asked().play).toBeNull();
        expect(shownStill()).toBe(pauses[3].still);
        fireEvent.press(screen.getByTestId('lesson-option-c'));
        expect(onChange).not.toHaveBeenCalled();
    });

    it('o contrato recusa passo sem descrição, menos de 3 ou mais de 6 passos, id repetido, pergunta vazia e gabarito fora das alternativas', () => {
        const codes = (change: Partial<ExplainerPayload>) => validateLearningActivity({
            id: 'a', competencyIds: ['competency:test'], provenance: { contentVersion: 'v', sourceIds: ['s'] },
            steps: [{ kind: 'presentation', id: 'h', role: 'hook', payload: { title: 'x' } },
                { kind: 'interaction', interaction: { ...interaction, payload: { ...pt, ...change } } as typeof interaction },
                { kind: 'presentation', id: 'c', role: 'closing', payload: { title: 'y' } }],
        }).map(issue => issue.rule);
        const extra = (id: string) => ({ ...pt.steps[0], id });
        expect(codes({})).toEqual([]);
        expect(codes({ steps: [{ ...pt.steps[0], description: ' ' }, ...pt.steps.slice(1)] })).toEqual(['invalid-explainer']);
        expect(codes({ steps: pt.steps.slice(0, 2) })).toEqual(['invalid-explainer']);
        expect(codes({ steps: [...pt.steps, extra('s5'), extra('s6')] })).toEqual([]);
        expect(codes({ steps: [...pt.steps, extra('s5'), extra('s6'), extra('s7')] })).toEqual(['invalid-explainer']);
        expect(codes({ steps: [...pt.steps.slice(0, 3), pt.steps[0]] })).toEqual(['invalid-explainer']);
        expect(codes({ question: '' })).toEqual(['invalid-explainer']);
        expect(codes({ videoId: '' })).toEqual(['invalid-explainer']);
        expect(codes({ correctOptionId: 'z' })).toEqual(['invalid-correct-option']);
    });
});
