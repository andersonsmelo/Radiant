/**
 * Guarda do arquivo de StoreKit Testing (`modules/radiant-storekit/testing/`).
 *
 * O arquivo é local, escrito à mão pelo agente e não sincronizado com o App
 * Store Connect (decidido pelo dono em 2026-09-27). Sem sincronia, nada
 * impede que um ID ou um período divirja do app — e um ID divergente não
 * falha alto: a loja de teste simplesmente não devolve o produto, e o teste
 * no simulador mede uma tela sem planos. Esta guarda amarra o arquivo à fonte
 * única dos produtos no app, `subscriptionProducts.ts`.
 *
 * Lê o JSON, nunca o texto (AGENTS.md, "Quatro lições sobre GUARDAS", regra 3).
 * Preço e nome não são conferidos: o StoreKit Testing não cobra, e o que ele
 * mede é o fluxo.
 */
import fs from 'fs';
import path from 'path';

import { SUBSCRIPTION_PRODUCTS } from './subscriptionProducts';

const ARQUIVO = path.resolve(__dirname, '../../../modules/radiant-storekit/testing/RadiantIlimitado.storekit');

type Assinatura = { productID: string; recurringSubscriptionPeriod: string };
type Configuracao = { subscriptionGroups: { name: string; subscriptions: Assinatura[] }[] };

const PERIODO_DO_APP: Record<string, string> = { P1M: 'monthly', P1Y: 'annual' };

function assinaturas(): Assinatura[] {
    const config = JSON.parse(fs.readFileSync(ARQUIVO, 'utf8')) as Configuracao;
    return config.subscriptionGroups.flatMap((grupo) => grupo.subscriptions);
}

describe('StoreKit Testing — RadiantIlimitado.storekit', () => {
    it('tem um grupo só, como a ADR de produtos fixou', () => {
        const config = JSON.parse(fs.readFileSync(ARQUIVO, 'utf8')) as Configuracao;

        expect(config.subscriptionGroups.map((grupo) => grupo.name)).toEqual(['Radiant Ilimitado']);
    });

    it('declara exatamente os produtos do app, cada um com o período do app', () => {
        const doArquivo = Object.fromEntries(
            assinaturas().map((a) => [a.productID, PERIODO_DO_APP[a.recurringSubscriptionPeriod] ?? a.recurringSubscriptionPeriod]),
        );

        expect(doArquivo).toEqual(SUBSCRIPTION_PRODUCTS);
    });
});

/**
 * EUA-A10p: loja de teste dos EUA, em arquivo à parte para não tocar a brasileira.
 * PREÇO PROVISÓRIO: US$ 4.99 por mês e US$ 39.99 por ano não estão decididos (D6 do
 * plano de lançamento nos EUA). Quando o dono decidir, troque aqui e no arquivo.
 */
describe('StoreKit Testing — RadiantUnlimited-US.storekit', () => {
    const US = path.resolve(__dirname, '../../../modules/radiant-storekit/testing/RadiantUnlimited-US.storekit');
    const us = JSON.parse(fs.readFileSync(US, 'utf8')) as Configuracao & {
        settings: { _storefront: string; _locale: string };
        subscriptionGroups: { subscriptions: (Assinatura & { displayPrice: string; localizations: { locale: string }[] })[] }[];
    };
    const planos = us.subscriptionGroups.flatMap((grupo) => grupo.subscriptions);

    it('é a loja dos EUA em inglês, e a brasileira segue brasileira', () => {
        const br = JSON.parse(fs.readFileSync(ARQUIVO, 'utf8')) as typeof us;

        expect([us.settings._storefront, us.settings._locale]).toEqual(['USA', 'en_US']);
        expect([br.settings._storefront, br.settings._locale]).toEqual(['BRA', 'pt_BR']);
        expect(planos.flatMap((plano) => plano.localizations.map((l) => l.locale))).toEqual(['en_US', 'en_US']);
    });

    it('declara os mesmos produtos e períodos do app, com o preço provisório', () => {
        expect(Object.fromEntries(planos.map((a) => [a.productID, PERIODO_DO_APP[a.recurringSubscriptionPeriod]]))).toEqual(SUBSCRIPTION_PRODUCTS);
        expect(Object.fromEntries(planos.map((a) => [a.recurringSubscriptionPeriod, a.displayPrice]))).toEqual({ P1M: '4.99', P1Y: '39.99' });
    });
});
