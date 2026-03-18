import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';

interface EvidencePanelProps {
  evidence: string;
}

export function EvidencePanel({ evidence }: EvidencePanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.header}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <Text style={styles.headerText}>根拠・解析の詳細</Text>
        <Text style={styles.arrow}>{isExpanded ? '▲' : '▼'}</Text>
      </Pressable>
      {isExpanded && (
        <View style={styles.content}>
          <Text style={styles.evidenceText}>{evidence}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  headerText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '600',
  },
  arrow: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 10,
  },
  content: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  evidenceText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 13,
    lineHeight: 20,
  },
});
