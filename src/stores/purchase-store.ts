// =============================================================================
// TENARAI Palm Reading App - Purchase Store
// =============================================================================

import { create } from 'zustand';

export interface PurchaseState {
  entitlements: Record<string, boolean>;
  isLoading: boolean;
}

export interface PurchaseActions {
  setEntitlement: (key: string, value: boolean) => void;
  checkEntitlements: () => Promise<void>;
  restorePurchases: () => Promise<void>;
}

const defaultEntitlements: Record<string, boolean> = {
  numerology: false,
  compatibility: false,
  premium: false,
  history_unlimited: false,
};

const initialState: PurchaseState = {
  entitlements: { ...defaultEntitlements },
  isLoading: false,
};

export const usePurchaseStore = create<PurchaseState & PurchaseActions>(
  (set, get) => ({
    ...initialState,

    setEntitlement: (key, value) =>
      set((state) => ({
        entitlements: { ...state.entitlements, [key]: value },
      })),

    checkEntitlements: async () => {
      set({ isLoading: true });
      try {
        // TODO: Integrate with actual IAP provider (e.g. RevenueCat)
        // For now, retain current entitlements as-is.
      } finally {
        set({ isLoading: false });
      }
    },

    restorePurchases: async () => {
      set({ isLoading: true });
      try {
        // TODO: Integrate with actual IAP provider (e.g. RevenueCat)
        // For now, retain current entitlements as-is.
      } finally {
        set({ isLoading: false });
      }
    },
  }),
);
