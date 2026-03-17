// =============================================================================
// TENARAI Palm Reading App - Numerology Meanings (Japanese)
// =============================================================================

export interface NumerologyMeaning {
  /** The numerology number. */
  number: number;
  /** Title for this number in Japanese. */
  title: string;
  /** Keywords summarizing this number's energy. */
  keywords: string[];
  /** Full description of the number's meaning in Japanese. */
  description: string;
  /** Whether this is a master number. */
  isMasterNumber: boolean;
}

/**
 * Comprehensive numerology meanings for numbers 1-9 and master numbers 11, 22, 33.
 */
export const NUMEROLOGY_MEANINGS: NumerologyMeaning[] = [
  {
    number: 1,
    title: 'リーダー・開拓者',
    keywords: ['独立', 'リーダーシップ', '創造', '開拓', '自信'],
    description:
      '数秘術1の人は、生まれながらのリーダーです。独立心が強く、自分の道を自ら切り開く力を持っています。新しいことへの挑戦を恐れず、創造的なエネルギーに満ちています。強い意志と決断力で周囲を牽引し、先駆者として成功を収めるでしょう。ただし、頑固になりすぎず、他者の意見にも耳を傾けることが成長の鍵です。',
    isMasterNumber: false,
  },
  {
    number: 2,
    title: '調和の使者',
    keywords: ['協調', '直感', '思いやり', '外交', 'パートナーシップ'],
    description:
      '数秘術2の人は、調和と協力の才能に恵まれています。繊細な感受性と鋭い直感力を持ち、人の気持ちを敏感に察知できます。チームワークを大切にし、対立を穏やかに解決する外交手腕を発揮します。パートナーシップにおいて真価を発揮し、人と人をつなぐ架け橋となるでしょう。自分の意見も大切にすることがバランスの秘訣です。',
    isMasterNumber: false,
  },
  {
    number: 3,
    title: '表現者・アーティスト',
    keywords: ['創造性', '表現力', '楽観', 'コミュニケーション', '喜び'],
    description:
      '数秘術3の人は、豊かな創造力と表現力の持ち主です。言葉や芸術を通じて、自分の内面を鮮やかに表現する才能があります。楽観的で社交的な性格は、周囲に明るさと喜びをもたらします。コミュニケーション能力に優れ、人を楽しませることが得意です。集中力を養い、才能を一つの方向に注ぐことで大きな成果を生み出せるでしょう。',
    isMasterNumber: false,
  },
  {
    number: 4,
    title: '建設者・堅実家',
    keywords: ['安定', '勤勉', '秩序', '忍耐', '実直'],
    description:
      '数秘術4の人は、堅実さと安定を重んじる努力家です。計画的に物事を進め、着実に目標を達成していく忍耐力を持っています。秩序と規律を大切にし、信頼できる基盤を築く才能があります。仕事においても私生活においても、地道な努力が実を結ぶタイプです。時には柔軟性を持ち、変化を受け入れることで、さらなる成長が期待できます。',
    isMasterNumber: false,
  },
  {
    number: 5,
    title: '冒険家・自由人',
    keywords: ['自由', '変化', '冒険', '適応力', '多才'],
    description:
      '数秘術5の人は、自由と変化を愛する冒険家です。好奇心旺盛で、新しい経験を求めて積極的に行動します。多才で適応力が高く、どんな環境でも力を発揮できる柔軟性を持っています。旅行や異文化交流を通じて、人生の幅を広げていくでしょう。一つのことに集中する時間を設けることで、才能をより深く開花させることができます。',
    isMasterNumber: false,
  },
  {
    number: 6,
    title: '愛と奉仕の人',
    keywords: ['責任感', '愛情', '奉仕', '調和', '家庭'],
    description:
      '数秘術6の人は、深い愛情と強い責任感の持ち主です。家族やコミュニティを大切にし、人のために尽くすことに喜びを感じます。美的感覚に優れ、調和のある環境を作り出す才能があります。相談役としても頼りにされ、周囲に安心感を与える存在です。自分自身のケアも忘れずに、与えることと受け取ることのバランスを保つことが大切です。',
    isMasterNumber: false,
  },
  {
    number: 7,
    title: '探究者・哲学者',
    keywords: ['分析', '内省', '知恵', '精神性', '探究'],
    description:
      '数秘術7の人は、深い知性と精神性を兼ね備えた探究者です。物事の本質を追求し、表面的な答えでは満足しない鋭い分析力を持っています。内省的で、一人の時間を通じて深い洞察を得ることができます。学問や研究、精神的な探求において優れた才能を発揮するでしょう。人とのつながりも大切にすることで、知恵をより豊かに活かせます。',
    isMasterNumber: false,
  },
  {
    number: 8,
    title: '実業家・達成者',
    keywords: ['成功', '権威', '豊かさ', '実行力', '組織力'],
    description:
      '数秘術8の人は、物質的な成功と精神的な豊かさの両方を追求する力強い達成者です。ビジネスセンスに優れ、大きなプロジェクトを成功に導く組織力を持っています。目標に向かって着実に前進し、権威ある立場に立つことも珍しくありません。経済的な豊かさにも恵まれやすい数字です。成功を分かち合う心を持つことで、さらに大きな実りを得るでしょう。',
    isMasterNumber: false,
  },
  {
    number: 9,
    title: '博愛主義者・賢者',
    keywords: ['博愛', '完成', '知恵', '慈悲', '理想'],
    description:
      '数秘術9の人は、広い視野と深い慈悲心を持つ博愛主義者です。人類全体の幸福を願い、社会貢献に強い関心を持っています。豊かな人生経験から得た知恵を、惜しみなく周囲と分かち合います。芸術的な才能も高く、感動を与える表現力を持っています。過去への執着を手放し、新たなサイクルを受け入れることで、真の充実感を得られるでしょう。',
    isMasterNumber: false,
  },
  {
    number: 11,
    title: 'マスターインスピレーター',
    keywords: ['直感', '霊感', 'インスピレーション', '啓示', '理想主義'],
    description:
      'マスターナンバー11は、非常に高い霊的直感力を持つ特別な数字です。インスピレーションに満ち、目に見えない世界の声を聞き取る力があります。人々に希望と気づきを与えるメッセンジャーとしての使命を持っています。繊細すぎるがゆえにストレスを感じやすい面もありますが、その感受性こそが最大の武器です。地に足をつけながら、高い理想を追求してください。',
    isMasterNumber: true,
  },
  {
    number: 22,
    title: 'マスタービルダー',
    keywords: ['実現力', '大志', '建設', 'ビジョン', '実践的理想主義'],
    description:
      'マスターナンバー22は、壮大なビジョンを現実に変える力を持つ最も強力な数字の一つです。理想主義と実践力を兼ね備え、大規模なプロジェクトや社会的な変革を成し遂げる能力があります。4の安定性と11の直感力の両方を併せ持ち、夢を具体的な形にする才能に恵まれています。大きな責任を伴いますが、その分だけ偉大な業績を残すことができるでしょう。',
    isMasterNumber: true,
  },
  {
    number: 33,
    title: 'マスターティーチャー',
    keywords: ['奉仕', '癒し', '教導', '無条件の愛', '精神的指導者'],
    description:
      'マスターナンバー33は、最も崇高な精神性を持つ数字です。無条件の愛と深い慈悲心で、人々を癒し導く使命を持っています。教育者やヒーラーとしての才能に恵まれ、その存在自体が周囲に安らぎをもたらします。6の愛情と11の霊的直感力が融合した、非常に稀有なエネルギーです。自己犠牲に陥らず、自分自身も大切にすることで、最大限の力を発揮できるでしょう。',
    isMasterNumber: true,
  },
];

