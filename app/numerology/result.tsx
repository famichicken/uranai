// =============================================================================
// TENARAI - Numerology Result Screen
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
import {
  getNumerologyMeaning,
  NUMEROLOGY_NUMBER_TYPES,
  NUMEROLOGY_NUMBER_TYPE_DESCRIPTIONS,
} from '../../src/constants/numerology-meanings';

const NUMBER_COLORS: Record<string, string> = {
  lifePathNumber: '#a78bfa',
  destinyNumber: '#f472b6',
  soulNumber: '#60a5fa',
  personalityNumber: '#4ade80',
  birthdayNumber: '#fbbf24',
  maturityNumber: '#fb923c',
};

interface NumberCardProps {
  typeKey: string;
  value: number;
}

function NumberCard({ typeKey, value }: NumberCardProps) {
  const color = NUMBER_COLORS[typeKey] ?? '#a78bfa';
  const label = NUMEROLOGY_NUMBER_TYPES[typeKey] ?? typeKey;
  const description = NUMEROLOGY_NUMBER_TYPE_DESCRIPTIONS[typeKey] ?? '';
  const meaning = getNumerologyMeaning(value);

  return (
    <GlassCard style={cardStyles.card} glowColor={color}>
      {/* Number display */}
      <View style={cardStyles.numberRow}>
        <View style={[cardStyles.numberCircle, { borderColor: color }]}>
          <Text style={[cardStyles.numberText, { color }]}>{value}</Text>
        </View>
        <View style={cardStyles.headerInfo}>
          <Text style={cardStyles.typeLabel}>{label}</Text>
          <Text style={cardStyles.typeDescription}>{description}</Text>
        </View>
      </View>

      {meaning && (
        <>
          <Text style={[cardStyles.meaningTitle, { color }]}>
            {meaning.title}
          </Text>

          {/* Keywords */}
          <View style={cardStyles.keywordsRow}>
            {meaning.keywords.map((kw, i) => (
              <View
                key={i}
                style={[cardStyles.keyword, { borderColor: color }]}
              >
                <Text style={[cardStyles.keywordText, { color }]}>{kw}</Text>
              </View>
            ))}
          </View>

          <Text style={cardStyles.meaningDescription}>
            {meaning.description}
          </Text>
        </>
      )}
    </GlassCard>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  numberCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  numberText: {
    fontSize: 28,
    fontWeight: '200',
  },
  headerInfo: {
    flex: 1,
  },
  typeLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 3,
  },
  typeDescription: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    lineHeight: 17,
  },
  meaningTitle: {
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 10,
  },
  keywordsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  keyword: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  keywordText: {
    fontSize: 12,
    fontWeight: '500',
  },
  meaningDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
});

const NUMBER_KEYS = [
  'lifePathNumber',
  'destinyNumber',
  'soulNumber',
  'personalityNumber',
  'birthdayNumber',
  'maturityNumber',
] as const;

export default function NumerologyResultScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    lifePath: string;
    destiny: string;
    soul: string;
    personality: string;
    birthday: string;
    maturity: string;
    name: string;
  }>();

  const numbers: Record<string, number> = {
    lifePathNumber: Number(params.lifePath) || 1,
    destinyNumber: Number(params.destiny) || 1,
    soulNumber: Number(params.soul) || 1,
    personalityNumber: Number(params.personality) || 1,
    birthdayNumber: Number(params.birthday) || 1,
    maturityNumber: Number(params.maturity) || 1,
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
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerBack}>← 数秘術</Text>
        </TouchableOpacity>

        <Text style={styles.title}>数秘術の結果</Text>
        {params.name && (
          <Text style={styles.nameText}>{params.name}</Text>
        )}

        {/* Number Cards */}
        {NUMBER_KEYS.map((key) => (
          <NumberCard
            key={key}
            typeKey={key}
            value={numbers[key]}
          />
        ))}

        {/* Home button */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.replace('/')}
          activeOpacity={0.7}
        >
          <GlassCard style={styles.homeCard}>
            <Text style={styles.homeText}>ホームに戻る</Text>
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
  headerBack: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    marginBottom: 28,
  },
  homeButton: {
    marginTop: 8,
  },
  homeCard: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  homeText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
  },
});
