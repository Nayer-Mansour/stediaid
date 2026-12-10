import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Colors } from '@/constants/theme';

/**
 * Root layout: every screen in src/app sits inside this Stack navigator.
 * A stack fits the app: you go from Home into a guide and back again.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ contentStyle: { backgroundColor: Colors.background } }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="guides/cpr" options={{ title: 'CPR' }} />
      </Stack>
    </>
  );
}
