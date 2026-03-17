// =============================================================================
// TENARAI Palm Reading App - Numerology Calculation Service
// =============================================================================

import type { NumerologyResult } from '../types/palm';

/** Master numbers that should not be reduced further. */
const MASTER_NUMBERS = [11, 22, 33] as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Reduces a number to a single digit by summing its digits repeatedly.
 * Preserves master numbers (11, 22, 33) when encountered during reduction.
 *
 * @param num - The number to reduce.
 * @returns A single digit (1-9) or a master number (11, 22, 33).
 */
export function reduceToSingleDigit(num: number): number {
  let current = Math.abs(num);

  while (current > 9) {
    if ((MASTER_NUMBERS as readonly number[]).includes(current)) {
      return current;
    }
    current = sumDigits(current);
  }

  return current;
}

/**
 * Returns the sum of all digits in a number.
 */
function sumDigits(num: number): number {
  let sum = 0;
  let n = Math.abs(num);
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}

/**
 * Converts a single letter (A-Z) to its numerology value using the
 * Pythagorean system: A=1, B=2, ... I=9, J=1, K=2, ... repeating.
 */
function letterToNumber(letter: string): number {
  const upper = letter.toUpperCase();
  const code = upper.charCodeAt(0) - 'A'.charCodeAt(0); // 0-25
  return (code % 9) + 1; // 1-9 repeating cycle
}

/** Vowels used in numerology for romaji input. */
const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

/**
 * Checks whether a character is a vowel.
 */
function isVowel(char: string): boolean {
  return VOWELS.has(char.toUpperCase());
}

/**
 * Checks whether a character is a consonant (alphabetic and not a vowel).
 */
function isConsonant(char: string): boolean {
  const upper = char.toUpperCase();
  return /^[A-Z]$/.test(upper) && !VOWELS.has(upper);
}

/**
 * Converts a full name string into a numeric sum by mapping each letter,
 * then reduces to a single digit (preserving master numbers).
 */
function nameToNumber(name: string, filterFn?: (char: string) => boolean): number {
  const letters = name
    .split('')
    .filter((ch) => /^[A-Za-z]$/.test(ch))
    .filter((ch) => (filterFn ? filterFn(ch) : true));

  const sum = letters.reduce((acc, ch) => acc + letterToNumber(ch), 0);
  return reduceToSingleDigit(sum);
}

// ---------------------------------------------------------------------------
// Core calculations
// ---------------------------------------------------------------------------

/**
 * Calculates the Life Path Number from a birth date.
 * Sums all digits of YYYYMMDD until a single digit is reached.
 * Preserves master numbers 11, 22, 33.
 *
 * @param birthDate - The person's date of birth.
 * @returns Life Path Number (1-9, 11, 22, or 33).
 */
export function calculateLifePathNumber(birthDate: Date): number {
  const year = birthDate.getFullYear();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  const dateString = `${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}`;
  const totalSum = dateString.split('').reduce((acc, digit) => acc + Number(digit), 0);

  return reduceToSingleDigit(totalSum);
}

/**
 * Calculates the Destiny (Expression) Number from a full name in romaji.
 * All letters are converted: A=1, B=2, ... I=9, J=1, K=2, etc.
 *
 * @param fullName - The person's full name in romaji.
 * @returns Destiny Number (1-9, 11, 22, or 33).
 */
export function calculateDestinyNumber(fullName: string): number {
  return nameToNumber(fullName);
}

/**
 * Calculates the Soul (Heart's Desire) Number using only the vowels
 * in the full name.
 *
 * @param fullName - The person's full name in romaji.
 * @returns Soul Number (1-9, 11, 22, or 33).
 */
export function calculateSoulNumber(fullName: string): number {
  return nameToNumber(fullName, isVowel);
}

/**
 * Calculates the Personality Number using only the consonants
 * in the full name.
 *
 * @param fullName - The person's full name in romaji.
 * @returns Personality Number (1-9, 11, 22, or 33).
 */
