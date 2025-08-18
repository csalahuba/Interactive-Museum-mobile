import themes from '@/src/design/themes/themes';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function DefaultLayout() {
  const { t } = useTranslation();
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: themes.light.secondary }, contentStyle: { backgroundColor: themes.light.primary } }}>
      <Stack.Screen name='Default' options={{ title: t('default.Default') }} />
      <Stack.Screen name='DefaultDetails/DefaultDetails' options={{ title: t('defaultDetails.DefaultDetails'), headerBackTitle: t('default.Back') }} />
    </Stack>
  );
}