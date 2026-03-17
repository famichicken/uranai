// =============================================================================
// CategoryCard - Category summary card for result list
// =============================================================================

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import GlassCard from './GlassCard';
import ScoreBar from './ScoreBar';
import { CategoryScore } from '../types/palm';

const CATEGORY_COLORS: Record<string, string> = {
  health: '#f87171',
  intellect: '#a78bfa',
  emotion: '#fb7185',
  fate: '#fbbf24',
  popularity: '#fb923c',
  money: '#34d399',
  marriage: '#22d3ee',
};

interface CategoryCardProps {
  category: CategoryScore;
  onPress?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress }) => {
  const color = CATEGORY_COLORS[category.category] ?? '#a78bfa';

  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
      <GlassCard glowColor={color} style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.emoji}>{category.emoji}</Text>
          <View style={styles.headerText}>
            <Text style={styles.label}>{category.label}</Text>
            <Text style={[styles.score, { color }]}>{category.score}</Text>
          </View>
        </View>
        <View style={styles.bars}>
          {category.params.slice(0, 3).map((param) => (
            <ScoreBar
              key={param.name}
              label={param.name}
              value={param.value}
              color={color}
            />
          ))}
        </View>
      </GlassCard>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: {
    fontSize: 28,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  score: {
    fontSize: 22,
    fontWeight: '700',
  },
  bars: {
    marginTop: 4,
  },
});

export default CategoryCard;
