import MyButton from '@/src/components/MyButton';
import MyTitle from '@/src/components/MyTitle';
import loadingScreenStyle from '@/src/design/styles/loadingScreenStyle';
import themes from '@/src/design/themes/themes';
import { SplashScreen, Stack } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-simple-toast';
import { View } from 'tamagui';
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
          <VideoView player={player} style={loadingScreenStyle.videoView} onLayout={onVideoReady} allowsFullscreen allowsPictureInPicture nativeControls={false} />
          <View style={loadingScreenStyle.overlay}>
            <MyTitle title={'Interactive\n  museum'} marginBottom={430} marginTop={250} />
            {isLoading ? (
              <ActivityIndicator size="large" color={themes.light.primary} />
            ) : (
              <MyButton title='Click to start!' style={loadingScreenStyle.button} onPress={() => { setShowSplash(false); setTimeout(() => { player.pause(); player.release(); }, 20); }} />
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
            <Stack.Screen name='ChoseMode' options={{ title: 'ChoseMode', headerShown: false }} />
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