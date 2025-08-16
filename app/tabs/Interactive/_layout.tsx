import { useTheme } from '@/src/providers/ThemeProvider';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function InteractiveLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: theme.secondary }, contentStyle: { backgroundColor: theme.primary }, headerTitleStyle: { color: theme.text }, headerTintColor: theme.text }}>
      <Stack.Screen name='Questionnaire' options={{ title: t('questionnaire.Questionnaire'), headerBackTitle: t('questionnaire.Back') }} />
      <Stack.Screen name='IndoorMap' options={{ title: t('indoorMap.IndoorMap'), headerBackTitle: t('indoorMap.Back') }} />
    </Stack>
  );
}