import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';
import type { GuideAlert } from '@/content/types';

/** Important warnings at the top of a guide, with an optional button to another guide. */
export function GuideAlerts({ alerts }: { alerts: GuideAlert[] }) {
  if (alerts.length === 0) {
    return null;
  }

  return (
    <View style={styles.list}>
      {alerts.map((alert) => (
        <View key={alert.text} style={styles.alert} accessibilityRole="alert">
          <Text style={styles.text}>{alert.text}</Text>
          {alert.linkTo && (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/guides/[guideId]',
                  params: { guideId: alert.linkTo!.guide },
                })
              }
              accessibilityRole="button"
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
              <Text style={styles.buttonText}>{alert.linkTo.label} ›</Text>
            </Pressable>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.sm,
  },
  alert: {
    borderWidth: 2,
    borderColor: Colors.emergency,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  text: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.text,
  },
  button: {
    minHeight: MinTouchTarget,
    backgroundColor: Colors.emergency,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: Colors.emergencyPressed,
  },
  buttonText: {
    color: Colors.onEmergency,
    fontSize: FontSize.heading,
    fontWeight: '700',
  },
});
