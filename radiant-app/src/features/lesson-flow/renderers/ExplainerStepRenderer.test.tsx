import React, { useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { resetActiveLocale } from '../../../localization/activeLocale';
import { LocalizationProvider } from '../../../localization/localization';
import { EXPLAINER_SAMPLE } from '../../../test/fixtures/explainerSample';
import { INTERACTION_FAMILY_FIXTURES } from '../../../test/fixtures/interactionFamilyFixtures';
import { validateLearningActivity, type ExplainerPayload } from '../../../types/learningActivity';
import { diagramSvgAt } from '../../../ui/diagrams/diagramMotion';
import { DIAGRAMS } from '../../../ui/diagrams/diagramRegistry';
import { ActivityInteractionRenderer } from './ActivityRendererRegistry';

let mockReduced = true;
jest.mock('../../../ui/accessibility/useReducedMotionPreference', () => ({
    ...jest.requireActual('../../../ui/accessibility/useReducedMotionPreference'),
    useReducedMotionPreference: () => mockReduced,
    useReducedMotionPreferenceState: () => ({ reducedMotionEnabled: mockReduced, resolved: true }),
}));
jest.mock('../../../ui/useScreenFocused', () => ({ useScreenFocused: () => true }));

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
const frame = () => screen.getByTestId('diagram-still', HIDDEN).props.xml;
const disabled = (id: string) => screen.getByTestId(id).props.accessibilityState.disabled;

describe('ExplainerStepRenderer', () => {
    beforeEach(() => {
        mockReduced = true;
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

    it('com "reduzir movimento" cada passo é o quadro final dele, parado e diferente do anterior, e não há o que repetir', () => {
        render(<Harness />);
        const spec = DIAGRAMS[pt.diagramId];
        const frames = pt.steps.map((_, index) => {
            if (index) next();
            expect(screen.queryAllByTestId('diagram-layer', HIDDEN)).toHaveLength(0);
            expect(frame()).toBe(diagramSvgAt(spec, (index + 1) / 4));
            return frame();
        });
        expect(new Set(frames).size).toBe(4);
        expect(screen.queryByTestId('explainer-replay')).toBeNull();
    });

    it('com movimento liberado as camadas que se movem são animadas, e repetir continua no mesmo passo', () => {
        mockReduced = false;
        render(<Harness />);
        next();
        expect(screen.getAllByTestId('diagram-layer', HIDDEN)).toHaveLength(2);
        fireEvent.press(screen.getByTestId('explainer-replay'));
        expect(caption()).toBe(pt.steps[1].caption);
    });

    it('em inglês, a aula e os controles saem em inglês', () => {
        render(<Harness locale="en-US" />);
        next();
        expect(caption()).toBe(EXPLAINER_SAMPLE['en-US'].steps[1].caption);
        expect(screen.getByText('Part 2 of 4')).toBeTruthy();
        expect(screen.getByLabelText('Next part')).toBeTruthy();
    });

    it('quem volta com a resposta conferida vê a pergunta, o veredito e não troca a resposta', () => {
        render(<Harness initial="a" submitted />);
        expect(caption()).toBe(pt.steps[3].caption);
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
        expect(codes({ correctOptionId: 'z' })).toEqual(['invalid-correct-option']);
    });
});
