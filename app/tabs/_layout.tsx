import MyTabs from '@/src/components/MyTabs';
import tabStyle from '@/src/designs/styles/tabStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  return (
    <Tabs screenOptions={{
      tabBarStyle: tabStyle(theme).barStyle,
      headerShown: false
    }}>
      <Tabs.Screen
        name='Default' options={{
          title: t('default.Default'), tabBarButton: (props: any) => {
            const focused = props.accessibilityState?.selected ?? false;
            return (
              <MyTabs title={t('default.Default')} focused={focused} props={props} />
            );
          },
        }}
      />
      <Tabs.Screen
        name='Interactive' options={{
          title: t('interactive.Interactive'), tabBarButton: (props: any) => {
            const focused = props.accessibilityState?.selected ?? false;
            return (
              <MyTabs title={t('interactive.Interactive')} focused={focused} props={props} />
            );
          },
        }}
      />
    </Tabs>
  );
};


