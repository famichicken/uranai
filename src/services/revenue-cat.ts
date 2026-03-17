// =============================================================================
// TENARAI Palm Reading App - RevenueCat Integration (Stub)
// =============================================================================
// TODO: Replace stubs with real RevenueCat SDK calls once the package is installed.
// Install: npx expo install react-native-purchases
// Docs: https://www.revenuecat.com/docs/getting-started/installation/reactnative
// =============================================================================

// ---------------------------------------------------------------------------
// Product IDs - must match RevenueCat dashboard configuration
// ---------------------------------------------------------------------------

export const PRODUCT_IDS = {
  /** One-time purchase: unlocks numerology readings. */
  NUMEROLOGY_PACK: 'numerology_pack',
  /** One-time purchase: unlocks compatibility analysis. */
  COMPATIBILITY_PACK: 'compatibility_pack',
  /** Subscription: unlocks all premium features. */
  PREMIUM_PACK: 'premium_pack',
  /** One-time purchase: removes history limit. */
  HISTORY_UNLIMITED: 'history_unlimited',
} as const;

export type ProductId = (typeof PRODUCT_IDS)[keyof typeof PRODUCT_IDS];

// ---------------------------------------------------------------------------
// Entitlement IDs - must match RevenueCat dashboard configuration
// ---------------------------------------------------------------------------

export const ENTITLEMENT_IDS = {
  /** Grants access to numerology features. */
  NUMEROLOGY: 'numerology',
  /** Grants access to compatibility analysis. */
  COMPATIBILITY: 'compatibility',
  /** Grants access to all premium features. */
  PREMIUM: 'premium',
  /** Grants unlimited reading history storage. */
  HISTORY_UNLIMITED: 'history_unlimited',
} as const;

export type EntitlementId = (typeof ENTITLEMENT_IDS)[keyof typeof ENTITLEMENT_IDS];

// ---------------------------------------------------------------------------
// Initialization
// ---------------------------------------------------------------------------

/**
 * Initializes the RevenueCat SDK with the appropriate API key.
 * Should be called once during app startup.
 *
 * TODO: Replace with actual RevenueCat Purchases.configure() call.
 * Example:
 *   import Purchases from 'react-native-purchases';
 *   Purchases.configure({ apiKey: REVENUE_CAT_API_KEY });
 */
export async function initRevenueCat(): Promise<void> {
  // TODO: Initialize RevenueCat SDK
  // import Purchases from 'react-native-purchases';
  // const apiKey = Platform.OS === 'ios'
  //   ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY
  //   : process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY;
  // await Purchases.configure({ apiKey });
  console.warn('[RevenueCat] Using stub implementation. Configure real SDK for production.');
}

// ---------------------------------------------------------------------------
// Entitlement checks
// ---------------------------------------------------------------------------

/**
 * Checks whether the user currently has a given entitlement active.
 *
 * TODO: Replace with actual RevenueCat entitlement check.
 * Example:
 *   const customerInfo = await Purchases.getCustomerInfo();
 *   return customerInfo.entitlements.active[entitlementId] !== undefined;
 *
 * @param entitlementId - The entitlement identifier to check.
 * @returns True if the user has the entitlement, false otherwise.
 */
export async function checkEntitlement(entitlementId: string): Promise<boolean> {
  // TODO: Implement real entitlement check via RevenueCat SDK
  console.warn(`[RevenueCat] Stub: checkEntitlement('${entitlementId}') returning false.`);
  return false;
}

// ---------------------------------------------------------------------------
// Purchases
// ---------------------------------------------------------------------------

/**
 * Initiates a purchase flow for the specified product package.
 *
 * TODO: Replace with actual RevenueCat purchase flow.
 * Example:
 *   const offerings = await Purchases.getOfferings();
 *   const pkg = offerings.current?.availablePackages.find(p => p.identifier === packageId);
 *   if (pkg) {
 *     const { customerInfo } = await Purchases.purchasePackage(pkg);
 *     return customerInfo.entitlements.active[packageId] !== undefined;
 *   }
 *
 * @param packageId - The package identifier to purchase.
 * @returns True if the purchase was successful, false otherwise.
 */
export async function purchasePackage(packageId: string): Promise<boolean> {
  // TODO: Implement real purchase flow via RevenueCat SDK
  console.warn(`[RevenueCat] Stub: purchasePackage('${packageId}') returning false.`);
  return false;
}
