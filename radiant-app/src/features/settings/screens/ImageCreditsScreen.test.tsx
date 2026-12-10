import React from 'react';
import { Linking } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { creditsMetadataEnUS, localizeCreditAuthorEnUS } from '../../../localization/creditsMetadata';
import { AppLocaleContext } from '../../../localization/localization';
import ImageCreditsScreen from './ImageCreditsScreen';
import { RTG_FIGURE_CREDITS, RTG_IMAGES } from '../../student-checkpoints/batches/rtgImages';

jest.mock('expo-router', () => ({ router: { back: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => {
    const { View } = jest.requireActual('react-native');
    return { SafeAreaView: View };
});

test('covers every generated credit in en-US and keeps its source and license', () => {
    const credits = [...RTG_IMAGES, ...RTG_FIGURE_CREDITS];
    expect(Object.keys(creditsMetadataEnUS).sort()).toEqual(credits.map(credit => credit.id).sort());
    render(<AppLocaleContext.Provider value="en-US"><ImageCreditsScreen /></AppLocaleContext.Provider>);
    expect(screen.getByRole('header', { name: 'Image Credits' })).toBeTruthy();
    expect(screen.getAllByRole('link')).toHaveLength(credits.length * 2);
    expect(screen.getAllByText('License: Public Domain').length).toBeGreaterThan(0);
    expect(screen.getAllByText(`Author: ${credits[0].author}`).length).toBeGreaterThan(0);
    expect(screen.getByText(creditsMetadataEnUS[credits[0].id].alt)).toBeTruthy();
    const localizedAuthors = credits.map(credit => localizeCreditAuthorEnUS(credit.author));
    for (const author of localizedAuthors) {
        expect(author).not.toMatch(/acervo próprio|anonimizado|figura de|derivada de|crédito pedido pelo autor|\(edição\)/i);
        expect(author).not.toMatch(/[A-Za-zÀ-ÿ0-9] e [A-ZÀ-Ÿ]/);
        expect(screen.getAllByText(`Author: ${author}`).length).toBeGreaterThan(0);
    }
    expect(screen.getByText(/Patrick J\. Lynch, medical illustrator; C\. Carl Jaffe, MD, cardiologist/)).toBeTruthy();
    expect(screen.getByText(/Human skeleton front/)).toBeTruthy();
    expect(screen.getByText(/Radiologia Brasileira/)).toBeTruthy();
});

describe('ImageCreditsScreen', () => {
    it('mostra autor e licença de cada imagem da trilha', () => {
        expect(RTG_IMAGES.length).toBeGreaterThan(0);
        render(<ImageCreditsScreen />);
        expect(screen.getByRole('header', { name: 'Créditos das imagens' })).toBeTruthy();
        for (const image of RTG_IMAGES) {
            expect(screen.getAllByText(new RegExp(`Autoria: ${image.author}`)).length).toBeGreaterThan(0);
            expect(screen.getAllByText(new RegExp(`Licença: ${image.license.replace(/\./g, '\\.')}`)).length).toBeGreaterThan(0);
        }
        expect(screen.getAllByRole('link')).toHaveLength(2 * (RTG_IMAGES.length + RTG_FIGURE_CREDITS.length));
    });

    it('credita a arte de terceiros das figuras desenhadas', () => {
        expect(RTG_FIGURE_CREDITS.length).toBeGreaterThan(0);
        render(<ImageCreditsScreen />);
        for (const figure of RTG_FIGURE_CREDITS) {
            expect(screen.getAllByText(new RegExp(`Autoria: ${figure.author.replace(/[()]/g, '\\$&')}`)).length).toBeGreaterThan(0);
            expect(screen.getAllByText(`Licença: ${figure.license}`).length).toBeGreaterThan(0);
        }
    });

    it('liga cada ilustração ao texto da licença dela', () => {
        const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
        render(<ImageCreditsScreen />);
        RTG_FIGURE_CREDITS.forEach((figure, index) => {
            fireEvent.press(screen.getByRole('link', { name: `Abrir a licença da ilustração ${index + 1}` }));
            expect(open).toHaveBeenLastCalledWith(figure.licenseUrl);
        });
        open.mockRestore();
    });
});
