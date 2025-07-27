import { GoogleMaps } from 'expo-maps';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NativeModules, SafeAreaView, StyleSheet } from 'react-native';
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
        <SafeAreaView style={styles.container}>
            <Text>{t('streetMap.StreetMap')}</Text>
            {location ? (
                <Text>{t('streetMap.Latitude')}: {location.latitude}, {t('streetMap.Longitude')}: {location.longitude}</Text>
            ) : (
                <Text>{t('streetMap.LocationNotFound')}</Text>
            )}
            <View style={styles.mapContainer}>
                <GoogleMaps.View
                    style={{ flex: 1 }}
                    cameraPosition={{
                        coordinates: {
                            latitude: location?.latitude ?? 47.4979,
                            longitude: location?.longitude ?? 19.0402,
                        },
                        zoom: 15,
                    }}
                />
            </View>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/')} >{t('streetMap.Back')}</Button>
            <Button backgroundColor={color.light.buttonPrimary} onPress={() => router.push('/tabs/Interactive/MuseumInfo')} >{t('streetMap.Next')}</Button>
        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    mapContainer: {
        flex: 1,
        marginVertical: 10,
    },
});