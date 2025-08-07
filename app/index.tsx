import { getMuseums } from '@/src/api/services/museumService';
import MyButton from '@/src/components/MyButton';
import mapStyle from '@/src/constants/mapStyle.json';
import themes from '@/src/design/themes/themes';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, SafeAreaView, StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Toast from 'react-native-simple-toast';


export default function StreetMap() {
    const { t } = useTranslation();
    const router = useRouter();
    const [museumData, setMuseumData] = useState([]);
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const mapRef = useRef<MapView>(null);

    const [region, setRegion] = useState({
        latitude: location?.coords.latitude ?? 46.539621,
        longitude: location?.coords.longitude ?? 24.544759,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    });

    useEffect(() => {
        getMuseums(getBoundingBox(region).latMin, getBoundingBox(region).lonMin, getBoundingBox(region).latMax, getBoundingBox(region).lonMax)
            .then((response) => {
                setMuseumData(response);
                console.log(JSON.stringify(response));
            })
            .catch(() => {
                Toast.show("Can't load museums!", Toast.LONG);
            });
    }, [region]);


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

    return (
        <SafeAreaView style={styles.container}>

            <MapView
                ref={mapRef}
                provider={PROVIDER_GOOGLE}
                region={region}
                style={styles.mapContainer}
                showsUserLocation
                showsMyLocationButton
                customMapStyle={mapStyle}
                onRegionChangeComplete={(newRegion) => {
                    setRegion(newRegion);
                }}
            >
                {region.latitudeDelta < 0.05 && museumData ? museumData.map((museum: any, index) => (
                    <Marker
                        key={index}
                        coordinate={{
                            latitude: museum.latitude,
                            longitude: museum.longitude
                        }}
                        onPress={() => router.push({
                            pathname: '/MuseumInfo',
                            params: { museum: JSON.stringify(museum) }
                        })}
                    >
                        <View style={styles.markerBubble}>
                            <Image
                                source={{ uri: `data:image/jpeg;base64,${museum.museumImages[0]}` }}
                                style={styles.markerImage}
                            />
                        </View>
                    </Marker>
                )) : null}
            </MapView>
            <MyButton title={t('streetMap.Next')} onPress={() => router.push('/MuseumInfo')} />
        </SafeAreaView>

    );
}

function getBoundingBox(region: any) {
    const latDelta = region.latitudeDelta / 2;
    const lonDelta = region.longitudeDelta / 2;

    return {
        latMin: region.latitude - latDelta,
        latMax: region.latitude + latDelta,
        lonMin: region.longitude - lonDelta,
        lonMax: region.longitude + lonDelta,
    };
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10
    },
    mapContainer: {
        flex: 1
    },
    markerBubble: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: themes.light.tab_active,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4
    },
    markerImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
        resizeMode: 'cover',
    },
});