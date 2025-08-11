import MyTitle from '@/src/components/MyTitle';
import chooseModeStyle from '@/src/design/styles/chooseModeStyle';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { Text, View } from 'tamagui';
import { getBeacons } from '../src/api/services/beaconService';
import MyButton from '../src/components/MyButton';

const videoSource = require('../assets/videos/backgroundVideo.mp4');

export default function Home() {
  const [beaconData, setBeaconData] = useState("");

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
    <View style={chooseModeStyle.container}>
      <VideoView player={player} style={StyleSheet.absoluteFill} allowsFullscreen allowsPictureInPicture nativeControls={false}></VideoView>
      <MyTitle marginTop={150}>Choose mode</MyTitle>
      <View style={chooseModeStyle.overlay}>
        <MyButton title={t('homeScreen.Default')} style={chooseModeStyle.buttons} onPress={() => router.push('/tabs/Default/Default')} />
        <MyButton title={t('homeScreen.Interactive')} style={chooseModeStyle.buttons} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
        <MyButton title={t('homeScreen.Settings')} style={chooseModeStyle.buttons} onPress={() => router.push('/Settings')} />
        <MyButton title={t('default.Back')} style={chooseModeStyle.buttons} onPress={() => router.push('/MuseumInfo')} />
        <Text>{beaconData}</Text>
      </View>
    </View>
  );
}