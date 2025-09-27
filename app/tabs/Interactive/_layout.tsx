import { useTheme } from '@/src/providers/ThemeProvider';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function InteractiveLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: theme.secondary.val }, contentStyle: { backgroundColor: theme.primary.val }, headerTitleStyle: { color: theme.text.val }, headerTintColor: theme.text.val }}>
      <Stack.Screen name='Questionnaire' options={{ title: t('questionnaire.Questionnaire'), headerBackTitle: t('questionnaire.Back') }} />
      <Stack.Screen name='IndoorMap/index' options={{ title: t('indoorMap.IndoorMap'), headerBackTitle: t('indoorMap.Back') }} />
    </Stack>
  );
}