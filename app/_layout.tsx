import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { CartProvider } from './CartContext';
import { OrderProvider } from './OrderContext';
import { AuthProvider } from './AuthContext';
import { UserModeProvider } from './UserModeContext';
import { MagnifyProvider } from './MagnifyContext';
import { LanguageProvider } from './LanguageContext';
import { TrackingProvider } from './TrackingContext';



export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <UserModeProvider>
        <LanguageProvider>
          <MagnifyProvider>
            <TrackingProvider>
              <CartProvider>
                <OrderProvider>
                  <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="landing" options={{ headerShown: false }} />
          <Stack.Screen name="home" options={{ headerShown: false }} />
          <Stack.Screen name="restaurant" options={{ headerShown: false }} />
          <Stack.Screen name="cart" options={{ headerShown: false }} />
          <Stack.Screen name="address" options={{ headerShown: false }} />
          <Stack.Screen name="add-address" options={{ headerShown: false }} />
          <Stack.Screen name="checkout" options={{ headerShown: false }} />
          <Stack.Screen name="card-payment" options={{ headerShown: false }} />
          <Stack.Screen name="home-disabled" options={{ headerShown: false }} />
          <Stack.Screen name="home-illiterate" options={{ headerShown: false }} />
          <Stack.Screen name="voice-search" options={{ headerShown: false }} />
          <Stack.Screen name="voice-order-confirm" options={{ headerShown: false }} />
          <Stack.Screen name="order-confirmation" options={{ headerShown: false }} />
          <Stack.Screen name="chat" options={{ headerShown: false }} />
          <Stack.Screen name="cancel-order" options={{ headerShown: false }} />
          <Stack.Screen name="search" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="signin" options={{ headerShown: false }} />
          <Stack.Screen name="account" options={{ headerShown: false }} />
          <Stack.Screen name="analytics" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
                    <StatusBar style="auto" />
                  </ThemeProvider>
                </OrderProvider>
              </CartProvider>
            </TrackingProvider>
          </MagnifyProvider>
        </LanguageProvider>
      </UserModeProvider>
    </AuthProvider>
  );
}
