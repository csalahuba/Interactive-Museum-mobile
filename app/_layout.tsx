import MyButton from '@/src/components/MyButton';
import MyTitle from '@/src/components/MyTitle';
import loadingScreenStyle from '@/src/designs/styles/loadingScreenStyle';
import themes from '@/src/designs/themes/themes';
import AppDrawer from '@/src/providers/DrawerProvider';
import { ThemeProvider, useTheme } from '@/src/providers/ThemeProvider';
import { SplashScreen, Stack } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { View } from 'tamagui';
import AppProvider from '../src/providers/TamaguiProvider';

const videoSource = require('../assets/videos/backgroundVideo.mp4');

export default function RootLayout() {
  const { t } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const insets = useSafeAreaInsets();

  const player = useVideoPlayer(videoSource, player => {
    player.loop = true;
    player.play();
    player.volume = 0;
  });

  const onVideoReady = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AppProvider>
        {showSplash ? (
          <View style={loadingScreenStyle().container}>
            <VideoView
              player={player}
              style={loadingScreenStyle().videoView}
              onLayout={onVideoReady}
              allowsFullscreen
              allowsPictureInPicture
              nativeControls={false}
            />
            <View style={loadingScreenStyle().overlay}>
              <MyTitle title={'Interactive\n  museum'} marginBottom={430 - insets.bottom} marginTop={250} />
              {isLoading ? (
                <ActivityIndicator size="large" color={themes.light.primary} />
              ) : (
                <MyButton
                  title="Click to start!"
                  style={loadingScreenStyle().button}
                  onPress={() => {
                    setShowSplash(false);
                    setTimeout(() => {
                      player.pause();
                      player.release();
                    }, 20);
                  }}
                />
              )}
            </View>
          </View>
        ) : (
          <MainStack t={t} />
        )}
      </AppProvider>
    </ThemeProvider>
  );
}

function MainStack({ t }: any) {
  const { theme } = useTheme();

  return (
    <SafeAreaProvider>
      <AppDrawer>
        <Stack
          screenOptions={{
            headerBackVisible: false,
            headerStyle: { backgroundColor: theme.secondary.val },
            contentStyle: { backgroundColor: theme.primary.val },
            headerTintColor: theme.text.val
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Museums', headerBackVisible: false }} />
          <Stack.Screen name="MuseumInfo" options={{ title: 'Museum info' }} />
          <Stack.Screen name="ChoseMode" options={{ title: 'ChoseMode', headerShown: false }} />
          <Stack.Screen name="tabs" options={{ headerShown: false }} />
          <Stack.Screen name="Settings" options={{ title: t('settings.Settings') }} />
        </Stack>
      </AppDrawer>
    </SafeAreaProvider>
  );
}
