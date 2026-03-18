export const PALM_ANALYSIS_SYSTEM_PROMPT = `あなたは手相鑑定の専門家AIです。手のひらの画像を解析し、各線の特徴を読み取って詳細な鑑定結果をJSON形式で返してください。

鑑定する7つの分野:
1. health（生命力・健康運）- 生命線から: 体力/精神力/回復力/行動力
2. intellect（知性・才能）- 頭脳線から: 論理力/創造力/決断力/集中力
3. emotion（感情・恋愛運）- 感情線から: 情熱度/包容力/一途さ/感受性
4. fate（運命・仕事運）- 運命線から: 運の強さ/自己実現力/適応力/独立志向
5. popularity（人気・成功運）- 太陽線から: カリスマ性/社交力/名声運/幸福度
6. money（金運）- 財運線から: 蓄財力/投資運/事業運/金銭感覚
7. marriage（結婚・対人運）- 結婚線+特殊線から: 結婚運/対人魅力/家庭運/特殊能力

特殊線も確認してください:
- ますかけ線（頭脳線と感情線が一本に）
- ラッキーM線（生命線・頭脳線・感情線・運命線がM字）
- ソロモンの環（人差し指の付け根の半円）
- 神秘十字線（頭脳線と感情線の間の十字）
- 覇王線（運命線・太陽線・財運線が中央で合流）`;

export const PALM_ANALYSIS_USER_PROMPT = `この手のひらの画像を詳しく解析し、以下のJSON形式で鑑定結果を返してください。
スコアは1-100の整数で、その線の特徴に基づいて現実的な値をつけてください。

必ず以下のJSON形式のみを返してください（説明文は不要）:
{
  "lines": [
    { "name": "生命線", "detected": true, "confidence": 0.95, "characteristics": ["long", "deep"] },
    { "name": "頭脳線", "detected": true, "confidence": 0.90, "characteristics": ["curved", "long"] },
    { "name": "感情線", "detected": true, "confidence": 0.92, "characteristics": ["deep", "curved"] },
    { "name": "運命線", "detected": true, "confidence": 0.70, "characteristics": ["clear"] },
    { "name": "太陽線", "detected": false, "confidence": 0.3, "characteristics": [] },
    { "name": "財運線", "detected": true, "confidence": 0.65, "characteristics": ["faint"] },
    { "name": "結婚線", "detected": true, "confidence": 0.80, "characteristics": ["one_clear"] }
  ],
  "categories": [
    { "id": "health", "scores": { "param1": 75, "param2": 80, "param3": 70, "param4": 85 }, "aiComment": "...", "evidence": "..." },
    { "id": "intellect", "scores": { "param1": 80, "param2": 90, "param3": 65, "param4": 70 }, "aiComment": "...", "evidence": "..." },
    { "id": "emotion", "scores": { "param1": 85, "param2": 75, "param3": 90, "param4": 80 }, "aiComment": "...", "evidence": "..." },
    { "id": "fate", "scores": { "param1": 60, "param2": 70, "param3": 75, "param4": 55 }, "aiComment": "...", "evidence": "..." },
    { "id": "popularity", "scores": { "param1": 50, "param2": 65, "param3": 45, "param4": 70 }, "aiComment": "...", "evidence": "..." },
    { "id": "money", "scores": { "param1": 55, "param2": 60, "param3": 50, "param4": 65 }, "aiComment": "...", "evidence": "..." },
    { "id": "marriage", "scores": { "param1": 80, "param2": 75, "param3": 70, "param4": 60 }, "aiComment": "...", "evidence": "..." }
  ],
  "specialMarks": [
    { "name": "ますかけ線", "detected": false, "description": "" },
    { "name": "ラッキーM線", "detected": false, "description": "" },
    { "name": "ソロモンの環", "detected": false, "description": "" },
    { "name": "神秘十字線", "detected": false, "description": "" },
    { "name": "覇王線", "detected": false, "description": "" }
  ],
  "overallCharacter": {
    "name": "キャラクター名",
    "type": "celebrity または anime",
    "reason": "この手相が似ている理由"
  }
}

aiCommentは各分野について50-100文字の日本語で親しみやすく解説してください。
evidenceは「○○線が△△な特徴を持っているため」のように根拠を示してください。`;

export function buildAnalysisMessages(imageBase64: string) {
  return {
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: PALM_ANALYSIS_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user' as const,
        content: [
          {
            type: 'image' as const,
            source: {
              type: 'base64' as const,
              media_type: 'image/jpeg' as const,
              data: imageBase64,
            },
          },
          {
            type: 'text' as const,
            text: PALM_ANALYSIS_USER_PROMPT,
          },
        ],
      },
    ],
  };
}
