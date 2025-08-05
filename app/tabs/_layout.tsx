import themes from '@/src/design/themes/themes';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { Text } from 'tamagui';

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
              <TouchableOpacity
                onPress={props.onPress}
                style={tabButtonStyle(focused)}
              >
                <Text style={tabStyle.text}>{t('default.Default')}</Text>
              </TouchableOpacity>
            );
          },
        }}
      />
      <Tabs.Screen
        name='Interactive' options={{
          title: t('interactive.Interactive'), tabBarButton: (props) => {
            const focused = props.accessibilityState?.selected ?? false;
            return (
              <TouchableOpacity
                onPress={props.onPress}
                style={tabButtonStyle(focused)}
              >
                <Text style={tabStyle.text}>{t('interactive.Interactive')}</Text>
              </TouchableOpacity>
            );
          },
        }}
      />
    </Tabs>
  );
};

const tabStyle = {
  barStyle: {
    backgroundColor: 'transparent',
    position: 'absolute',
    elevation: 0,
    borderTopWidth: 0,
    height: 60,
  },
  text: {
    color: themes.light.text
  }
};

const tabButtonStyle = (focused: boolean) => ({
  backgroundColor: focused ? themes.light.tab_active : themes.light.tab_inactive,
  borderRadius: 10,
  paddingVertical: 10,
  paddingHorizontal: 20,
  marginHorizontal: 10,
  alignItems: 'center',
  justifyContent: 'center',
});

