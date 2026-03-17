// @ts-nocheck - Deno Edge Function (runs in Supabase, not in the React Native app)
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const SYSTEM_PROMPT = `あなたは熟練した手相鑑定師「TENARAI」です。ユーザーから送られた手のひらの画像を分析し、手相占いの結果を提供してください。

以下の手相の線を分析してください：
1. 生命線（Life Line）- 健康状態、生命力、人生の大きな変化
2. 知能線（Head Line）- 知性、思考パターン、創造性
3. 感情線（Heart Line）- 感情、恋愛、人間関係
4. 運命線（Fate Line）- キャリア、成功、人生の方向性
5. 太陽線（Sun Line）- 名声、幸運、芸術的才能
6. 結婚線（Marriage Line）- 恋愛関係、結婚の可能性

必ず以下のJSON形式で回答してください。日本語で回答してください：
{
  "overall_fortune": "総合運勢の説明（2〜3文）",
  "overall_score": 1から100の数値,
  "lines": [
    {
      "name": "線の名前",
      "name_en": "Line name in English",
      "description": "この線の詳細な分析（2〜3文）",
      "score": 1から100の数値,
      "keywords": ["キーワード1", "キーワード2", "キーワード3"]
    }
  ],
  "advice": "今後のアドバイス（2〜3文）",
  "lucky_color": "ラッキーカラー",
  "lucky_number": 1から99の数値
}

注意事項：
- 楽しく前向きな鑑定を心がけてください
- ネガティブな結果でも、改善のヒントやポジティブな側面を含めてください
- 手のひらが明確に写っていない場合は、その旨を伝えてください
- JSON以外のテキストは含めないでください`

serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const { image, hand } = await req.json() as { image: string; hand: 'left' | 'right' }

    if (!image) {
      return new Response(
        JSON.stringify({ error: '画像データが必要です' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (!hand || (hand !== 'left' && hand !== 'right')) {
      return new Response(
        JSON.stringify({ error: '手の指定（left または right）が必要です' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const handLabel = hand === 'left' ? '左手' : '右手'

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2048,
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
                  data: image,
                },
              },
              {
                type: 'text',
                text: `この${handLabel}の手相を鑑定してください。JSON形式で結果を返してください。`,
              },
            ],
          },
        ],
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      console.error('Anthropic API error:', response.status, errorBody)
      return new Response(
        JSON.stringify({ error: '手相の分析に失敗しました。もう一度お試しください。' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const data = await response.json()

    // Extract the text content from Claude's response
    const textContent = data.content?.find(
      (block: { type: string }) => block.type === 'text'
    )

    if (!textContent?.text) {
      return new Response(
        JSON.stringify({ error: '分析結果の取得に失敗しました' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Parse the JSON from Claude's response
    let result
    try {
      // Try to extract JSON from the response (handle potential markdown code blocks)
      const jsonMatch = textContent.text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found in response')
      }
    } catch (parseError) {
      console.error('Failed to parse Claude response:', textContent.text)
      return new Response(
        JSON.stringify({ error: '分析結果の解析に失敗しました。もう一度お試しください。' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ success: true, result, hand }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Unexpected error:', error)
    return new Response(
      JSON.stringify({ error: '予期しないエラーが発生しました。もう一度お試しください。' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
