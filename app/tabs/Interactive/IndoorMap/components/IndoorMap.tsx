/* eslint-disable react-native/no-inline-styles */
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import type { EmitterSubscription } from 'react-native';
import { NativeModules, PermissionsAndroid, Platform, View } from 'react-native';
import Toast from 'react-native-simple-toast';
import { G, Svg } from 'react-native-svg';
import SvgPanZoom from 'react-native-svg-pan-zoom';
import Floor1 from './data/floor1.json';
import FloorPlan from './data/floor1.svg';
import { useIndoorPosition } from './hooks/useIndoorPosition';
import OverlayPoints from './OverlayPoints';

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

            const allGranted = Object.values(granted).every(
                (v) => v === PermissionsAndroid.RESULTS.GRANTED
            );
            return allGranted;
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

    useEffect(() => {
        let subscription: EmitterSubscription | undefined;

        async function init() {
            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Toast.show('Nem minden engedély megadva', Toast.SHORT);
                return;
            }

            try {
                await BeaconModule.startScanning();
                Toast.show('Beacon szkennelés elindult', Toast.SHORT);
            } catch (e) {
                Toast.show('Szkennelési hiba: ' + e, Toast.LONG);
            }

            try {
                await BeaconModule.startScanning();
                Toast.show('Beacon szkennelés elindult', Toast.SHORT);
            } catch (e) {
                Toast.show('Szkennelési hiba: ' + e, Toast.LONG);
            }
        }

        init();

        const unsubscribe = navigation.addListener('beforeRemove', () => {
            console.log('[IndoorMap] Navigáció elhagyása — előtérszolgáltatás leállítása');
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show('Beacon szkennelés leállt', Toast.SHORT);
        });

        return () => {
            unsubscribe();
        };
    }, [navigation]);


    return (
        <View style={{ flex: 1, width: '100%', height: '100%' }}>
            <SvgPanZoom
                canvasWidth={Floor1.svg[0].svgWidth}
                canvasHeight={Floor1.svg[0].svgHeight}
                minScale={0.1}
                maxScale={5}
                initialScale={1}
            >
                <Svg width={Floor1.svg[0].svgWidth} height={Floor1.svg[0].svgHeight}>
                    <G>
                        <FloorPlan width={Floor1.svg[0].svgWidth} height={Floor1.svg[0].svgHeight} />
                        <OverlayPoints
                            beacons={Floor1.beacons}
                            rooms={Floor1.rooms}
                            user={position ? { x: position.x, y: position.y } : undefined}
                            mapWidthMeters={Floor1.svg[0].width}
                            mapHeightMeters={Floor1.svg[0].height}
                            svgWidth={Floor1.svg[0].svgWidth}
                            svgHeight={Floor1.svg[0].svgHeight}
                        />
                    </G>
                </Svg>
            </SvgPanZoom>
        </View>
    );
}