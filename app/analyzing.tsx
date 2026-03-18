import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { CosmicBackground } from '../src/components/CosmicBackground';
import { useAnalysisStore } from '../src/stores/analysis-store';

const MESSAGES = [
  '手のひらを解析中...',
  '生命線を読み取っています...',
  '頭脳線を分析中...',
  '感情線を解読中...',
  '運命の線を探しています...',
  '特殊な線を確認中...',
  '鑑定結果をまとめています...',
];

export default function AnalyzingScreen() {
  const router = useRouter();
  const { isAnalyzing, analysisResult, error, startAnalysis, clearError } =
    useAnalysisStore();

  const rotation = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const messageIndex = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 4000, easing: Easing.linear }),
      -1,
      false
    );
    scale.value = withRepeat(
      withTiming(1.2, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [rotation, scale]);

  useEffect(() => {
    startAnalysis();
  }, [startAnalysis]);

  useEffect(() => {
    if (analysisResult) {
      router.replace('/result');
    }
  }, [analysisResult, router]);

  useEffect(() => {
    if (error) {
      // Show error for a moment then go back
      const timeout = setTimeout(() => {
        clearError();
        router.back();
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [error, clearError, router]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  const currentMessage =
    MESSAGES[Math.floor((Date.now() / 3000) % MESSAGES.length)];

  return (
    <CosmicBackground>
      <View style={styles.container}>
        <Animated.View style={[styles.orb, orbStyle]}>
          <View style={styles.orbInner} />
          <View style={styles.orbRing} />
        </Animated.View>

        {error ? (
          <>
            <Text style={styles.errorText}>{error}</Text>
            <Text style={styles.errorSub}>前の画面に戻ります...</Text>
          </>
        ) : (
          <>
            <Text style={styles.message}>{currentMessage}</Text>
            <View style={styles.dots}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={styles.dot} />
              ))}
            </View>
          </>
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
  orb: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  orbInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(167, 139, 250, 0.3)',
    shadowColor: '#a78bfa',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  orbRing: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.2)',
  },
  message: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 16,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(167, 139, 250, 0.5)',
  },
  errorText: {
    color: '#f87171',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSub: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
  },
});
