import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { usePurchaseStore } from '../src/stores/purchase-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const initializePurchases = usePurchaseStore((s) => s.initialize);

  useEffect(() => {
    async function init() {
      try {
        await initializePurchases();
      } catch {
        // RevenueCat init may fail without keys
      } finally {
        await SplashScreen.hideAsync();
      }
    }
    init();
  }, [initializePurchases]);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#080810' },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="camera" />
        <Stack.Screen name="analyzing" />
        <Stack.Screen name="result" />
        <Stack.Screen name="numerology" />
        <Stack.Screen
          name="settings"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />
      </Stack>
    </>
  );
}
