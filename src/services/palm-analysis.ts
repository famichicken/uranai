// =============================================================================
// TENARAI Palm Reading App - Palm Analysis Prompt & Request Builder
// =============================================================================

/**
 * Detailed Japanese prompt that instructs Claude to analyze a palm image
 * and return structured JSON. The prompt specifies the exact output schema
 * so the response can be reliably parsed.
 */
export const PALM_ANALYSIS_PROMPT = `あなたはプロの手相鑑定士です。提供された手のひらの画像を詳細に分析し、以下のJSON形式で結果を返してください。

## 分析手順
1. まず、画像から各掌線（生命線、頭脳線、感情線、運命線、太陽線、財運線、結婚線）を検出してください。
2. 各線の長さ、深さ、明瞭度、分岐、特徴を評価してください。
3. 7つのカテゴリーについてスコアリングしてください。
4. 特殊紋（星紋、十字紋、島紋、格子紋、三角紋など）を検出してください。
5. 総合的な人物像を歴史上または架空の人物に例えてください。

## 出力JSON形式

必ず以下のスキーマに厳密に従ったJSONのみを返してください。説明文やマークダウンは不要です。

{
  "lines": {
    "life": {
      "detected": true/false,
      "confidence": 0.0〜1.0,
      "characteristics": ["特徴1", "特徴2"]
    },
    "head": { "detected": ..., "confidence": ..., "characteristics": [...] },
    "heart": { "detected": ..., "confidence": ..., "characteristics": [...] },
    "fate": { "detected": ..., "confidence": ..., "characteristics": [...] },
    "sun": { "detected": ..., "confidence": ..., "characteristics": [...] },
    "money": { "detected": ..., "confidence": ..., "characteristics": [...] },
    "marriage": { "detected": ..., "confidence": ..., "characteristics": [...] }
  },
  "categories": [
    {
      "category": "health",
      "label": "健康運",
      "emoji": "💪",
      "params": [
        { "name": "生命力", "value": 1〜100 },
        { "name": "体力", "value": 1〜100 },
        { "name": "精神力", "value": 1〜100 },
        { "name": "回復力", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "日本語での詳細な解説コメント",
      "evidence": "この判定の根拠となる手相の特徴"
    },
    {
      "category": "intellect",
      "label": "知性運",
      "emoji": "🧠",
      "params": [
        { "name": "分析力", "value": 1〜100 },
        { "name": "創造力", "value": 1〜100 },
        { "name": "直感力", "value": 1〜100 },
        { "name": "集中力", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    },
    {
      "category": "emotion",
      "label": "感情運",
      "emoji": "💖",
      "params": [
        { "name": "愛情深さ", "value": 1〜100 },
        { "name": "共感力", "value": 1〜100 },
        { "name": "感受性", "value": 1〜100 },
        { "name": "情緒安定", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    },
    {
      "category": "fate",
      "label": "運命運",
      "emoji": "⭐",
      "params": [
        { "name": "運勢の強さ", "value": 1〜100 },
        { "name": "転機の多さ", "value": 1〜100 },
        { "name": "目標達成力", "value": 1〜100 },
        { "name": "天命度", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    },
    {
      "category": "popularity",
      "label": "人気運",
      "emoji": "🌟",
      "params": [
        { "name": "カリスマ性", "value": 1〜100 },
        { "name": "社交性", "value": 1〜100 },
        { "name": "信頼度", "value": 1〜100 },
        { "name": "影響力", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    },
    {
      "category": "money",
      "label": "金運",
      "emoji": "💰",
      "params": [
        { "name": "収入力", "value": 1〜100 },
        { "name": "貯蓄力", "value": 1〜100 },
        { "name": "投資運", "value": 1〜100 },
        { "name": "財運の流れ", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    },
    {
      "category": "marriage",
      "label": "結婚運",
      "emoji": "💍",
      "params": [
        { "name": "出会い運", "value": 1〜100 },
        { "name": "相性の良さ", "value": 1〜100 },
        { "name": "絆の深さ", "value": 1〜100 },
        { "name": "家庭運", "value": 1〜100 }
      ],
      "score": 1〜100,
      "comment": "...",
      "evidence": "..."
    }
  ],
  "specialMarks": [
    {
      "name": "紋の名前",
      "detected": true/false,
      "description": "この紋の意味の日本語での説明"
    }
  ],
  "overallCharacter": {
    "name": "人物名",
    "reason": "なぜこの人物に例えられるかの日本語での説明"
  }
}

## 重要な注意事項
- すべてのスコア値は1〜100の整数で返してください。
- 各カテゴリーには必ず4つのパラメータを含めてください。
- commentとevidenceは日本語で詳細に記述してください。
- 検出できない線がある場合は detected: false とし、confidence を低く設定してください。
- 特殊紋は最低5つ（星紋、十字紋、島紋、格子紋、三角紋）について判定してください。
- JSONのみを返し、余分なテキストは含めないでください。`;

/**
 * Builds the request body for the Claude API palm analysis call.
 *
 * @param base64Image - The palm image as a base64 string (no data URI prefix).
 * @param hand - Which hand is being analyzed.
 * @returns The request body to send to the Supabase Edge Function.
 */
export function buildAnalysisRequest(
  base64Image: string,
  hand: 'left' | 'right'
): {
  image: string;
  hand: 'left' | 'right';
  prompt: string;
  model: string;
  max_tokens: number;
} {
  const handContext =
    hand === 'left'
      ? '左手（先天的な運勢・持って生まれた資質）'
      : '右手（後天的な運勢・努力で変わる運勢）';

  const fullPrompt = `${PALM_ANALYSIS_PROMPT}\n\n## 分析対象\nこの画像は${handContext}の手のひらです。この手の特徴に基づいて分析してください。`;

  return {
    image: base64Image,
    hand,
    prompt: fullPrompt,
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
  };
}
