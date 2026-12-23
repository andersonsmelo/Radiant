import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { catalogs, copyFor, formatDecorationHeading, formatShortDate, resolveLocale } from './catalog';
import { LocalizationProvider, useCopy } from './localization';
import { isSingularCount } from './formats';
import { subscriptionDecorationLabels } from './subscriptionCopy';
import { DECORATIONS } from '../features/decorations/catalog';
import ptNative from './native/pt-BR.json';
import enNative from './native/en-US.json';

const tokens = (message: string) =>
    [...new Set(Array.from(message.matchAll(/\{(\w+)\}/g), match => match[1]))].sort();

function catalogIssues(reference: Record<string, string>, locale: Record<string, string>): string[] {
    const keys = new Set([...Object.keys(reference), ...Object.keys(locale)]);
    return [...keys].filter(key =>
        !reference[key]?.trim() || !locale[key]?.trim()
        || tokens(reference[key]).join(',') !== tokens(locale[key]).join(','));
}

// Padrão em inglês para aparelho sem português nem inglês: decisão do dono em 2026-12-10 (EUA-A11n, ADR de localização).
test.each([
    [['pt-BR'], 'pt-BR'],
    [['en-US'], 'en-US'],
    [['pt-BR', 'en-US'], 'pt-BR'],
    [['en-US', 'pt-BR'], 'en-US'],
    [['es-MX'], 'en-US'],
    [[], 'en-US'],
    [['fr-CA', 'en-GB', 'pt-BR'], 'en-US'],
    [['pt-PT', 'en-US'], 'pt-BR'],
    [['es-MX', 'pt-Latn-BR'], 'pt-BR'],
    [['en'], 'en-US'],
    [['EN_us'], 'en-US'],
    [['fr-CA', 'ja-JP'], 'en-US'],
])('resolve a lista de preferências %j para %s', (tags, expected) => {
    expect(resolveLocale(tags.map(languageTag => ({ languageTag })))).toBe(expected);
});

// As catorze listas de um idioma só medidas na INT-A1 (abertura internacional, seção 1 da evidência).
test.each([
    ['en-GB', 'en-US'], ['en-AU', 'en-US'], ['en-NZ', 'en-US'], ['en-CA', 'en-US'], ['fr-CA', 'en-US'],
    ['en-PH', 'en-US'], ['fil-PH', 'en-US'], ['en-IE', 'en-US'], ['en-ZA', 'en-US'], ['en-IN', 'en-US'],
    ['en-NG', 'en-US'], ['pt-PT', 'pt-BR'], ['pt-AO', 'pt-BR'], ['pt-MZ', 'pt-BR'],
])('aparelho só em %s abre o app em %s', (tag, expected) => {
    expect(resolveLocale([{ languageTag: tag }])).toBe(expected);
});

// O nome em português é estado do módulo, gravado pelo provedor: cada teste começa do Brasil.
afterEach(() => {
    render(<LocalizationProvider locales={[{ languageTag: 'pt-BR' }]}><Text>-</Text></LocalizationProvider>);
});

// INT-A4, decisão do dono em 2026-12-23: só o Brasil fica com "Radiant"; todo outro português
// mostra RadTech Daily (marca RadiAnt na UE). O texto continua o do catálogo pt-BR.
test.each([
    [['pt-BR'], 'Oi, eu sou o Pixel. Vamos conhecer o Radiant.'],
    [['pt'], 'Oi, eu sou o Pixel. Vamos conhecer o Radiant.'],
    [['es-MX', 'pt-Latn-BR'], 'Oi, eu sou o Pixel. Vamos conhecer o Radiant.'],
    [['pt-PT'], 'Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.'],
    [['pt-AO'], 'Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.'],
    [['pt-MZ'], 'Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.'],
    [['fr-FR', 'pt-PT', 'pt-BR'], 'Oi, eu sou o Pixel. Vamos conhecer o RadTech Daily.'],
    [['en-US'], 'Hi, I’m Pixel. Let’s get to know RadTech Daily.'],
])('aparelho em %j vê o nome do app como em: %s', (tags, expected) => {
    function Greeting() {
        const t = useCopy();
        return <Text>{t('welcomeGreeting', { appName: t('appName') })}</Text>;
    }
    render(<LocalizationProvider locales={tags.map(languageTag => ({ languageTag }))}><Greeting /></LocalizationProvider>);
    expect(screen.getByText(expected)).toBeTruthy();
});

test('quem chama copyFor direto, como a assinatura e o backup, diz o mesmo nome que as telas', () => {
    for (const [tag, name] of [['pt-PT', 'RadTech Daily'], ['pt-AO', 'RadTech Daily'], ['pt-BR', 'Radiant']] as const) {
        render(<LocalizationProvider locales={[{ languageTag: tag }]}><Text>-</Text></LocalizationProvider>);
        const t = copyFor('pt-BR');
        expect(t('subscriptionName', { appName: t('appName') })).toBe(`${name} Ilimitado`);
    }
});

