/**
 * TENARAI Design Reference - Cosmic Mystical Theme
 *
 * This file serves as a visual design reference for the React Native implementation.
 * It defines the complete design system including colors, typography, spacing, and
 * component structures for all screens in the TENARAI app.
 *
 * DO NOT import this file in the React Native app.
 * Use it as a reference when implementing components with StyleSheet.
 */

// ============================================================
// DESIGN TOKENS
// ============================================================

export const Colors = {
  // Background gradient stops
  bg: {
    deep: '#080810',
    dark: '#0c0c1d',
    purple: '#1a1040',
    blue: '#0d1a3a',
  },

  // Accent colors
  accent: {
    purple: '#a78bfa',
    pink: '#f472b6',
    orange: '#fb923c',
    indigo: '#6366f1',
    cyan: '#22d3ee',
  },

  // Category colors
  category: {
    health: '#f87171',
    intellect: '#a78bfa',
    emotion: '#fb7185',
    fate: '#fbbf24',
    popularity: '#fb923c',
    money: '#34d399',
    marriage: '#22d3ee',
  },

  // Glass effects
  glass: {
    background: 'rgba(255, 255, 255, 0.04)',
    border: 'rgba(255, 255, 255, 0.08)',
    backgroundHover: 'rgba(255, 255, 255, 0.06)',
  },

  // Text
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    tertiary: 'rgba(255, 255, 255, 0.5)',
    muted: 'rgba(255, 255, 255, 0.4)',
    subtle: 'rgba(255, 255, 255, 0.2)',
  },

  // Tab bar
  tabBar: 'rgba(8, 8, 16, 0.92)',
};

export const Typography = {
  // Headings - Cormorant Garamond (serif, mystical feel)
  displayLarge: {
    fontFamily: 'Cormorant Garamond',
    fontWeight: '300',
    fontSize: 48,
    letterSpacing: 8,
  },
  displayMedium: {
    fontFamily: 'Cormorant Garamond',
    fontWeight: '400',
    fontSize: 28,
    letterSpacing: 4,
  },

  // Body - Noto Sans JP
  bodyLarge: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '400',
    fontSize: 13,
    lineHeight: 18,
  },

  // Labels
  labelUpper: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '500',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  labelAccent: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '600',
    fontSize: 12,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },

  // Score
  scoreXL: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '700',
    fontSize: 48,
  },
  scoreLG: {
    fontFamily: 'Noto Sans JP',
    fontWeight: '700',
    fontSize: 32,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 48,
};

export const BorderRadius = {
  card: 20,
  button: 14,
  buttonLarge: 16,
  small: 10,
  badge: 12,
  full: 9999,
};

export const Shadows = {
  glow: (color) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  }),
  glowStrong: (color) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 12,
  }),
};

// ============================================================
// SCREEN LAYOUTS (Reference Only)
// ============================================================

/**
 * HomeScreen Layout:
 * ┌─────────────────────────────────┐
 * │        CosmicBackground         │
 * │                                 │
 * │     AI PALM READING (label)     │
 * │        T E N A R A I            │
 * │        テナライ (sub)            │
 * │                                 │
 * │  ┌─────────────────────────┐    │
 * │  │   手相を鑑定する (CTA)    │    │
 * │  │  カメラで手のひらを撮影    │    │
 * │  └─────────────────────────┘    │
 * │                                 │
 * │  ┌─────────────────────────┐    │
 * │  │   数秘術で占う (2nd)      │    │
 * │  └─────────────────────────┘    │
 * │                                 │
 * │  RECENT READINGS                │
 * │  ┌───────────────────────┐      │
 * │  │ 2024/01/15  スコア:75  │      │
 * │  │ ルフィ（ONE PIECE）     │      │
 * │  └───────────────────────┘      │
 * │                                 │
 * │         設定・購入              │
 * └─────────────────────────────────┘
 */

/**
 * CameraScreen Layout:
 * ┌─────────────────────────────────┐
 * │  ✕                              │
 * │                                 │
 * │         Camera Preview          │
 * │                                 │
 * │    ╭─ ─ ─ ─ ─ ─ ─ ─ ─╮       │
 * │    │                   │       │
 * │    │   Hand Outline    │       │
 * │    │     Guide         │       │
 * │    │                   │       │
 * │    ╰─ ─ ─ ─ ─ ─ ─ ─ ─╯       │
 * │                                 │
 * │  手のひらを枠内に収めてください    │
 * │                                 │
 * │    ↻     ◉ (capture)           │
 * └─────────────────────────────────┘
 */

