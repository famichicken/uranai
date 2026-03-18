import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { GlassCard } from './GlassCard';
import { getCategoryAverage } from '../utils/score';
import { CATEGORIES, type CategoryId, type CategoryScore } from '../types/palm';

interface CategoryCardProps {
  categoryId: CategoryId;
  scores: CategoryScore;
  aiComment: string;
}

export function CategoryCard({ categoryId, scores, aiComment }: CategoryCardProps) {
  const router = useRouter();
  const meta = CATEGORIES.find((c) => c.id === categoryId);
  if (!meta) return null;

  const average = getCategoryAverage(scores);

  return (
    <Pressable onPress={() => router.push(`/result/${categoryId}`)}>
      <GlassCard glowColor={meta.color} style={styles.card}>
        <Text style={styles.iconRow}>
          <Text style={styles.icon}>{meta.icon}</Text>
          <Text style={[styles.name, { color: meta.color }]}> {meta.name}</Text>
        </Text>
        <Text style={[styles.score, { color: meta.color }]}>{average}</Text>
        <Text style={styles.comment} numberOfLines={2}>
          {aiComment}
        </Text>
      </GlassCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 20,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  score: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 4,
  },
  comment: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    lineHeight: 18,
  },
});