test('cada português do app.json tem recurso nativo com o mesmo nome que as telas mostram', () => {
    const { expo } = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../app.json'), 'utf8'));
    const supported = expo.plugins.find((plugin: unknown) => Array.isArray(plugin) && plugin[0] === 'expo-localization')[1].supportedLocales;
    for (const [tag, name] of [['pt-BR', 'Radiant'], ['pt-PT', 'RadTech Daily']] as const) {
        expect(supported).toContain(tag);
        const file = expo.locales[tag];
        expect(file).toBe(`./src/localization/native/${tag}.json`);
        const resources = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../..', file), 'utf8'));
        expect(resources.ios.CFBundleDisplayName).toBe(name);
        expect(resources.android.app_name).toBe(name);
        expect(resources.ios.NSUserNotificationUsageDescription).toBe(`${name} usa notificações para lembrar revisões e metas diárias de estudo.`);
    }
});

test('o idioma do aparelho vale já na primeira renderização e acompanha a atualização da lista', () => {
    function Welcome() {
        return <Text>{useCopy()('welcomeContinue')}</Text>;
    }
    const view = render(<LocalizationProvider locales={[{ languageTag: 'en-US' }]}><Welcome /></LocalizationProvider>);
    expect(screen.getByText('Continue')).toBeTruthy();
    view.rerender(<LocalizationProvider locales={[{ languageTag: 'pt-BR' }]}><Welcome /></LocalizationProvider>);
    expect(screen.getByText('Continuar')).toBeTruthy();
});

test('os catálogos dos dois idiomas têm as mesmas chaves e argumentos nomeados', () => {
    expect(catalogIssues(catalogs['pt-BR'], catalogs['en-US'])).toEqual([]);
    expect(copyFor('en-US')('welcomeGreeting', { appName: 'Example' })).toContain('Example');
});

test('a guarda detecta chave ausente, mensagem vazia e argumento perdido em qualquer idioma', () => {
    const reference = { first: 'Hi {name}', second: 'Continue', third: 'At {date}' };
    const incomplete = { first: 'Hello', third: ' ', extra: 'Exit' };
    expect(catalogIssues(reference, incomplete)).toEqual(['first', 'second', 'third', 'extra']);
    expect(catalogIssues(incomplete, reference)).toEqual(['first', 'third', 'extra', 'second']);
});

test('o nome e o canal configurados são iguais no catálogo e nos recursos nativos', () => {
    for (const [locale, resources] of [['pt-BR', ptNative], ['en-US', enNative]] as const) {
        const t = copyFor(locale);
        expect(resources.ios.CFBundleDisplayName).toBe(t('appName'));
        expect(resources.android.app_name).toBe(t('appName'));
        expect(resources.android.study_reminders_channel_name).toBe(t('studyChannelName'));
    }
});

test('a tela de assinatura lista cada decoração que o catálogo libera para assinantes', () => {
    expect(Object.keys(subscriptionDecorationLabels).sort()).toEqual(
        DECORATIONS.filter(decoration => decoration.rule.kind === 'assinante').map(decoration => decoration.id).sort(),
    );
});

test('formata a mesma data nos dois idiomas e preserva a ordem brasileira', () => {
    const date = new Date(2026, 0, 13, 12).toISOString();
    expect(formatShortDate(date, 'pt-BR')).toBe('13/01/2026');
    expect(formatShortDate(date, 'en-US')).toBe('Jan 13, 2026');
});

// INT-A2 (D4 da INT-A1): "01/05/2027" é 5 de janeiro nos EUA e 1º de maio no Reino Unido, na Austrália e na Índia.
test('em inglês, a data escreve o mês: 5 de janeiro não se lê como 1º de maio', () => {
    const fifthOfJanuary = new Date(2027, 0, 5, 15, 7).toISOString();
    expect(formatShortDate(fifthOfJanuary, 'en-US')).toBe('Jan 5, 2027');
    expect(formatShortDate(fifthOfJanuary, 'pt-BR')).toBe('05/01/2027');
});

test('o plural das decorações funciona no Hermes sem Intl.PluralRules', () => {
    const descriptor = Object.getOwnPropertyDescriptor(Intl, 'PluralRules')!;
    Object.defineProperty(Intl, 'PluralRules', { ...descriptor, value: undefined });
    try {
        expect(formatDecorationHeading(1, 'en-US')).toBe('1 exclusive profile decoration');
        expect(formatDecorationHeading(3, 'en-US')).toBe('3 exclusive profile decorations');
        expect(formatDecorationHeading(1, 'pt-BR')).toBe('1 decoração exclusiva para o perfil');
        expect(formatDecorationHeading(3, 'pt-BR')).toBe('3 decorações exclusivas para o perfil');
    } finally {
        Object.defineProperty(Intl, 'PluralRules', descriptor);
    }
});

