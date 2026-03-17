// =============================================================================
// TENARAI - Root Layout
// =============================================================================

import React, { useCallback, useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Font from 'expo-font';
import { View } from 'react-native';

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        // TODO: Add custom fonts to assets/fonts/ and load them here
        // Example:
        // await Font.loadAsync({
        //   'Tenarai-Light': require('../assets/fonts/CustomFont-Light.ttf'),
        // });
      } catch {
        // Font loading failed; proceed with system fonts
      } finally {
        setFontsLoaded(true);
      }
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#080810' }} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerTransparent: true,
          headerTintColor: '#ffffff',
          headerStyle: { backgroundColor: 'transparent' },
          contentStyle: { backgroundColor: '#080810' },
          animation: 'fade',
        }}
      />
    </SafeAreaProvider>
  );
}
