import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, NativeModules } from 'react-native';
import { Text, View } from 'tamagui';

const { GPSModule } = NativeModules;

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();
    const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

    useEffect(() => {
        GPSModule.getCurrentLocation()
            .then((loc: { latitude: number; longitude: number }) => {
                setLocation(loc);
            })
            .catch((error: any) => {
                console.error('GPSModule error:', error);
            });
    }, []);

    return (
        <View flex={1}>
            <Text>{t('streetMap.StreetMap')}</Text>
            {location ? (
                <Text>{t('streetMap.Latitude')}: {location.latitude}, {t('streetMap.Longitude')}: {location.longitude}</Text>
            ) : (
                <Text>{t('streetMap.LocationNotFound')}</Text>
            )}
            <Button title={t('streetMap.Back')} onPress={() => router.push('/')} />
            <Button title={t('streetMap.Next')} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} />
        </View>
    );
}