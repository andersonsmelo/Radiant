import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import * as ExpoLocalization from 'expo-localization';
import { AppConfig } from '../config';
import { catalogs, copyFor, formatShortDate, resolveLocale, type AppLocale } from './catalog';
import { creditsMetadataEs, localizeCreditAuthorEs } from './creditsMetadata';
import { diagramAlt, diagramAltEs } from './diagramCopy';
import { formatCount, formatRank } from './formats';
import { LocalizationProvider, useCopy } from './localization';
import esNative from './native/es.json';
import { resetActiveLocale, setActiveLocale } from './activeLocale';
import { formatBenchValue } from '../features/bench/BenchControlRow';
import { LAB_MODELS, labGoalText } from '../features/parameter-lab/labModels';
import { readNotificationLocale } from '../features/push/personalized/scheduleReminder';
import { RTG_IMAGE_ALT_ES } from '../features/student-checkpoints/batches/rtgImageAlt';
import { RTG_FIGURE_CREDITS, RTG_IMAGES } from '../features/student-checkpoints/batches/rtgImages';
import { DIAGRAMS } from '../ui/diagrams/diagramRegistry';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const app = require('../../app.json').expo;
const withSpanish = require('../../plugins/with-spanish');

const list = (tags: readonly string[]) => tags.map(languageTag => ({ languageTag }));
const tokens = (message: string) => [...new Set(Array.from(message.matchAll(/\{(\w+)\}/g), match => match[1]))].sort().join();

function Welcome() {
    return <Text>{useCopy()('welcomeContinue')}|{useCopy()('appStudyTab')}</Text>;
}
const openWith = (tags: readonly string[]) => render(<LocalizationProvider locales={list(tags)}><Welcome /></LocalizationProvider>);

afterEach(() => {
    jest.restoreAllMocks();
    resetActiveLocale();
});

// O que cada lista devolvia antes de existir espanhol no app.
const BEFORE: [string[], AppLocale][] = [
    [['es'], 'en-US'], [['es-MX'], 'en-US'], [['es-ES'], 'en-US'], [['es-419'], 'en-US'], [['ES_ar'], 'en-US'],
    [['es-MX', 'pt-BR'], 'pt-BR'], [['es-MX', 'en-GB', 'pt-BR'], 'en-US'], [['es-ES', 'ca-ES'], 'en-US'],
];

describe('ENABLE_SPANISH desligada (o padrão)', () => {
    test('a chave nasce desligada', () => expect(AppConfig.ENABLE_SPANISH).toBe(false));

    test.each(BEFORE)('aparelho em %j resolve para %s, como antes', (tags, expected) => {
        expect(resolveLocale(list(tags), AppConfig.ENABLE_SPANISH)).toBe(expected);
        expect(resolveLocale(list(tags))).toBe(expected);
    });

    test('a tela e o lembrete de um aparelho em espanhol seguem em inglês', () => {
        openWith(['es-MX']);
        expect(screen.getByText('Continue|Study')).toBeTruthy();
        jest.spyOn(ExpoLocalization, 'getLocales').mockReturnValue(list(['es-MX']) as ReturnType<typeof ExpoLocalization.getLocales>);
        expect(readNotificationLocale()).toBe('en-US');
    });

    test('a build não ganha recurso nativo em espanhol', () => {
        const config = { name: 'x', locales: app.locales, ios: { infoPlist: { CFBundleLocalizations: ['pt-BR'] } } };
        expect(withSpanish(config)).toBe(config);
        expect(app.locales.es).toBeUndefined();
        expect(app.plugins).toContain('./plugins/with-spanish');
    });
});

describe('ENABLE_SPANISH ligada', () => {
    beforeEach(() => { jest.replaceProperty(AppConfig, 'ENABLE_SPANISH', true); });

    test.each<[string[], AppLocale]>([
        [['es'], 'es'], [['es-MX'], 'es'], [['es-419'], 'es'], [['ES_ar'], 'es'], [['es-MX', 'en-US'], 'es'], [['es-MX', 'pt-BR'], 'es'],
        [['pt-BR', 'es-MX'], 'pt-BR'], [['en-US', 'es-MX'], 'en-US'], [['fr-FR', 'es-ES'], 'es'], [['ca-ES'], 'en-US'], [[], 'en-US'],
    ])('aparelho em %j resolve para %s', (tags, expected) => {
        expect(resolveLocale(list(tags), AppConfig.ENABLE_SPANISH)).toBe(expected);
    });

    test('a tela e o lembrete usam o espanhol', () => {
        openWith(['es-MX']);
        expect(screen.getByText('Continuar|Estudiar')).toBeTruthy();
        jest.spyOn(ExpoLocalization, 'getLocales').mockReturnValue(list(['es-MX']) as ReturnType<typeof ExpoLocalization.getLocales>);
        expect(readNotificationLocale()).toBe('es');
    });
});

test('a mesma variável liga os recursos nativos, sem perder os que já existiam', () => {
    const before = process.env.EXPO_PUBLIC_ENABLE_SPANISH;
    process.env.EXPO_PUBLIC_ENABLE_SPANISH = ' TRUE ';
    try {
        const result = withSpanish({ locales: app.locales, ios: { infoPlist: { CFBundleLocalizations: ['pt-BR', 'en-US'], other: 1 } } });
        expect(result.locales).toEqual({ ...app.locales, es: './src/localization/native/es.json' });
        expect(result.ios.infoPlist).toEqual({ CFBundleLocalizations: ['pt-BR', 'en-US', 'es'], other: 1 });
    } finally {
        if (before === undefined) delete process.env.EXPO_PUBLIC_ENABLE_SPANISH;
        else process.env.EXPO_PUBLIC_ENABLE_SPANISH = before;
    }
});

