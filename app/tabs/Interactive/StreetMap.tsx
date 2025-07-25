import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NativeModules } from 'react-native';
import WebView from 'react-native-webview';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';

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
            <View flex={1}>
                <WebView
                    source={{
                        uri: 'https://openstreetmap.org'
                    }}
                    style={{ flex: 1 }}
                />
            </View>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/')} >{t('streetMap.Back')}</Button>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} >{t('streetMap.Next')}</Button>
        </View>
    );
}
