import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'tamagui';
import { getBeacons } from './src/api/services/beaconService';
import color from './src/design/color';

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
      <Button backgroundColor={color.light.background_button} onPress={() => router.push('/tabs/Default/Default')} >{t('homeScreen.Default')}</Button>
      <Button backgroundColor={color.light.background_button} onPress={() => router.push('/tabs/Interactive/StreetMap')} >{t('homeScreen.Interactive')}</Button>
      <Button backgroundColor={color.light.background_button} onPress={() => router.push('/Settings')} >{t('homeScreen.Settings')}</Button>
      <Text>{beaconData}</Text>
    </View>
  );
}