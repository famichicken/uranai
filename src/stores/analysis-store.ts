import { create } from 'zustand';
import type { PalmAnalysisResult, HandType } from '../types/palm';
import { analyzePalmImage } from '../services/claude-api';

interface AnalysisStore {
  currentImageUri: string | null;
  currentImageBase64: string | null;
  hand: HandType;
  analysisResult: PalmAnalysisResult | null;
  isAnalyzing: boolean;
  error: string | null;

  setImage: (uri: string, base64: string) => void;
  setHand: (hand: HandType) => void;
  startAnalysis: () => Promise<void>;
  clearResult: () => void;
  clearError: () => void;
}

export const useAnalysisStore = create<AnalysisStore>((set, get) => ({
  currentImageUri: null,
  currentImageBase64: null,
  hand: 'right',
  analysisResult: null,
  isAnalyzing: false,
  error: null,

  setImage: (uri, base64) => set({ currentImageUri: uri, currentImageBase64: base64 }),

  setHand: (hand) => set({ hand }),

  startAnalysis: async () => {
    const { currentImageBase64 } = get();
    if (!currentImageBase64) {
      set({ error: '画像が選択されていません' });
      return;
    }

    set({ isAnalyzing: true, error: null });
    try {
      const result = await analyzePalmImage(currentImageBase64);
      set({ analysisResult: result, isAnalyzing: false });
    } catch (e) {
      const message = e instanceof Error ? e.message : '解析に失敗しました';
      set({ error: message, isAnalyzing: false });
    }
  },

  clearResult: () =>
    set({
      currentImageUri: null,
      currentImageBase64: null,
      analysisResult: null,
      error: null,
    }),

  clearError: () => set({ error: null }),
}));
