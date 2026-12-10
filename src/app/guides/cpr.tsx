import { ScrollView, StyleSheet, Text } from 'react-native';

import { CallButton } from '@/components/call-button';
import { Colors, FontSize, Spacing } from '@/constants/theme';

/**
 * Placeholder CPR guide. The real step-by-step guide (animations and a
 * compression metronome) comes in the next milestone, with every instruction
 * taken from Resuscitation Council UK guidance and cited.
 */
export default function CprGuideScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <CallButton size="compact" />
      <Text style={styles.heading}>CPR guide</Text>
      <Text style={styles.body}>
        Coming in the next milestone. Until then, follow the 999 call handler's instructions.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  heading: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.text,
  },
  body: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
});
