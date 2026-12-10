import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

/**
 * Hands stacked with fingers locked. Unlike the other diagrams this is an
 * image file, cropped from an openly licensed illustration; see the image
 * credits in src/content/cpr.ts.
 */
export function LockedHandsDiagram() {
  return (
    <Image
      source={require('@/assets/images/cpr/locked-hands.jpg')}
      style={styles.image}
      contentFit="contain"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});
