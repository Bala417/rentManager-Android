import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from 'expo-router/react-navigation';
import { PortalHost } from '@rn-primitives/portal';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import Headers from '@/components/Headers';
import {
  SafeAreaView,
  SafeAreaProvider,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { View } from 'react-native';
export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

import { NavigationBar } from 'expo-navigation-bar';
import { Platform } from 'react-native';
import { useEffect } from 'react';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  NavigationBar.setStyle(colorScheme === 'dark' ? 'dark' : 'light');

  return (
    <SafeAreaProvider>
      <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
        {/* <StatusBar key={colorScheme} style={colorScheme === 'dark' ? 'dark' : 'light'} /> */}
        <Stack>
          <Stack.Screen name="(tabs)" options={{ header: () => <Headers /> }} />
          {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
        </Stack>
        <PortalHost />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
