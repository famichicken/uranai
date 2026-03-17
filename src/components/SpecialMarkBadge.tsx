// =============================================================================
// SpecialMarkBadge - Special line badge/chip with glow effect
// =============================================================================

import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

interface SpecialMarkBadgeProps {
  mark: {
    name: string;
    detected: boolean;
    description: string;
  };
}

const SpecialMarkBadge: React.FC<SpecialMarkBadgeProps> = ({ mark }) => {
  const [showDescription, setShowDescription] = useState(false);

  const detectedStyle: ViewStyle = mark.detected
    ? {
        backgroundColor: 'rgba(167,139,250,0.15)',
        borderColor: 'rgba(167,139,250,0.4)',
        shadowColor: '#a78bfa',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
      }
    : {
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.06)',
      };

  return (
    <View>
      <Pressable
        onPress={() => setShowDescription((prev) => !prev)}
        style={[styles.badge, detectedStyle]}
      >
        <View
          style={[
            styles.indicator,
            {
              backgroundColor: mark.detected
                ? '#a78bfa'
                : 'rgba(255,255,255,0.15)',
            },
          ]}
        />
        <Text
          style={[
            styles.name,
            { opacity: mark.detected ? 1 : 0.4 },
          ]}
        >
          {mark.name}
        </Text>
      </Pressable>
      {showDescription && mark.description.length > 0 && (
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>{mark.description}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },
  name: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '500',
  },
  descriptionContainer: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    marginRight: 8,
  },
  description: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    lineHeight: 18,
  },
});

export default SpecialMarkBadge;
