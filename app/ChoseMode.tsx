import MyTitle from '@/src/components/MyTitle';
import chooseModeStyle from '@/src/designs/styles/chooseModeStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';
import MyButton from '../src/components/MyButton';

const videoSource = require('../assets/videos/backgroundVideo.mp4');

export default function Home() {
  const { theme } = useTheme();


  const player = useVideoPlayer(videoSource, player => {
    player.loop = true;
    player.play();
    player.volume = 0;
  });

  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View style={chooseModeStyle(theme).container}>
      <VideoView player={player} style={chooseModeStyle(theme).videoView} allowsFullscreen allowsPictureInPicture nativeControls={false}></VideoView>
      <MyButton title={t('chooseMode.Back')} style={chooseModeStyle(theme).back_button} onPress={() => router.push('/MuseumInfo')} />
      <View style={chooseModeStyle(theme).overlay}>
        <MyTitle title={t('chooseMode.Title')} marginTop={180} marginBottom={50} />
        <MyButton title={t('chooseMode.Default')} style={chooseModeStyle(theme).buttons} onPress={() => router.push('/tabs/Default/ArtifactList')} />
        <MyButton title={t('chooseMode.Interactive')} style={chooseModeStyle(theme).buttons} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
      </View>
    </View>
  );
}