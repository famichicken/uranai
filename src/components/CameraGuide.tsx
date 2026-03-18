import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Svg, { Ellipse, Defs, Mask, Rect } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export function CameraGuide() {
  const guideWidth = SCREEN_WIDTH * 0.75;
  const guideHeight = guideWidth * 1.2;
  const centerX = SCREEN_WIDTH / 2;
  const centerY = SCREEN_HEIGHT / 2 - 40;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT}>
        <Defs>
          <Mask id="mask">
            <Rect width={SCREEN_WIDTH} height={SCREEN_HEIGHT} fill="white" />
            <Ellipse
              cx={centerX}
              cy={centerY}
              rx={guideWidth / 2}
              ry={guideHeight / 2}
              fill="black"
            />
          </Mask>
        </Defs>
        <Rect
          width={SCREEN_WIDTH}
          height={SCREEN_HEIGHT}
          fill="rgba(0, 0, 0, 0.5)"
          mask="url(#mask)"
        />
        <Ellipse
          cx={centerX}
          cy={centerY}
          rx={guideWidth / 2}
          ry={guideHeight / 2}
          fill="none"
          stroke="rgba(167, 139, 250, 0.6)"
          strokeWidth={2}
          strokeDasharray="8 4"
        />
      </Svg>
      <View style={[styles.instruction, { top: centerY + guideHeight / 2 + 20 }]}>
        <Text style={styles.instructionText}>
          手のひらを枠内に収めてください
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  instruction: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  instructionText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
