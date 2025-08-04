import themes from '@/src/design/themes/themes';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function InteractiveLayout() {
  const { t } = useTranslation();
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: themes.light.secondary }, contentStyle: { backgroundColor: themes.light.primary } }}>
      <Stack.Screen name='StreetMap' options={{ title: t('streetMap.StreetMap') }} />
      <Stack.Screen name='MuseumInfo' options={{ title: t('museumInfo.MuseumInfo'), headerBackTitle: t('museumInfo.Back') }} />
      <Stack.Screen name='Questionnaire' options={{ title: t('questionnaire.Questionnaire'), headerBackTitle: t('questionnaire.Back') }} />
      <Stack.Screen name='IndoorMap' options={{ title: t('indoorMap.IndoorMap'), headerBackTitle: t('indoorMap.Back') }} />
    </Stack>
  );
}