/**
 * Look up a numerology meaning by number.
 * Returns undefined if the number is not in the database.
 */
export function getNumerologyMeaning(
  num: number,
): NumerologyMeaning | undefined {
  return NUMEROLOGY_MEANINGS.find((m) => m.number === num);
}

/**
 * Number type labels in Japanese, used for display purposes.
 */
export const NUMEROLOGY_NUMBER_TYPES: Record<string, string> = {
  lifePathNumber: '運命数（ライフパス）',
  destinyNumber: '使命数（ディスティニー）',
  soulNumber: '魂の欲求数（ソウル）',
  personalityNumber: '人格数（パーソナリティ）',
  birthdayNumber: '誕生数（バースデー）',
  maturityNumber: '成熟数（マチュリティ）',
};

/**
 * Number type descriptions in Japanese.
 */
export const NUMEROLOGY_NUMBER_TYPE_DESCRIPTIONS: Record<string, string> = {
  lifePathNumber: '人生の道筋と核心的な目的を示す、最も重要な数です。',
  destinyNumber: '生まれ持った才能と能力、人生で達成すべき使命を示します。',
  soulNumber: '内なる動機と心からの望み、魂の本質を表します。',
  personalityNumber: '他者に与える第一印象と外面的な人格を示します。',
  birthdayNumber: '特別な才能や技能を示す、あなただけの贈り物です。',
  maturityNumber: '人生の後半に花開く、究極の到達点を示します。',
};
