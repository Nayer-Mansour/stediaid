import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getDialNumber, IS_TEST_MODE } from '@/config/emergency';
import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';
import { callEmergency } from '@/lib/call-emergency';

type CallButtonProps = {
  /** "large" for the home screen, "compact" for the top of guide screens. */
  size?: 'large' | 'compact';
};

/**
 * The red "Call 999" button. It is a separate component because several
 * screens show it, and the calling logic should live in exactly one place.
 */
export function CallButton({ size = 'large' }: CallButtonProps) {
  const isLarge = size === 'large';

  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={callEmergency}
        accessibilityRole="button"
        accessibilityLabel="Call 999"
        accessibilityHint="Opens your phone app to call emergency services"
        style={({ pressed }) => [
          styles.button,
          isLarge ? styles.large : styles.compact,
          pressed && styles.pressed,
        ]}>
        <Text style={[styles.label, !isLarge && styles.compactLabel]}>Call 999</Text>
        {isLarge && <Text style={styles.subLabel}>Then put the call on speaker</Text>}
      </Pressable>

      {IS_TEST_MODE && <TestModeBanner />}
    </View>
  );
}

function TestModeBanner() {
  const testNumber = getDialNumber();
  return (
    <Text style={styles.testMode}>
      {testNumber
        ? `TEST MODE: dials ${testNumber}, not 999`
        : 'TEST MODE: no test number set, nothing will be dialled'}
    </Text>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'stretch',
    gap: Spacing.sm,
  },
  button: {
    backgroundColor: Colors.emergency,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  large: {
    minHeight: 160,
    gap: Spacing.xs,
  },
  compact: {
    minHeight: MinTouchTarget,
  },
  pressed: {
    backgroundColor: Colors.emergencyPressed,
  },
  label: {
    color: Colors.onEmergency,
    fontSize: FontSize.callButton,
    fontWeight: '800',
  },
  compactLabel: {
    fontSize: FontSize.heading,
  },
  subLabel: {
    color: Colors.onEmergency,
    fontSize: FontSize.body,
  },
  testMode: {
    backgroundColor: Colors.testModeBackground,
    color: Colors.testModeText,
    fontSize: FontSize.small,
    fontWeight: '700',
    textAlign: 'center',
    padding: Spacing.sm,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