/**
 * AnalyzingScreen Layout:
 * ┌─────────────────────────────────┐
 * │        CosmicBackground         │
 * │          + Stars                │
 * │                                 │
 * │                                 │
 * │         ╭───╮                   │
 * │        ╱  ◉  ╲  (rotating orb) │
 * │        ╲     ╱                  │
 * │         ╰───╯                   │
 * │                                 │
 * │    手のひらを解析中...            │
 * │         ● ● ●                   │
 * │                                 │
 * └─────────────────────────────────┘
 */

/**
 * ResultScreen Layout:
 * ┌─────────────────────────────────┐
 * │     READING RESULT              │
 * │       鑑定結果                   │
 * │                                 │
 * │  ┌───── OVERALL SCORE ─────┐   │
 * │  │          75              │   │
 * │  └─────────────────────────┘   │
 * │                                 │
 * │      ╱╲  Radar Chart  ╱╲       │
 * │     ╱  ╲    7-axis   ╱  ╲      │
 * │    ╱    ╲            ╱    ╲     │
 * │                                 │
 * │  ┌─── あなたを例えると... ───┐   │
 * │  │  ルフィ（ONE PIECE）      │   │
 * │  │  [アニメキャラ]           │   │
 * │  │  仲間を巻き込む...       │   │
 * │  └─────────────────────────┘   │
 * │                                 │
 * │  SPECIAL MARKS (if any)         │
 * │  ✨ ますかけ線                   │
 * │                                 │
 * │  CATEGORIES                     │
 * │  ┌🫀 生命力・健康運 ── 75 ──┐  │
 * │  │ バイタリティに溢れ...      │  │
 * │  └─────────────────────────┘  │
 * │  ┌🧠 知性・才能 ──── 82 ──┐   │
 * │  │ 深い思考力と...          │   │
 * │  └─────────────────────────┘  │
 * │  ... (7 categories)             │
 * │                                 │
 * │  [保存してホームへ]              │
 * │  [もう一度鑑定する]              │
 * └─────────────────────────────────┘
 */

/**
 * DetailScreen (CategoryDetail) Layout:
 * ┌─────────────────────────────────┐
 * │  ← 戻る                        │
 * │                                 │
 * │          🫀                     │
 * │     生命力・健康運               │
 * │        生命線                   │
 * │                                 │
 * │  ┌──── AVERAGE ────┐           │
 * │  │       75         │           │
 * │  └─────────────────┘           │
 * │                                 │
 * │  PARAMETERS                     │
 * │  体力     ████████░░░  80      │
 * │  精神力   ███████░░░░  70      │
 * │  回復力   █████████░░  85      │
 * │  行動力   ██████░░░░░  65      │
 * │                                 │
 * │  AI COMMENT                     │
 * │  生命線が長くて深いため、        │
 * │  体力に恵まれています...         │
 * │                                 │
 * │  ▼ 根拠・解析の詳細             │
 * └─────────────────────────────────┘
 */

/**
 * NumerologyInput Layout:
 * ┌─────────────────────────────────┐
 * │  ← 戻る                        │
 * │      NUMEROLOGY                 │
 * │        数秘術                   │
 * │                                 │
 * │  ┌─────────────────────────┐   │
 * │  │ 生年月日                 │   │
 * │  │ [1990] / [01] / [15]    │   │
 * │  │                         │   │
 * │  │ お名前（日本語）         │   │
 * │  │ [田中 太郎           ]  │   │
 * │  │                         │   │
 * │  │ お名前（ローマ字）       │   │
 * │  │ [Tanaka Taro         ]  │   │
 * │  └─────────────────────────┘   │
 * │                                 │
 * │  ┌─────────────────────────┐   │
 * │  │       鑑定する            │   │
 * │  └─────────────────────────┘   │
 * └─────────────────────────────────┘
 */

/**
 * NumerologyResult Layout:
 * ┌─────────────────────────────────┐
 * │  ← 戻る                        │
 * │    NUMEROLOGY RESULT            │
 * │      数秘術の結果               │
 * │      田中 太郎                  │
 * │                                 │
 * │  ┌── ライフパスナンバー ──┐     │
 * │  │          5              │     │
 * │  │   冒険者・自由人         │     │
 * │  │   変化と自由を愛し...    │     │
 * │  └─────────────────────────┘    │
 * │                                 │
 * │  ┌── ディスティニーナンバー ─┐  │
 * │  │          8               │   │
 * │  │   実力者・成功者          │   │
 * │  │   ビジネスセンスに...     │   │
 * │  └──────────────────────────┘  │
 * │  ... (6 number cards)           │
 * │                                 │
 * │  [ホームに戻る]                 │
 * └─────────────────────────────────┘
 */

export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
};
