/* eslint-disable react-native/no-inline-styles */
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import type { EmitterSubscription } from 'react-native';
import { NativeModules, PermissionsAndroid, Platform, View } from 'react-native';
import Toast from 'react-native-simple-toast';
import { G, Svg } from 'react-native-svg';
import SvgPanZoom from 'react-native-svg-pan-zoom';
import { useIndoorPosition } from './hooks/useIndoorPosition';
import OverlayPoints from './OverlayPoints';
import museumService from '../../../../src/api/services/museumService'; // API hívásokhoz

const { BeaconModule } = NativeModules;

async function requestPermissions() {
    if (Platform.OS === 'android' && Platform.Version >= 31) {
        try {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            ]);

            return Object.values(granted).every(
                (v) => v === PermissionsAndroid.RESULTS.GRANTED
            );
        } catch (err) {
            Toast.show('Engedélyezési hiba: ' + err, Toast.SHORT);
            return false;
        }
    }
    return true;
}

export default function IndoorMap() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const position = useIndoorPosition();

    const [museumData, setMuseumData] = useState<any>(null);

    useEffect(() => {
        let subscription: EmitterSubscription | undefined;

        async function init() {
            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Toast.show('Nem minden engedély megadva', Toast.SHORT);
                return;
            }

            try {
                // Adatok lekérése adatbázisból
                const data = await museumService.getMuseums();
                if (data && data.length > 0) {
                    setMuseumData(data[0]); // egyelőre csak az elsőt vesszük
                }

                await BeaconModule.startScanning();
                Toast.show('Beacon szkennelés elindult', Toast.SHORT);
            } catch (e) {
                Toast.show('Hiba: ' + e, Toast.LONG);
            }
        }

        init();

        const unsubscribe = navigation.addListener('beforeRemove', () => {
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show('Beacon szkennelés leállt', Toast.SHORT);
        });

        return () => {
            unsubscribe();
        };
    }, [navigation]);

    if (!museumData) {
        return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Toast.show('Adatok betöltése...', Toast.SHORT) />
        </View>;
    }

    return (
        <View style={{ flex: 1, width: '100%', height: '100%' }}>
            <SvgPanZoom
                canvasWidth={museumData.floorPlanWidthSvg}
                canvasHeight={museumData.floorPlanHeightSvg}
                minScale={0.1}
                maxScale={5}
                initialScale={1}
            >
                <Svg width={museumData.floorPlanWidthSvg} height={museumData.floorPlanHeightSvg}>
                    <G>
                        {/* Feltételezve, hogy FloorPlan SVG adatként jön (Base64 vagy XML string) */}
                        <SvgUri
                            uri={museumData.floorPlan}
                            width={museumData.floorPlanWidthSvg}
                            height={museumData.floorPlanHeightSvg}
                        />
                        <OverlayPoints
                            beacons={museumData.beacons || []}
                            rooms={museumData.rooms || []}
                            user={position ? { x: position.x, y: position.y } : undefined}
                            mapWidthMeters={museumData.floorPlanWidth}
                            mapHeightMeters={museumData.floorPlanHeight}
                            svgWidth={museumData.floorPlanWidthSvg}
                            svgHeight={museumData.floorPlanHeightSvg}
                        />
                    </G>
                </Svg>
            </SvgPanZoom>
        </View>
    );
}
