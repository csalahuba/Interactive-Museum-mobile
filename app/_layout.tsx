import MyButton from '@/src/components/MyButton';
import loadingScreenStyle from '@/src/design/styles/loadingScreenStyle';
import themes from '@/src/design/themes/themes';
import { SplashScreen, Stack } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text, View } from 'tamagui';
import AppProvider from '../src/provider/TamaguiProvider';

const videoSource = require('../assets/videos/backgroundVideo.mp4');

export default function RootLayout() {
  const { t } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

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


  if (showSplash) {
    return (
      <AppProvider>
        <View style={loadingScreenStyle.container}>
          <VideoView player={player} style={StyleSheet.absoluteFill} onLayout={onVideoReady} allowsFullscreen allowsPictureInPicture />
          <View style={loadingScreenStyle.overlay}>
            <Text style={loadingScreenStyle.title}>Interactive Museum</Text>
            {isLoading ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <MyButton title='Click to start!' opacity={0.8} onPress={() => { setShowSplash(false); setTimeout(() => { player.pause(); player.release(); }, 20); }} />
            )}
          </View>
        </View>
      </AppProvider>
    );
  }

  try {
    return (
      <SafeAreaProvider>
        <AppProvider>
          <Stack screenOptions={{ headerBackVisible: false, headerStyle: { backgroundColor: themes.light.secondary }, contentStyle: { backgroundColor: themes.light.primary } }}>
            <Stack.Screen name='index' options={{ title: 'MapScreen', headerBackVisible: false }} />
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
    console.error('Error in Rootlayout: ', error);
    throw error;
  }
}