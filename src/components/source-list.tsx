import { Linking, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import type { Source } from '@/content/types';

/** Lists where a guide's instructions come from, as tappable links. */
export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sources</Text>
      {sources.map((source) => (
        <Text
          key={source.url}
          style={styles.link}
          accessibilityRole="link"
          onPress={() => {
            Linking.openURL(source.url).catch(() => {});
          }}>
          {source.title}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  heading: {
    fontSize: FontSize.small,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
  },
  link: {
    fontSize: FontSize.small,
    color: Colors.text,
    textDecorationLine: 'underline',
  },
});
