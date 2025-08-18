import { useTheme } from '@/src/providers/ThemeProvider';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function DefaultLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: theme.secondary.val }, contentStyle: { backgroundColor: theme.primary.val }, headerTitleStyle: { color: theme.text.val }, headerTintColor: theme.text.val }}>
      <Stack.Screen name='Default' options={{ title: t('default.Default') }} />
      <Stack.Screen name='DefaultDetails' options={{ title: t('defaultDetails.DefaultDetails'), headerBackTitle: t('default.Back') }} />
    </Stack>
  );
}