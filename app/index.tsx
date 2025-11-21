import { getMuseumProjections } from '@/src/api/services/museumService';
import MyMarker from '@/src/components/MyMarker';
import MyText from '@/src/components/MyText';
import MyTextInput from '@/src/components/MyTextInput';
import mapStyleDark from '@/src/constants/mapStyleDark.json';
import mapStyleLight from '@/src/constants/mapStyleLight.json';
import streetMapStyle from '@/src/designs/styles/streetMapStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { getBoundingBox, hasRegionChangedSignificantly } from '@/src/utils/streetMapFunctions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { InteractionManager, SafeAreaView } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Toast from 'react-native-simple-toast';
import { Button, Text, View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';

export default function StreetMap() {
    const { t } = useTranslation();
    const router = useRouter();
    const { theme, mode } = useTheme();
    const [museumData, setMuseumData] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [museumIndex, setMuseumIndex] = useState(0);
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [isNavigating, setIsNavigating] = useState(false);
    const mapRef = useRef<MapView>(null);
    const markersReadyRef = useRef(false);
    const isProcessingRef = useRef(false);
    const blockMapMutationsRef = useRef(false);

    const [region, setRegion] = useState({
        latitude: location?.coords.latitude ?? 46.539621,
        longitude: location?.coords.longitude ?? 24.544759,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    });

    const searchRegion = useMemo(() => ({
        latitude: location?.coords.latitude ?? null,
        longitude: location?.coords.longitude ?? null,
        latitudeDelta: 1.82,
        longitudeDelta: 1.82,
    }), [location]);

    const focusOnMuseum = (index: number, button: string) => {
        const museum = museumData[index];
        if (!museum) return;

        mapRef.current?.animateCamera({
            center: {
                latitude: museum.latitude,
                longitude: museum.longitude,
            },
            pitch: 0,
            zoom: 17,
        }, { duration: 1000 });
        if (button === t('streetMap.Prev')) {
            if (museumIndex === 0)
                setMuseumIndex(museumData.length - 1);
            else
                setMuseumIndex(museumIndex - 1);
        }
        else {
            if (museumIndex === museumData.length - 1)
                setMuseumIndex(0);
            else
                setMuseumIndex(museumIndex + 1);
        }
    };

    const handleMarkerPress = async (museum: any) => {
        // Guard: do nothing if already processing
        if (isProcessingRef.current) return;
        // Immediately block subsequent presses and map mutations
        isProcessingRef.current = true;
        blockMapMutationsRef.current = true;
        if (isNavigating || !markersReadyRef.current) {
            isProcessingRef.current = false;
            blockMapMutationsRef.current = false;
            return;
        }

        // Defer state change until after current native press finishes
        requestAnimationFrame(() => setIsNavigating(true));

        try {
            await new Promise<void>((resolve) => {
                InteractionManager.runAfterInteractions(() => resolve());
            });
            await AsyncStorage.setItem(
                MUSEUM_KEY,
                JSON.stringify({ id: museum.id, roomNumbers: museum.roomNumbers, rotation: museum.floorPlanRotation })
            );
            router.push('/MuseumInfo');
        } catch (error) {
            setIsNavigating(false);
            isProcessingRef.current = false;
            blockMapMutationsRef.current = false;
        }
    };


    useEffect(() => {
        setMuseumIndex(0);
        const boundsRegion = getBoundingBox(region);
        const boundsSearch = getBoundingBox(searchRegion);

        if (region.latitudeDelta < 0.05 && searchQuery === '') {
            getMuseumProjections(undefined, undefined, boundsRegion.latMin, boundsRegion.lonMin, boundsRegion.latMax, boundsRegion.lonMax)
                .then((response) => {
                    setMuseumData(response);
                })
                .catch(() => {
                    setMuseumData([]);
                    Toast.show(t('streetMap.NoMuseum'), Toast.LONG);
                });
        } else if (region.latitudeDelta < 0.05 && searchQuery !== '') {
            getMuseumProjections(undefined, searchQuery, boundsSearch.latMin, boundsSearch.lonMin, boundsSearch.latMax, boundsSearch.lonMax)
                .then((response) => {
                    setMuseumData(response);
                })
                .catch(() => {
                    setMuseumData([]);
                    Toast.show(t('streetMap.NoMuseum'), Toast.LONG);
                });
        }
    }, [region, searchQuery]);


    useEffect(() => {
        let subscription: Location.LocationSubscription;

        async function watchLocation() {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Toast.show(t('streetMap.NoPermission'), Toast.LONG);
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
        setIsNavigating(false);
        markersReadyRef.current = false;
        isProcessingRef.current = false;
        blockMapMutationsRef.current = false;

        return () => { };
    }, []);

    useEffect(() => {
        if (museumData.length > 0 && !markersReadyRef.current) {
            const timer = setTimeout(() => {
                markersReadyRef.current = true;
            }, 1500);

            return () => clearTimeout(timer);
        }
    }, [museumData]);


    return (
        <SafeAreaView style={streetMapStyle(theme).container}>
            <MapView
                ref={mapRef}
                provider={PROVIDER_GOOGLE}
                region={region}
                style={streetMapStyle(theme).mapContainer}
                showsUserLocation
                showsMyLocationButton
                pointerEvents={isNavigating ? 'none' : 'auto'}
                customMapStyle={(mode == 'light' || (mode == 'system' && theme.border.val == '#000000')) ? mapStyleLight : mapStyleDark}
                onRegionChangeComplete={(newRegion) => {
                    if (isNavigating || blockMapMutationsRef.current) return;
                    if (hasRegionChangedSignificantly(region, newRegion)) {
                        setRegion(newRegion);
                    }
                }}
            >
                {region.latitudeDelta < 0.05 && museumData && museumData.length > 0 && museumData.map((museum: any) => (
                    <Marker
                        key={museum.id}
                        coordinate={{
                            latitude: museum.latitude,
                            longitude: museum.longitude,
                        }}
                        tracksViewChanges={!markersReadyRef.current}
                        onPress={(e) => {
                            e.stopPropagation?.();
                            if (isProcessingRef.current || !markersReadyRef.current || isNavigating || blockMapMutationsRef.current) return;
                            handleMarkerPress(museum);
                        }}
                    >
                        <MyMarker museum={museum} />
                    </Marker>
                ))}
            </MapView>
            <MyTextInput
                placeholder={t('streetMap.Search')}
                value={searchQuery}
                onChangeText={setSearchQuery} />
            {searchQuery !== '' &&
                (<>
                    <Button style={streetMapStyle(theme).prevButton} onPress={() => focusOnMuseum(museumIndex, 'Prev')}><Text color={theme.text.val}>{t('streetMap.Prev')}</Text></Button>
                    <Button style={streetMapStyle(theme).nextButton} onPress={() => focusOnMuseum(museumIndex, 'Next')}><Text color={theme.text.val}>{t('streetMap.Next')}</Text></Button>
                </>)}
            {isNavigating && (
                <View style={streetMapStyle(theme).loading}>
                    <MyText>{t('streetMap.Loading')}</MyText>
                </View>
            )}
        </SafeAreaView>


    );
}
