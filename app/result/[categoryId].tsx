// =============================================================================
// TENARAI - Category Detail Screen
// =============================================================================

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CosmicBackground from '../../src/components/CosmicBackground';
import GlassCard from '../../src/components/GlassCard';
import { useAnalysisStore } from '../../src/stores/analysis-store';
import type { CategoryId, CategoryParam } from '../../src/types/palm';

const CATEGORY_COLORS: Record<CategoryId, string> = {
  health: '#4ade80',
  intellect: '#60a5fa',
  emotion: '#f472b6',
  fate: '#a78bfa',
  popularity: '#fbbf24',
  money: '#fb923c',
  marriage: '#f87171',
};

// --- Score Bar Component ---
function ScoreBar({ param, accentColor }: { param: CategoryParam; accentColor: string }) {
  return (
    <View style={barStyles.container}>
      <View style={barStyles.header}>
        <Text style={barStyles.name}>{param.name}</Text>
        <Text style={[barStyles.value, { color: accentColor }]}>
          {param.value}
        </Text>
      </View>
      <View style={barStyles.track}>
        <View
          style={[
            barStyles.fill,
            {
              width: `${param.value}%`,
              backgroundColor: accentColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const barStyles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  name: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '400',
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
});

// --- Evidence Panel Component ---
function EvidencePanel({ evidence }: { evidence: string }) {
  return (
    <GlassCard style={evidenceStyles.card}>
      <Text style={evidenceStyles.title}>鑑定の根拠</Text>
      <Text style={evidenceStyles.body}>{evidence}</Text>
    </GlassCard>
  );
}

const evidenceStyles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
});

export default function CategoryDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();

  const result = useAnalysisStore((s) => s.result);
  const category = result?.categories.find((c) => c.category === categoryId);

  if (!result || !category) {
    return (
      <CosmicBackground>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>カテゴリが見つかりません</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backLink}>戻る</Text>
          </TouchableOpacity>
        </View>
      </CosmicBackground>
    );
  }

  const accentColor = CATEGORY_COLORS[category.category as CategoryId] ?? '#a78bfa';

  // Determine other categories for navigation
  const otherCategories = result.categories.filter(
    (c) => c.category !== categoryId,
  );

  return (
    <CosmicBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Back navigation */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerBack}>← 鑑定結果</Text>
        </TouchableOpacity>

        {/* Category Header */}
        <View style={styles.categoryHeader}>
          <Text style={styles.categoryEmoji}>{category.emoji}</Text>
          <Text style={[styles.categoryName, { color: accentColor }]}>
            {category.label}
          </Text>
          <View
            style={[styles.scoreBadge, { borderColor: accentColor }]}
          >
            <Text style={[styles.scoreValue, { color: accentColor }]}>
              {category.score}
            </Text>
            <Text style={styles.scoreMax}>/100</Text>
          </View>
        </View>

        {/* Score Bars */}
        <GlassCard style={styles.paramsCard}>
          <Text style={styles.sectionLabel}>パラメーター</Text>
          {category.params.map((param, i) => (
            <ScoreBar key={i} param={param} accentColor={accentColor} />
          ))}
        </GlassCard>

        {/* AI Comment */}
        <GlassCard style={styles.commentCard} glowColor={accentColor}>
          <Text style={styles.sectionLabel}>AI鑑定コメント</Text>
          <Text style={styles.commentBody}>{category.comment}</Text>
        </GlassCard>

        {/* Evidence Panel */}
        <EvidencePanel evidence={category.evidence} />

        {/* Navigate to other categories */}
        <Text style={styles.otherTitle}>他の分野を見る</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.otherScroll}
          contentContainerStyle={styles.otherContent}
        >
          {otherCategories.map((cat) => (
            <TouchableOpacity
              key={cat.category}
              activeOpacity={0.7}
              onPress={() =>
                router.push(`/result/${cat.category}`)
              }
            >
              <GlassCard style={styles.otherCard}>
                <Text style={styles.otherEmoji}>{cat.emoji}</Text>
                <Text style={styles.otherLabel}>{cat.label}</Text>
                <Text
                  style={[
                    styles.otherScore,
                    {
                      color:
                        CATEGORY_COLORS[cat.category as CategoryId] ??
                        '#a78bfa',
                    },
                  ]}
                >
                  {cat.score}
                </Text>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 16,
  },
  backLink: {
    fontSize: 14,
    color: '#a78bfa',
  },
  headerBack: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 16,
  },
  categoryHeader: {
    alignItems: 'center',
    marginBottom: 28,
  },
  categoryEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 28,
    fontWeight: '300',
    marginBottom: 12,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: '200',
  },
  scoreMax: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.4)',
    marginLeft: 2,
  },
  paramsCard: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.4)',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  commentCard: {
    marginBottom: 20,
  },
  commentBody: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 24,
  },
  otherTitle: {
    fontSize: 16,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  otherScroll: {
    marginHorizontal: -20,
  },
  otherContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  otherCard: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    minWidth: 90,
  },
  otherEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  otherLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 4,
  },
  otherScore: {
    fontSize: 20,
    fontWeight: '300',
  },
});
