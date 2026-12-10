import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';
import { CALL_QUESTIONS_SUMMARY } from '@/content/call-prep';
import { useCurrentLocation, type LocationReading } from '@/hooks/use-current-location';
import { describeAccuracy, formatCoordinates } from '@/lib/location-format';

/**
 * "Where you are", in large text, ready to read out. The call handler's first
 * question is usually the location, and people often don't know their exact
 * address, especially outdoors or somewhere unfamiliar.
 */
export function LocationPanel() {
  const { state, requestPermission, refresh } = useCurrentLocation();

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Where you are</Text>

      {state.status === 'checking' && <ActivityIndicator />}

      {state.status === 'needs-permission' && (
        <>
          <Text style={styles.body}>
            Show your address so you can read it out to the call handler.
          </Text>
          <PanelButton label="Show my location" onPress={requestPermission} />
        </>
      )}

      {state.status === 'denied' && (
        <>
          <Text style={styles.body}>
            Location is turned off for StediAid. Look for a street sign, building name or landmark
            instead, or turn location on in Settings.
          </Text>
          <PanelButton label="Open Settings" onPress={() => void Linking.openSettings()} />
        </>
      )}

      {state.status === 'locating' && (
        <View style={styles.row}>
          <ActivityIndicator />
          <Text style={styles.body}>Finding your location…</Text>
        </View>
      )}

      {state.status === 'ready' && <Reading reading={state.reading} onRefresh={refresh} />}

      {state.status === 'error' && (
        <>
          <Text style={styles.body}>
            Couldn&apos;t find your location. Look for a street sign, building name or landmark.
          </Text>
          <PanelButton label="Try again" onPress={refresh} />
        </>
      )}

      <Text style={styles.detail}>{CALL_QUESTIONS_SUMMARY}</Text>
    </View>
  );
}

function Reading({ reading, onRefresh }: { reading: LocationReading; onRefresh: () => void }) {
  const accuracy = describeAccuracy(reading.accuracyMetres);
  const time = new Date(reading.takenAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <>
      <Text style={styles.address} selectable>
        {reading.address ?? 'Address not available'}
      </Text>
      <Text style={styles.detail} selectable>
        Coordinates: {formatCoordinates(reading.latitude, reading.longitude)}
      </Text>
      <Text style={styles.detail}>
        {accuracy ? `${accuracy}. ` : ''}Updated {time}.
      </Text>
      <PanelButton label="Update location" onPress={onRefresh} secondary />
    </>
  );
}

type PanelButtonProps = {
  label: string;
  onPress: () => void;
  secondary?: boolean;
};

function PanelButton({ label, onPress, secondary = false }: PanelButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        secondary && styles.buttonSecondary,
        pressed && styles.buttonPressed,
      ]}>
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  heading: {
    fontSize: FontSize.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  body: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  address: {
    fontSize: FontSize.heading,
    fontWeight: '800',
    color: Colors.text,
  },
  detail: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },
  button: {
    minHeight: MinTouchTarget,
    borderRadius: 12,
    backgroundColor: Colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    minHeight: 48,
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '700',
    color: Colors.background,
  },
  buttonTextSecondary: {
    color: Colors.text,
  },
});
