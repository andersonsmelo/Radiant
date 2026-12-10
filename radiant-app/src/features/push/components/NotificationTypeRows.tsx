import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useCopy } from '../../../localization/localization';
import { AppConfig } from '../../../config';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import { isLargeTextScale } from '../../../ui/accessibility/useLargeTextLayout';
import type { NotificationPreferences, ReminderPreferenceId } from '../personalized/composeReminder';
import { readNotificationPreferences, setNotificationPreference } from '../personalized/notificationPreferences';
import { PushService } from '../services/PushService';

const ROWS = [
  { id: 'sequencia', label: 'pushTopicStreak' },
  { id: 'revisao', label: 'pushTopicReview' },
  { id: 'aula', label: 'pushTopicLesson' },
  { id: 'meta', label: 'pushTopicGoal' },
  { id: 'liga', label: 'leagueTitle' },
 ] as const satisfies readonly { id: ReminderPreferenceId; label: string }[];

/** Do que o lembrete pode falar (F6). O liga-desliga geral continua no `ReminderRow`. */
export function NotificationTypeRows(): React.ReactElement | null {
  const t = useCopy();
  const enabled = AppConfig.ENABLE_PERSONALIZED_NOTIFICATIONS;
  const { fontScale } = useWindowDimensions();
  const [prefs, setPrefs] = useState<NotificationPreferences | null>(null);
  const writes = useRef<Promise<unknown>>(Promise.resolve());

  useFocusEffect(useCallback(() => {
    if (!enabled) return;
    let active = true;
    void writes.current.then(readNotificationPreferences).then(value => { if (active) setPrefs(value); });
    return () => { active = false; };
  }, [enabled]));

  const change = useCallback((id: ReminderPreferenceId, value: boolean) => {
    setPrefs(current => current && { ...current, [id]: value });
    // Em fila: dois toques rápidos não gravam um sobre o outro.
    // O pendente se recalcula na hora: desligar "Sequência" às 18 h não deixa chegar a das 19 h.
    writes.current = writes.current.then(() => setNotificationPreference(id, value))
      .then(next => { setPrefs(next); return PushService.scheduleDailyIfEligible({ reason: 'preferences_changed' }); })
      .catch(() => undefined);
  }, []);

  if (!enabled || prefs === null) return null;
  return <View>
    <Text key={`caption-${fontScale}`} style={styles.caption}>{t('pushTopics')}</Text>
    {ROWS.map(row => <View key={row.id} style={[styles.row, isLargeTextScale(fontScale) && styles.stacked]}>
      <Text key={`${row.id}-${fontScale}`} style={styles.text}>{t(row.label)}</Text>
      <Switch accessibilityLabel={t(row.label)} value={prefs[row.id]} onValueChange={value => change(row.id, value)}
        trackColor={{ true: galaxyColors.nodeCompletedAccent, false: galaxyColors.surfaceActive }} />
    </View>)}
  </View>;
}
const styles = StyleSheet.create({
  caption: { ...typography.caption, lineHeight: undefined, color: galaxyColors.textSecondary, paddingTop: space.s2 },
  row: { minHeight: 56, paddingVertical: space.s2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.s2 },
  stacked: { flexDirection: 'column', alignItems: 'flex-start' },
  text: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary, flexShrink: 1 },
});
