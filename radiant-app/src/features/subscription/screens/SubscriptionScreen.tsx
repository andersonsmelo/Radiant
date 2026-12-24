import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';

import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { AppButton } from '../../../components/ui/AppButton';
import { legalLinksFor } from '../../../config/legal';
import { galaxyColors } from '../../../ui/theme';
import { layout, radius, space, typography } from '../../../ui/styles';
import { CloseIcon } from '../../../ui/components/VerdictIcons';
import { useLargeTextLayout } from '../../../ui/accessibility/useLargeTextLayout';
import { PlanCard } from '../components/PlanCard';
import { copyFor, formatDecorationHeading, formatShortDate, type AppLocale } from '../../../localization/catalog';
import { useLocale } from '../../../localization/localization';
import { subscriptionDecorationLabels } from '../../../localization/subscriptionCopy';
import { MAX_HEARTS } from '../../hearts/HeartsService';
import { conversionService, type ConversionService } from '../../conversion/ConversionService';
import { PlanComparison } from '../../conversion/components/PlanComparison';
import { SubscriptionService, subscriptionService } from '../SubscriptionService';
import type { StoreProduct, SubscriptionOffers, SubscriptionStatus } from '../subscription.types';

type SubscriptionScreenProps = {
    service?: SubscriptionService;
    nowMs?: () => number;
    /** Convites da F8: a comparação e a contagem local do funil, só com a chave ligada. */
    conversion?: Pick<ConversionService, 'enabled' | 'record'>;
};

type Notice =
    | { kind: 'restored' }
    | { kind: 'nothing-to-restore' }
    | { kind: 'cancelled' }
    | { kind: 'failed' }
    | { kind: 'store-unavailable' }
    | { kind: 'manage-failed' }
    | null;

/**
 * Escreve `value` no formato do preço da loja ("$49.99" → "$4.17"): símbolo, lado e separadores vêm de `displayPrice`,
 * que segue a loja da conta, e não o idioma do app. `null` quando o texto não traz exatamente o número `price`.
 */
