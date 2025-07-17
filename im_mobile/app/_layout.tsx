import { Stack } from "expo-router";
import { useTranslation } from 'react-i18next';

export default function RootLayout() {
  const { t } = useTranslation();
  return (
    <Stack screenOptions={{ headerBackVisible: false }}>
      <Stack.Screen name="index" options={{ title: t('home_screen.Home') }} />
      <Stack.Screen name="tabs" options={{ headerShown: false }} />
      <Stack.Screen name="Settings" options={{ title: t('settings.Settings') }} />
    </Stack>
  );
}