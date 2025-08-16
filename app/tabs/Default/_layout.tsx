import { useTheme } from '@/src/providers/ThemeProvider';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function DefaultLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  console.log(theme);

  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: theme.secondary }, contentStyle: { backgroundColor: theme.primary }, headerTitleStyle: { color: theme.text }, headerTintColor: theme.text }}>
      <Stack.Screen name='Default' options={{ title: t('default.Default') }} />
      <Stack.Screen name='DefaultDetails' options={{ title: t('defaultDetails.DefaultDetails'), headerBackTitle: t('default.Back') }} />
    </Stack>
  );
}