test.each([0, 1, 2, 1000])('a reserva de plural mantém contagens inteiras comuns em pt-BR e en-US (%i)', (count) => {
    const descriptor = Object.getOwnPropertyDescriptor(Intl, 'PluralRules')!;
    const expected = count === 1;
    expect(isSingularCount(count, 'pt-BR')).toBe(expected);
    expect(isSingularCount(count, 'en-US')).toBe(expected);
    Object.defineProperty(Intl, 'PluralRules', { ...descriptor, value: undefined });
    try {
        expect(isSingularCount(count, 'pt-BR')).toBe(expected);
        expect(isSingularCount(count, 'en-US')).toBe(expected);
    } finally {
        Object.defineProperty(Intl, 'PluralRules', descriptor);
    }
});

test('módulos fora da árvore React leem o catálogo do idioma ativo, e o português não muda', () => {
    const { activeCopy, resetActiveLocale, setActiveLocale } = require('./activeLocale');
    const { PIXEL_MOMENTS } = require('../features/pixel-mood/pixelPhrases');
    const { encouragementFor } = require('../ui/feedback/encouragement');
    const { LAB_MODELS, labGoalText } = require('../features/parameter-lab/labModels');
    const { DEFAULT_JOURNEY_TRACK_DEFINITION } = require('../data/journey/defaultTrack');
    try {
        expect(PIXEL_MOMENTS['voltou-depois-de-sumir'].phrases[0]).toBe('Olha só quem lembrou que radiologia existe.');
        expect(encouragementFor({ kind: 'retomada' }, 2)).toBe('Boa retomada.');
        expect(LAB_MODELS.shielding.readouts(1)).toEqual([{ label: 'Radiação que passa', value: '50%' }]);
        expect(labGoalText('inverse-square', { atMost: 1.5 })).toBe('até 1,5 m');
        expect(DEFAULT_JOURNEY_TRACK_DEFINITION.title).toBe('Sua trilha');

        setActiveLocale('en-US');
        expect(activeCopy()('reviewSaveFailure')).toBe(catalogs['en-US'].reviewSaveFailure);
        expect(PIXEL_MOMENTS['voltou-depois-de-sumir'].phrases).toHaveLength(5);
        expect(PIXEL_MOMENTS['voltou-depois-de-sumir'].phrases[0]).toBe('Look who remembered radiology exists.');
        expect(encouragementFor({ kind: 'retomada' }, 2)).toBe('Nice recovery.');
        expect(LAB_MODELS.shielding.parameter).toMatchObject({ label: 'Half-value layers', unit: 'layers', unitSingular: 'layer' });
        expect(LAB_MODELS['inverse-square'].readouts(1.5)).toEqual([{ label: 'Relative intensity', value: '44.4%' }]);
        expect(labGoalText('inverse-square', { atMost: 1.5 })).toBe('up to 1.5 m');
        expect(labGoalText('decay', { atLeast: 1, atMost: 3 })).toBe('1 to 3 half-lives');
        expect(DEFAULT_JOURNEY_TRACK_DEFINITION.title).toBe('Your Study Path');
    } finally {
        resetActiveLocale();
    }
});

test('retorno de conjunto marcado, elenco e valor da bancada seguem o idioma ativo', () => {
    const { resetActiveLocale, setActiveLocale } = require('./activeLocale');
    const { feedbackFor } = require('../features/lesson-flow/services/feedbackFor');
    const { CAST, castSpeakerName } = require('../ui/characters/cast/castRegistry');
    const { castAvatarLabel } = require('../ui/characters/cast/CastAvatar');
    const { formatBenchValue } = require('../features/bench/BenchControlRow');
    const { comboLabel } = require('../features/lesson-flow/services/lessonCombo');
    const multiSelect = {
        type: 'multi-select', feedback: { correct: 'ok', incorrect: 'fallback' },
        payload: { options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }], correctOptionIds: ['a', 'b'] },
    };
    try {
        expect(feedbackFor(multiSelect, JSON.stringify(['a', 'c']), false)).toBe('Faltou marcar: B. Marcou a mais: C. fallback');
        expect(castSpeakerName('lia')).toBe('Profa. Lia');
        expect(castAvatarLabel('lia', undefined, 'feliz')).toBe('Profa. Lia, supervisora de estágio, sorrindo');
        expect(formatBenchValue(1.5, 0.5)).toBe('1,5');
        expect(comboLabel(3)).toBe('3 seguidas');

        setActiveLocale('en-US');
        expect(feedbackFor(multiSelect, JSON.stringify(['a', 'c']), false)).toBe('You missed: B. Marked by mistake: C. fallback');
        expect(castSpeakerName('lia')).toBe('Prof. Lia');
        expect(CAST.caio).toMatchObject({ displayName: 'Caio', role: 'imaging professional on shift' });
        expect(castAvatarLabel('lia', undefined, 'feliz')).toBe('Prof. Lia, clinical instructor, smiling');
        expect(formatBenchValue(1.5, 0.5)).toBe('1.5');
        expect(comboLabel(3)).toBe('3 in a row');
    } finally {
        resetActiveLocale();
    }
});
