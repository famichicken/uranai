import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { CosmicBackground } from '../../src/components/CosmicBackground';
import { GlassCard } from '../../src/components/GlassCard';
import { RadarChart } from '../../src/components/RadarChart';
import { CategoryCard } from '../../src/components/CategoryCard';
import { CharacterMatch } from '../../src/components/CharacterMatch';
import { SpecialMarkBadge } from '../../src/components/SpecialMarkBadge';
import { useAnalysisStore } from '../../src/stores/analysis-store';
import { useHistoryStore } from '../../src/stores/history-store';
import { getCategoryAverages, getOverallScore } from '../../src/utils/score';

export default function ResultScreen() {
  const router = useRouter();
  const { analysisResult, currentImageUri, hand, clearResult } =
    useAnalysisStore();
  const addReading = useHistoryStore((s) => s.addReading);

  if (!analysisResult) {
    return (
      <CosmicBackground>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>鑑定結果がありません</Text>
          <Pressable onPress={() => router.replace('/')}>
            <Text style={styles.linkText}>ホームに戻る</Text>
          </Pressable>
        </View>
      </CosmicBackground>
    );
  }

  const categoryAverages = getCategoryAverages(analysisResult.categories);
  const overallScore = getOverallScore(analysisResult.categories);
  const detectedMarks = analysisResult.specialMarks.filter((m) => m.detected);

  const handleSaveAndGoHome = () => {
    if (currentImageUri) {
      addReading(currentImageUri, analysisResult, hand);
    }
    clearResult();
    router.replace('/');
  };

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>READING RESULT</Text>
          <Text style={styles.title}>鑑定結果</Text>
        </View>

        <GlassCard glowColor="#a78bfa" style={styles.scoreCard}>
          <Text style={styles.overallLabel}>OVERALL SCORE</Text>
          <Text style={styles.overallScore}>{overallScore}</Text>
        </GlassCard>

        <View style={styles.chartContainer}>
          <RadarChart scores={categoryAverages} size={280} />
        </View>

        <CharacterMatch character={analysisResult.overallCharacter} />

        {detectedMarks.length > 0 && (
          <View style={styles.specialSection}>
            <Text style={styles.sectionTitle}>SPECIAL MARKS</Text>
            {detectedMarks.map((mark) => (
              <SpecialMarkBadge key={mark.name} mark={mark} />
            ))}
          </View>
        )}

        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>CATEGORIES</Text>
          {analysisResult.categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              categoryId={cat.id}
              scores={cat.scores}
              aiComment={cat.aiComment}
            />
          ))}
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.primaryAction} onPress={handleSaveAndGoHome}>
            <Text style={styles.primaryActionText}>保存してホームへ</Text>
          </Pressable>
          <Pressable
            style={styles.secondaryAction}
            onPress={() => {
              clearResult();
              router.replace('/camera');
            }}
          >
            <Text style={styles.secondaryActionText}>もう一度鑑定する</Text>
          </Pressable>
        </View>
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
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 4,
  },
  scoreCard: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
  },
  overallLabel: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 10,
    letterSpacing: 4,
    marginBottom: 4,
  },
  overallScore: {
    color: '#a78bfa',
    fontSize: 48,
    fontWeight: '700',
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  specialSection: {
    marginTop: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  categoriesSection: {
    marginTop: 16,
  },
  actions: {
    marginTop: 24,
    gap: 12,
  },
  primaryAction: {
    backgroundColor: 'rgba(167, 139, 250, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.4)',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryActionText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryAction: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryActionText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
  },
});
