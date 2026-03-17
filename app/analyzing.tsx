// =============================================================================
// TENARAI - Analyzing Animation Screen
// =============================================================================

import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

import CosmicBackground from '../src/components/CosmicBackground';
import GlassCard from '../src/components/GlassCard';
import { useAnalysisStore } from '../src/stores/analysis-store';
import { analyzePalmImage } from '../src/services/claude-api';
import { convertToBase64 } from '../src/utils/image';

const PROGRESS_MESSAGES = [
  '手相を読み取っています...',
  '線を解析中...',
  '運命を紐解いています...',
  '鑑定結果をまとめています...',
];

export default function AnalyzingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const palmImage = useAnalysisStore((s) => s.palmImage);
  const hand = useAnalysisStore((s) => s.hand);
  const setResult = useAnalysisStore((s) => s.setResult);
  const setAnalyzing = useAnalysisStore((s) => s.setAnalyzing);
  const setError = useAnalysisStore((s) => s.setError);

  const [messageIndex, setMessageIndex] = useState(0);
  const [error, setLocalError] = useState<string | null>(null);
  const analysisStarted = useRef(false);

  // Pulsing hand silhouette
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.4);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.4, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
    );
  }, [pulseScale, pulseOpacity]);

  const handAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  // Rotating ring
  const ringRotation = useSharedValue(0);
  useEffect(() => {
    ringRotation.value = withRepeat(
      withTiming(360, { duration: 4000, easing: Easing.linear }),
      -1,
    );
  }, [ringRotation]);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ringRotation.value}deg` }],
  }));

  // Cycle progress messages
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % PROGRESS_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Perform analysis
  useEffect(() => {
    if (analysisStarted.current) return;
    analysisStarted.current = true;

    async function runAnalysis() {
      if (!palmImage) {
        setLocalError('画像が見つかりません。もう一度撮影してください。');
        return;
      }

      setAnalyzing(true);
      setError(null);

      try {
        const base64 = await convertToBase64(palmImage);
        const result = await analyzePalmImage(base64, hand);
        setResult(result);
        setAnalyzing(false);
        router.replace('/result');
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : '鑑定中にエラーが発生しました。';
        setLocalError(message);
        setError(message);
        setAnalyzing(false);
      }
    }

    runAnalysis();
  }, [palmImage, hand, setResult, setAnalyzing, setError, router]);

  const handleRetry = () => {
    setLocalError(null);
    analysisStarted.current = false;
    // Re-trigger by navigating back to camera
    router.replace('/camera');
  };

  return (
    <CosmicBackground>
      <View
        style={[
          styles.container,
          { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 },
        ]}
      >
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorEmoji}>⚠</Text>
            <Text style={styles.errorTitle}>エラーが発生しました</Text>
            <GlassCard style={styles.errorCard}>
              <Text style={styles.errorMessage}>{error}</Text>
            </GlassCard>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryText}>もう一度試す</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.animationContainer}>
            {/* Rotating ring */}
            <Animated.View style={[styles.ring, ringStyle]}>
              <View style={styles.ringDot} />
            </Animated.View>

            {/* Pulsing hand silhouette */}
            <Animated.View style={[styles.handContainer, handAnimStyle]}>
              <Text style={styles.handIcon}>🤚</Text>
            </Animated.View>

            {/* Progress text */}
            <Text style={styles.progressText}>
              {PROGRESS_MESSAGES[messageIndex]}
            </Text>

            {/* Decorative dots */}
            <View style={styles.dotsRow}>
              {PROGRESS_MESSAGES.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    i === messageIndex && styles.dotActive,
                  ]}
                />
              ))}
            </View>
          </View>
        )}
      </View>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  animationContainer: {
    alignItems: 'center',
  },
  ring: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1.5,
    borderColor: 'rgba(167,139,250,0.3)',
    borderTopColor: '#a78bfa',
    justifyContent: 'flex-start',
    alignItems: 'center',
    position: 'absolute',
  },
  ringDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#a78bfa',
    marginTop: -4,
  },
  handContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(167,139,250,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 48,
  },
  handIcon: {
    fontSize: 64,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 16,
    minHeight: 24,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dotActive: {
    backgroundColor: '#a78bfa',
  },
  errorContainer: {
    alignItems: 'center',
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '300',
    color: '#ffffff',
    marginBottom: 16,
  },
  errorCard: {
    marginBottom: 24,
  },
  errorMessage: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: 'rgba(167,139,250,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(167,139,250,0.4)',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
  },
  retryText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#a78bfa',
  },
});