/** Todo texto em espanhol que o aluno lê fora das aulas, com o lugar de onde vem. */
const texts: [string, string][] = [
    ...Object.entries(catalogs.es).filter(([key]) => key !== 'appName'),
    ...Object.entries(diagramAltEs),
    ...Object.entries(RTG_IMAGE_ALT_ES),
    ...Object.entries(creditsMetadataEs).flatMap(([id, entry]): [string, string][] => [[`${id}.alt`, entry.alt], [`${id}.modification`, entry.modification]]),
];
const failing = (pattern: RegExp) => texts.filter(([, text]) => pattern.test(text)).map(([at, text]) => `${at}: ${text}`);

test('o catálogo em espanhol tem as mesmas chaves e os mesmos argumentos do português', () => {
    const pt: Record<string, string> = catalogs['pt-BR'];
    const es: Record<string, string> = catalogs.es;
    expect(Object.keys(es).sort()).toEqual(Object.keys(pt).sort());
    expect(Object.keys(pt).filter(key => !es[key].trim() || tokens(es[key]) !== tokens(pt[key]))).toEqual([]);
});

test('figuras, imagens e créditos têm texto em espanhol, sem falta nem sobra', () => {
    expect(Object.keys(diagramAltEs).sort()).toEqual(Object.keys(DIAGRAMS).sort());
    expect(Object.keys(RTG_IMAGE_ALT_ES).sort()).toEqual(RTG_IMAGES.map(image => image.id).sort());
    expect(Object.keys(creditsMetadataEs).sort()).toEqual([...RTG_IMAGES, ...RTG_FIGURE_CREDITS].map(credit => credit.id).sort());
    expect(texts.filter(([, text]) => !text.trim())).toEqual([]);
    expect(diagramAlt(DIAGRAMS['tubo-raios-x'], 'es')).toBe(diagramAltEs['tubo-raios-x']);
});

test('nenhum texto em espanhol tem palavra portuguesa, ênfase em maiúsculas ou travessão com espaço', () => {
    expect(failing(/[ãõçêâôà]|(?<!\p{L})(?:não|você|uma|com|em|lição|aula|trilha|seu|sua|ou)(?!\p{L})/iu)).toEqual([]);
    expect(texts.filter(([, text]) => (text.match(/\p{L}/gu) ?? []).length >= 4 && text === text.toUpperCase())).toEqual([]);
    expect(failing(/ [—–] /)).toEqual([]);
});

test('pergunta e exclamação abrem e fecham, e a porcentagem leva espaço', () => {
    const count = (text: string, sign: string) => text.split(sign).length;
    expect(texts.filter(([, text]) => count(text, '¿') !== count(text, '?') || count(text, '¡') !== count(text, '!'))).toEqual([]);
    expect(failing(/[\d}]%/)).toEqual([]);
});

// Guia de espanhol, § 2.2, 1.1 e 7.8, e a decisão do controlador por "Vidas".
test('nenhum texto em espanhol usa regionalismo, título de um país ou outro nome para as vidas', () => {
    expect(failing(/(?<!\p{L})(?:vos|vosotros|ordenador|computadora|mandil|celular|móvil|coger|chequear|checar|plática|laudo|reporte|frijol|tecnólog[oa]|corazones|usted|haga|toque)(?!\p{L})/iu)).toEqual([]);
});

// O nome em espanhol não foi decidido: só a chave `appName` o diz, com o valor do inglês.
test('o nome do app vem só da chave, igual ao do inglês, no catálogo e nos recursos nativos', () => {
    expect(failing(/Radiant|RadTech/i)).toEqual([]);
    const t = copyFor('es');
    expect(t('appName')).toBe(copyFor('en-US')('appName'));
    expect(esNative.ios.CFBundleDisplayName).toBe(t('appName'));
    expect(esNative.ios.NSUserNotificationUsageDescription.startsWith(`${t('appName')} usa `)).toBe(true);
    expect(esNative.android).toEqual({ app_name: t('appName'), study_reminders_channel_name: t('studyChannelName') });
});

test('data, posição, milhar e decimal seguem o guia', () => {
    expect(formatShortDate(new Date(2027, 0, 5, 15, 7).toISOString(), 'es')).toBe('5 ene 2027');
    expect([1, 2, 3, 11, 13, 21, 30, 113].map(rank => formatRank(rank, 'es'))).toEqual(['1.er', '2.º', '3.er', '11.º', '13.º', '21.er', '30.º', '113.º']);
    expect([0, 1540, 10_000, 1_234_567].map(count => formatCount(count, 'es'))).toEqual(['0', '1540', '10\u00a0000', '1\u00a0234\u00a0567']);
    setActiveLocale('es');
    expect(formatBenchValue(1.5, 0.5)).toBe('1,5');
    expect(LAB_MODELS['inverse-square'].readouts(1.5)).toEqual([{ label: 'Intensidad relativa', value: '44,4\u00a0%' }]);
    expect(labGoalText('inverse-square', { atMost: 1.5 })).toBe('hasta 1,5 m');
});

test('a nota de autoria perde o português e mantém nomes', () => {
    const authors = [...RTG_IMAGES, ...RTG_FIGURE_CREDITS].map(credit => localizeCreditAuthorEs(credit.author));
    expect(authors.filter(author => /próprio|pedido pelo|edição|[\p{L}\d] e \p{Lu}/u.test(author))).toEqual([]);
    expect(authors).toContain('Georg C. Feuerriegel y Reto Sutter, Skeletal Radiology');
});
