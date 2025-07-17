import { Tabs } from "expo-router";
import { useTranslation } from "react-i18next";
export default function TabLayout() {
  const { t } = useTranslation();
  return (
    <Tabs>
      <Tabs.Screen
        name="Default" options={{ title: t('default.Default'), headerShown: false }}
      />
      <Tabs.Screen
        name="Interactive" options={{ title: t('interactive.Interactive'), headerShown: false }}
      />
    </Tabs>
  );
}