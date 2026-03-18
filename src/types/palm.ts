export type CategoryId =
  | 'health'
  | 'intellect'
  | 'emotion'
  | 'fate'
  | 'popularity'
  | 'money'
  | 'marriage';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  icon: string;
  color: string;
  line: string;
  subParams: [string, string, string, string];
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'health', name: '生命力・健康運', icon: '🫀', color: '#f87171', line: '生命線', subParams: ['体力', '精神力', '回復力', '行動力'] },
  { id: 'intellect', name: '知性・才能', icon: '🧠', color: '#a78bfa', line: '頭脳線', subParams: ['論理力', '創造力', '決断力', '集中力'] },
  { id: 'emotion', name: '感情・恋愛運', icon: '❤️', color: '#fb7185', line: '感情線', subParams: ['情熱度', '包容力', '一途さ', '感受性'] },
  { id: 'fate', name: '運命・仕事運', icon: '🌟', color: '#fbbf24', line: '運命線', subParams: ['運の強さ', '自己実現力', '適応力', '独立志向'] },
  { id: 'popularity', name: '人気・成功運', icon: '☀️', color: '#fb923c', line: '太陽線', subParams: ['カリスマ性', '社交力', '名声運', '幸福度'] },
  { id: 'money', name: '金運', icon: '💰', color: '#34d399', line: '財運線', subParams: ['蓄財力', '投資運', '事業運', '金銭感覚'] },
  { id: 'marriage', name: '結婚・対人運', icon: '💍', color: '#22d3ee', line: '結婚線', subParams: ['結婚運', '対人魅力', '家庭運', '特殊能力'] },
] as const;

export interface PalmLine {
  name: string;
  detected: boolean;
  confidence: number;
  characteristics: string[];
}

export interface CategoryScore {
  param1: number;
  param2: number;
  param3: number;
  param4: number;
}

export interface PalmCategory {
  id: CategoryId;
  scores: CategoryScore;
  aiComment: string;
  evidence: string;
}

export type SpecialMarkName =
  | 'ますかけ線'
  | 'ラッキーM線'
  | 'ソロモンの環'
  | '神秘十字線'
  | '覇王線';

export interface SpecialMark {
  name: SpecialMarkName;
  detected: boolean;
  description: string;
}

export interface CharacterMatch {
  name: string;
  type: 'celebrity' | 'anime';
  reason: string;
}

export interface PalmAnalysisResult {
  lines: PalmLine[];
  categories: PalmCategory[];
  specialMarks: SpecialMark[];
  overallCharacter: CharacterMatch;
  analyzedAt: string;
}

export type HandType = 'left' | 'right';

export interface ReadingRecord {
  id: string;
  imageUri: string;
  result: PalmAnalysisResult;
  hand: HandType;
  createdAt: string;
}

export interface NumerologyNumber {
  type: string;
  value: number;
  meaning: string;
  description: string;
}

export interface NumerologyResult {
  lifePath: NumerologyNumber;
  destiny: NumerologyNumber;
  soul: NumerologyNumber;
  personality: NumerologyNumber;
  birthday: NumerologyNumber;
  maturity: NumerologyNumber;
  birthDate: string;
  fullName: string;
}
