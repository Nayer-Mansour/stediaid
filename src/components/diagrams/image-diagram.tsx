import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';

/**
 * Turns an image file into a diagram component, so image-based diagrams plug
 * into the same DIAGRAMS map as anything else. Each guide card gives the
 * diagram a 3:2 box; contentFit="contain" keeps the whole image visible.
 */
export function createImageDiagram(source: ImageSource | number) {
  function ImageDiagram() {
    return <Image source={source} style={styles.image} contentFit="contain" />;
  }
  return ImageDiagram;
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
});
