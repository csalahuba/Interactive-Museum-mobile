import MyButton from '@/src/components/MyButton';
import mapStyle from '@/src/constants/mapStyle.json';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView, StyleSheet } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Region } from 'react-native-maps';
import Toast from 'react-native-simple-toast';

<<<<<<< HEAD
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
            <MyButton title={t('homeScreen.Default')} onPress={() => router.push('/tabs/Default/Default')} />
            <MyButton title={t('homeScreen.Interactive')} onPress={() => router.push('/tabs/Interactive/StreetMap')} />
            <MyButton title={t('homeScreen.Settings')} onPress={() => router.push('/Settings')} />
            <Text>{beaconData}</Text>
        </View>
    );
}
=======

export default function StreetMap() {
    const router = useRouter();
    const { t } = useTranslation();

    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const mapRef = useRef<MapView>(null);

    useEffect(() => {
        let subscription: Location.LocationSubscription;

        async function watchLocation() {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Toast.show('Permission to access location was denied', Toast.LONG);
                return;
            }

            subscription = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.Highest,
                    timeInterval: 1000,
                    distanceInterval: 1,
                },
                (loc) => {
                    setLocation(loc);
                }
            );
        }
        watchLocation();

        return () => {
            subscription?.remove();
        };
    }, []);

    useEffect(() => {
        if (location && mapRef.current) {
            mapRef.current.animateCamera({
                center: {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                },
                pitch: 0,
                zoom: 17,
            }, { duration: 1000 });
        }
    }, []);

    const region: Region = {
        latitude: location?.coords.latitude ?? 47.4979,
        longitude: location?.coords.longitude ?? 19.0402,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    };


    return (
        <SafeAreaView style={styles.container}>

            <MapView
                ref={mapRef}
                provider={PROVIDER_GOOGLE}
                initialRegion={region}
                style={styles.mapContainer}
                showsUserLocation
                showsMyLocationButton
                customMapStyle={mapStyle}
            >
            </MapView>
            <MyButton title={t('streetMap.Next')} onPress={() => router.push('/MuseumInfo')} />
        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    circleMarker: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#0066ffff',
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    container: {
        flex: 1,
        padding: 10
    },
    mapContainer: {
        flex: 1
    }
});
>>>>>>> 43a9ace (Changed the navigation and changed the map style)
