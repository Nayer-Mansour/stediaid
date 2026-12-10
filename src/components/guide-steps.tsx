import { StyleSheet, Text, View } from 'react-native';

import { DIAGRAMS } from '@/components/diagrams';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import type { GuideStep } from '@/content/types';

/**
 * A numbered list of guide steps. A step with a diagram is shown as a card
 * with the picture first and a short caption underneath.
 */
export function GuideSteps({ steps }: { steps: GuideStep[] }) {
  return (
    <View style={styles.list}>
      {steps.map((step, index) => {
        const Diagram = step.diagram ? DIAGRAMS[step.diagram] : null;
        return (
          <View key={step.instruction} style={styles.card}>
            {Diagram && (
              // The diagram is hidden from screen readers: the caption below
              // already says the same thing in words.
              <View
                style={styles.diagram}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants">
                <Diagram />
              </View>
            )}
            <View style={styles.captionRow}>
              <Text style={styles.number}>{index + 1}</Text>
              <View style={styles.textColumn}>
                <Text style={styles.instruction}>{step.instruction}</Text>
                {step.detail && <Text style={styles.detail}>{step.detail}</Text>}
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  diagram: {
    width: '100%',
    aspectRatio: 240 / 160,
  },
  captionRow: {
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
