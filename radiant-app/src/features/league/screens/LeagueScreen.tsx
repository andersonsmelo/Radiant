import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';

import { IconSymbol } from '../../../../components/ui/icon-symbol';
import { copyFor, defaultLocale, type AppLocale } from '../../../localization/catalog';
import { formatCount, formatRank, isSingularCount } from '../../../localization/formats';
import { useLocale } from '../../../localization/localization';
import { AppButton } from '../../../components/ui/AppButton';
import { StarfieldBackground } from '../../../ui/components/StarfieldBackground';
import { space, typography } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';
import { LeagueService, type LeagueBoard } from '../LeagueService';
import { formatTimeLeft } from '../leagueWeek';
import type { LeagueEntry, LeagueScope } from '../league.types';

type Reading = { state: 'loading' } | { state: 'ready'; board: LeagueBoard };

/** Um rótulo só por linha: posição, apelido e XP, e "você" no do aluno (não só a cor). */
export function entryLabel(entry: LeagueEntry, locale: AppLocale = defaultLocale): string {
    const t = copyFor(locale);
    return t('leagueLabelRank', {
        rank: formatRank(entry.rank, locale),
        name: entry.isLocalPlayer ? t('leagueLocalPlayerSpoken') : entry.alias,
        xp: formatCount(entry.xp, locale),
    });
}

function EntryRow({ entry }: { entry: LeagueEntry }) {
    const locale = useLocale();
    const t = copyFor(locale);
    const mine = entry.isLocalPlayer;
    return (
        <View testID={mine ? 'league-row-local' : `league-row-${entry.rank}`} accessible accessibilityLabel={entryLabel(entry, locale)}
            style={[styles.row, mine && styles.rowMine]}>
            <Text style={[styles.rank, mine && styles.strong]}>{formatRank(entry.rank, locale)}</Text>
            <Text style={[styles.alias, mine && styles.strong]} numberOfLines={2}>
                {mine ? t('leagueLocalPlayer', { alias: entry.alias }) : entry.alias}
            </Text>
            <Text style={[styles.xp, mine && styles.strong]}>{t('leagueXp', { xp: formatCount(entry.xp, locale) })}</Text>
        </View>
    );
}

function Message({ title, body, children }: { title: string; body: string; children?: React.ReactNode }) {
    return (
        <View style={styles.message} accessibilityLiveRegion="polite">
            <Text style={styles.messageTitle} accessibilityRole="header">{title}</Text>
            <Text style={styles.detail}>{body}</Text>
            {children}
        </View>
    );
}

/**
 * Liga da semana, na rota `/league` (ADR 2026-11-13). Mostra o que o Game
 * Center devolve e nada além: sem dado real, a tela diz isso. Sem animação,
 * então não há movimento a reduzir.
 */
