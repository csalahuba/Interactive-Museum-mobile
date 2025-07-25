import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'tamagui';
import { getBeacons } from '../src/api/services/beaconService';
<<<<<<< HEAD
import MyButton from '../src/components/MyButton';
=======
import MyButton from '../src/components/Button';
>>>>>>> 58c289a (Basic button component added)

export default function Home() {
    const [beaconData, setBeaconData] = useState("");

    useEffect(() => {
        getBeacons()
            .then((response) => {
                setBeaconData(JSON.stringify(response.data));
            });
    });

<<<<<<< HEAD
    const router = useRouter();
    const { t } = useTranslation();
    return (
        <View>
            <MyButton title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
            <MyButton title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
            <MyButton title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
            <Text>{beaconData}</Text>
        </View>
    );
=======
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View>
      <MyButton title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
      <MyButton title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
      <MyButton title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
      <Text>{beaconData}</Text>
    </View>
  );
>>>>>>> 58c289a (Basic button component added)
}