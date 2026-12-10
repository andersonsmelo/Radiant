import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from 'expo-router';

import { useCopy, useLocale } from '../../../localization/localization';
import { formatCount } from '../../../localization/formats';
import { AuthService } from '../../auth/AuthService';
import type { AuthSession } from '../../auth/types';
import { SyncQueueService } from '../../sync/SyncQueueService';
import { AppConfig } from '../../../config';
import { isApiConfigured } from '../../../lib/api';
import { feedbackColors, galaxyColors } from '../../../ui/theme';
import { semanticColors } from '../../../ui/semantic-colors';
import { radius, space, typography } from '../../../ui/styles';
import { ActionButton, CardRow, CardTitle, GlassCard } from '../../../ui/components/InfoCards';

const D = {
    surfaceAlt: galaxyColors.surfaceActive,
    border: galaxyColors.border,
    text: galaxyColors.textPrimary,
    textSec: galaxyColors.textSecondary,
    textTert: galaxyColors.textTertiary,
    success: semanticColors.galaxy.statusSuccess,
    warning: galaxyColors.xpColor,
    error: galaxyColors.critical,
    primary: galaxyColors.ctaGradientStart,
    inputBg: galaxyColors.surfaceMuted,
};

/**
 * Conta e sincronização — o cartão que saiu da `ProgressScreen` em 2026-10-16,
 * quando a configuração do Perfil ganhou tela própria (FILA 32).
 *
 * Só existe quando o sync remoto está de fato disponível. Em produção
 * (`ENABLE_REMOTE_SYNC=false`, sem API configurada) o cartão inteiro some:
 * renderizar o formulário com os handlers travados pôs sete controles inertes no
 * Perfil do build 1.3.1 (10) — botões que não fazem nada são "App
 * Completeness", e um login visível contradiz "no account, login, or
 * credentials" na resposta à App Review.
 *
 * Os handlers são os mesmos que moravam na `ProgressScreen`. Os espaçamentos
 * passaram aos tokens do design system, que o QA visual exige de arquivo novo.
 */
