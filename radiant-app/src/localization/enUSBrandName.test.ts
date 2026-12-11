import fs from 'node:fs';
import path from 'node:path';
import { catalogs, copyFor } from './catalog';
import enNative from './native/en-US.json';
import ptNative from './native/pt-BR.json';
import { diagramAltEnUS } from './diagramCopy';
import { creditsMetadataEnUS, localizeCreditAuthorEnUS } from './creditsMetadata';
import { RTG_IMAGE_ALT_EN_US } from '../features/student-checkpoints/batches/rtgImageAlt';
import { RTG_2026_EN_US_OVERLAYS, RTG_2026_EN_US_PRESENTATIONS } from '../features/student-checkpoints/batches/locales/en-US';
import { RTG_FIGURE_CREDITS, RTG_IMAGES } from '../features/student-checkpoints/batches/rtgImages';

/**
 * EUA-A11n: em inglês o nome do app é o parâmetro `appName` do catálogo (D2, decidido em 2026-12-10).
 * Nenhum texto en-US visível escreve "Radiant" à mão; o nome muda num lugar só.
 * URLs ficam de fora: o repositório e as páginas de origem se chamam Radiant, e isso não aparece como nome.
 */
const BRAND = /\bRadiant\b/;
const withoutUrls = (text: string) => text.replace(/https?:\/\/\S+/g, '');

function strings(value: unknown, at: string, out: [string, string][]): [string, string][] {
    if (typeof value === 'string') out.push([at, value]);
    else if (Array.isArray(value)) value.forEach((item, index) => strings(item, `${at}[${index}]`, out));
    else if (value && typeof value === 'object') {
        for (const [key, item] of Object.entries(value)) strings(item, `${at}.${key}`, out);
    }
    return out;
}

const storekitUS = JSON.parse(fs.readFileSync(
    path.resolve(__dirname, '../../modules/radiant-storekit/testing/RadiantUnlimited-US.storekit'), 'utf8'));

const sources: Record<string, unknown> = {
    catalog: { ...catalogs['en-US'], appName: undefined },
    native: enNative,
    diagramAlt: diagramAltEnUS,
    creditsMetadata: creditsMetadataEnUS,
    creditAuthors: [...RTG_IMAGES, ...RTG_FIGURE_CREDITS].map(credit => localizeCreditAuthorEnUS(credit.author)),
    imageAlt: RTG_IMAGE_ALT_EN_US,
    lessons: RTG_2026_EN_US_OVERLAYS,
    presentations: RTG_2026_EN_US_PRESENTATIONS,
    storekitUS: storekitUS.subscriptionGroups.flatMap((group: { subscriptions: { localizations: unknown[] }[] }) =>
        group.subscriptions.flatMap(subscription => subscription.localizations)),
};

test('nenhum texto en-US visível escreve "Radiant" à mão', () => {
    const literal = Object.entries(sources).flatMap(([name, value]) =>
        strings(value, name, []).filter(([, text]) => BRAND.test(withoutUrls(text))).map(([at, text]) => `${at}: ${text}`));
    expect(literal).toEqual([]);
});

test('o nome em inglês é RadTech Daily, e o português segue Radiant', () => {
    expect(catalogs['en-US'].appName).toBe('RadTech Daily');
    expect(catalogs['pt-BR'].appName).toBe('Radiant');
    const en = copyFor('en-US');
    expect(en('subscriptionName', { appName: en('appName') })).toBe('RadTech Daily Unlimited');
    expect(en('homeIntroTitle', { appName: en('appName') })).toBe('Welcome to RadTech Daily');
});

test('o português renderiza o mesmo texto de antes da troca do nome', () => {
    const pt = copyFor('pt-BR');
    const appName = pt('appName');
    expect([
        pt('subscriptionName', { appName }),
        pt('homeIntroTitle', { appName }),
        pt('homeClosureBody', { appName }),
        pt('homeRhythmPlaceholder', { appName }),
    ]).toEqual([
        'Radiant Ilimitado',
        'Bem-vindo ao Radiant',
        'Agora o Radiant se adapta ao seu ritmo. Continue revisando para manter suas chamas acesas.',
        'Use o Radiant por mais alguns dias para calcular seu ritmo.',
    ]);
    expect(ptNative.ios.CFBundleDisplayName).toBe('Radiant');
    expect(ptNative.android.app_name).toBe('Radiant');
});

test('a guarda pega o nome escrito à mão e deixa passar a URL', () => {
    expect(BRAND.test(withoutUrls('Welcome to Radiant'))).toBe(true);
    expect(BRAND.test(withoutUrls('Radiant Unlimited Monthly'))).toBe(true);
    expect(BRAND.test(withoutUrls('See https://github.com/andersonsmelo/Radiant/blob/main/x.md'))).toBe(false);
    expect(BRAND.test(withoutUrls('Welcome to {appName}'))).toBe(false);
});
