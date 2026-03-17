// =============================================================================
// CharacterMatch - Character comparison card with gradient border
// =============================================================================

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CharacterMatchProps {
  character: {
    name: string;
    reason: string;
  };
}

const CharacterMatch: React.FC<CharacterMatchProps> = ({ character }) => {
  return (
    <LinearGradient
      colors={['#a78bfa', '#f472b6', '#fb923c']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientBorder}
    >
      <View style={styles.innerCard}>
        <Text style={styles.title}>あなたに似た人物</Text>
        <Text style={styles.name}>{character.name}</Text>
        <View style={styles.divider} />
        <Text style={styles.reason}>{character.reason}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBorder: {
    borderRadius: 20,
    padding: 1.5,
  },
  innerCard: {
    backgroundColor: '#0c0c1d',
    borderRadius: 19,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
    marginBottom: 8,
  },
  name: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginVertical: 14,
  },
  reason: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default CharacterMatch;
