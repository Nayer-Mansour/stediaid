import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CallButton } from '@/components/call-button';
import { LocationPanel } from '@/components/location-panel';
import { Colors, FontSize, MinTouchTarget, Spacing } from '@/constants/theme';
import { GUIDES } from '@/content/guides';

/**
 * Home screen. Priorities, top to bottom:
 * 1. Calling 999 (the most important action, so it is biggest and first).
 * 2. Where you are, because location is the call handler's first question.
 * 3. Guides to open while on the call.
 * 4. The disclaimer.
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

        <LocationPanel />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>While you're on the call</Text>

          {GUIDES.map((guide) => (
            <Pressable
              key={guide.id}
              onPress={() =>
                router.push({ pathname: '/guides/[guideId]', params: { guideId: guide.id } })
              }
              accessibilityRole="button"
              accessibilityLabel={`Open the ${guide.title} guide`}
              style={({ pressed }) => [styles.guideRow, pressed && styles.guideRowPressed]}>
              <View style={styles.guideText}>
                <Text style={styles.guideTitle}>{guide.title}</Text>
                <Text style={styles.guideHint}>{guide.homeHint}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: Spacing.md,
  },
  guideRowPressed: {
    backgroundColor: Colors.border,
  },
  guideText: {
    flex: 1,
    gap: Spacing.xs,
  },
  chevron: {
    fontSize: FontSize.title,
    fontWeight: '600',
    color: Colors.textSecondary,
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
