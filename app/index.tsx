import { getMuseumProjections } from '@/src/api/services/museumService';
import MyMarker from '@/src/components/MyMarker';
import MyText from '@/src/components/MyText';
import MyTextInput from '@/src/components/MyTextInput';
import mapStyleDark from '@/src/constants/mapStyleDark.json';
import mapStyleLight from '@/src/constants/mapStyleLight.json';
import streetMapStyle from '@/src/designs/styles/streetMapStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import { focusOnMuseum, getBoundingBox, getMarkerPosition, handleMarkerPress, hasRegionChangedSignificantly } from '@/src/utils/streetMapFunctions';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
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

    const [mapSize, setMapSize] = useState<{ width: number, height: number }>({ width: 0, height: 0 });

    const [region, setRegion] = useState({
        latitude: location?.coords.latitude ?? 46.539621,
        longitude: location?.coords.longitude ?? 24.544759,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    });

    const [renderRegion, setRenderRegion] = useState({
        latitude: location?.coords.latitude ?? 46.539621,
        longitude: location?.coords.longitude ?? 24.544759,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
    });

    const searchRegion = useMemo(
        () => ({
            latitude: location?.coords.latitude ?? null,
            longitude: location?.coords.longitude ?? null,
            latitudeDelta: 1.82,
            longitudeDelta: 1.82,
        }),
        [location]
    );

    useEffect(() => {
        setRenderRegion(region);
    }, [region]);

    useEffect(() => {
        setMuseumIndex(0);
        const boundsRegion = getBoundingBox(region);
        const boundsSearch = getBoundingBox(searchRegion);

        if (region.latitudeDelta < 0.05 && searchQuery === '') {
            getMuseumProjections(
                undefined,
                undefined,
                boundsRegion.latMin,
                boundsRegion.lonMin,
                boundsRegion.latMax,
                boundsRegion.lonMax
            )
                .then((response) => {
                    setMuseumData(Array.isArray(response) ? response : []);
                })
                .catch(() => {
                    setMuseumData([]);
                    Toast.show(t('streetMap.NoMuseum'), Toast.LONG);
                });
        } else if (region.latitudeDelta < 0.05 && searchQuery !== '') {
            getMuseumProjections(
                undefined,
                searchQuery,
                boundsSearch.latMin,
                boundsSearch.lonMin,
                boundsSearch.latMax,
                boundsSearch.lonMax
            )
                .then((response) => {
                    setMuseumData(Array.isArray(response) ? response : []);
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
                customMapStyle={
                    mode == 'light' || (mode == 'system' && theme.border.val == '#000000')
                        ? mapStyleLight
                        : mapStyleDark
                }
                onRegionChange={(newRegion) => {
                    if (isNavigating || blockMapMutationsRef.current) return;
                    setRenderRegion(newRegion);
                }}
                onRegionChangeComplete={(newRegion) => {
                    if (isNavigating || blockMapMutationsRef.current) return;
                    if (hasRegionChangedSignificantly(region, newRegion)) {
                        setRegion(newRegion);
                    }
                }}
                onLayout={(e) => {
                    const { width, height } = e.nativeEvent.layout;
                    if (width && height && (width !== mapSize.width || height !== mapSize.height)) {
                        setMapSize({ width, height });
                    }
                }}
            />

            <View style={streetMapStyle(theme).overlayView}>
                {(Array.isArray(museumData) ? museumData : []).map((museum) => {
                    const p = getMarkerPosition(museum.latitude, museum.longitude, renderRegion, mapSize);
                    if (!p || p.x < 0 || p.y < 0 || p.x > mapSize.width || p.y > mapSize.height) return null;

                    return (
                        <View
                            key={museum.id}
                            style={streetMapStyle(theme, p).markerView}
                        >
                            <MyMarker
                                museum={museum}
                                onPress={() => handleMarkerPress(museum, isProcessingRef, blockMapMutationsRef, isNavigating, markersReadyRef, setIsNavigating, router, MUSEUM_KEY)}
                            />
                        </View>
                    );
                })}
            </View>

            <MyTextInput
                placeholder={t('streetMap.Search')}
                value={searchQuery}
                onChangeText={setSearchQuery}
            />

            {searchQuery !== '' && (
                <>
                    <Button
                        style={streetMapStyle(theme).prevButton}
                        onPress={() => focusOnMuseum(museumData[museumIndex], mapRef, museumIndex, museumData.length, 'Prev', t('streetMap.Prev'), setMuseumIndex)}
                    >
                        <Text color={theme.text.val}>{t('streetMap.Prev')}</Text>
                    </Button>
                    <Button
                        style={streetMapStyle(theme).nextButton}
                        onPress={() => focusOnMuseum(museumData[museumIndex], mapRef, museumIndex, museumData.length, 'Next', t('streetMap.Prev'), setMuseumIndex)}
                    >
                        <Text color={theme.text.val}>{t('streetMap.Next')}</Text>
                    </Button>
                </>
            )}

            {isNavigating && (
                <View style={streetMapStyle(theme).loading}>
                    <MyText>{t('streetMap.Loading')}</MyText>
                </View>
            )}
        </SafeAreaView>
    );
}
