// =============================================================================
// EvidencePanel - Collapsible evidence panel with animated chevron
// =============================================================================

import React, { useState, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';

// Enable LayoutAnimation on Android
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface EvidencePanelProps {
  evidence: string;
  title?: string;
}

const EvidencePanel: React.FC<EvidencePanelProps> = ({
  evidence,
  title = '根拠を見る',
}) => {
  const [expanded, setExpanded] = useState(false);
  const rotation = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Animated.timing(rotation, {
      toValue: expanded ? 0 : 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setExpanded((prev) => !prev);
  };

  const rotateInterpolation = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.container}>
      <Pressable onPress={toggle} style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Animated.Text
          style={[
            styles.chevron,
            { transform: [{ rotate: rotateInterpolation }] },
          ]}
        >
          ▼
        </Animated.Text>
      </Pressable>
      {expanded && (
        <View style={styles.body}>
          <Text style={styles.evidence}>{evidence}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  title: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    fontWeight: '500',
  },
  chevron: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
  },
  body: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  evidence: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    lineHeight: 20,
  },
});

export default EvidencePanel;
