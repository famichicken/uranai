// =============================================================================
// GlassCard - Glassmorphism card with optional glow effect
// =============================================================================

import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface GlassCardProps {
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  /** Optional glow color for shadow effect */
  glowColor?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  glowColor,
}) => {
  const glowStyle: ViewStyle | undefined = glowColor
    ? {
        shadowColor: glowColor,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      }
    : undefined;

  return (
    <View style={[styles.card, glowStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
  },
});

export default GlassCard;