export function calculatePersonalityNumber(fullName: string): number {
  return nameToNumber(fullName, isConsonant);
}

/**
 * Calculates the Birthday Number from the day of birth.
 * Simply reduces the day to a single digit (preserving master numbers).
 *
 * @param birthDate - The person's date of birth.
 * @returns Birthday Number (1-9, 11, 22, or 33).
 */
export function calculateBirthdayNumber(birthDate: Date): number {
  return reduceToSingleDigit(birthDate.getDate());
}

/**
 * Calculates the Maturity Number as the sum of Life Path and Destiny numbers,
 * reduced to a single digit (preserving master numbers).
 *
 * @param lifePath - The Life Path Number.
 * @param destiny - The Destiny Number.
 * @returns Maturity Number (1-9, 11, 22, or 33).
 */
export function calculateMaturityNumber(lifePath: number, destiny: number): number {
  return reduceToSingleDigit(lifePath + destiny);
}

// ---------------------------------------------------------------------------
// All-in-one calculation
// ---------------------------------------------------------------------------

/**
 * Calculates all numerology numbers for a person and returns the complete result.
 *
 * @param birthDate - The person's date of birth.
 * @param fullName - The person's full name in romaji.
 * @returns All numerology numbers with placeholder meanings.
 */
export function calculateAll(birthDate: Date, fullName: string): NumerologyResult {
  const lifePathNumber = calculateLifePathNumber(birthDate);
  const destinyNumber = calculateDestinyNumber(fullName);
  const soulNumber = calculateSoulNumber(fullName);
  const personalityNumber = calculatePersonalityNumber(fullName);
  const birthdayNumber = calculateBirthdayNumber(birthDate);
  const maturityNumber = calculateMaturityNumber(lifePathNumber, destinyNumber);

  return {
    lifePathNumber,
    destinyNumber,
    soulNumber,
    personalityNumber,
    birthdayNumber,
    maturityNumber,
    meanings: {
      lifePath: getMeaning('lifePath', lifePathNumber),
      destiny: getMeaning('destiny', destinyNumber),
      soul: getMeaning('soul', soulNumber),
      personality: getMeaning('personality', personalityNumber),
      birthday: getMeaning('birthday', birthdayNumber),
      maturity: getMeaning('maturity', maturityNumber),
    },
  };
}

// ---------------------------------------------------------------------------
// Meaning lookup (basic interpretations in Japanese)
// ---------------------------------------------------------------------------

const NUMBER_MEANINGS: Record<number, string> = {
  1: 'リーダーシップと独立心。先駆者としての資質を持ちます。',
  2: '協調性と感受性。パートナーシップに優れた資質です。',
  3: '創造力と表現力。芸術的な才能に恵まれています。',
  4: '安定と実直さ。堅実に物事を築き上げる力があります。',
  5: '自由と変化。冒険心に富み、多才な資質の持ち主です。',
  6: '愛情と責任感。家庭や調和を大切にする資質です。',
  7: '探究心と精神性。深い洞察力と知恵を持ちます。',
  8: '権力と達成。物質的な成功を手にする力があります。',
  9: '人道主義と完成。広い視野で人々に貢献する資質です。',
  11: 'マスターナンバー11：霊感と直感。高い精神性で人々を導く使命があります。',
  22: 'マスターナンバー22：大建設者。壮大なビジョンを現実化する力を持ちます。',
  33: 'マスターナンバー33：大教師。無条件の愛で世界を癒す使命を持ちます。',
};

function getMeaning(type: string, num: number): string {
  const base = NUMBER_MEANINGS[num] ?? `数字${num}の意味は現在準備中です。`;
  const typeLabels: Record<string, string> = {
    lifePath: 'ライフパスナンバー',
    destiny: 'ディスティニーナンバー',
    soul: 'ソウルナンバー',
    personality: 'パーソナリティナンバー',
    birthday: 'バースデーナンバー',
    maturity: 'マチュリティナンバー',
  };
  const label = typeLabels[type] ?? type;
  return `【${label} ${num}】${base}`;
}
