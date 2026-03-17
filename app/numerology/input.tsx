// =============================================================================
// TENARAI - Numerology Input Screen
// =============================================================================

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CosmicBackground from '../../src/components/CosmicBackground';
import GlassCard from '../../src/components/GlassCard';

/**
 * Reduce a number to a single digit or master number (11, 22, 33).
 */
function reduceToSingle(num: number): number {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = String(num)
      .split('')
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return num;
}

/**
 * Calculate Life Path Number from date components.
 */
function calcLifePath(year: number, month: number, day: number): number {
  const sumDigits = (n: number) =>
    String(n)
      .split('')
      .reduce((s, d) => s + Number(d), 0);
  const m = reduceToSingle(sumDigits(month));
  const d = reduceToSingle(sumDigits(day));
  const y = reduceToSingle(sumDigits(year));
  return reduceToSingle(m + d + y);
}

/**
 * Convert romaji name to numeric values (A=1...Z=26).
 */
function nameToNumbers(name: string): number[] {
  return name
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .map((c) => c.charCodeAt(0) - 64);
}

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

function calcDestiny(name: string): number {
  const nums = nameToNumbers(name);
  return reduceToSingle(nums.reduce((s, n) => s + n, 0));
}

function calcSoul(name: string): number {
  const vowelNums = name
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .filter((c) => VOWELS.has(c))
    .map((c) => c.charCodeAt(0) - 64);
  return reduceToSingle(vowelNums.reduce((s, n) => s + n, 0));
}

function calcPersonality(name: string): number {
  const consonantNums = name
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .filter((c) => !VOWELS.has(c))
    .map((c) => c.charCodeAt(0) - 64);
  return reduceToSingle(consonantNums.reduce((s, n) => s + n, 0));
}

function calcBirthday(day: number): number {
  return reduceToSingle(day);
}

function calcMaturity(lifePath: number, destiny: number): number {
  return reduceToSingle(lifePath + destiny);
}

// Simple date picker using text fields for cross-platform reliability
export default function NumerologyInputScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [yearStr, setYearStr] = useState('');
  const [monthStr, setMonthStr] = useState('');
  const [dayStr, setDayStr] = useState('');
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = () => {
    setValidationError(null);

    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    const day = parseInt(dayStr, 10);

    if (!year || !month || !day || year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
      setValidationError('正しい生年月日を入力してください。');
      return;
    }

    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setValidationError('名前をローマ字で入力してください。');
      return;
    }

    // Entitlement check stub - allow for now
    // const { entitlements } = usePurchaseStore.getState();
    // if (!entitlements.numerology) { ... }

    const lifePath = calcLifePath(year, month, day);
    const destiny = calcDestiny(cleanName);
    const soul = calcSoul(cleanName);
    const personality = calcPersonality(cleanName);
    const birthday = calcBirthday(day);
    const maturity = calcMaturity(lifePath, destiny);

    // Pass results via query params
    router.push({
      pathname: '/numerology/result',
      params: {
        lifePath: String(lifePath),
        destiny: String(destiny),
        soul: String(soul),
        personality: String(personality),
        birthday: String(birthday),
        maturity: String(maturity),
        name: cleanName,
      },
    });
  };

  return (
    <CosmicBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerBack}>← ホーム</Text>
        </TouchableOpacity>

        <Text style={styles.title}>数秘術</Text>
        <Text style={styles.subtitle}>Numerology</Text>

        {/* Info */}
        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoText}>
            数秘術は、生年月日と名前から導き出される数字によって、あなたの運命や才能、人生の目的を読み解く古代からの占術です。
          </Text>
        </GlassCard>

        {/* Birth Date */}
        <Text style={styles.label}>生年月日</Text>
        <View style={styles.dateRow}>
          <View style={styles.dateField}>
            <TextInput
              style={styles.dateInput}
              placeholder="1990"
              placeholderTextColor="rgba(255,255,255,0.25)"
              keyboardType="number-pad"
              maxLength={4}
              value={yearStr}
              onChangeText={setYearStr}
            />
            <Text style={styles.dateUnit}>年</Text>
          </View>
          <View style={styles.dateField}>
            <TextInput
              style={styles.dateInput}
              placeholder="01"
              placeholderTextColor="rgba(255,255,255,0.25)"
              keyboardType="number-pad"
              maxLength={2}
              value={monthStr}
              onChangeText={setMonthStr}
            />
            <Text style={styles.dateUnit}>月</Text>
          </View>
          <View style={styles.dateField}>
            <TextInput
              style={styles.dateInput}
              placeholder="15"
              placeholderTextColor="rgba(255,255,255,0.25)"
              keyboardType="number-pad"
              maxLength={2}
              value={dayStr}
              onChangeText={setDayStr}
            />
            <Text style={styles.dateUnit}>日</Text>
          </View>
        </View>

        {/* Name */}
        <Text style={styles.label}>名前（ローマ字）</Text>
        <TextInput
          style={styles.nameInput}
          placeholder="Yamada Taro"
          placeholderTextColor="rgba(255,255,255,0.25)"
          autoCapitalize="words"
          autoCorrect={false}
          value={name}
          onChangeText={setName}
        />

        {/* Validation Error */}
        {validationError && (
          <Text style={styles.errorText}>{validationError}</Text>
        )}

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.7}
        >
          <GlassCard style={styles.submitCard} glowColor="#a78bfa">
            <Text style={styles.submitText}>占う</Text>
          </GlassCard>
        </TouchableOpacity>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
  },
  headerBack: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    letterSpacing: 4,
    marginBottom: 24,
  },
  infoCard: {
    marginBottom: 28,
  },
  infoText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  dateField: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 14 : 8,
  },
  dateInput: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
  },
  dateUnit: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.4)',
    marginLeft: 4,
  },
  nameInput: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 24,
  },
  errorText: {
    fontSize: 13,
    color: '#f87171',
    textAlign: 'center',
    marginBottom: 16,
  },
  submitButton: {
    marginTop: 8,
  },
  submitCard: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  submitText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#a78bfa',
  },
});
