import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";

export default function InteractiveLayout() {
  const { t } = useTranslation();
  return (
    <Stack>
      <Stack.Screen name="StreetMap" options={{ title: t('street_map.StreetMap') }} />
      <Stack.Screen name="MuseumInfo" options={{ title: t('museum_info.MuseumInfo'), headerBackTitle: t('museum_info.Back') }} />
      <Stack.Screen name="Questionnaire" options={{ title: t('questionnaire.Questionnaire'), headerBackTitle: t('questionnaire.Back') }} />
      <Stack.Screen name="IndoorMap" options={{ title: t('indoor_map.IndoorMap'), headerBackTitle: t('indoor_map.Back') }} />
    </Stack>
  );
}