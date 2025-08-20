import MyTitle from '@/src/components/MyTitle';
import chooseModeStyle from '@/src/designs/styles/chooseModeStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';
import { getBeacons } from '../src/api/services/beaconService';
import MyButton from '../src/components/MyButton';

const videoSource = require('../assets/videos/backgroundVideo.mp4');

export default function Home() {
  const [beaconData, setBeaconData] = useState("");
  const { theme } = useTheme();


  const player = useVideoPlayer(videoSource, player => {
    player.loop = true;
    player.play();
    player.volume = 0;
  });

  useEffect(() => {
    getBeacons()
      .then((response) => {
        setBeaconData(JSON.stringify(response.data));
      });
  });

  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View style={chooseModeStyle(theme).container}>
      <VideoView player={player} style={chooseModeStyle(theme).videoView} allowsFullscreen allowsPictureInPicture nativeControls={false}></VideoView>
      <MyButton title={t('default.Back')} style={chooseModeStyle(theme).back_button} onPress={() => router.push('/MuseumInfo')} />
      <View style={chooseModeStyle(theme).overlay}>
        <MyTitle title={'Choose mode'} marginTop={150} marginBottom={50} />
        <MyButton title={t('homeScreen.Default')} style={chooseModeStyle(theme).buttons} onPress={() => router.push('/tabs/Default/Default')} />
        <MyButton title={t('homeScreen.Interactive')} style={chooseModeStyle(theme).buttons} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
        <MyButton title={t('homeScreen.Settings')} style={chooseModeStyle(theme).buttons} onPress={() => router.push('/Settings')} />
        <Text>{beaconData}</Text>
      </View>
    </View>
  );
}