import { GoogleMaps } from 'expo-maps';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaView, StyleSheet } from 'react-native';
import { Button, Text } from 'tamagui';
import color from '../../../src/design/tokens/color';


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
            <GoogleMaps.View
                style={{ flex: 1 }}
                cameraPosition={{
                    coordinates: {
                        latitude: 47.4979,
                        longitude: 19.0402,
                    },
                    zoom: 10,
                }}
            />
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
