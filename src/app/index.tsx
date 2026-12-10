import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CallButton } from '@/components/call-button';
import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';

/**
 * Home screen. Priorities, top to bottom:
 * 1. Calling 999 (the most important action, so it is biggest and first).
 * 2. Guides to open while on the call.
 * 3. The disclaimer.
 */
export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>StediAid</Text>
          <Text style={styles.subtitle}>Call first, then follow the guide.</Text>
        </View>

        <CallButton />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>While you're on the call</Text>

          <Link href="/guides/cpr" asChild>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.guideRow, pressed && styles.guideRowPressed]}>
              <Text style={styles.guideTitle}>CPR</Text>
              <Text style={styles.guideHint}>Unresponsive and not breathing normally</Text>
            </Pressable>
          </Link>
        </View>

        <Text style={styles.disclaimer}>
          StediAid is a prototype, not a medical device. Always follow the instructions of the 999
          call handler.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  header: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  guideRow: {
    minHeight: MinTouchTarget,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.md,
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  guideRowPressed: {
    backgroundColor: Colors.border,
  },
  guideTitle: {
    fontSize: FontSize.heading,
    fontWeight: '700',
    color: Colors.text,
  },
  guideHint: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },
  disclaimer: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
