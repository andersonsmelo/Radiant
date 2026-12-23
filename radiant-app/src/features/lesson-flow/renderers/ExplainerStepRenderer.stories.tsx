import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-native';
import { ScrollView } from 'react-native';
import { LocalizationProvider } from '../../../localization/localization';
import { EXPLAINER_LOTE_2, EXPLAINER_SAMPLE } from '../../../test/fixtures/explainerSample';
import type { ExplainerPayload } from '../../../types/learningActivity';
import { semanticColors } from '../../../ui/semantic-colors';
import { ExplainerStepRenderer } from './ExplainerStepRenderer';

/** O player guarda a resposta fora do renderer; aqui, o mínimo disso. O idioma vale para a aula e para a interface. */
function Sample({ locale, payload = EXPLAINER_SAMPLE[locale], initial, submitted }: { locale: 'pt-BR' | 'en-US'; payload?: ExplainerPayload; initial?: string; submitted?: boolean }) {
    const [value, setValue] = useState(initial);
    return (
        <LocalizationProvider locales={[{ languageTag: locale }]}>
            <ExplainerStepRenderer payload={payload} value={value} onChange={setValue} submitted={submitted} />
        </LocalizationProvider>
    );
}

const meta = {
    title: 'Aprendizagem/Animação explicativa',
    component: ExplainerStepRenderer,
    args: { payload: EXPLAINER_SAMPLE['pt-BR'], onChange: () => undefined },
    decorators: [
        (Story) => (
            <ScrollView style={{ flex: 1, backgroundColor: semanticColors.galaxy.surface }} contentContainerStyle={{ padding: 20 }}>
                <Story />
            </ScrollView>
        ),
    ],
} satisfies Meta<typeof ExplainerStepRenderer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InversoDoQuadrado: Story = { render: () => <Sample locale="pt-BR" /> };

export const InversoDoQuadradoEmIngles: Story = { render: () => <Sample locale="en-US" /> };

export const Conferida: Story = { render: () => <Sample locale="pt-BR" submitted initial="a" /> };

export const MedianaEmFila: Story = { render: () => <Sample locale="pt-BR" payload={EXPLAINER_LOTE_2.medianaEmFila} /> };

export const AliasingEmFase: Story = { render: () => <Sample locale="pt-BR" payload={EXPLAINER_LOTE_2.aliasingEmFase} /> };

export const ConfirmacaoEmCircuito: Story = { render: () => <Sample locale="pt-BR" payload={EXPLAINER_LOTE_2.confirmacaoEmCircuito} /> };
