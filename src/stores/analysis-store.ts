// =============================================================================
// TENARAI Palm Reading App - Analysis Result Store
// =============================================================================

import { create } from 'zustand';

import type { PalmReadingResult } from '../types/palm';

export interface AnalysisState {
  result: PalmReadingResult | null;
  isAnalyzing: boolean;
  error: string | null;
  palmImage: string | null;
  hand: 'left' | 'right';
}

export interface AnalysisActions {
  setResult: (result: PalmReadingResult | null) => void;
  setAnalyzing: (isAnalyzing: boolean) => void;
  setError: (error: string | null) => void;
  setPalmImage: (uri: string | null) => void;
  setHand: (hand: 'left' | 'right') => void;
  reset: () => void;
}

const initialState: AnalysisState = {
  result: null,
  isAnalyzing: false,
  error: null,
  palmImage: null,
  hand: 'left',
};

export const useAnalysisStore = create<AnalysisState & AnalysisActions>(
  (set) => ({
    ...initialState,

    setResult: (result) => set({ result }),
    setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
    setError: (error) => set({ error }),
    setPalmImage: (palmImage) => set({ palmImage }),
    setHand: (hand) => set({ hand }),
    reset: () => set(initialState),
  }),
);
