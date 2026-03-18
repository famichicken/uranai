export interface NumerologyMeaning {
  number: number;
  keyword: string;
  description: string;
  strengths: string[];
  challenges: string[];
}

export const NUMEROLOGY_MEANINGS: Record<number, NumerologyMeaning> = {
  1: {
    number: 1,
    keyword: 'リーダー・開拓者',
    description: '独立心が強く、新しいことを始めるパイオニア精神の持ち主。リーダーシップがあり、自分の道を切り開く力がある。',
    strengths: ['リーダーシップ', '独創性', '決断力', '自立心'],
    challenges: ['頑固さ', '孤立しがち', '我が強い'],
  },
  2: {
    number: 2,
    keyword: '調和・協力者',
    description: '繊細で人の気持ちに寄り添える。パートナーシップや協力関係の中で最も力を発揮する。',
    strengths: ['共感力', '外交力', '忍耐力', '直感力'],
    challenges: ['優柔不断', '依存的になりやすい', '自己主張が弱い'],
  },
  3: {
    number: 3,
    keyword: '表現者・クリエイター',
    description: '創造性と自己表現力に溢れている。コミュニケーション能力が高く、人を楽しませる才能がある。',
    strengths: ['創造力', 'コミュニケーション力', '楽観性', '社交性'],
    challenges: ['散漫になりやすい', '現実逃避', '感情の浮き沈み'],
  },
  4: {
    number: 4,
    keyword: '建設者・安定の柱',
    description: '堅実で計画的。コツコツと積み上げていく力があり、信頼性が高い。組織の基盤を作る能力に長けている。',
    strengths: ['実務能力', '忍耐力', '計画性', '信頼性'],
    challenges: ['柔軟性に欠ける', '保守的', '変化を恐れる'],
  },
  5: {
    number: 5,
    keyword: '冒険者・自由人',
    description: '変化と自由を愛し、新しい経験を求める。適応力が高く、多様な環境で活躍できる。',
    strengths: ['適応力', '好奇心', '多才', '冒険心'],
    challenges: ['落ち着きがない', '責任感の不足', '飽きっぽい'],
  },
  6: {
    number: 6,
    keyword: '愛と奉仕の人',
    description: '家庭や仲間を大切にし、責任感が強い。美的センスがあり、調和のとれた環境を作り出す能力がある。',
    strengths: ['責任感', '愛情深さ', '美的センス', '奉仕精神'],
    challenges: ['過保護', '心配性', '自己犠牲的'],
  },
  7: {
    number: 7,
    keyword: '探求者・分析家',
    description: '知的好奇心が旺盛で、物事の本質を追求する。直感力と分析力を兼ね備えた思考の達人。',
    strengths: ['分析力', '直感力', '知的好奇心', '精神性'],
    challenges: ['孤立しがち', '秘密主義', '完璧主義'],
  },
  8: {
    number: 8,
    keyword: '実力者・成功者',
    description: 'ビジネスセンスに優れ、大きな目標を達成する力がある。物質的な成功と権力を手にする素質がある。',
    strengths: ['ビジネスセンス', '統率力', '実行力', '野心'],
    challenges: ['支配的', '物質主義', 'ワーカホリック'],
  },
  9: {
    number: 9,
    keyword: '博愛主義者・完成者',
    description: '広い視野と深い共感力を持つ。人類愛に溢れ、社会貢献に喜びを見出す。精神的な成熟度が高い。',
    strengths: ['共感力', '寛容さ', '理想主義', '芸術的才能'],
    challenges: ['理想と現実のギャップ', '犠牲的', '感情的になりやすい'],
  },
  11: {
    number: 11,
    keyword: 'マスターナンバー：直感の導き手',
    description: '鋭い直感力とスピリチュアルな感受性を持つ。人を導く使命があり、インスピレーションを与える存在。',
    strengths: ['直感力', '霊感', 'インスピレーション', 'カリスマ性'],
    challenges: ['神経過敏', '理想が高すぎる', '現実離れ'],
  },
  22: {
    number: 22,
    keyword: 'マスターナンバー：偉大な建設者',
    description: '壮大なビジョンを現実化する力を持つ。理想と実務を両立できる稀有な存在。',
    strengths: ['ビジョン力', '実現力', '指導力', '大局観'],
    challenges: ['プレッシャーに弱い', '完璧主義', '自己を追い詰めやすい'],
  },
  33: {
    number: 33,
    keyword: 'マスターナンバー：宇宙の教師',
    description: '無条件の愛と癒しの力を持つ。最も高い精神性を持つマスターナンバー。人を癒し、導く使命がある。',
    strengths: ['無条件の愛', '癒しの力', '自己犠牲', '精神的指導力'],
    challenges: ['自己犠牲が過ぎる', '現実世界との折り合い', '孤独感'],
  },
};
