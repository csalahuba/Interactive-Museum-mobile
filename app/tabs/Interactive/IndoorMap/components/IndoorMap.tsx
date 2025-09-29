/* eslint-disable react-native/no-color-literals */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-native/split-platform-components */
import { getBeacons } from '@/src/api/services/beaconService';
import { getMuseums } from '@/src/api/services/museumService';
import { useDeadReckoning } from '@/src/hooks/useDeadReckoning';
import { useIndoorPosition } from '@/src/hooks/useIndoorPosition';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    EmitterSubscription,
    NativeEventEmitter,
    NativeModules,
    PermissionsAndroid,
    Platform,
    Text,
    View
} from 'react-native';
import base64 from 'react-native-base64';
import Toast from 'react-native-simple-toast';
import { G, Svg, SvgXml } from 'react-native-svg';
import SvgPanZoom from 'react-native-svg-pan-zoom';
import OverlayPoints from './OverlayPoints';

const MUSEUM_KEY = 'chosen-museum';

let BeaconModule: any;
let beaconEvents: NativeEventEmitter | undefined;

if (Platform.OS === 'android') {
    BeaconModule = NativeModules.BeaconModule;
    const { BeaconForegroundService } = NativeModules;
    beaconEvents = new NativeEventEmitter(BeaconForegroundService);
}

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
            return Object.values(granted).every(v => v === PermissionsAndroid.RESULTS.GRANTED);
        } catch (err) {
            Toast.show('Permission error: ' + err, Toast.SHORT);
            return false;
        }
    }
    return true;
}

export default function IndoorMap() {
    const navigation = useNavigation();
    const positionTril = useIndoorPosition();
    const positionReck = useDeadReckoning();

    const [loading, setLoading] = useState(true);
    const [floorPlanXml, setFloorPlanXml] = useState('');
    const [beacons, setBeacons] = useState<any[]>([]);
    const [museum, setMuseum] = useState<any>(null);
    const [museumId, setMuseumId] = useState<{ id: number, roomNumber: Array<number> } | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(MUSEUM_KEY)
            .then((mus) => {
                if (mus) setMuseumId(JSON.parse(mus));
            })
            .catch((e) => {
                Toast.show('Can\'t load museum:' + e, Toast.LONG);
            });
    }, []);

    useEffect(() => {
        if (!museumId) return;

        let subscription: EmitterSubscription | undefined;

        async function init() {
            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Toast.show('Not all permission is granted', Toast.SHORT);
                return;
            }

            try {
                setLoading(true);

                const museumsResponse: any = await getMuseums(museumId?.id);
                if (museumsResponse && museumsResponse.length > 0) {
                    const mus = museumsResponse[0];
                    setMuseum(mus);

                    if (mus.floorPlan) {
                        let decoded = base64.decode(mus.floorPlan)
                            .replace(/<\?xml.*?\?>\s*/gi, '')
                            .replace(/<!DOCTYPE.*?>\s*/gi, '')
                            .trim();
                        setFloorPlanXml(decoded);
                    } else {
                        Toast.show('No valid map data was found', Toast.LONG);
                    }
                }

                const beaconResponse: any = await getBeacons(museumId?.id);
                if (beaconResponse.data != null && beaconResponse.data.length > 0) {
                    setBeacons(beaconResponse.data);
                    await BeaconModule.startScanning();
                    Toast.show('Beacon scanning started', Toast.SHORT);

                    subscription = beaconEvents?.addListener("onBeaconsDetected", (beacons) => {
                        console.log(`Beacon detected:`, JSON.stringify(beacons));
                    });
                } else {
                    Toast.show('No beacons in the database!', Toast.SHORT);
                }
            } catch (e) {
                console.error(e);
                Toast.show('Error: ' + e, Toast.LONG);
            } finally {
                setLoading(false);
            }
        }

        init();

        const unsubscribe = navigation.addListener('beforeRemove', () => {
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show('Beacon scanning stopped', Toast.SHORT);
        });

        return unsubscribe;
    }, [navigation, museumId]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                <ActivityIndicator size="large" color="#000" />
                <Text style={{ marginTop: 10 }}>Betöltés...</Text>
            </View>
        );
    }

    if (!museum) {
        return <View style={{ flex: 1, backgroundColor: '#fff' }} />;
    }

    if (!museum.floorPlanWidthSvg || !museum.floorPlanHeightSvg || !floorPlanXml) {
        return (
            <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
                <Text>Nincs érvényes térkép vagy méret</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, width: '100%', height: '100%' }}>
            <SvgPanZoom
                canvasWidth={museum.floorPlanWidthSvg}
                canvasHeight={museum.floorPlanHeightSvg}
                minScale={0.1}
                maxScale={5}
                initialScale={1}
            >
                <Svg width={museum.floorPlanWidthSvg} height={museum.floorPlanHeightSvg}>
                    <G>
                        <SvgXml
                            xml={floorPlanXml}
                            width={museum.floorPlanWidthSvg}
                            height={museum.floorPlanHeightSvg}
                        />
                        <OverlayPoints
                            beacons={beacons}
                            rooms={[]}
                            user={positionReck ? { x: positionReck.x, y: positionReck.y } : undefined}
                            mapWidthMeters={museum.floorPlanWidth}
                            mapHeightMeters={museum.floorPlanHeight}
                            svgWidth={museum.floorPlanWidthSvg}
                            svgHeight={museum.floorPlanHeightSvg}
                        />
                    </G>
                </Svg>
            </SvgPanZoom>
        </View>
    );
}
