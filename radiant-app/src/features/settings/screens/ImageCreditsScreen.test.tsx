import React from 'react';
import { Linking } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { creditsMetadataEnUS, creditsMetadataEs, localizeCreditAuthorEnUS } from '../../../localization/creditsMetadata';
import { AppLocaleContext } from '../../../localization/localization';
import ImageCreditsScreen from './ImageCreditsScreen';
import { RTG_FIGURE_CREDITS, RTG_IMAGES } from '../../student-checkpoints/batches/rtgImages';

jest.mock('expo-router', () => ({ router: { back: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => {
    const { View } = jest.requireActual('react-native');
    return { SafeAreaView: View };
});

// O cadastro junta duas páginas de origem com " e " em três figuras; cada página ganha o seu link.
const sourcePages = (credit: { sourcePage: string }) => credit.sourcePage.split(' e ');
const extraSourceLinks = [...RTG_IMAGES, ...RTG_FIGURE_CREDITS].reduce((sum, credit) => sum + sourcePages(credit).length - 1, 0);

test('every source link opens one valid address, including figures with two source pages', () => {
    const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    render(<ImageCreditsScreen />);
    expect(extraSourceLinks).toBe(3);
    const links = screen.getAllByRole('link');
    links.forEach(link => fireEvent.press(link));
    const opened = open.mock.calls.map(([url]) => url);
    expect(opened).toHaveLength(links.length);
    for (const url of opened) expect(url).toMatch(/^https:\/\/\S+$/);
    for (const credit of RTG_FIGURE_CREDITS) for (const page of sourcePages(credit)) expect(opened).toContain(page);
    const double = RTG_FIGURE_CREDITS.findIndex(credit => sourcePages(credit).length === 2);
    expect(screen.getByRole('link', { name: `Abrir a página de origem da ilustração ${double + 1} (2)` })).toBeTruthy();
    open.mockRestore();
});

test('covers every generated credit in en-US and keeps its source and license', () => {
    const credits = [...RTG_IMAGES, ...RTG_FIGURE_CREDITS];
    expect(Object.keys(creditsMetadataEnUS).sort()).toEqual(credits.map(credit => credit.id).sort());
    render(<AppLocaleContext.Provider value="en-US"><ImageCreditsScreen /></AppLocaleContext.Provider>);
    expect(screen.getByRole('header', { name: 'Image Credits' })).toBeTruthy();
    expect(screen.getAllByRole('link')).toHaveLength(credits.length * 2 + extraSourceLinks);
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
        expect(screen.getAllByRole('link')).toHaveLength(2 * (RTG_IMAGES.length + RTG_FIGURE_CREDITS.length) + extraSourceLinks);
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

test('em espanhol, cada crédito traz a descrição e a modificação traduzidas', () => {
    render(<AppLocaleContext.Provider value="es"><ImageCreditsScreen /></AppLocaleContext.Provider>);
    expect(screen.getByRole('header', { name: 'Créditos de imágenes' })).toBeTruthy();
    expect(screen.getAllByText('Licencia: Dominio público').length).toBeGreaterThan(0);
    for (const { id } of [...RTG_IMAGES, ...RTG_FIGURE_CREDITS]) {
        expect(screen.getAllByText(creditsMetadataEs[id].alt).length).toBeGreaterThan(0);
        expect(screen.getAllByText(`Modificación: ${creditsMetadataEs[id].modification}`).length).toBeGreaterThan(0);
    }
    expect(screen.getByText('Autoría: Georg C. Feuerriegel y Reto Sutter, Skeletal Radiology')).toBeTruthy();
});
