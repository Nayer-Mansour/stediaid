import { useCallback, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';
import { useMetronome } from '@/hooks/use-metronome';

type CompressionMetronomeProps = {
  beatsPerMinute: number;
};

/**
 * Shows the compression beat three ways at once (a pulsing circle, a click
 * and a vibration), so it still works if the user can't hear or feel one
 * of them, for example while on speakerphone.
 */
export function CompressionMetronome({ beatsPerMinute }: CompressionMetronomeProps) {
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);

  // Each beat sends out one ripple: a ring that grows outwards and fades.
  // It only moves in one direction, so it reads as a single event per beat.
  // (The old pulse jumped bigger and then shrank, which looked like two.)
  // The Animated.Value runs on the native side, so it stays smooth even if
  // JavaScript is busy.
  const [ripple] = useState(() => new Animated.Value(0));
  const pulse = useCallback(() => {
    ripple.stopAnimation();
    ripple.setValue(0);
    Animated.timing(ripple, {
      toValue: 1,
      duration: 450,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [ripple]);

  const { isRunning, start, stop } = useMetronome({
    beatsPerMinute,
    sound,
    vibration,
    onBeat: pulse,
  });

  return (
    <View style={styles.container}>
      <View
        style={styles.beatArea}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants">
        {isRunning && (
          <Animated.View
            style={[
              styles.ripple,
              {
                opacity: ripple.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] }),
                transform: [
                  { scale: ripple.interpolate({ inputRange: [0, 1], outputRange: [1, 1.35] }) },
                ],
              },
            ]}
          />
        )}
        <View style={[styles.circle, isRunning && styles.circleActive]}>
          <Text style={[styles.circleText, isRunning && styles.circleTextActive]}>
            {isRunning ? 'PUSH' : 'Ready'}
          </Text>
        </View>
      </View>

      <Text style={styles.rate}>{beatsPerMinute} pushes a minute</Text>

      <Pressable
        onPress={isRunning ? stop : start}
        accessibilityRole="button"
        accessibilityLabel={isRunning ? 'Stop the compression beat' : 'Start the compression beat'}
        style={({ pressed }) => [
          styles.button,
          isRunning ? styles.stopButton : styles.startButton,
          pressed && styles.buttonPressed,
        ]}>
        <Text style={[styles.buttonText, isRunning && styles.stopButtonText]}>
          {isRunning ? 'Stop beat' : 'Start beat'}
        </Text>
      </Pressable>

      <View style={styles.toggles}>
        <ToggleRow label="Sound" value={sound} onValueChange={setSound} />
        <ToggleRow label="Vibration" value={vibration} onValueChange={setVibration} />
      </View>
    </View>
  );
}

type ToggleRowProps = {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

function ToggleRow({ label, value, onValueChange }: ToggleRowProps) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} accessibilityLabel={label} />
    </View>
  );
}

const CIRCLE_SIZE = 180;

const styles = StyleSheet.create({
  beatArea: {
    width: CIRCLE_SIZE * 1.4,
    height: CIRCLE_SIZE * 1.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ripple: {
    position: 'absolute',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: Colors.emergency,
  },
  container: {
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: Spacing.lg,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 6,
    borderColor: Colors.emergency,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  circleActive: {
    backgroundColor: Colors.emergency,
  },
  circleText: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.emergency,
  },
  circleTextActive: {
    color: Colors.onEmergency,
  },
  rate: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  button: {
    alignSelf: 'stretch',
    minHeight: MinTouchTarget,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButton: {
    backgroundColor: Colors.text,
  },
  stopButton: {
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.text,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: FontSize.heading,
    fontWeight: '700',
    color: Colors.background,
  },
  stopButtonText: {
    color: Colors.text,
  },
  toggles: {
    alignSelf: 'stretch',
    gap: Spacing.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  toggleLabel: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
});
