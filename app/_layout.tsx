import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TamaguiProvider } from 'tamagui';
import config from '../tamagui.config';

export default function RootLayout() {
  const { t } = useTranslation();
  return (
    <SafeAreaProvider>
      <TamaguiProvider config={config}>
        <Stack screenOptions={{ headerBackVisible: false }}>
          <Stack.Screen name='index' options={{ title: t('homeScreen.Home') }} />
          <Stack.Screen name='tabs' options={{ headerShown: false }} />
          <Stack.Screen name='Settings' options={{ title: t('settings.Settings') }} />
        </Stack>
      </TamaguiProvider>
    </SafeAreaProvider>

  );
}