export function AccountSyncCard() {
    const t = useCopy();
    const locale = useLocale();
    const remoteSyncAvailable = AppConfig.ENABLE_REMOTE_SYNC && isApiConfigured();

    const [authSession, setAuthSession] = useState<AuthSession | null>(null);
    const [syncQueueCount, setSyncQueueCount] = useState(0);
    const [syncRetryingCount, setSyncRetryingCount] = useState(0);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
    const [resetToken, setResetToken] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [syncing, setSyncing] = useState(false);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [statusTone, setStatusTone] = useState<'neutral' | 'success' | 'warning' | 'error'>('neutral');

    useFocusEffect(
        useCallback(() => {
            if (!remoteSyncAvailable) return;
            void (async () => {
                try {
                    const [session, queueSummary] = await Promise.all([
                        AuthService.bootstrap(),
                        SyncQueueService.getSummary(),
                    ]);
                    setAuthSession(session);
                    setSyncQueueCount(queueSummary.pending);
                    setSyncRetryingCount(queueSummary.retrying);
                } catch (error) {
                    console.error('[AccountSyncCard] Failed to load account state:', error);
                }
            })();
        }, [remoteSyncAvailable])
    );

    if (!remoteSyncAvailable) return null;

    const isAuthenticated = Boolean(authSession?.user?.id);

    const setFeedback = (
        message: string,
        tone: 'neutral' | 'success' | 'warning' | 'error' = 'neutral'
    ) => {
        setStatusMessage(message);
        setStatusTone(tone);
    };

    const handleAuthSubmit = async () => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail || !password) {
            setFeedback(t('settingsAccountEmailRequired'), 'warning');
            return;
        }

        try {
            setSubmitting(true);
            setFeedback(authMode === 'login' ? t('settingsAccountLoggingIn') : t('settingsAccountRegistering'));

            const session =
                authMode === 'login'
                    ? await AuthService.login(normalizedEmail, password)
                    : await AuthService.register(normalizedEmail, password);

            setAuthSession(session);
            await SyncQueueService.flush();
            const queueSummary = await SyncQueueService.getSummary();
            setSyncQueueCount(queueSummary.pending);
            setSyncRetryingCount(queueSummary.retrying);
            setPassword('');
            setFeedback(
                authMode === 'login'
                    ? t('settingsAccountLoggedIn')
                    : t('settingsAccountRegistered'),
                'success'
            );
        } catch (error) {
            console.error('[AccountSyncCard] Failed to authenticate:', error);
            setFeedback(locale === 'pt-BR' && error instanceof Error ? error.message : t('settingsAccountAuthFailed'), 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const handlePasswordResetRequest = async () => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail) {
            setFeedback(t('settingsAccountResetEmailRequired'), 'warning');
            return;
        }

        try {
            setSubmitting(true);
            setFeedback(t('settingsAccountRequestingReset'));
            const result = await AuthService.requestPasswordReset(normalizedEmail);
            if (result.resetToken) {
                setResetToken(result.resetToken);
                setFeedback(
                    t('settingsAccountDebugResetToken', { token: result.resetToken }),
                    'success'
                );
            } else {
                setFeedback(
                    t('settingsAccountResetRequested'),
                    'success'
                );
            }
        } catch (error) {
            console.error('[AccountSyncCard] Failed to request password reset:', error);
            setFeedback(
                locale === 'pt-BR' && error instanceof Error ? error.message : t('settingsAccountRequestResetFailed'),
                'error'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handlePasswordResetConfirm = async () => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!normalizedEmail || !resetToken.trim() || !password) {
            setFeedback(t('settingsAccountConfirmResetRequired'), 'warning');
            return;
        }

        try {
            setSubmitting(true);
            setFeedback(t('settingsAccountResetting'));
            await AuthService.confirmPasswordReset(normalizedEmail, resetToken, password);
            setPassword('');
            setResetToken('');
            setAuthMode('login');
            setFeedback(t('settingsAccountResetDone'), 'success');
        } catch (error) {
            console.error('[AccountSyncCard] Failed to confirm password reset:', error);
            setFeedback(
                locale === 'pt-BR' && error instanceof Error ? error.message : t('settingsAccountResetFailed'),
                'error'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleLogout = async () => {
        try {
            setSubmitting(true);
            await AuthService.logout();
            setAuthSession(null);
            setFeedback(t('settingsAccountLoggedOut'), 'success');
        } catch (error) {
            console.error('[AccountSyncCard] Failed to logout:', error);
            setFeedback(t('settingsAccountLogoutFailed'), 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const handleFlushSync = async () => {
        if (!AuthService.hasAuthenticatedSession()) {
            setFeedback(t('settingsAccountSyncAuthRequired'), 'warning');
            return;
        }

        try {
            setSyncing(true);
            setFeedback(t('settingsAccountSyncingQueue'));
            await SyncQueueService.flush();
            const queueSummary = await SyncQueueService.getSummary();
            setSyncQueueCount(queueSummary.pending);
            setSyncRetryingCount(queueSummary.retrying);
            const refreshedSession = await AuthService.hydrateUser();
            setAuthSession(refreshedSession);
            setFeedback(t('settingsAccountSyncDone'), 'success');
        } catch (error) {
            console.error('[AccountSyncCard] Failed to flush sync queue:', error);
            setFeedback(locale === 'pt-BR' && error instanceof Error ? error.message : t('settingsAccountSyncFailed'), 'error');
        } finally {
            setSyncing(false);
        }
    };

    const statusColor =
        statusTone === 'success'
            ? D.success
            : statusTone === 'warning'
              ? D.warning
              : statusTone === 'error'
                ? D.error
                : D.textSec;

    return (
        <GlassCard>
            <CardTitle>{t('settingsAccountTitle')}</CardTitle>
            <CardRow label={t('settingsAccountMode')} value={t('settingsAccountModeRemote')} />
            <CardRow label={t('settingsAccountPending')} value={formatCount(syncQueueCount, locale)} />
            <CardRow label={t('settingsAccountRetrying')} value={formatCount(syncRetryingCount, locale)} />
            <Text style={styles.cardHint}>
                {t('settingsAccountOffline')}
            </Text>

            {isAuthenticated ? (
                <View style={styles.btnGroup}>
                    <View style={styles.authBadge}>
                        <View style={styles.authDot} />
                        <Text style={styles.authBadgeText}>{authSession?.user.email}</Text>
                    </View>
                    <ActionButton onPress={handleFlushSync} disabled={syncing || submitting}>
                        {syncing ? t('settingsAccountSyncingButton') : t('settingsAccountSyncNow')}
                    </ActionButton>
                    <ActionButton onPress={handleLogout} disabled={submitting || syncing} variant="secondary">
                        {t('settingsAccountLogout')}
                    </ActionButton>
                </View>
            ) : (
                <View style={styles.btnGroup}>
                    <View style={styles.authModeRow}>
                        <TouchableOpacity
                            onPress={() => setAuthMode('login')}
                            style={[styles.modeTab, authMode === 'login' && styles.modeTabActive]}
                        >
                            <Text style={[styles.modeTabText, authMode === 'login' && styles.modeTabTextActive]}>
                                {t('settingsAccountLogin')}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setAuthMode('register')}
                            style={[styles.modeTab, authMode === 'register' && styles.modeTabActive]}
                        >
                            <Text style={[styles.modeTabText, authMode === 'register' && styles.modeTabTextActive]}>
                                {t('settingsAccountRegister')}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <TextInput
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="email-address"
                        placeholder={t('settingsAccountEmail')}
                        placeholderTextColor={D.textSec}
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />
                    <TextInput
                        secureTextEntry
                        placeholder={t('settingsAccountPassword')}
                        placeholderTextColor={D.textSec}
                        value={password}
                        onChangeText={setPassword}
                        style={styles.input}
                    />
                    <TextInput
                        autoCapitalize="none"
                        autoCorrect={false}
                        placeholder={t('settingsAccountToken')}
                        placeholderTextColor={D.textSec}
                        value={resetToken}
                        onChangeText={setResetToken}
                        style={styles.input}
                    />
                    <ActionButton onPress={handleAuthSubmit} disabled={submitting || syncing}>
                        {submitting
                            ? authMode === 'login'
                                ? t('settingsAccountLoggingIn')
                                : t('settingsAccountRegistering')
                            : authMode === 'login'
                              ? t('settingsAccountLoginSync')
                              : t('settingsAccountRegisterSync')}
                    </ActionButton>
                    <ActionButton onPress={handlePasswordResetRequest} disabled={submitting || syncing} variant="secondary">
                        {submitting ? t('settingsAccountProcessing') : t('settingsAccountRequestReset')}
                    </ActionButton>
                    <ActionButton
                        onPress={handlePasswordResetConfirm}
                        disabled={submitting || syncing || !resetToken.trim()}
                        variant="ghost"
                    >
                        {t('settingsAccountConfirmReset')}
                    </ActionButton>
                </View>
            )}

            {statusMessage ? (
                <Text style={[styles.statusMessage, { color: statusColor }]}>{statusMessage}</Text>
            ) : null}
        </GlassCard>
    );
}

const styles = StyleSheet.create({
    cardHint: {
        ...typography.micro,
        color: D.textTert,
        lineHeight: 18,
        marginTop: space.s0,
    },
    btnGroup: { gap: space.s2, marginTop: space.s2 },
    authBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.s1,
        backgroundColor: feedbackColors.success.surface,
        borderRadius: radius.rSm,
        paddingHorizontal: space.s2,
        paddingVertical: space.s1,
    },
    authDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: D.success,
    },
    authBadgeText: {
        ...typography.micro,
        color: D.success,
    },
    authModeRow: {
        flexDirection: 'row',
        backgroundColor: D.surfaceAlt,
        borderRadius: radius.rMd,
        borderWidth: 1,
        borderColor: D.border,
        overflow: 'hidden',
    },
    modeTab: {
        flex: 1,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modeTabActive: {
        backgroundColor: D.primary,
    },
    modeTabText: {
        ...typography.caption,
        color: D.textSec,
    },
    modeTabTextActive: {
        color: semanticColors.galaxy.textOnAccent,
    },
    input: {
        height: 48,
        borderRadius: radius.rMd,
        borderWidth: 1,
        borderColor: D.border,
        backgroundColor: D.inputBg,
        color: D.text,
        paddingHorizontal: space.s2,
        ...typography.bodyRegular,
    },
    statusMessage: {
        ...typography.micro,
        marginTop: space.s0,
        lineHeight: 18,
    },
});
