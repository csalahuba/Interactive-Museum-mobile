import MyText from '@/src/components/MyText';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'tamagui';
import { getBeacons } from '../src/api/services/beaconService';
import MyButton from '../src/components/MyButton';

export default function Home() {
  const [beaconData, setBeaconData] = useState("");

  useEffect(() => {
    getBeacons()
      .then((response) => {
        setBeaconData(JSON.stringify(response.data));
      });
  });

  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View>
      <MyButton title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/ArtifactList')} />
      <MyButton title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/Questionnaire')} />
      <MyButton title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
      <MyButton title={t('default.Back')} onPress={() => router.push('/MuseumInfo')} />
      <MyText>{beaconData}</MyText>
    </View>
  );
}