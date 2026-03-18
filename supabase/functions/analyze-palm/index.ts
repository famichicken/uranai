// Supabase Edge Function: analyze-palm
// Proxies palm image analysis requests to Claude API (Vision)
// Deploy: supabase functions deploy analyze-palm
// Set secret: supabase secrets set ANTHROPIC_API_KEY=sk-ant-...

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

const SYSTEM_PROMPT = `あなたは手相鑑定の専門家AIです。手のひらの画像を解析し、各線の特徴を読み取って詳細な鑑定結果をJSON形式で返してください。

鑑定する7つの分野:
1. health（生命力・健康運）- 生命線から: 体力/精神力/回復力/行動力
2. intellect（知性・才能）- 頭脳線から: 論理力/創造力/決断力/集中力
3. emotion（感情・恋愛運）- 感情線から: 情熱度/包容力/一途さ/感受性
4. fate（運命・仕事運）- 運命線から: 運の強さ/自己実現力/適応力/独立志向
5. popularity（人気・成功運）- 太陽線から: カリスマ性/社交力/名声運/幸福度
6. money（金運）- 財運線から: 蓄財力/投資運/事業運/金銭感覚
7. marriage（結婚・対人運）- 結婚線+特殊線から: 結婚運/対人魅力/家庭運/特殊能力

特殊線も確認: ますかけ線、ラッキーM線、ソロモンの環、神秘十字線、覇王線`;

const USER_PROMPT = `この手のひらの画像を詳しく解析し、以下のJSON形式で鑑定結果を返してください。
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
    { "id": "health", "scores": { "param1": 75, "param2": 80, "param3": 70, "param4": 85 }, "aiComment": "日本語コメント50-100字", "evidence": "根拠" },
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
  "overallCharacter": { "name": "キャラクター名", "type": "celebrity", "reason": "理由" }
}

aiCommentは各分野について50-100文字の日本語で親しみやすく解説してください。
evidenceは「○○線が△△な特徴を持っているため」のように根拠を示してください。`;

Deno.serve(async (req: Request) => {
  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('ANTHROPIC_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { imageBase64 } = await req.json();
    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: 'imageBase64 is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/jpeg',
                  data: imageBase64,
                },
              },
              {
                type: 'text',
                text: USER_PROMPT,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(
        JSON.stringify({ error: `Claude API error: ${response.status}`, details: errorText }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const claudeResponse = await response.json();
    const textContent = claudeResponse.content?.find(
      (block: { type: string }) => block.type === 'text'
    );

    if (!textContent?.text) {
      return new Response(
        JSON.stringify({ error: 'No text response from Claude' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Extract JSON from the response (may be wrapped in markdown code blocks)
    let jsonStr = textContent.text;
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1];
    }

    const analysisResult = JSON.parse(jsonStr.trim());

    return new Response(
      JSON.stringify(analysisResult),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }
    );
  }
});