export default function LeagueScreen() {
    const locale = useLocale();
    const t = copyFor(locale);
    const [scope, setScope] = useState<LeagueScope>('global');
    const [reading, setReading] = useState<Reading>({ state: 'loading' });
    const [signInMissing, setSignInMissing] = useState(false);
    const generation = useRef(0);

    const load = useCallback(() => {
        const own = ++generation.current;
        setReading({ state: 'loading' });
        void LeagueService.loadBoard(scope)
            .catch((): LeagueBoard => ({ kind: 'unavailable', reason: 'unrecoverable' }))
            .then(board => {
                if (generation.current === own) setReading({ state: 'ready', board });
            });
    }, [scope]);

    useFocusEffect(useCallback(() => {
        load();
        const stop = LeagueService.onAuthenticationChanged(load);
        return () => { generation.current++; stop(); };
    }, [load]));

    const signIn = useCallback(async () => {
        const shown = await LeagueService.presentSignIn();
        setSignInMissing(!shown);
    }, []);

    const board = reading.state === 'ready' ? reading.board : null;
    const endsAt = board && (board.kind === 'ready' || board.kind === 'empty') ? board.endsAt : null;
    const timeLeft = formatTimeLeft(endsAt, new Date(), locale);

    let body: React.ReactNode;
    if (!board) {
        body = (
            <View style={styles.message}>
                <ActivityIndicator color={galaxyColors.navBlue} accessibilityRole="progressbar" accessibilityLabel={t('leagueLoadingLabel')} />
                <Text style={styles.detail}>{t('leagueLoading')}</Text>
            </View>
        );
    } else if (board.kind === 'needsSignIn' || (board.kind === 'unavailable' && board.reason === 'not-authenticated')) {
        body = (
            <Message title={t('leagueJoinTitle')}
                body={t('leagueJoinBody')}>
                {board.kind === 'needsSignIn' && !signInMissing
                    ? <AppButton label={t('leagueSignIn')} variant="galaxy" onPress={() => { void signIn(); }}
                        accessibilityLabel={t('leagueSignIn')} />
                    : <>
                        <Text style={styles.detail}>{t('leagueSignInHelp')}</Text>
                        <AppButton label={t('leagueRetry')} variant="galaxy" onPress={load} accessibilityLabel={t('leagueRetry')} />
                    </>}
            </Message>
        );
    } else if (board.kind === 'unavailable' && board.reason === 'friends-unavailable') {
        body = <Message title={t('leagueFriendsUnavailable')}
            body={t('leagueFriendsHelp')} />;
    } else if (board.kind === 'unavailable' && board.reason === 'leaderboard-not-found') {
        body = <Message title={t('leagueNotOpen')} body={t('leagueNotOpenBody')} />;
    } else if (board.kind === 'unavailable') {
        body = (
            <Message title={t('leagueUnavailable')}
                body={t('leagueUnavailableBody')}>
                <AppButton label={t('leagueRetry')} variant="galaxy" onPress={load} accessibilityLabel={t('leagueRetry')} />
            </Message>
        );
    } else if (board.kind === 'offline') {
        body = (
            <Message title={t('leagueOffline')}
                body={t('leagueOfflineBody')}>
                <AppButton label={t('leagueRetry')} variant="galaxy" onPress={load} accessibilityLabel={t('leagueRetry')} />
            </Message>
        );
    } else if (board.kind === 'empty') {
        body = scope === 'friends'
            ? <Message title={t('leagueFriendsEmpty')} body={t('leagueFriendsEmptyBody', { appName: t('appName') })} />
            : <Message title={t('leagueEmpty')} body={t('leagueEmptyBody')} />;
    } else {
        body = (
            <View accessibilityRole="list">
                {board.top.map(entry => <EntryRow key={`top-${entry.rank}-${entry.alias}`} entry={entry} />)}
                {board.neighbors.length > 0 ? <>
                    <Text style={styles.gap} accessibilityLabel={t('leagueOmittedRanks')}>⋯</Text>
                    {board.neighbors.map(entry => <EntryRow key={`near-${entry.rank}-${entry.alias}`} entry={entry} />)}
                </> : null}
                {board.local === null
                    ? <Text style={styles.detail}>{t('leagueNoLocalScore')}</Text>
                    : null}
                <Text style={styles.footnote}>{t(isSingularCount(board.totalPlayers, locale) ? 'leagueParticipantOne' : 'leagueParticipants', { count: formatCount(board.totalPlayers, locale) })}</Text>
            </View>
        );
    }

    const scopes: [LeagueScope, string][] = [['global', t('leagueEveryone')], ['friends', t('leagueFriends')]];

    return (
        <View style={styles.root} testID="league-screen">
            <StarfieldBackground backgroundColor={galaxyColors.background} starCount={120} />
            <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t('heartsBack')} testID="league-back" hitSlop={space.s1}
                        style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
                        <IconSymbol name="chevron.left" size={20} color={galaxyColors.navBlue} />
                        <Text style={styles.backLabel}>{t('heartsBack')}</Text>
                    </Pressable>
                    <Text style={styles.title} accessibilityRole="header" testID="league-title">{t('leagueTitle')}</Text>
                    <Text style={styles.detail}>
                        {timeLeft ? `${timeLeft}. ` : ''}{t('leagueRules')}
                    </Text>
                    <View style={styles.scopes} accessibilityRole="tablist">
                        {scopes.map(([value, label]) => {
                            const selected = scope === value;
                            return (
                                <Pressable key={value} onPress={() => setScope(value)} accessibilityRole="tab"
                                    accessibilityState={{ selected }} accessibilityLabel={label} testID={`league-scope-${value}`}
                                    style={[styles.scope, selected && styles.scopeSelected]}>
                                    <Text style={[styles.scopeLabel, selected && styles.strong]}>{label}</Text>
                                </Pressable>
                            );
                        })}
                    </View>
                </View>
                <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {body}
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: galaxyColors.background },
    safe: { flex: 1 },
    header: { paddingHorizontal: space.s3, paddingTop: space.s1, paddingBottom: space.s3, gap: space.s2 },
    back: { minHeight: 48, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space.s0 },
    pressed: { opacity: 0.7 },
    backLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.navBlue },
    title: { ...typography.h2, lineHeight: undefined, color: galaxyColors.textPrimary },
    detail: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary },
    footnote: { ...typography.caption, lineHeight: undefined, color: galaxyColors.textSecondary, paddingTop: space.s3 },
    scopes: { flexDirection: 'row', gap: space.s2 },
    scope: {
        minHeight: 44, minWidth: 44, justifyContent: 'center', paddingHorizontal: space.s3,
        borderWidth: StyleSheet.hairlineWidth, borderColor: galaxyColors.border, borderRadius: space.s3,
    },
    scopeSelected: { borderColor: galaxyColors.navBlue, borderWidth: 2 },
    scopeLabel: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary },
    scroll: { flex: 1 },
    content: { paddingHorizontal: space.s3, paddingBottom: space.s6 },
    message: { gap: space.s3, paddingVertical: space.s4 },
    messageTitle: { ...typography.bodyStrong, lineHeight: undefined, color: galaxyColors.textPrimary },
    row: {
        minHeight: 44, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space.s2,
        paddingVertical: space.s2, paddingHorizontal: space.s2,
        borderBottomWidth: StyleSheet.hairlineWidth, borderColor: galaxyColors.border,
    },
    rowMine: { borderWidth: 2, borderColor: galaxyColors.navBlue, borderRadius: space.s2 },
    rank: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary, minWidth: 44 },
    alias: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary, flexShrink: 1, flexGrow: 1 },
    xp: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary },
    strong: { fontWeight: '700', color: galaxyColors.textPrimary },
    gap: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textSecondary, textAlign: 'center', paddingVertical: space.s1 },
});
