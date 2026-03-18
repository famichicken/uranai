import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CosmicBackground } from '../../src/components/CosmicBackground';
import { GlassCard } from '../../src/components/GlassCard';
import type { NumerologyResult, NumerologyNumber } from '../../src/types/palm';

function NumberCard({ num }: { num: NumerologyNumber }) {
  return (
    <GlassCard glowColor="#6366f1" style={styles.numberCard}>
      <Text style={styles.numberType}>{num.type}</Text>
      <Text style={styles.numberValue}>{num.value}</Text>
      <Text style={styles.numberMeaning}>{num.meaning}</Text>
      <Text style={styles.numberDescription}>{num.description}</Text>
    </GlassCard>
  );
}

export default function NumerologyResultScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const router = useRouter();

  let result: NumerologyResult | null = null;
  try {
    if (data) result = JSON.parse(data);
  } catch {
    // parse error
  }

  if (!result) {
    return (
      <CosmicBackground>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>結果がありません</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.linkText}>戻る</Text>
          </Pressable>
        </View>
      </CosmicBackground>
    );
  }

  const numbers = [
    result.lifePath,
    result.destiny,
    result.soul,
    result.personality,
    result.birthday,
    result.maturity,
  ];

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>← 戻る</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.subtitle}>NUMEROLOGY RESULT</Text>
          <Text style={styles.title}>数秘術の結果</Text>
          <Text style={styles.nameText}>{result.fullName}</Text>
        </View>

        {numbers.map((num) => (
          <NumberCard key={num.type} num={num} />
        ))}

        <Pressable
          style={styles.homeButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.homeButtonText}>ホームに戻る</Text>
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
  backText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
    marginBottom: 16,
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
    marginBottom: 8,
  },
  nameText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
  },
  numberCard: {
    marginBottom: 12,
    alignItems: 'center',
    paddingVertical: 20,
  },
  numberType: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 4,
  },
  numberValue: {
    color: '#6366f1',
    fontSize: 48,
    fontWeight: '700',
    marginBottom: 4,
  },
  numberMeaning: {
    color: '#a78bfa',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  numberDescription: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  homeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  homeButtonText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
  },
});
