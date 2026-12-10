import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import type { GuideStep } from '@/content/types';

/** A numbered list of guide steps. Reused by every guide screen. */
export function GuideSteps({ steps }: { steps: GuideStep[] }) {
  return (
    <View style={styles.list}>
      {steps.map((step, index) => (
        <View key={step.instruction} style={styles.step}>
          <Text style={styles.number}>{index + 1}</Text>
          <View style={styles.textColumn}>
            <Text style={styles.instruction}>{step.instruction}</Text>
            {step.detail && <Text style={styles.detail}>{step.detail}</Text>}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.md,
  },
  step: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  number: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.text,
    color: Colors.background,
    fontSize: FontSize.body,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 36,
    overflow: 'hidden',
  },
  textColumn: {
    flex: 1,
    gap: Spacing.xs,
  },
  instruction: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
  },
  detail: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },
});
