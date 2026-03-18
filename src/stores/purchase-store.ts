import { create } from 'zustand';
import {
  checkEntitlement,
  initializeRevenueCat,
  restorePurchases,
  type EntitlementId,
} from '../services/revenue-cat';

interface PurchaseStore {
  isInitialized: boolean;
  entitlements: Record<EntitlementId, boolean>;
  isRestoring: boolean;

  initialize: () => Promise<void>;
  refreshEntitlements: () => Promise<void>;
  hasEntitlement: (id: EntitlementId) => boolean;
  restore: () => Promise<void>;
}

export const usePurchaseStore = create<PurchaseStore>((set, get) => ({
  isInitialized: false,
  entitlements: {
    numerology: false,
    compatibility: false,
    premium: false,
    unlimitedHistory: false,
  },
  isRestoring: false,

  initialize: async () => {
    await initializeRevenueCat();
    await get().refreshEntitlements();
    set({ isInitialized: true });
  },

  refreshEntitlements: async () => {
    const [numerology, compatibility, premium, unlimitedHistory] =
      await Promise.all([
        checkEntitlement('numerology'),
        checkEntitlement('compatibility'),
        checkEntitlement('premium'),
        checkEntitlement('unlimitedHistory'),
      ]);
    set({
      entitlements: { numerology, compatibility, premium, unlimitedHistory },
    });
  },

  hasEntitlement: (id) => get().entitlements[id],

  restore: async () => {
    set({ isRestoring: true });
    try {
      await restorePurchases();
      await get().refreshEntitlements();
    } finally {
      set({ isRestoring: false });
    }
  },
}));
