export interface CharacterArchetype {
  name: string;
  type: 'celebrity' | 'anime';
  traits: string[];
  description: string;
}

export const CHARACTER_DATABASE: CharacterArchetype[] = [
  // 芸能人・著名人
  { name: '大谷翔平', type: 'celebrity', traits: ['行動力', '運の強さ', '自己実現力'], description: '圧倒的な身体能力と運の強さで道を切り開くタイプ' },
  { name: 'イチロー', type: 'celebrity', traits: ['集中力', '精神力', '一途さ'], description: '一つの道を極める職人気質の持ち主' },
  { name: '明石家さんま', type: 'celebrity', traits: ['社交力', 'カリスマ性', '幸福度'], description: '周囲を明るくする天性の人たらし' },
  { name: '羽生結弦', type: 'celebrity', traits: ['創造力', '精神力', 'カリスマ性'], description: '芸術性と精神力を兼ね備えた表現者' },
  { name: '孫正義', type: 'celebrity', traits: ['事業運', '独立志向', '投資運'], description: '大きなビジョンで未来を切り開く起業家タイプ' },
  { name: '新垣結衣', type: 'celebrity', traits: ['包容力', '対人魅力', '幸福度'], description: '自然体の魅力で人を惹きつける癒しの存在' },
  { name: '渡辺直美', type: 'celebrity', traits: ['行動力', 'カリスマ性', '社交力'], description: 'パワフルな行動力と独自の世界観で勝負するタイプ' },
  { name: '松本人志', type: 'celebrity', traits: ['創造力', '論理力', 'カリスマ性'], description: '独自の感性と知性でジャンルを創り出す天才肌' },

  // アニメ・漫画キャラ
  { name: 'ルフィ（ONE PIECE）', type: 'anime', traits: ['行動力', '運の強さ', 'カリスマ性'], description: '仲間を巻き込む圧倒的なリーダーシップと運の持ち主' },
  { name: '竈門炭治郎（鬼滅の刃）', type: 'anime', traits: ['一途さ', '精神力', '包容力'], description: '優しさと強い意志で困難に立ち向かうタイプ' },
  { name: 'ナルト（NARUTO）', type: 'anime', traits: ['体力', '精神力', '自己実現力'], description: '諦めない心と圧倒的な努力で夢を叶えるタイプ' },
  { name: 'レヴィ（進撃の巨人）', type: 'anime', traits: ['決断力', '集中力', '回復力'], description: '冷静沈着な判断力と圧倒的な実力の持ち主' },
  { name: '煉獄杏寿郎（鬼滅の刃）', type: 'anime', traits: ['情熱度', '行動力', 'カリスマ性'], description: '燃えるような情熱と責任感で人々を導くリーダー' },
  { name: 'シャンクス（ONE PIECE）', type: 'anime', traits: ['カリスマ性', '名声運', '包容力'], description: '大きな器と存在感で周囲に影響を与える大物' },
  { name: 'フリーレン（葬送のフリーレン）', type: 'anime', traits: ['論理力', '集中力', '蓄財力'], description: '静かな知性と長期的な視点を持つ賢者タイプ' },
  { name: '五条悟（呪術廻戦）', type: 'anime', traits: ['カリスマ性', '創造力', '特殊能力'], description: '圧倒的な才能とカリスマ性を持つ規格外の存在' },
];
