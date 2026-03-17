// =============================================================================
// TENARAI Palm Reading App - Character Comparison Database
// =============================================================================

import type { CategoryId } from '../types/palm';

export interface CharacterEntry {
  /** Unique identifier. */
  id: string;
  /** Character name (Japanese). */
  name: string;
  /** Personality traits that define this character. */
  traits: string[];
  /** Palm reading categories this character excels in. */
  categories: CategoryId[];
  /** Descriptive profile in Japanese. */
  description: string;
}

/**
 * Database of historical and cultural figures used for character matching.
 * Each entry maps to specific palm reading category strengths.
 */
export const CHARACTERS: CharacterEntry[] = [
  {
    id: 'nobunaga',
    name: '織田信長',
    traits: ['決断力', '革新性', 'カリスマ', '大胆'],
    categories: ['fate', 'popularity', 'intellect'],
    description:
      '戦国時代の革命児。既存の常識を打ち破り、新しい時代を切り開いた天才的な戦略家。強い運命線とカリスマ性を持ち、周囲を巻き込む力に優れています。',
  },
  {
    id: 'murasaki',
    name: '紫式部',
    traits: ['知性', '感受性', '観察力', '創造力'],
    categories: ['intellect', 'emotion', 'popularity'],
    description:
      '世界最古の長編小説「源氏物語」の作者。鋭い観察眼と豊かな感性で人間の心理を描き出した文学の天才。知性と感情のバランスに優れています。',
  },
  {
    id: 'ryoma',
    name: '坂本龍馬',
    traits: ['行動力', '先見性', '交渉力', '自由'],
    categories: ['fate', 'money', 'popularity'],
    description:
      '幕末の志士にして実業家。時代の変革を見据え、人と人をつなぐ天才的な交渉力で日本の近代化に貢献。強運と商才を兼ね備えた人物です。',
  },
  {
    id: 'hokusai',
    name: '葛飾北斎',
    traits: ['情熱', '探究心', '独創性', '忍耐'],
    categories: ['intellect', 'health', 'fate'],
    description:
      '浮世絵の巨匠にして世界的芸術家。90歳まで創作を続けた驚異的な生命力と、常に新しい表現を追求し続けた探究心の持ち主。健康運と知性に恵まれています。',
  },
  {
    id: 'sei_shonagon',
    name: '清少納言',
    traits: ['機知', 'ユーモア', '審美眼', '社交性'],
    categories: ['intellect', 'popularity', 'emotion'],
    description:
      '「枕草子」の作者。鋭いウィットと美的感覚で宮廷社会を魅了した才女。人気運が高く、知的なコミュニケーション能力に優れています。',
  },
  {
    id: 'ieyasu',
    name: '徳川家康',
    traits: ['忍耐力', '戦略性', '堅実', '長寿'],
    categories: ['health', 'money', 'fate'],
    description:
      '江戸幕府の創設者。長い忍耐の末に天下を統一した戦略家。健康管理に気を配り、堅実な資産運用で260年の太平を築きました。健康運・金運・運命線が強い相です。',
  },
  {
    id: 'himiko',
    name: '卑弥呼',
    traits: ['神秘性', '直感力', 'カリスマ', '統率力'],
    categories: ['fate', 'emotion', 'popularity'],
    description:
      '邪馬台国の女王。神がかり的な直感力と不思議なカリスマ性で国を治めた伝説的指導者。運命線が非常に強く、感情の深さと人を惹きつける力を持っています。',
  },
  {
    id: 'hideyo',
    name: '野口英世',
    traits: ['努力', '献身', '探究心', '不屈'],
    categories: ['health', 'intellect', 'fate'],
    description:
      '世界的な細菌学者。貧困や障害を乗り越え、医学の発展に生涯を捧げた努力の人。健康への深い理解と知的探究心、そして強い運命の持ち主です。',
  },
  {
    id: 'sen_no_rikyu',
    name: '千利休',
    traits: ['審美眼', '精神性', '革新', '信念'],
    categories: ['emotion', 'intellect', 'popularity'],
    description:
      '茶道の大成者。わび・さびの美意識を確立し、文化に革命をもたらした芸術家。深い精神性と感情の豊かさ、そして人を魅了する独自の世界観を持っています。',
  },
  {
    id: 'tsuda_umeko',
    name: '津田梅子',
    traits: ['先駆性', '教育愛', '勇気', '国際性'],
    categories: ['intellect', 'fate', 'popularity'],
    description:
      '日本初の女子留学生にして教育者。6歳で渡米し、帰国後は女子教育の発展に尽力した先駆者。強い運命線と知性、そして人々を導くリーダーシップの持ち主です。',
  },
  {
    id: 'miyamoto',
    name: '宮本武蔵',
    traits: ['集中力', '自己鍛錬', '独立心', '求道'],
    categories: ['health', 'intellect', 'fate'],
    description:
      '伝説の剣豪にして芸術家。二天一流を編み出し、「五輪書」を著した求道者。心身の鍛錬を極め、健康運と知性、そして強い運命を兼ね備えた人物です。',
  },
  {
    id: 'yayoi_kusama',
    name: '草間彌生',
    traits: ['独創性', '情熱', '大胆', '生命力'],
    categories: ['emotion', 'health', 'popularity'],
    description:
      '世界的前衛芸術家。無限の水玉で知られる独自の芸術世界を90歳を超えてなお創造し続ける驚異的な生命力。感情表現の豊かさと強い健康運、人を惹きつける魅力の持ち主です。',
  },
];

/**
 * Find the best character match based on category scores.
 * Compares the user's top categories against each character's category strengths.
 */
export function findBestCharacterMatch(
  topCategories: CategoryId[],
): CharacterEntry {
  let bestMatch = CHARACTERS[0];
  let bestScore = 0;

  for (const character of CHARACTERS) {
    let matchScore = 0;
    for (const category of topCategories) {
      if (character.categories.includes(category)) {
        matchScore += 1;
      }
    }
    if (matchScore > bestScore) {
      bestScore = matchScore;
      bestMatch = character;
    }
  }

  return bestMatch;
}
