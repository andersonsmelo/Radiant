import React, { useRef } from 'react';
import { StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';
import { useCopy } from '../../../localization/localization';
import { DEFAULT_FEEDBACK_PREFERENCES, type FeedbackPreferences } from '../../../ui/feedback/feedbackPreferences';
import { galaxyColors } from '../../../ui/theme';
import { space, typography } from '../../../ui/styles';
import { GroupedList } from '../../../ui/components/GroupedList';
import { isLargeTextScale } from '../../../ui/accessibility/useLargeTextLayout';

type Props = Readonly<{ preferences: FeedbackPreferences | null; onChange: (next: FeedbackPreferences) => void }>;

function Row({ label, hint, value, onValueChange, loading }: Readonly<{ label: string; hint: string; value: boolean; onValueChange: (value: boolean) => void; loading: boolean }>) {
  const { fontScale } = useWindowDimensions();
  return <View style={[styles.row, isLargeTextScale(fontScale) && styles.stacked]}>
    <Text key={`label-${fontScale}`} style={styles.label}>{label}</Text>
    <Switch accessibilityLabel={label} accessibilityHint={hint} value={value} onValueChange={onValueChange} disabled={loading} accessibilityState={{ disabled: loading, busy: loading }}
      trackColor={{ true: galaxyColors.nodeCompletedAccent, false: galaxyColors.surfaceActive }} />
  </View>;
}
export function FeedbackPreferencesCard({ preferences, onChange }: Props) {
  const t = useCopy();
  const latest = useRef(preferences ?? DEFAULT_FEEDBACK_PREFERENCES);
  latest.current = preferences ?? DEFAULT_FEEDBACK_PREFERENCES;
  const change = (patch: Partial<FeedbackPreferences>) => {
    if (preferences === null) return;
    latest.current = { ...latest.current, ...patch };
    onChange(latest.current);
  };
  return <GroupedList header={t('settingsDuringLesson')} footer={t('settingsSoundFooter')}>
    <Row loading={preferences === null} label={t('settingsSounds')} hint={t('settingsSoundsHint')} value={latest.current.sounds} onValueChange={sounds => change({ sounds })} />
    <Row loading={preferences === null} label={t('settingsHaptics')} hint={t('settingsHapticsHint')} value={latest.current.haptics} onValueChange={haptics => change({ haptics })} />
  </GroupedList>;
}
const styles = StyleSheet.create({
  row: { minHeight: 56, paddingVertical: space.s2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.s2 },
  stacked: { flexDirection: 'column', alignItems: 'flex-start' },
  label: { ...typography.bodyRegular, lineHeight: undefined, color: galaxyColors.textPrimary, flexShrink: 1 },
});
