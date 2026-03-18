import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { GlassCard } from './GlassCard';
import type { CharacterMatch as CharacterMatchType } from '../types/palm';

interface CharacterMatchProps {
  character: CharacterMatchType;
}

export function CharacterMatch({ character }: CharacterMatchProps) {
  return (
    <GlassCard glowColor="#a78bfa" style={styles.card}>
      <Text style={styles.heading}>あなたを例えると...</Text>
      <Text style={styles.name}>{character.name}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {character.type === 'celebrity' ? '芸能人' : 'アニメキャラ'}
        </Text>
      </View>
      <Text style={styles.reason}>{character.reason}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  heading: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  name: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: 'rgba(167, 139, 250, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  badgeText: {
    color: '#a78bfa',
    fontSize: 12,
    fontWeight: '600',
  },
  reason: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
