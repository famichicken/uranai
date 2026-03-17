// =============================================================================
// TENARAI - Result Summary Screen
// =============================================================================

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Polygon, Circle, Line, Text as SvgText } from 'react-native-svg';

import CosmicBackground from '../../src/components/CosmicBackground';
import GlassCard from '../../src/components/GlassCard';
import { useAnalysisStore } from '../../src/stores/analysis-store';
import type { CategoryScore, CategoryId } from '../../src/types/palm';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const RADAR_SIZE = SCREEN_WIDTH - 80;
const RADAR_CENTER = RADAR_SIZE / 2;
const RADAR_RADIUS = RADAR_SIZE / 2 - 36;

const CATEGORY_COLORS: Record<CategoryId, string> = {
  health: '#4ade80',
  intellect: '#60a5fa',
  emotion: '#f472b6',
  fate: '#a78bfa',
  popularity: '#fbbf24',
  money: '#fb923c',
  marriage: '#f87171',
};

// --- Radar Chart Component ---
function RadarChart({ categories }: { categories: CategoryScore[] }) {
  const count = categories.length;
  if (count === 0) return null;

  const angleStep = (2 * Math.PI) / count;
  const startAngle = -Math.PI / 2; // Start from top

  const getPoint = (index: number, ratio: number) => {
    const angle = startAngle + index * angleStep;
    return {
      x: RADAR_CENTER + RADAR_RADIUS * ratio * Math.cos(angle),
      y: RADAR_CENTER + RADAR_RADIUS * ratio * Math.sin(angle),
    };
  };

  // Score polygon points
  const scorePoints = categories
    .map((cat, i) => {
      const pt = getPoint(i, cat.score / 100);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  // Grid levels
  const gridLevels = [0.25, 0.5, 0.75, 1.0];

  return (
    <Svg width={RADAR_SIZE} height={RADAR_SIZE}>
      {/* Grid polygons */}
      {gridLevels.map((level) => {
        const pts = categories
          .map((_, i) => {
            const pt = getPoint(i, level);
            return `${pt.x},${pt.y}`;
          })
          .join(' ');
        return (
          <Polygon
            key={level}
            points={pts}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={0.5}
          />
        );
      })}

      {/* Axis lines */}
      {categories.map((_, i) => {
        const pt = getPoint(i, 1);
        return (
          <Line
            key={`axis-${i}`}
            x1={RADAR_CENTER}
            y1={RADAR_CENTER}
            x2={pt.x}
            y2={pt.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={0.5}
          />
        );
      })}

      {/* Score polygon */}
      <Polygon
        points={scorePoints}
        fill="rgba(167,139,250,0.2)"
        stroke="#a78bfa"
        strokeWidth={2}
      />

      {/* Score dots */}
      {categories.map((cat, i) => {
        const pt = getPoint(i, cat.score / 100);
        return (
          <Circle
            key={`dot-${i}`}
            cx={pt.x}
            cy={pt.y}
            r={4}
            fill={CATEGORY_COLORS[cat.category]}
          />
        );
      })}

      {/* Labels */}
      {categories.map((cat, i) => {
        const pt = getPoint(i, 1.18);
        return (
          <SvgText
            key={`label-${i}`}
            x={pt.x}
            y={pt.y}
            fill="rgba(255,255,255,0.8)"
            fontSize={11}
            fontWeight="400"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {cat.emoji} {cat.label}
          </SvgText>
        );
      })}
    </Svg>
  );
}

// --- Category Card Component ---
function CategoryCard({
  category,
  onPress,
}: {
  category: CategoryScore;
  onPress: () => void;
}) {
  const color = CATEGORY_COLORS[category.category];
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
      <GlassCard style={cardStyles.card} glowColor={color}>
        <View style={cardStyles.header}>
          <Text style={cardStyles.emoji}>{category.emoji}</Text>
          <Text style={cardStyles.label}>{category.label}</Text>
          <Text style={[cardStyles.score, { color }]}>{category.score}</Text>
        </View>
        <Text style={cardStyles.comment} numberOfLines={2}>
          {category.comment}
        </Text>
        <Text style={cardStyles.viewMore}>詳しく見る →</Text>
      </GlassCard>
    </TouchableOpacity>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    flex: 1,
  },
  score: {
    fontSize: 24,
    fontWeight: '300',
  },
  comment: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
    marginBottom: 6,
  },
  viewMore: {
    fontSize: 12,
    color: '#a78bfa',
    textAlign: 'right',
  },
});