function inStoreFormat(displayPrice: string, price: number, value: number): string | null {
    const written = displayPrice.match(/\d(?:[\d.,'’\s]*\d)?/)?.[0] ?? '';
    const decimals = [2, 0].find(places => price.toFixed(places).replace('.', '') === written.replace(/\D/g, ''));
    if (decimals === undefined) return null;
    const [whole, cents] = value.toFixed(decimals).split('.');
    const group = written.slice(0, cents ? -3 : undefined).match(/\D/)?.[0] ?? '';
    const grouped = whole.replace(/\B(?=(\d{3})+$)/g, group);
    return displayPrice.replace(written, () => cents ? `${grouped}${written.slice(-3, -2)}${cents}` : grouped);
}

/** O valor vem sempre de `price`; o binário antigo, sem ele, simplesmente não mostra esta linha. */
function monthlyEquivalent(product: StoreProduct, locale: AppLocale): string | null {
    if (product.period !== 'annual' || typeof product.price !== 'number'
        || !Number.isFinite(product.price) || product.price < 0
        || typeof product.currencyCode !== 'string' || !/^[A-Z]{3}$/.test(product.currencyCode)) return null;
    try {
        const price = inStoreFormat(product.displayPrice, product.price, product.price / 12)
            ?? new Intl.NumberFormat(locale, { style: 'currency', currency: product.currencyCode }).format(product.price / 12);
        // O prefixo de moeda padrão do Intl em pt-BR usa um espaço inquebrável.
        return copyFor(locale)('subscriptionEquivalent', { price: locale === 'pt-BR' ? price.replace(/ /g, ' ') : price });
    } catch {
        return null;
    }
}

/**
 * Tela da assinatura "Radiant Ilimitado" (spec §6). Preço e período vêm da
 * porta ou não aparecem; a Apple exige (3.1.2) renovação por extenso,
 * Restaurar compras, termos, privacidade e como cancelar. Rede e dinheiro só
 * existem aqui, na folha de vidas e no cartão de backup — nunca no estudo.
 */
export default function SubscriptionScreen({ service = subscriptionService, nowMs = Date.now, conversion = conversionService }: SubscriptionScreenProps) {
    const [status, setStatus] = useState<SubscriptionStatus | null>(null);
    const [offers, setOffers] = useState<SubscriptionOffers | null>(null);
    const [notice, setNotice] = useState<Notice>(null);
    const [busy, setBusy] = useState(false);
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);
    // Só a carga de ofertas mais recente escreve na tela. A da abertura e a da
    // troca de loja correm juntas, e sem ordem a mais antiga podia chegar por
    // último e trazer a moeda velha de volta (revisão da PR #38).
    const ultimaCargaDeOfertas = useRef(0);
    const comparing = conversion.enabled();
    const largeText = useLargeTextLayout();
    const locale = useLocale();
    const t = copyFor(locale);
    const appName = t('appName');
    const legalLinks = legalLinksFor(locale);
    const lifeCount = new Intl.NumberFormat(locale).format(MAX_HEARTS);

    // Funil local da F8: só conta, nunca envia. Desligada, `record` não escreve.
    useEffect(() => {
        void conversion.record('screen_opened');
    }, [conversion]);

    useEffect(() => {
        let alive = true;
        const carga = ++ultimaCargaDeOfertas.current;
        setStatus(null);
        setOffers(null);
        void Promise.all([service.refresh(nowMs()), service.loadOffers()])
            .then(([nextStatus, nextOffers]) => {
                if (!alive) return;
                setStatus(nextStatus);
                if (carga === ultimaCargaDeOfertas.current) setOffers(nextOffers);
            })
            .catch((cause) => {
                console.error('[SubscriptionScreen] Falha ao carregar a assinatura:', cause);
                if (!alive) return;
                setStatus({ kind: 'none' });
                if (carga === ultimaCargaDeOfertas.current) setOffers({ status: 'store-unavailable' });
            });
        return () => {
            alive = false;
        };
    }, [attempt, nowMs, service]);

    // Ask to Buy aprovado, renovação ou reembolso chegam com a tela aberta, e ela
    // não remonta: sem esta escuta, o pedido aprovado seguia como pendente até
    // fechar e abrir de novo (medido no StoreKit Testing em 2026-09-27).
    useEffect(() => {
        let alive = true;
        const parar = service.watchStoreUpdates(nowMs, (nextStatus) => {
            if (alive) setStatus(nextStatus);
        });
        return () => {
            alive = false;
            parar();
        };
    }, [nowMs, service]);

    // A troca de loja da conta muda a moeda: os preços já na tela ficam errados
    // até serem pedidos de novo (ADR de 2026-09-25, item 4). Só as ofertas são
    // recarregadas; o estado da assinatura não depende da loja.
    useEffect(() => {
        let alive = true;
        const parar = service.watchStorefront(() => {
            const carga = ++ultimaCargaDeOfertas.current;
            void service.loadOffers().then((nextOffers) => {
                if (alive && carga === ultimaCargaDeOfertas.current) setOffers(nextOffers);
            });
        });
        return () => {
            alive = false;
            parar();
        };
    }, [service]);

    const purchase = useCallback(async (product: StoreProduct) => {
        setBusy(true);
        setNotice(null);
        try {
            void conversion.record('purchase_started');
            const result = await service.purchase(product.id, nowMs());
            if (result.kind === 'purchased') void conversion.record('purchase_completed');
            switch (result.kind) {
                case 'purchased':
                    setStatus(result.status);
                    break;
                case 'pending':
                    setStatus({ kind: 'pending', since: new Date(nowMs()).toISOString() });
                    break;
                case 'cancelled':
                    setNotice({ kind: 'cancelled' });
                    break;
                case 'failed':
                    setNotice({ kind: 'failed' });
                    break;
                case 'store-unavailable':
                    setNotice({ kind: 'store-unavailable' });
                    break;
            }
        } finally {
            setBusy(false);
        }
    }, [conversion, nowMs, service]);

    const restore = useCallback(async () => {
        setBusy(true);
        setNotice(null);
        try {
            const result = await service.restore(nowMs());
            if (result.kind === 'restored') {
                setStatus(result.status);
                setNotice({ kind: 'restored' });
            } else {
                setNotice({ kind: result.kind });
            }
        } finally {
            setBusy(false);
        }
    }, [nowMs, service]);

    // Troca de plano e cancelamento acontecem na folha da Apple (ADR de
    // 2026-09-25, "Gerenciar", opção A). Quando ela fecha, o serviço relê a
    // assinatura, e a tela mostra o que mudou lá.
    const manage = useCallback(async () => {
        setBusy(true);
        setNotice(null);
        try {
            const result = await service.manageSubscription(nowMs());
            if (result.kind === 'shown') setStatus(result.status);
            else setNotice({ kind: 'manage-failed' });
        } finally {
            setBusy(false);
        }
    }, [nowMs, service]);

    const close = useCallback(() => {
        router.back();
    }, []);

    // O pedido do Ask to Buy é aviso, não trava: a Apple não avisa a recusa
    // nem a expiração e recomenda permitir nova compra depois de `.pending`
    // (developer.apple.com/forums/thread/685183). Planos e Restaurar seguem à
    // mão; o aviso some sozinho quando o pedido passa de 24 h, no serviço.
    const pendingNote = status?.kind === 'pending' ? (
        <View style={styles.card}>
            <Text style={styles.cardTitle} accessibilityRole="header">{t('subscriptionApprovalTitle')}</Text>
            <Text style={styles.body}>
                {t('subscriptionApprovalBody')}
            </Text>
        </View>
    ) : null;

    const selectedProduct = offers?.status === 'available'
        ? offers.products.find(product => product.id === selectedProductId)
            ?? offers.products.find(product => product.period === 'annual') ?? offers.products[0]
        : undefined;

    const decorationLabels = Object.values(subscriptionDecorationLabels);
    const benefits = (
        <View style={styles.card} testID="subscription-benefits">
            <Text style={styles.cardTitle} accessibilityRole="header">{t('subscriptionBenefits')}</Text>
            <Text style={styles.benefit}>{t('subscriptionUnlimitedLives')}</Text>
            <Text style={styles.benefit}>{formatDecorationHeading(decorationLabels.length, locale)}</Text>
            <View style={styles.decorationList}>
                {decorationLabels.map(key => <Text key={key} style={styles.body}>{t(key)}</Text>)}
            </View>
        </View>
    );

    let body: React.ReactNode;
    if (status === null || offers === null) {
        body = (
            <>
                {/* Decorativo: quem anuncia o carregamento é o botão, para não ler duas vezes. */}
                <View style={styles.card} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                    <View style={styles.skeletonLine} />
                    <View style={[styles.skeletonLine, styles.skeletonShort]} />
                    <View style={styles.skeletonLine} />
                </View>
                <AppButton label={t('subscriptionLoading')} variant="gold" disabled />
            </>
        );
    } else if (status.kind === 'unlimited') {
        const date = formatShortDate(status.expiresAt, locale);
        body = (
            <View style={styles.card}>
                <Text style={styles.cardTitle} accessibilityRole="header">
                    {t(notice?.kind === 'restored' ? 'subscriptionRestored' : 'subscriptionSubscriber')}
                </Text>
                <Text style={styles.body}>
                    {status.willRenew === null
                        ? t('subscriptionActive', { date })
                        : status.willRenew
                            ? t('subscriptionRenewing', { date })
                            : t('subscriptionCancelled', { date, count: lifeCount })}
                </Text>
                <AppButton
                    label={t('subscriptionManage')}
                    variant="secondary"
                    disabled={busy}
                    onPress={() => void manage()}
                    accessibilityHint={t('subscriptionManageHint')}
                />
                {notice?.kind === 'manage-failed' ? (
                    <Text style={styles.notice}>{t('subscriptionManageFailed')}</Text>
                ) : null}
                <Text style={styles.body}>{t('subscriptionCancelInstructions')}</Text>
            </View>
        );
    } else if (offers.status === 'store-unavailable') {
        body = (
            <>
                {pendingNote}
                <View style={styles.card}>
                    <Text style={styles.cardTitle} accessibilityRole="header">{t('subscriptionUnavailableTitle')}</Text>
                    <Text style={styles.body}>
                        {t('subscriptionUnavailableBody')}
                    </Text>
                    <AppButton label={t('subscriptionRetry')} variant="secondary" onPress={() => setAttempt((n) => n + 1)} />
                </View>
                {benefits}
            </>
        );
    } else {
        body = (
            <>
                {pendingNote}
                {status.kind === 'expired' ? (
                    <View style={styles.card}>
                        <Text style={styles.body}>
                            {t('subscriptionExpired', { date: formatShortDate(status.expiredAt, locale), count: lifeCount })}
                        </Text>
                    </View>
                ) : null}

                <View style={styles.introduction}>
                    <Text style={styles.cardTitle}>{t('subscriptionIntro')}</Text>
                    <Text style={styles.body}>
                        {t(comparing ? 'subscriptionFreeWithComparison' : 'subscriptionFree')}
                    </Text>
                </View>
                {benefits}
                {comparing ? <PlanComparison /> : null}

                <View style={[styles.plans, largeText && styles.plansStacked]} accessibilityRole="radiogroup" accessibilityLabel={t('subscriptionChoose')}>
                    {offers.products.map((product) => {
                        const annual = product.period === 'annual';
                        const monthly = monthlyEquivalent(product, locale);
                        return (
                            <View key={product.id} style={largeText ? undefined : styles.planSlot}>
                                <PlanCard
                                    title={t(annual ? 'subscriptionAnnual' : 'subscriptionMonthly')}
                                    price={product.displayPrice}
                                    period={t(annual ? 'subscriptionAnnualPeriod' : 'subscriptionMonthlyPeriod')}
                                    detail={monthly ?? undefined}
                                    selected={selectedProduct?.id === product.id}
                                    tone={annual ? 'gold' : 'neutral'}
                                    disabled={busy}
                                    onPress={() => setSelectedProductId(product.id)}
                                />
                            </View>
                        );
                    })}
                </View>
                {selectedProduct ? (
                    <View style={styles.purchase} testID="subscription-purchase">
                        <AppButton
                            label={t(selectedProduct.period === 'annual' ? 'subscriptionBuyAnnual' : 'subscriptionBuyMonthly')}
                            variant={selectedProduct.period === 'annual' ? 'gold' : 'galaxy'}
                            loading={busy}
                            onPress={() => void purchase(selectedProduct)}
                        />
                        <Text style={styles.legal}>{t('subscriptionRenewalDisclosure')}</Text>
                        <Text style={styles.legal}>{t('subscriptionCancelInstructions')}</Text>
                    </View>
                ) : null}

                {notice?.kind === 'cancelled' ? <Text style={styles.notice}>{t('subscriptionPurchaseCancelled')}</Text> : null}
                {notice?.kind === 'nothing-to-restore' ? (
                    <Text style={styles.notice}>{t('subscriptionNothingToRestore')}</Text>
                ) : null}
                {notice?.kind === 'failed' ? (
                    <Text style={styles.notice}>{t('subscriptionPurchaseFailed')}</Text>
                ) : null}
                {notice?.kind === 'store-unavailable' ? (
                    <Text style={styles.notice}>{t('subscriptionPurchaseUnavailable')}</Text>
                ) : null}

                <View style={styles.card}>
                    <AppButton label={t('subscriptionRestore')} variant="ghost" disabled={busy} onPress={() => void restore()} />
                    <View style={styles.links}>
                        {[
                            { href: legalLinks.terms.href, label: t('subscriptionTerms'), hint: t('subscriptionTermsHint') },
                            { href: legalLinks.privacy.href, label: t('subscriptionPrivacy'), hint: t('subscriptionPrivacyHint') },
                        ].map(({ href, label, hint }) => (
                            <Link key={href} href={href} target="_blank" asChild onPress={async event => {
                                if (process.env.EXPO_OS === 'web') return;
                                event.preventDefault();
                                try {
                                    await openBrowserAsync(href, { presentationStyle: WebBrowserPresentationStyle.AUTOMATIC });
                                } catch {
                                    Alert.alert(t('subscriptionLinkError'), t('subscriptionLinkRetry'));
                                }
                            }}>
                                <Pressable accessibilityRole="link" accessibilityLabel={label} accessibilityHint={hint}>
                                    <Text style={styles.link}>{label}</Text>
                                </Pressable>
                            </Link>
                        ))}
                    </View>
                </View>
            </>
        );
    }

    return (
        <SafeAreaView style={[layout.screen, styles.root, styles.noPadding]}>
            <View style={styles.header}>
                <Text style={styles.title} accessibilityRole="header">{t('subscriptionName', { appName })}</Text>
                <Pressable
                    onPress={close}
                    accessibilityRole="button"
                    accessibilityLabel={t('subscriptionClose')}
                    hitSlop={12}
                    style={styles.close}
                >
                    <CloseIcon color={galaxyColors.textPrimary} />
                </Pressable>
            </View>
            <ScrollView contentContainerStyle={[layout.container, styles.content]} showsVerticalScrollIndicator={false}>
                {body}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        backgroundColor: galaxyColors.background,
    },
    // `layout.screen` traz `padding: s3`; aqui o cabeçalho e a rolagem têm o
    // próprio respiro, então o padding da base é zerado de propósito.
    noPadding: {
        padding: 0,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: space.s3,
        paddingVertical: space.s2,
    },
    title: {
        ...typography.h3,
        color: galaxyColors.textPrimary,
    },
    close: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: galaxyColors.surface,
    },
    // A mesma margem do título: frase, comparação, planos, botão e texto legal.
    content: {
        paddingHorizontal: space.s3,
        gap: space.s2,
        paddingBottom: space.s6,
    },
    card: {
        backgroundColor: galaxyColors.surface,
        borderRadius: radius.rLg,
        borderWidth: 1,
        borderColor: galaxyColors.border,
        padding: space.s3,
        gap: space.s2,
    },
    cardTitle: {
        ...typography.h3,
        color: galaxyColors.textPrimary,
    },
    body: {
        ...typography.bodyRegular,
        color: galaxyColors.textSecondary,
    },
    benefit: {
        ...typography.bodyStrong,
        color: galaxyColors.textPrimary,
    },
    decorationList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: space.s2,
    },
    purchase: {
        gap: space.s2,
    },
    introduction: {
        gap: space.s1,
        paddingVertical: space.s2,
    },
    plans: {
        flexDirection: 'row',
        gap: space.s2,
        paddingVertical: space.s2,
    },
    // Texto ampliado: os cartões empilham, pela mesma regra das outras telas.
    plansStacked: {
        flexDirection: 'column',
    },
    planSlot: {
        flex: 1,
        minWidth: 0,
    },
    notice: {
        ...typography.bodyRegular,
        color: galaxyColors.textPrimary,
        textAlign: 'center',
    },
    legal: {
        ...typography.caption,
        color: galaxyColors.textSecondary,
    },
    links: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: space.s3,
    },
    link: {
        ...typography.bodyStrong,
        color: galaxyColors.navBlue,
    },
    skeletonLine: {
        height: 16,
        borderRadius: radius.rSm,
        backgroundColor: galaxyColors.surfaceActive,
    },
    skeletonShort: {
        width: '60%',
    },
});
