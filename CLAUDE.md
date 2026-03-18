# TENARAI（テナライ）- AI手相×数秘術 占いアプリ

## プロジェクト概要
スマホカメラで手のひらを撮影 → Claude API (Vision) が画像解析 → 7分野の詳細鑑定＋パラメータ可視化＋キャラ例え

## 技術スタック
- **フレームワーク**: React Native (Expo SDK 52+, Expo Router)
- **言語**: TypeScript
- **AI画像解析**: Claude API (claude-sonnet-4-20250514) Vision
- **バックエンド**: Supabase (Auth, PostgreSQL, Edge Functions)
- **課金**: RevenueCat (iOS/Android IAP統合)
- **状態管理**: Zustand
- **チャート描画**: react-native-svg
- **カメラ**: expo-camera
- **画像処理**: expo-image-manipulator

## ディレクトリ構成
```
├── CLAUDE.md              # このファイル
├── app/                   # Expo Router pages
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # ホーム画面
│   ├── camera.tsx         # カメラ撮影画面
│   ├── analyzing.tsx      # 解析中アニメーション画面
│   ├── result/
│   │   ├── index.tsx      # 結果サマリー画面（レーダーチャート＋総合キャラ）
│   │   └── [categoryId].tsx  # 分野別詳細画面
│   ├── numerology/        # 数秘術（IAP）
│   │   ├── input.tsx      # 生年月日・名前入力
│   │   └── result.tsx     # 数秘術結果
│   └── settings.tsx       # 設定・購入画面
├── src/
│   ├── components/
│   │   ├── CosmicBackground.tsx  # 宇宙的背景（LinearGradient＋星アニメ）
│   │   ├── GlassCard.tsx         # Glassmorphismカード
│   │   ├── RadarChart.tsx        # レーダーチャート（react-native-svg）
│   │   ├── ScoreBar.tsx          # スコアバー
│   │   ├── CategoryCard.tsx      # 分野カード（一覧用）
│   │   ├── CharacterMatch.tsx    # キャラ例えカード
│   │   ├── EvidencePanel.tsx     # 根拠表示パネル（折り畳み）
│   │   ├── PalmOverlay.tsx       # 手のひら画像上の線ハイライト
│   │   ├── SpecialMarkBadge.tsx  # 特殊線バッジ（ますかけ線等）
│   │   └── CameraGuide.tsx      # カメラガイド枠
│   ├── services/
│   │   ├── claude-api.ts          # Claude API呼び出し（Vision）
│   │   ├── palm-analysis.ts      # 手相解析ロジック＋プロンプト
│   │   ├── numerology.ts         # 数秘術計算ロジック
│   │   ├── supabase.ts           # Supabase初期化
│   │   └── revenue-cat.ts        # RevenueCat初期化・課金管理
│   ├── stores/
│   │   ├── analysis-store.ts     # 鑑定結果状態管理
│   │   ├── purchase-store.ts     # 課金状態管理
│   │   └── history-store.ts      # 履歴管理
│   ├── types/
│   │   └── palm.ts               # 型定義
│   ├── constants/
│   │   ├── characters.ts         # キャラ例えデータベース
│   │   ├── palm-meanings.ts      # 手相の意味辞書
│   │   └── numerology-meanings.ts # 数秘術の意味辞書
│   └── utils/
│       ├── image.ts              # 画像前処理
│       └── score.ts              # スコア計算ユーティリティ
├── assets/                # フォント、画像等
├── supabase/
│   ├── migrations/        # DBマイグレーション
│   └── functions/         # Edge Functions（APIキー保護用）
│       └── analyze-palm/  # Claude API呼び出し（サーバーサイド）
└── app.json               # Expo設定
```

## 課金モデル
- **アプリ本体（有料アプリ）**: ¥480〜¥980 → 手相7分野の鑑定
- **数秘術パック（IAP）**: ¥320 → Non-Consumable
- **相性診断パック（IAP）**: ¥320 → Non-Consumable
- **プレミアム鑑定（IAP）**: ¥480 → Non-Consumable
- **履歴無制限（IAP）**: ¥240 → Non-Consumable
- RevenueCatで管理、Entitlement方式で機能開放

## 手相鑑定 7分野
1. 🫀 生命力・健康運（生命線）→ 体力/精神力/回復力/行動力
2. 🧠 知性・才能（頭脳線）→ 論理力/創造力/決断力/集中力
3. ❤️ 感情・恋愛運（感情線）→ 情熱度/包容力/一途さ/感受性
4. 🌟 運命・仕事運（運命線）→ 運の強さ/自己実現力/適応力/独立志向
5. ☀️ 人気・成功運（太陽線）→ カリスマ性/社交力/名声運/幸福度
6. 💰 金運（財運線）→ 蓄財力/投資運/事業運/金銭感覚
7. 💍 結婚・対人運（結婚線+特殊線）→ 結婚運/対人魅力/家庭運/特殊能力

## Claude API プロンプト設計
### 基本プロンプト（palm-analysis.ts）
手のひら画像をbase64で送信し、JSON形式で以下を返却させる:
- 各線の検出結果（detected, confidence, characteristics）
- 7分野のスコア（各4パラメータ, 1-100）
- AIコメント（日本語）
- 根拠（どの線のどの特徴を見て判断したか）
- キャラ例え（芸能人or漫画キャラ + 理由）
- 特殊線の検出（ますかけ線、ラッキーM線、ソロモンの環、神秘十字線、覇王線）

