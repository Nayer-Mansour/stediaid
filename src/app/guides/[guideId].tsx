import { useKeepAwake } from 'expo-keep-awake';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { CallButton } from '@/components/call-button';
import { CompressionMetronome } from '@/components/compression-metronome';
import { GuideAlerts } from '@/components/guide-alerts';
import { GuideSteps } from '@/components/guide-steps';
import { SourceList } from '@/components/source-list';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { CALL_REMINDER, findGuide } from '@/content/guides';

/**
 * One screen for every guide. The [guideId] in the file name is the part of
 * the URL that says which guide to show, e.g. /guides/cpr.
 *
 * Order: call button, reminder, warnings, the beat (CPR only), steps, sources.
 */
export default function GuideScreen() {
  // Stop the screen dimming or locking while a guide is open: the user's
  // hands are busy and they can't tap to wake it.
  useKeepAwake();

  const { guideId } = useLocalSearchParams<{ guideId: string }>();
  const guide = findGuide(guideId);

  if (!guide) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Stack.Screen options={{ title: 'Guide not found' }} />
        <CallButton size="compact" />
        <Text style={styles.heading}>This guide doesn't exist.</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: guide.title }} />

      <CallButton size="compact" />

      <Text style={styles.reminder}>{CALL_REMINDER}</Text>

      <GuideAlerts alerts={guide.alerts} />

      {guide.compressionsPerMinute !== undefined && (
        <CompressionMetronome beatsPerMinute={guide.compressionsPerMinute} />
      )}

      <Text style={styles.heading}>How to do it</Text>
      <GuideSteps steps={guide.steps} />

      <SourceList sources={guide.sources} imageCredits={guide.imageCredits} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  reminder: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: 12,
    overflow: 'hidden',
  },
  heading: {
    fontSize: FontSize.heading,
    fontWeight: '800',
    color: Colors.text,
  },
});
