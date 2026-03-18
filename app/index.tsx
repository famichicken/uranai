import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { CosmicBackground } from '../src/components/CosmicBackground';
import { GlassCard } from '../src/components/GlassCard';
import { useHistoryStore } from '../src/stores/history-store';
import { getCategoryAverage } from '../src/utils/score';

export default function HomeScreen() {
  const router = useRouter();
  const recentReadings = useHistoryStore((s) => s.getRecentReadings(3));

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.subtitle}>AI PALM READING</Text>
          <Text style={styles.title}>TENARAI</Text>
          <Text style={styles.titleJp}>テナライ</Text>
        </View>

        <Pressable
          style={styles.ctaButton}
          onPress={() => router.push('/camera')}
        >
          <Text style={styles.ctaText}>手相を鑑定する</Text>
          <Text style={styles.ctaSubtext}>カメラで手のひらを撮影</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/numerology/input')}
        >
          <Text style={styles.secondaryText}>数秘術で占う</Text>
        </Pressable>

        {recentReadings.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>RECENT READINGS</Text>
            {recentReadings.map((reading) => {
              const avgScore =
                reading.result.categories.reduce(
                  (sum, c) => sum + getCategoryAverage(c.scores),
                  0
                ) / reading.result.categories.length;
              return (
                <GlassCard key={reading.id} style={styles.historyCard}>
                  <Text style={styles.historyDate}>
                    {new Date(reading.createdAt).toLocaleDateString('ja-JP')}
                  </Text>
                  <Text style={styles.historyScore}>
                    総合スコア: {Math.round(avgScore)}
                  </Text>
                  <Text style={styles.historyCharacter}>
                    {reading.result.overallCharacter.name}
                  </Text>
                </GlassCard>
              );
            })}
          </View>
        )}

        <Pressable
          style={styles.settingsLink}
          onPress={() => router.push('/settings')}
        >
          <Text style={styles.settingsText}>設定・購入</Text>
        </Pressable>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 6,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: 8,
  },
  titleJp: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
    letterSpacing: 4,
    marginTop: 4,
  },
  ctaButton: {
    backgroundColor: 'rgba(167, 139, 250, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.4)',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#a78bfa',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  ctaSubtext: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 32,
  },
  secondaryText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 15,
    fontWeight: '500',
  },
  historySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  historyCard: {
    marginBottom: 8,
  },
  historyDate: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    marginBottom: 4,
  },
  historyScore: {
    color: '#a78bfa',
    fontSize: 16,
    fontWeight: '600',
  },
  historyCharacter: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    marginTop: 2,
  },
  settingsLink: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingsText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 13,
  },
});
