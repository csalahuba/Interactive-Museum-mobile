import themes from '@/src/design/themes/themes';
import { GoogleMaps } from 'expo-maps';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
<<<<<<< HEAD
import { NativeModules, SafeAreaView, StyleSheet } from 'react-native';
import { Button, Text } from 'tamagui';

const { GPSModule } = NativeModules;

=======
import WebView from 'react-native-webview';
import { Button, Text, View } from 'tamagui';
import color from '../../../src/design/tokens/color';
>>>>>>> 9bff97d (Test map, not a native map, it will be changed later)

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
<<<<<<< HEAD
<<<<<<< HEAD
        <SafeAreaView style={styles.container}>
            <Text>{t('streetMap.StreetMap')}</Text>
            {location ? (
                <Text>{t('streetMap.Latitude')}: {location.latitude}, {t('streetMap.Longitude')}: {location.longitude}</Text>
            ) : (
                <Text>{t('streetMap.LocationNotFound')}</Text>
            )}
            <GoogleMaps.View
                style={styles.mapContainer}
                cameraPosition={{
                    coordinates: {
                        latitude: location?.latitude ?? 47.4979,
                        longitude: location?.longitude ?? 19.0402
                    },
                    zoom: 10
                }}
            />
            <Button backgroundColor={themes.light.button} onPress={() => router.push('/')} >{t('streetMap.Back')}</Button>
            <Button backgroundColor={themes.light.button} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} >{t('streetMap.Next')}</Button>
        </SafeAreaView>

=======
        <View flex={1}>
            <Text>{t('streetMap.StreetMap')}</Text>

=======
        <View flex={1}>
            <Text>{t('streetMap.StreetMap')}</Text>
            <View flex={1}>
                <WebView
                    source={{
                        uri: 'https://openstreetmap.org'
                    }}
                    style={{ flex: 1 }}
                />
            </View>
>>>>>>> 9bff97d (Test map, not a native map, it will be changed later)
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/')} >{t('streetMap.Back')}</Button>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} >{t('streetMap.Next')}</Button>
        </View>
>>>>>>> 58c289a (Basic button component added)
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    },
    mapContainer: {
        flex: 1,
        marginVertical: 10,
    },
});
