import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CosmicBackground } from '../../src/components/CosmicBackground';
import { GlassCard } from '../../src/components/GlassCard';
import { ScoreBar } from '../../src/components/ScoreBar';
import { EvidencePanel } from '../../src/components/EvidencePanel';
import { useAnalysisStore } from '../../src/stores/analysis-store';
import { CATEGORIES, type CategoryId } from '../../src/types/palm';
import { getCategoryAverage, getScoresArray } from '../../src/utils/score';

export default function CategoryDetailScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const router = useRouter();
  const analysisResult = useAnalysisStore((s) => s.analysisResult);

  const meta = CATEGORIES.find((c) => c.id === categoryId);
  const category = analysisResult?.categories.find(
    (c) => c.id === categoryId
  );

  if (!meta || !category) {
    return (
      <CosmicBackground>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>データが見つかりません</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.linkText}>戻る</Text>
          </Pressable>
        </View>
      </CosmicBackground>
    );
  }

  const average = getCategoryAverage(category.scores);
  const scores = getScoresArray(category.scores);

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>← 戻る</Text>
          </Pressable>
        </View>

        <View style={styles.header}>
          <Text style={styles.icon}>{meta.icon}</Text>
          <Text style={[styles.title, { color: meta.color }]}>
            {meta.name}
          </Text>
          <Text style={styles.lineLabel}>{meta.line}</Text>
        </View>

        <GlassCard glowColor={meta.color} style={styles.scoreCard}>
          <Text style={styles.averageLabel}>AVERAGE</Text>
          <Text style={[styles.averageScore, { color: meta.color }]}>
            {average}
          </Text>
        </GlassCard>

        <GlassCard style={styles.detailCard}>
          <Text style={styles.sectionTitle}>PARAMETERS</Text>
          {meta.subParams.map((param, i) => (
            <ScoreBar
              key={param}
              label={param}
              score={scores[i]}
              color={meta.color}
              delay={i * 150}
            />
          ))}
        </GlassCard>

        <GlassCard style={styles.commentCard}>
          <Text style={styles.sectionTitle}>AI COMMENT</Text>
          <Text style={styles.commentText}>{category.aiComment}</Text>
        </GlassCard>

        <EvidencePanel evidence={category.evidence} />
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 16,
    marginBottom: 16,
  },
  linkText: {
    color: '#a78bfa',
    fontSize: 15,
    fontWeight: '600',
  },
  topBar: {
    marginBottom: 16,
  },
  backText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  lineLabel: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 13,
  },
  scoreCard: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 16,
  },
  averageLabel: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 10,
    letterSpacing: 4,
    marginBottom: 4,
  },
  averageScore: {
    fontSize: 48,
    fontWeight: '700',
  },
  detailCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 10,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  commentCard: {
    marginBottom: 16,
  },
  commentText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 15,
    lineHeight: 24,
  },
});
