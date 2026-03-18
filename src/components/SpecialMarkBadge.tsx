import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import type { SpecialMark } from '../types/palm';

interface SpecialMarkBadgeProps {
  mark: SpecialMark;
}

export function SpecialMarkBadge({ mark }: SpecialMarkBadgeProps) {
  if (!mark.detected) return null;

  return (
    <View style={styles.badge}>
      <Text style={styles.icon}>✨</Text>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{mark.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {mark.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
    padding: 12,
    marginBottom: 8,
    shadowColor: '#fbbf24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  icon: {
    fontSize: 20,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    color: '#fbbf24',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  description: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    lineHeight: 16,
  },
});
