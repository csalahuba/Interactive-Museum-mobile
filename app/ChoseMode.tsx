import MyTitle from '@/src/components/MyTitle';
import chooseModeStyle from '@/src/design/styles/chooseModeStyle';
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
      <VideoView player={player} style={chooseModeStyle.videoView} allowsFullscreen allowsPictureInPicture nativeControls={false}></VideoView>
      <MyButton title={t('default.Back')} style={chooseModeStyle.back_button} onPress={() => router.push('/MuseumInfo')} />
      <View style={chooseModeStyle.overlay}>
        <MyTitle title={'Choose mode'} marginTop={150} marginBottom={50} />
        <MyButton title={t('homeScreen.Default')} style={chooseModeStyle.buttons} onPress={() => router.push('/tabs/Default/ArtifactList')} />
        <MyButton title={t('homeScreen.Interactive')} style={chooseModeStyle.buttons} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
        <MyButton title={t('homeScreen.Settings')} style={chooseModeStyle.buttons} onPress={() => router.push('/Settings')} />
        <Text>{beaconData}</Text>
      </View>
    </View>
  );
}