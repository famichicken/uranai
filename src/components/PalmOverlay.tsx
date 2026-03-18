import React from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';

interface PalmOverlayProps {
  imageUri: string;
  highlightColor?: string;
}

export function PalmOverlay({
  imageUri,
  highlightColor = '#a78bfa',
}: PalmOverlayProps) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} resizeMode="contain" />
      <View
        style={[
          styles.overlay,
          { borderColor: highlightColor },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 2,
    borderRadius: 16,
    opacity: 0.3,
  },
});
