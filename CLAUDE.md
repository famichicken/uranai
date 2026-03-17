# TENARAI - AI Palm Reading App

## Project Overview
TENARAI is a mobile palm reading (手相占い) application built with React Native (Expo) and powered by Claude's vision API. Users photograph their palm and receive detailed fortune readings in Japanese.

## Tech Stack
- **Frontend**: React Native with Expo SDK 55, TypeScript, expo-router
- **State Management**: Zustand
- **Backend**: Supabase (Auth, Database, Edge Functions)
- **AI**: Claude API (claude-sonnet-4-20250514) with vision capabilities
- **Styling**: React Native StyleSheet with dark theme

## Project Structure
```
uranai/
├── app/                    # expo-router pages
│   ├── _layout.tsx         # Root layout
│   ├── index.tsx           # Home screen
│   ├── camera.tsx          # Camera capture screen
│   ├── result.tsx          # Reading result screen
│   └── history.tsx         # Past readings
├── src/
│   ├── components/         # Reusable UI components
│   ├── constants/          # App constants, theme colors
│   ├── services/           # API and Supabase clients
│   ├── stores/             # Zustand stores
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── supabase/
│   ├── functions/
│   │   └── analyze-palm/   # Edge Function for Claude API
│   └── migrations/         # Database migrations
├── assets/                 # Images, fonts
├── app.json                # Expo configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Key Features
1. **Palm Capture**: Camera integration to photograph left or right palm
2. **AI Analysis**: Claude vision API analyzes palm lines and provides fortune reading
3. **Structured Results**: Life line, head line, heart line, fate line, sun line, marriage line
4. **History**: View past readings stored in Supabase
5. **Dark Theme**: Mystical dark UI with gradient accents

## Development Commands
```bash
npm start          # Start Expo dev server
npm run ios        # Start on iOS simulator
npm run android    # Start on Android emulator
npm run web        # Start web version
```

## Environment Variables
- `EXPO_PUBLIC_SUPABASE_URL` - Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `ANTHROPIC_API_KEY` - Claude API key (used in Edge Function only)

## Database Schema
### tenarai_readings
- `id` (UUID, PK)
- `user_id` (UUID, FK to auth.users)
- `hand` ('left' | 'right')
- `image_url` (TEXT)
- `overall_fortune` (TEXT)
- `overall_score` (INTEGER, 1-100)
- `lines` (JSONB) - Array of line analysis objects
- `advice` (TEXT)
- `lucky_color` (TEXT)
- `lucky_number` (INTEGER, 1-99)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### tenarai_numerology
- `id` (UUID, PK)
- `user_id` (UUID, FK to auth.users)
- `birth_date` (DATE)
- `life_path_number` (INTEGER, 1-33)
- `destiny_number` (INTEGER, 1-33)
- `soul_number` (INTEGER, 1-33)
- `personality_number` (INTEGER, 1-33)
- `description` (TEXT)
- `compatibility` (JSONB)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

## AI Integration
The palm analysis flow:
1. User captures palm image with camera
2. Image is compressed and converted to base64
3. Base64 image is sent to Supabase Edge Function
4. Edge Function calls Claude API with vision + structured prompt
5. Claude returns JSON with line-by-line analysis
6. Result is parsed and displayed to user
7. Reading is saved to database

## Coding Conventions
- Use TypeScript strict mode
- Use functional components with hooks
- Use Zustand for global state
- Use expo-router for navigation (file-based routing)
- All user-facing text should be in Japanese
- Follow React Native best practices for performance
- Use absolute imports with `@/` path alias pointing to `./src`

## Theme
- Primary background: #0D0D1A (deep dark blue-black)
- Secondary background: #1A1A2E
- Accent: #E8B4B8 (soft pink/rose)
- Secondary accent: #A78BFA (purple)
- Text primary: #FFFFFF
- Text secondary: #9CA3AF
