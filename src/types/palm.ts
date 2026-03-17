// =============================================================================
// TENARAI Palm Reading App - Type Definitions
// =============================================================================

/** The seven major palm lines analyzed by the app. */
export type PalmLine =
  | 'life'
  | 'head'
  | 'heart'
  | 'fate'
  | 'sun'
  | 'money'
  | 'marriage';

/** Result of detecting a single palm line from an image. */
export interface LineDetection {
  /** Whether the line was detected in the palm image. */
  detected: boolean;
  /** Confidence score from 0 to 1. */
  confidence: number;
  /** Descriptive characteristics of the line (e.g., "long", "deep", "branched"). */
  characteristics: string[];
}

/** Category identifiers for palm reading scoring. */
export type CategoryId =
  | 'health'
  | 'intellect'
  | 'emotion'
  | 'fate'
  | 'popularity'
  | 'money'
  | 'marriage';

/** A scored result for a single fortune-telling category. */
export interface CategoryScore {
  /** The category this score belongs to. */
  category: CategoryId;
  /** Human-readable label for the category (Japanese). */
  label: string;
  /** Emoji representing the category. */
  emoji: string;
  /** Parameter breakdown that contributes to the overall score. */
  params: CategoryParam[];
  /** Overall score from 0 to 100. */
  score: number;
  /** Interpretive comment in Japanese. */
  comment: string;
  /** Evidence from the palm reading that supports this score. */
  evidence: string;
}

/** A named parameter contributing to a category score. */
export interface CategoryParam {
  /** Parameter name (e.g., "length", "depth", "clarity"). */
  name: string;
  /** Parameter value from 0 to 100. */
  value: number;
}

/** A special mark or formation found on the palm. */
export interface SpecialMark {
  /** Name of the mark (e.g., "star", "cross", "island"). */
  name: string;
  /** Whether this mark was detected. */
  detected: boolean;
  /** Description of the mark's meaning in Japanese. */
  description: string;
}

/** A historical or fictional character matched to the user's palm reading. */
export interface CharacterMatch {
  /** Character name. */
  name: string;
  /** Explanation of why the character was matched (Japanese). */
  reason: string;
  /** Optional URL to an image of the character. */
  imageUrl?: string;
}

/** Complete result of a palm reading session. */
export interface PalmReadingResult {
  /** Scored results for each of the seven categories. */
  categories: CategoryScore[];
  /** Special marks detected on the palm. */
  specialMarks: SpecialMark[];
  /** Historical/fictional character that most closely matches the reading. */
  overallCharacter: CharacterMatch;
  /** Detection results for each palm line. */
  lines: Record<string, LineDetection>;
  /** Which hand was analyzed. */
  hand: 'left' | 'right';
}

/** Complete result of a numerology calculation. */
export interface NumerologyResult {
  /** Life Path Number - core life purpose. */
  lifePathNumber: number;
  /** Destiny (Expression) Number - talents and abilities. */
  destinyNumber: number;
  /** Soul (Heart's Desire) Number - inner motivation. */
  soulNumber: number;
  /** Personality Number - outward impression. */
  personalityNumber: number;
  /** Birthday Number - special talent. */
  birthdayNumber: number;
  /** Maturity Number - life's ultimate goal. */
  maturityNumber: number;
  /** Mapping of each number type to its interpreted meaning in Japanese. */
  meanings: Record<string, string>;
}