// --- Main Screen ---
export default function ResultScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const result = useAnalysisStore((s) => s.result);

  if (!result) {
    return (
      <CosmicBackground>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>鑑定結果がありません</Text>
          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text style={styles.backLink}>ホームに戻る</Text>
          </TouchableOpacity>
        </View>
      </CosmicBackground>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `TENARAI 手相鑑定結果\n${result.overallCharacter.name}タイプ\n${result.categories.map((c) => `${c.emoji} ${c.label}: ${c.score}`).join('\n')}`,
      });
    } catch {
      // Share cancelled or failed
    }
  };

  return (
    <CosmicBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text style={styles.headerBack}>← ホーム</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>鑑定結果</Text>
        <View style={styles.handBadge}>
          <Text style={styles.handBadgeText}>
            {result.hand === 'left' ? '左手' : '右手'}
          </Text>
        </View>

        {/* Radar Chart */}
        <View style={styles.radarContainer}>
          <RadarChart categories={result.categories} />
        </View>

        {/* Character Match */}
        <GlassCard style={styles.characterCard} glowColor="#f472b6">
          <Text style={styles.characterLabel}>あなたの手相タイプ</Text>
          <Text style={styles.characterName}>
            {result.overallCharacter.name}
          </Text>
          <Text style={styles.characterReason}>
            {result.overallCharacter.reason}
          </Text>
        </GlassCard>

        {/* Special Marks */}
        {result.specialMarks.length > 0 && (
          <View style={styles.marksSection}>
            <Text style={styles.sectionTitle}>特殊紋</Text>
            <GlassCard style={styles.marksCard}>
              {result.specialMarks
                .filter((m) => m.detected)
                .map((mark, i) => (
                  <View
                    key={i}
                    style={[
                      styles.markRow,
                      i > 0 && styles.markRowBorder,
                    ]}
                  >
                    <Text style={styles.markName}>{mark.name}</Text>
                    <Text style={styles.markDescription}>
                      {mark.description}
                    </Text>
                  </View>
                ))}
              {result.specialMarks.filter((m) => m.detected).length === 0 && (
                <Text style={styles.noMarks}>
                  特殊な紋は検出されませんでした
                </Text>
              )}
            </GlassCard>
          </View>
        )}

        {/* Category Cards */}
        <Text style={styles.sectionTitle}>各分野の詳細</Text>
        {result.categories.map((cat) => (
          <CategoryCard
            key={cat.category}
            category={cat}
            onPress={() => router.push(`/result/${cat.category}`)}
          />
        ))}

        {/* Share Button */}
        <TouchableOpacity
          style={styles.shareButton}
          onPress={handleShare}
          activeOpacity={0.7}
        >
          <GlassCard style={styles.shareCard} glowColor="#fb923c">
            <Text style={styles.shareText}>結果をシェアする</Text>
          </GlassCard>
        </TouchableOpacity>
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
  header: {
    marginBottom: 8,
  },
  headerBack: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  handBadge: {
    alignSelf: 'center',
    backgroundColor: 'rgba(167,139,250,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(167,139,250,0.4)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 24,
  },
  handBadgeText: {
    fontSize: 13,
    color: '#a78bfa',
    fontWeight: '500',
  },
  radarContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  characterCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
  },
  characterLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 8,
  },
  characterName: {
    fontSize: 28,
    fontWeight: '300',
    color: '#ffffff',
    marginBottom: 12,
  },
  characterReason: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
  },
  marksSection: {
    marginBottom: 24,
  },
  marksCard: {
    paddingVertical: 8,
  },
  markRow: {
    paddingVertical: 10,
  },
  markRowBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  markName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#fbbf24',
    marginBottom: 4,
  },
  markDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
  },
  noMarks: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    paddingVertical: 8,
  },
  shareButton: {
    marginTop: 12,
  },
  shareCard: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  shareText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fb923c',
  },
});
