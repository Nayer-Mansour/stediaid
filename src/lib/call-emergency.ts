import { Alert, Linking } from 'react-native';

import { getDialNumber } from '@/config/emergency';

/**
 * Starts a normal phone call through the phone's own dialler.
 *
 * Why a tel: link: emergency calls must go over the mobile network, and iOS
 * does not let apps place calls themselves. Opening tel:999 hands over to the
 * Phone app, which asks the user to confirm and then makes the call. The call
 * keeps running if the user switches back to StediAid.
 */
export async function callEmergency(): Promise<void> {
  const phoneNumber = getDialNumber();

  if (phoneNumber === null) {
    Alert.alert(
      'Test mode: nothing dialled',
      'Set EXPO_PUBLIC_TEST_DIAL_NUMBER in .env.development.local to a number you own, then restart the dev server.',
    );
    return;
  }

  try {
    await Linking.openURL(`tel:${phoneNumber}`);
  } catch {
    // Fails on devices without a phone (e.g. the iOS simulator or an iPad).
    Alert.alert("Couldn't start the call", 'Please dial 999 directly from your phone.');
  }
}
