import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CosmicBackground } from '../../src/components/CosmicBackground';
import { GlassCard } from '../../src/components/GlassCard';
import { calculateFullNumerology } from '../../src/services/numerology';

export default function NumerologyInputScreen() {
  const router = useRouter();
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [fullName, setFullName] = useState('');
  const [romanizedName, setRomanizedName] = useState('');

  const handleSubmit = () => {
    const y = parseInt(year, 10);
    const m = parseInt(month, 10);
    const d = parseInt(day, 10);

    if (!y || !m || !d || m < 1 || m > 12 || d < 1 || d > 31) {
      Alert.alert('入力エラー', '正しい生年月日を入力してください');
      return;
    }

    if (!fullName.trim() || !romanizedName.trim()) {
      Alert.alert('入力エラー', '名前を入力してください');
      return;
    }

    const birthDate = new Date(y, m - 1, d);
    const result = calculateFullNumerology(birthDate, fullName, romanizedName);

    // Pass result via global state or params - using JSON in params
    router.push({
      pathname: '/numerology/result',
      params: { data: JSON.stringify(result) },
    });
  };

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>← 戻る</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.subtitle}>NUMEROLOGY</Text>
          <Text style={styles.title}>数秘術</Text>
        </View>

        <GlassCard style={styles.formCard}>
          <Text style={styles.label}>生年月日</Text>
          <View style={styles.dateRow}>
            <TextInput
              style={[styles.input, styles.yearInput]}
              placeholder="1990"
              placeholderTextColor="rgba(255,255,255,0.2)"
              keyboardType="number-pad"
              maxLength={4}
              value={year}
              onChangeText={setYear}
            />
            <Text style={styles.dateSep}>/</Text>
            <TextInput
              style={[styles.input, styles.smallInput]}
              placeholder="01"
              placeholderTextColor="rgba(255,255,255,0.2)"
              keyboardType="number-pad"
              maxLength={2}
              value={month}
              onChangeText={setMonth}
            />
            <Text style={styles.dateSep}>/</Text>
            <TextInput
              style={[styles.input, styles.smallInput]}
              placeholder="15"
              placeholderTextColor="rgba(255,255,255,0.2)"
              keyboardType="number-pad"
              maxLength={2}
              value={day}
              onChangeText={setDay}
            />
          </View>

          <Text style={styles.label}>お名前（日本語）</Text>
          <TextInput
            style={styles.input}
            placeholder="田中 太郎"
            placeholderTextColor="rgba(255,255,255,0.2)"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>お名前（ローマ字）</Text>
          <TextInput
            style={styles.input}
            placeholder="Tanaka Taro"
            placeholderTextColor="rgba(255,255,255,0.2)"
            autoCapitalize="words"
            value={romanizedName}
            onChangeText={setRomanizedName}
          />
        </GlassCard>

        <Pressable style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>鑑定する</Text>
        </Pressable>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  backText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
    marginBottom: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 4,
  },
  formCard: {
    marginBottom: 24,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 16,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateSep: {
    color: 'rgba(255, 255, 255, 0.3)',
    fontSize: 18,
    marginHorizontal: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    color: '#ffffff',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  yearInput: {
    flex: 2,
  },
  smallInput: {
    flex: 1,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: 'rgba(167, 139, 250, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.4)',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#a78bfa',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  submitText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
