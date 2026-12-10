import { Linking, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import type { ImageCredit, Source } from '@/content/types';

type SourceListProps = {
  sources: Source[];
  imageCredits?: ImageCredit[];
};

function openLink(url: string) {
  Linking.openURL(url).catch(() => {});
}

/** Lists where a guide's instructions and images come from, as tappable links. */
export function SourceList({ sources, imageCredits = [] }: SourceListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sources</Text>
      {sources.map((source) => (
        <Text
          key={source.url}
          style={styles.link}
          accessibilityRole="link"
          onPress={() => openLink(source.url)}>
          {source.title}
        </Text>
      ))}

      {imageCredits.length > 0 && <Text style={styles.heading}>Image credits</Text>}
      {imageCredits.map((credit) => (
        <Text key={credit.usedFor} style={styles.credit}>
          {credit.usedFor}:{' '}
          {credit.url ? (
            <Text style={styles.link} accessibilityRole="link" onPress={() => openLink(credit.url!)}>
              {credit.origin}
            </Text>
          ) : (
            credit.origin
          )}
          {credit.licence && credit.licenceUrl && (
            <>
              , licensed under{' '}
              <Text
                style={styles.link}
                accessibilityRole="link"
                onPress={() => openLink(credit.licenceUrl!)}>
                {credit.licence}
              </Text>
              .
            </>
          )}
          {credit.changes ? ` ${credit.changes}` : ''}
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
  credit: {
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },
});
