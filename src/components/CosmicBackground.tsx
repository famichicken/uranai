// =============================================================================
// CosmicBackground - Full-screen cosmic gradient with twinkling stars
// =============================================================================

import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

interface StarProps {
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
}

const Star: React.FC<StarProps> = ({ top, left, size, delay, duration }) => {
  const opacity = useSharedValue(0.1);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [delay, duration, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.star,
        {
          top: `${top}%` as unknown as number,
          left: `${left}%` as unknown as number,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        animatedStyle,
      ]}
    />
  );
};

// Pre-generate star positions for consistent layout
const STARS: StarProps[] = Array.from({ length: 18 }, (_, i) => ({
  top: Math.round(((i * 37 + 13) % 97)),
  left: Math.round(((i * 53 + 7) % 97)),
  size: (i % 3) + 1,
  delay: (i * 400) % 3000,
  duration: 1500 + (i % 5) * 500,
}));

interface CosmicBackgroundProps {
  children?: React.ReactNode;
  style?: ViewStyle;
}

const CosmicBackground: React.FC<CosmicBackgroundProps> = ({
  children,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={['#080810', '#0c0c1d', '#1a1040', '#0d1a3a']}
        locations={[0, 0.3, 0.65, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {STARS.map((star, index) => (
          <Star key={index} {...star} />
        ))}
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  star: {
    position: 'absolute',
    backgroundColor: '#ffffff',
  },
});

export default CosmicBackground;
