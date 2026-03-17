// =============================================================================
// TENARAI Palm Reading App - History Store
// =============================================================================

import { create } from 'zustand';

import type { PalmReadingResult } from '../types/palm';

export interface HistoryEntry {
  id: string;
  result: PalmReadingResult;
  palmImage: string;
  createdAt: string;
  hand: 'left' | 'right';
}

export interface HistoryState {
  entries: HistoryEntry[];
  maxEntries: number;
}

export interface HistoryActions {
  addEntry: (entry: HistoryEntry) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
}

const initialState: HistoryState = {
  entries: [],
  maxEntries: 5,
};

export const useHistoryStore = create<HistoryState & HistoryActions>(
  (set, get) => ({
    ...initialState,

    addEntry: (entry) =>
      set((state) => {
        const updated = [entry, ...state.entries];
        return {
          entries: updated.slice(0, state.maxEntries),
        };
      }),

    removeEntry: (id) =>
      set((state) => ({
        entries: state.entries.filter((e) => e.id !== id),
      })),

    clearHistory: () => set({ entries: [] }),
  }),
);