### APIキーの保護
- クライアントから直接Claude APIを叩かない
- Supabase Edge Function経由でAPI呼び出し
- Edge FunctionにANTHROPIC_API_KEYを環境変数として設定

## 数秘術ロジック（numerology.ts）
- ライフパスナンバー: 生年月日の各桁を合算→1桁（マスターナンバー11,22,33は保持）
- ディスティニーナンバー: フルネーム→ローマ字→各文字の数値合算
- ソウルナンバー: 母音のみ合算
- パーソナリティナンバー: 子音のみ合算
- バースデーナンバー: 誕生日の日のみ
- マチュリティナンバー: ライフパス + ディスティニー

## Supabase DB設計
### テーブル
```sql
-- 鑑定履歴
create table tenarai_readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  image_url text,
  result jsonb not null,
  special_marks jsonb,
  overall_character jsonb,
  hand text check (hand in ('left', 'right')),
  created_at timestamptz default now()
);

-- 数秘術結果
create table tenarai_numerology (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  birth_date date not null,
  full_name text not null,
  result jsonb not null,
  created_at timestamptz default now()
);
```

## UIデザイン方針（※ design-reference.jsx を必ず参照すること）

**重要**: プロジェクトルートに `design-reference.jsx` ファイルがある。
これはFigma占いアプリテンプレートのデザインを反映した完成版プロトタイプ（React）。
各画面のレイアウト、色、フォント、コンポーネント構成はこのファイルに準拠すること。
React NativeへはStyleSheetに変換し、LinearGradientはexpo-linear-gradientを使う。

### デザインテーマ: Cosmic Mystical
- **背景**: radial-gradient多重（#080810, #0c0c1d, #1a1040, #0d1a3a）で宇宙的な深み
- **星の演出**: 小さな光点が瞬くアニメーション（react-native-reanimated）
- **カード**: Glassmorphism（背景blur + 極薄白 rgba(255,255,255,0.04) + 薄ボーダー）
- **アクセント**: Purple=#a78bfa, Pink=#f472b6, Orange=#fb923c, Indigo=#6366f1, Cyan=#22d3ee
- **分野カラー**: health=#f87171, intellect=#a78bfa, emotion=#fb7185, fate=#fbbf24, popularity=#fb923c, money=#34d399, marriage=#22d3ee
- **タイポグラフィ**:
  - 見出し/装飾: Cormorant Garamond (300/400) — 神秘的なセリフ体
  - 本文: Noto Sans JP (400/500/600/700)
  - ラベル: 英字は letterSpacing 3-8、uppercase
- **コーナー半径**: カード=20, ボタン=14-16, 小パーツ=10-12
- **グロー効果**: 重要カードにはboxShadow `0 0 40px ${color}15` を付与
- **タブバー**: 背景blur + rgba(8,8,16,0.92)

### 画面一覧（design-reference.jsx内の対応コンポーネント）
| 画面 | design-reference内 | React Native実装先 |
|------|--------------------|--------------------|
| ホーム | HomeScreen | app/index.tsx |
| カメラ | CameraScreen | app/camera.tsx |
| 解析中 | AnalyzingScreen | app/analyzing.tsx |
| 結果サマリー | ResultScreen | app/result/index.tsx |
| 分野別詳細 | DetailScreen | app/result/[categoryId].tsx |
| 数秘術入力 | NumerologyInput | app/numerology/input.tsx |
| 数秘術結果 | NumerologyResult | app/numerology/result.tsx |

### 共通コンポーネント（design-reference.jsx → React Nativeに変換）
| Webコンポーネント | RNコンポーネント | 実装ポイント |
|-------------------|-----------------|-------------|
| CosmicBg | CosmicBackground.tsx | LinearGradient + Reanimated星アニメ |
| GlassCard | GlassCard.tsx | BlurView(expo-blur) + 薄ボーダー |
| RadarChart | RadarChart.tsx | react-native-svg（そのまま移植可） |
| ScoreBar | ScoreBar.tsx | Animated.View でバーアニメーション |

## 開発順序（Phase）
### Phase 1: MVP（まずここから）
1. Expoプロジェクト初期化
2. カメラ撮影画面
3. Claude API連携（Supabase Edge Function経由）
4. 結果サマリー画面（レーダーチャート）
5. 分野別詳細画面

### Phase 2: UX強化
6. 手のひらガイド表示
7. 線ハイライト表示
8. 鑑定履歴保存
9. RevenueCat課金統合

### Phase 3: 追加機能
10. 数秘術モジュール
11. 相性診断
12. SNSシェア機能
13. ストア公開準備

## 開発時の注意
- `npx expo install` でパッケージ追加（互換性保証）
- EAS Build使用（eas.json設定必要）
- iOS/Androidでカメラ権限の設定必要（app.json の plugins）
- 画像はリサイズしてからAPI送信（コスト削減）
- Claude APIレスポンスのJSON parseは必ずtry-catchで
