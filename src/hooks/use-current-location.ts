import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';

import { formatAddress } from '@/lib/location-format';

export type LocationReading = {
  latitude: number;
  longitude: number;
  /** How far off the reading might be, in metres, if known. */
  accuracyMetres: number | null;
  /** A readable address, or null if it couldn't be looked up (e.g. offline). */
  address: string | null;
  /** When the reading was taken (milliseconds since 1970). */
  takenAt: number;
};

export type LocationState =
  | { status: 'checking' }
  | { status: 'needs-permission' }
  | { status: 'denied' }
  | { status: 'locating' }
  | { status: 'ready'; reading: LocationReading }
  | { status: 'error' };

/**
 * Gets the phone's location once, on request, and looks up the address.
 *
 * Why not ask for permission straight away: iOS asks once, and a request that
 * appears out of nowhere is easy to refuse. So the user taps a button first,
 * and the reason is clear. If permission was already given, the location is
 * fetched automatically when the screen opens.
 */
export function useCurrentLocation() {
  const [state, setState] = useState<LocationState>({ status: 'checking' });

  const fetchLocation = useCallback(async () => {
    setState({ status: 'locating' });
    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const { latitude, longitude, accuracy } = position.coords;

      // The address lookup needs the internet. If it fails, the coordinates
      // are still useful, so we show those instead of an error.
      let address: string | null = null;
      try {
        const [first] = await Location.reverseGeocodeAsync({ latitude, longitude });
        address = first ? formatAddress(first) : null;
      } catch {
        address = null;
      }

      setState({
        status: 'ready',
        reading: {
          latitude,
          longitude,
          accuracyMetres: accuracy ?? null,
          address,
          takenAt: position.timestamp,
        },
      });
    } catch {
      setState({ status: 'error' });
    }
  }, []);

  const requestPermission = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      await fetchLocation();
    } else {
      setState({ status: 'denied' });
    }
  }, [fetchLocation]);

  // On first open, check (without asking) whether we already have permission.
  useEffect(() => {
    let cancelled = false;
    Location.getForegroundPermissionsAsync()
      .then(({ status, canAskAgain }) => {
        if (cancelled) return;
        if (status === 'granted') {
          void fetchLocation();
        } else {
          setState({ status: canAskAgain ? 'needs-permission' : 'denied' });
        }
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error' });
      });
    return () => {
      cancelled = true;
    };
  }, [fetchLocation]);

  return { state, requestPermission, refresh: fetchLocation };
}
