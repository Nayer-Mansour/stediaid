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
        {/* The title is hidden on the home screen, but iOS uses it as the
            label on the back button of the next screen. */}
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Home' }} />
        {/* Each guide sets its own title from its content. */}
        <Stack.Screen name="guides/[guideId]" />
      </Stack>
    </>
  );
}
