/* eslint-disable react-native/no-inline-styles */
import { getMuseums } from '@/src/api/services/museumService';
import { MuseumDto } from '@/src/api/types';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import MyTitle from '@/src/components/MyTitle';
import loadingScreenStyle from '@/src/designs/styles/loadingScreenStyle';
import museumDetailStyle from '@/src/designs/styles/museumDetailStyle';
import themes from '@/src/designs/themes/themes';
import typography from '@/src/designs/tokens/typography';
import AppDrawer from '@/src/providers/DrawerProvider';
import { ThemeProvider, useTheme } from '@/src/providers/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, SplashScreen, Stack } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-simple-toast';
import { View } from 'tamagui';
import AppProvider from '../src/providers/TamaguiProvider';


const videoSource = require('../assets/videos/backgroundVideo.mp4');
const MUSEUM_KEY = 'chosen-museum';

export default function RootLayout() {
  const { t } = useTranslation();
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [museum, setMuseum] = useState<MuseumDto | null>(null);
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
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadMuseum = async () => {
      try {
        const msm = await AsyncStorage.getItem(MUSEUM_KEY);
        const museumId = msm ? JSON.parse(msm) : 1;

        const response: MuseumDto[] = await getMuseums(museumId.id);
        if (response && response.length > 0) {
          setMuseum(response[0]);
        } else {
          Toast.show(t('questionnaire.NoMuseumDataFoundForID') + ' ' + museumId, Toast.SHORT);
        }
      } catch (e) {
        Toast.show(t('questionnaire.CantLoadMuseum!') + ' ' + e, Toast.SHORT);

      }
    };

    loadMuseum();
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
                  title={t('loadingScreen.Click')}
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
          <MainStack museum={museum} />
        )}
      </AppProvider>
    </ThemeProvider>
  );
}

interface MainStackProps {
  museum: MuseumDto | null;
}

function MainStack({ museum }: MainStackProps) {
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
          <Stack.Screen name="MuseumInfo" options={{
            title: museum?.museumName?.[0]?.text || 'Museum Info', headerBackVisible: false, headerTitle: () => (
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity style={museumDetailStyle(theme).header} onPress={() => router.push('/')}>
                  <Ionicons name="arrow-back" size={24} color={theme.text.val} />
                </TouchableOpacity>
                <View>
                  <MyText title={true} style={{ fontSize: typography.size.l + 4, marginBottom: 6 }}>
                    {museum?.museumName?.[0]?.text || 'Museum Info'}
                  </MyText>
                </View>
              </View>
            ),
            headerShown: true,
          }} />
          <Stack.Screen name="ChoseMode" options={{ title: 'ChoseMode', headerShown: false }} />
          <Stack.Screen name="tabs" options={{ headerShown: false }} />
        </Stack>
      </AppDrawer>
    </SafeAreaProvider>
  );
}
