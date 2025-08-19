import MyTabs from '@/src/components/MyTabs';
import tabStyle from '@/src/design/styles/tabStyle';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { t } = useTranslation();
  return (
    <Tabs screenOptions={{
      tabBarStyle: tabStyle.barStyle,
      headerShown: false
    }}>
      <Tabs.Screen
        name='Default' options={{
          title: t('default.Default'), tabBarButton: (props) => {
            const focused = props.accessibilityState?.selected ?? false;
            return (
              <MyTabs title={t('default.Default')} focused={focused} props={props} />
            );
          },
        }}
      />
      <Tabs.Screen
        name='Interactive' options={{
          title: t('interactive.Interactive'), tabBarButton: (props) => {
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


