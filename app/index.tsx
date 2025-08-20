import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Text, View } from 'react-native';
import { getBeacons } from '../src/api/services/beaconService';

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
            <Button title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
            <Button title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
            <Button title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
            <Text>{beaconData}</Text>
        </View>
    );
}