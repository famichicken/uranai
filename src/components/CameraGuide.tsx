// =============================================================================
// CameraGuide - Camera overlay guide for palm positioning
// =============================================================================

import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GUIDE_SIZE = SCREEN_WIDTH * 0.75;
const BRACKET_LENGTH = 30;
const BRACKET_THICKNESS = 3;

const CameraGuide: React.FC = () => {
  return (
    <View style={styles.container} pointerEvents="none">
      {/* Semi-transparent overlay */}
      <View style={styles.overlay}>
        {/* Top region */}
        <View style={styles.topRegion} />

        {/* Middle row: left mask | guide area | right mask */}
        <View style={styles.middleRow}>
          <View style={styles.sideMask} />
          <View style={styles.guideArea}>
            {/* Corner brackets */}
            <Svg
              width={GUIDE_SIZE}
              height={GUIDE_SIZE}
              style={StyleSheet.absoluteFill}
            >
              {/* Top-left */}
              <Path
                d={`M ${BRACKET_THICKNESS / 2} ${BRACKET_LENGTH} L ${BRACKET_THICKNESS / 2} ${BRACKET_THICKNESS / 2} L ${BRACKET_LENGTH} ${BRACKET_THICKNESS / 2}`}
                stroke="#a78bfa"
                strokeWidth={BRACKET_THICKNESS}
                strokeLinecap="round"
                fill="none"
              />
              {/* Top-right */}
              <Path
                d={`M ${GUIDE_SIZE - BRACKET_LENGTH} ${BRACKET_THICKNESS / 2} L ${GUIDE_SIZE - BRACKET_THICKNESS / 2} ${BRACKET_THICKNESS / 2} L ${GUIDE_SIZE - BRACKET_THICKNESS / 2} ${BRACKET_LENGTH}`}
                stroke="#a78bfa"
                strokeWidth={BRACKET_THICKNESS}
                strokeLinecap="round"
                fill="none"
              />
              {/* Bottom-left */}
              <Path
                d={`M ${BRACKET_THICKNESS / 2} ${GUIDE_SIZE - BRACKET_LENGTH} L ${BRACKET_THICKNESS / 2} ${GUIDE_SIZE - BRACKET_THICKNESS / 2} L ${BRACKET_LENGTH} ${GUIDE_SIZE - BRACKET_THICKNESS / 2}`}
                stroke="#a78bfa"
                strokeWidth={BRACKET_THICKNESS}
                strokeLinecap="round"
                fill="none"
              />
              {/* Bottom-right */}
              <Path
                d={`M ${GUIDE_SIZE - BRACKET_LENGTH} ${GUIDE_SIZE - BRACKET_THICKNESS / 2} L ${GUIDE_SIZE - BRACKET_THICKNESS / 2} ${GUIDE_SIZE - BRACKET_THICKNESS / 2} L ${GUIDE_SIZE - BRACKET_THICKNESS / 2} ${GUIDE_SIZE - BRACKET_LENGTH}`}
                stroke="#a78bfa"
                strokeWidth={BRACKET_THICKNESS}
                strokeLinecap="round"
                fill="none"
              />
            </Svg>

            {/* Hand outline hint */}
            <Svg
              width={GUIDE_SIZE * 0.5}
              height={GUIDE_SIZE * 0.6}
              style={styles.handOutline}
            >
              <Path
                d="M25 90 Q15 60 20 40 Q22 30 28 28 L30 10 Q32 2 36 2 Q40 2 42 10 L43 25 L45 6 Q47 0 51 0 Q55 0 57 6 L56 25 L60 8 Q62 2 66 2 Q70 2 72 8 L68 30 L72 18 Q74 12 78 14 Q82 16 80 22 L74 45 Q82 50 85 60 Q90 75 80 90 Z"
                stroke="rgba(167,139,250,0.25)"
                strokeWidth={1.5}
                fill="none"
              />
            </Svg>
          </View>
          <View style={styles.sideMask} />
        </View>

        {/* Bottom region */}
        <View style={styles.bottomRegion} />
      </View>

      {/* Instruction text */}
      <View style={styles.instructionContainer}>
        <Text style={styles.instruction}>
          手のひらを枠に合わせてください
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topRegion: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  middleRow: {
    flexDirection: 'row',
    height: GUIDE_SIZE,
  },
  sideMask: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  guideArea: {
    width: GUIDE_SIZE,
    height: GUIDE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  handOutline: {
    opacity: 0.8,
  },
  bottomRegion: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  instructionContainer: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  instruction: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
});

export default CameraGuide;
