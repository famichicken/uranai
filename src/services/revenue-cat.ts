import { Platform } from 'react-native';
import Purchases, {
  type CustomerInfo,
  type PurchasesPackage,
} from 'react-native-purchases';

const IOS_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? '';
const ANDROID_API_KEY = process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? '';

export const ENTITLEMENT_IDS = {
  numerology: 'numerology_pack',
  compatibility: 'compatibility_pack',
  premium: 'premium_reading',
  unlimitedHistory: 'unlimited_history',
} as const;

export type EntitlementId = keyof typeof ENTITLEMENT_IDS;

let isConfigured = false;

export async function initializeRevenueCat(): Promise<void> {
  if (isConfigured) return;

  const apiKey = Platform.OS === 'ios' ? IOS_API_KEY : ANDROID_API_KEY;
  if (!apiKey) {
    console.warn('RevenueCat API key not configured');
    return;
  }

  Purchases.configure({ apiKey });
  isConfigured = true;
}

export async function checkEntitlement(
  entitlement: EntitlementId
): Promise<boolean> {
  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const entitlementId = ENTITLEMENT_IDS[entitlement];
    return customerInfo.entitlements.active[entitlementId] !== undefined;
  } catch {
    return false;
  }
}

export async function getOfferings(): Promise<PurchasesPackage[]> {
  try {
    const offerings = await Purchases.getOfferings();
    return offerings.current?.availablePackages ?? [];
  } catch {
    return [];
  }
}

export async function purchasePackage(
  pkg: PurchasesPackage
): Promise<CustomerInfo> {
  const { customerInfo } = await Purchases.purchasePackage(pkg);
  return customerInfo;
}

export async function restorePurchases(): Promise<CustomerInfo> {
  return await Purchases.restorePurchases();
}
