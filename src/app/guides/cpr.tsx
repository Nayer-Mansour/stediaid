import { useKeepAwake } from 'expo-keep-awake';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { CallButton } from '@/components/call-button';
import { CompressionMetronome } from '@/components/compression-metronome';
import { GuideSteps } from '@/components/guide-steps';
import { SourceList } from '@/components/source-list';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { COMPRESSIONS_PER_MINUTE, CPR_SOURCES, CPR_STEPS } from '@/content/cpr';

/**
 * Hands-only CPR guide.
 * Order: call button, then the beat (what the user needs once they've
 * started), then the steps, then sources.
 */
export default function CprGuideScreen() {
  // Stop the screen dimming or locking while this guide is open: the user's
  // hands are busy and they can't tap to wake it.
  useKeepAwake();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <CallButton size="compact" />

      <CompressionMetronome beatsPerMinute={COMPRESSIONS_PER_MINUTE} />

      <Text style={styles.heading}>How to do it</Text>
      <GuideSteps steps={CPR_STEPS} />

      <SourceList sources={CPR_SOURCES} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  heading: {
    fontSize: FontSize.heading,
    fontWeight: '800',
    color: Colors.text,
  },
});
