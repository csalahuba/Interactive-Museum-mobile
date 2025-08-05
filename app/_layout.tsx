import themes from '@/src/design/themes/themes';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-simple-toast';
import AppProvider from '../src/provider/TamaguiProvider';

export default function RootLayout() {
  const { t } = useTranslation();
  try {
    return (
      <SafeAreaProvider>
        <AppProvider>
          <Stack screenOptions={{ headerBackVisible: false, headerStyle: { backgroundColor: themes.light.secondary }, contentStyle: { backgroundColor: themes.light.primary } }}>
            <Stack.Screen name='index' options={{ title: t('homeScreen.Home'), headerBackVisible: false }} />
            <Stack.Screen name='MuseumInfo' options={{ title: 'MuseumInfo' }} />
            <Stack.Screen name='ChoseMode' options={{ title: 'ChoseMode' }} />
            <Stack.Screen name='tabs' options={{ headerShown: false }} />
            <Stack.Screen name='Settings' options={{ title: t('settings.Settings') }} />
          </Stack>
        </AppProvider>
      </SafeAreaProvider>
    );
  }
  catch (error) {
    Toast.show('Error in Rootlayout: ' + error, Toast.LONG);
    throw error;
  }
}