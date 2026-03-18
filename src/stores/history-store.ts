import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ReadingRecord, PalmAnalysisResult, HandType } from '../types/palm';

const MAX_FREE_HISTORY = 5;

interface HistoryStore {
  readings: ReadingRecord[];

  addReading: (
    imageUri: string,
    result: PalmAnalysisResult,
    hand: HandType
  ) => void;
  removeReading: (id: string) => void;
  clearHistory: () => void;
  getRecentReadings: (limit?: number) => ReadingRecord[];
}

export const useHistoryStore = create<HistoryStore>()(
  persist(
    (set, get) => ({
      readings: [],

      addReading: (imageUri, result, hand) => {
        const newReading: ReadingRecord = {
          id: `reading_${Date.now()}`,
          imageUri,
          result,
          hand,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          readings: [newReading, ...state.readings].slice(0, MAX_FREE_HISTORY),
        }));
      },

      removeReading: (id) =>
        set((state) => ({
          readings: state.readings.filter((r) => r.id !== id),
        })),

      clearHistory: () => set({ readings: [] }),

      getRecentReadings: (limit = 3) => get().readings.slice(0, limit),
    }),
    {
      name: 'tenarai-history',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
