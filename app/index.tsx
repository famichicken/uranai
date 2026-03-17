// =============================================================================
// TENARAI - Home Screen
// =============================================================================

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useEffect } from 'react';

import CosmicBackground from '../src/components/CosmicBackground';
import GlassCard from '../src/components/GlassCard';
import { useHistoryStore } from '../src/stores/history-store';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const latestEntry = useHistoryStore((s) => s.entries[0] ?? null);

  // Subtle pulsing animation for CTA
  const pulse = useSharedValue(1);
  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1.04, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <CosmicBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>TENARAI</Text>
          <Text style={styles.subtitle}>テナライ</Text>
          <Text style={styles.tagline}>
            あなたの手のひらに、宇宙の答えがある
          </Text>
        </View>

        {/* Main CTA */}
        <Animated.View style={[styles.ctaWrapper, pulseStyle]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push('/camera')}
          >
            <GlassCard style={styles.ctaCard} glowColor="#a78bfa">
              <Text style={styles.ctaEmoji}>🤚</Text>
              <Text style={styles.ctaText}>手相を鑑定する</Text>
              <Text style={styles.ctaSubtext}>
                カメラで手のひらを撮影して鑑定
              </Text>
            </GlassCard>
          </TouchableOpacity>
        </Animated.View>

        {/* Secondary CTA */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/numerology/input')}
        >
          <GlassCard style={styles.secondaryCard} glowColor="#f472b6">
            <Text style={styles.secondaryEmoji}>🔢</Text>
            <Text style={styles.secondaryText}>数秘術で占う</Text>
            <Text style={styles.secondarySubtext}>
              生年月日と名前から運命の数字を導く
            </Text>
          </GlassCard>
        </TouchableOpacity>

        {/* History Preview */}
        {latestEntry && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>最近の鑑定</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push('/result')}
            >
              <GlassCard style={styles.historyCard}>
                <View style={styles.historyRow}>
                  <Text style={styles.historyHand}>
                    {latestEntry.hand === 'left' ? '左手' : '右手'}
                  </Text>
                  <Text style={styles.historyDate}>
                    {new Date(latestEntry.createdAt).toLocaleDateString('ja-JP')}
                  </Text>
                </View>
                <Text style={styles.historyCharacter}>
                  {latestEntry.result.overallCharacter.name}タイプ
                </Text>
                <Text style={styles.historyViewMore}>結果を見る →</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>
        )}

        {/* Settings Link */}
        <TouchableOpacity
          style={styles.settingsLink}
          onPress={() => router.push('/settings')}
        >
          <Text style={styles.settingsText}>⚙ 設定</Text>
        </TouchableOpacity>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 48,
    fontWeight: '200',
    color: '#ffffff',
    letterSpacing: 16,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 8,
    marginBottom: 24,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
  },
  ctaWrapper: {
    width: '100%',
    marginBottom: 16,
  },
  ctaCard: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  ctaEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  ctaText: {
    fontSize: 22,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 6,
  },
  ctaSubtext: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  secondaryCard: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 32,
  },
  secondaryEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  secondaryText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 4,
  },
  secondarySubtext: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  historySection: {
    width: '100%',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  historyCard: {
    paddingVertical: 16,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  historyHand: {
    fontSize: 14,
    fontWeight: '500',
    color: '#a78bfa',
  },
  historyDate: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  historyCharacter: {
    fontSize: 16,
    fontWeight: '400',
    color: '#ffffff',
    marginBottom: 4,
  },
  historyViewMore: {
    fontSize: 13,
    color: '#f472b6',
    marginTop: 4,
  },
  settingsLink: {
    marginTop: 8,
    paddingVertical: 12,
  },
  settingsText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },
});
