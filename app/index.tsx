import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, View } from 'react-native';
import { getBeacons } from './src/api/services/beaconService';

export default function Home() {
  useEffect(() => {
    getBeacons()
      .then((response) => {
        console.log(JSON.stringify(response.data));
      });
  });

  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View>
      <Button title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
      <Button title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
      <Button title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
    </View>
  );
}