import { NUMEROLOGY_MEANINGS } from '../constants/numerology-meanings';
import type { NumerologyResult, NumerologyNumber } from '../types/palm';

const LETTER_VALUES: Record<string, number> = {
  a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
  j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
  s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
};

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

function reduceToSingleDigit(num: number): number {
  if (num === 11 || num === 22 || num === 33) return num;
  while (num > 9) {
    num = String(num)
      .split('')
      .reduce((sum, d) => sum + parseInt(d, 10), 0);
    if (num === 11 || num === 22 || num === 33) return num;
  }
  return num;
}

function sumDigits(str: string): number {
  return str
    .split('')
    .filter((c) => /\d/.test(c))
    .reduce((sum, d) => sum + parseInt(d, 10), 0);
}

function sumLetterValues(name: string, filter?: (char: string) => boolean): number {
  const normalized = name.toLowerCase().replace(/[^a-z]/g, '');
  let total = 0;
  for (const char of normalized) {
    if (!filter || filter(char)) {
      total += LETTER_VALUES[char] ?? 0;
    }
  }
  return total;
}

function makeNumber(type: string, value: number): NumerologyNumber {
  const meaning = NUMEROLOGY_MEANINGS[value];
  return {
    type,
    value,
    meaning: meaning?.keyword ?? '',
    description: meaning?.description ?? '',
  };
}

export function calculateLifePath(birthDate: Date): number {
  const dateStr = `${birthDate.getFullYear()}${String(birthDate.getMonth() + 1).padStart(2, '0')}${String(birthDate.getDate()).padStart(2, '0')}`;
  return reduceToSingleDigit(sumDigits(dateStr));
}

export function calculateDestiny(romanizedName: string): number {
  return reduceToSingleDigit(sumLetterValues(romanizedName));
}

export function calculateSoul(romanizedName: string): number {
  return reduceToSingleDigit(
    sumLetterValues(romanizedName, (c) => VOWELS.has(c))
  );
}

export function calculatePersonality(romanizedName: string): number {
  return reduceToSingleDigit(
    sumLetterValues(romanizedName, (c) => !VOWELS.has(c))
  );
}

export function calculateBirthday(birthDate: Date): number {
  return reduceToSingleDigit(birthDate.getDate());
}

export function calculateMaturity(lifePath: number, destiny: number): number {
  return reduceToSingleDigit(lifePath + destiny);
}

export function calculateFullNumerology(
  birthDate: Date,
  fullName: string,
  romanizedName: string
): NumerologyResult {
  const lifePath = calculateLifePath(birthDate);
  const destiny = calculateDestiny(romanizedName);
  const soul = calculateSoul(romanizedName);
  const personality = calculatePersonality(romanizedName);
  const birthday = calculateBirthday(birthDate);
  const maturity = calculateMaturity(lifePath, destiny);

  return {
    lifePath: makeNumber('ライフパスナンバー', lifePath),
    destiny: makeNumber('ディスティニーナンバー', destiny),
    soul: makeNumber('ソウルナンバー', soul),
    personality: makeNumber('パーソナリティナンバー', personality),
    birthday: makeNumber('バースデーナンバー', birthday),
    maturity: makeNumber('マチュリティナンバー', maturity),
    birthDate: birthDate.toISOString(),
    fullName,
  };
}
