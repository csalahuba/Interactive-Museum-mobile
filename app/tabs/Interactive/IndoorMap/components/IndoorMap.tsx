import { getArtifacts } from '@/src/api/services/artifactService';
import { getBeacons } from '@/src/api/services/beaconService';
import { getMuseums } from '@/src/api/services/museumService';
import { ArtifactDto, BeaconDto, MuseumDto } from '@/src/api/types';
import MyText from '@/src/components/MyText';
import indoorMapStyle from '@/src/designs/styles/indoorMapStyle';
import { useDeadReckoning } from '@/src/hooks/useDeadReckoning';
import { useIndoorPosition } from '@/src/hooks/useIndoorPosition';
import { useProximitySpeechAI } from '@/src/hooks/useProximitySpeechAI';
import { useTheme } from '@/src/providers/ThemeProvider';
import { fusePositions } from '@/src/utils/Fusion';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    EmitterSubscription,
    NativeEventEmitter,
    NativeModules,
    PermissionsAndroid,
    Platform,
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

async function requestPermissions(t: any) {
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
            Toast.show(t('error.Permission') + err, Toast.SHORT);
            return false;
        }
    }
    return true;
}

export default function IndoorMap() {
    const { t, i18n } = useTranslation();
    const { theme } = useTheme();
    const navigation = useNavigation();
    const positionTril = useIndoorPosition();
    const [rotation, setRotation] = useState(0);
    const [reckInit, setReckInit] = useState<{ x: number, y: number } | null>(null);
    const positionReck = useDeadReckoning(reckInit, rotation);
    const [truePosition, setTruePosition] = useState({ x: 3.55, y: 0.25 });

    useEffect(() => {
        if (positionTril && !reckInit) {
            setReckInit(positionTril);
        }
    }, [positionTril, reckInit]);

    useEffect(() => {
        if (positionReck && positionTril) {
            setTruePosition(fusePositions(positionTril, 0.2, positionReck, 0.9));
        }
    }, [positionReck, positionTril]);


    const [loading, setLoading] = useState(true);
    const [floorPlanXml, setFloorPlanXml] = useState('');
    const [beacons, setBeacons] = useState<BeaconDto[]>([]);
    const [museum, setMuseum] = useState<MuseumDto>();
    const [artifacts, setArtifacts] = useState<ArtifactDto[]>([]);
    const [museumId, setMuseumId] = useState<{ id: number, roomNumber: Array<number>, rotation: number } | null>(null);

    useEffect(() => {
        AsyncStorage.getItem(MUSEUM_KEY)
            .then((mus) => {
                if (mus) setMuseumId(JSON.parse(mus));
            })
            .catch(() => {
                Toast.show(t('error.MuseumLoad'), Toast.LONG);
            });
    }, []);


    useProximitySpeechAI(
        positionReck ? { x: positionReck.x, y: positionReck.y } : undefined,
        artifacts,
        i18n.language.startsWith('hu')
            ? 'hu-hu'
            : i18n.language.startsWith('ro')
                ? 'ro-ro'
                : 'en-us'
    );

    useEffect(() => {
        if (!museumId) return;

        setRotation(museumId.rotation);

        let subscription: EmitterSubscription | undefined;
        async function init() {
            const hasPermission = await requestPermissions(t);
            if (!hasPermission) {
                Toast.show(t('error.Permissions'), Toast.SHORT);
                return;
            }

            try {
                setLoading(true);

                const museums: MuseumDto[] = await getMuseums(museumId?.id);
                if (museums && museums.length > 0) {
                    setMuseum(museums[0]);

                    if (museums[0].floorPlan) {
                        let decoded = base64
                            .decode(museums[0].floorPlan[0])
                            .replace(/<\?xml.*?\?>\s*/gi, '')
                            .replace(/<!DOCTYPE.*?>\s*/gi, '')
                            .trim();
                        setFloorPlanXml(decoded);
                    } else {
                        Toast.show(t('error.MuseumIndoorMap'), Toast.LONG);
                    }
                }

                const beacons: BeaconDto[] = await getBeacons(museumId?.id);
                if (beacons != null && beacons.length > 0) {
                    setBeacons(beacons);
                    await BeaconModule.startScanning();
                    Toast.show(t('beaconScanning.Started'), Toast.SHORT);

                    subscription = beaconEvents?.addListener("onBeaconsDetected", () => { });
                } else {
                    Toast.show(t('error.BeaconLoad'), Toast.SHORT);
                }
                const artifacts: ArtifactDto[] = await getArtifacts(museumId?.id);
                if (artifacts && artifacts.length > 0) {
                    setArtifacts(artifacts);
                } else {
                    Toast.show(t('error.ArtifactsLoad'), Toast.LONG);
                }
            } catch (err) {
                Toast.show(t('error.MapLoad') + err, Toast.LONG);
            } finally {
                setLoading(false);
            }
        }

        init();

        const unsubscribe = navigation.addListener('beforeRemove', () => {
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show(t('beaconScanning.Stopped'), Toast.SHORT);
        });

        return unsubscribe;
    }, [navigation, museumId]);

    if (loading) {
        return (
            <View style={indoorMapStyle(theme).loadingView}>
                <ActivityIndicator style={indoorMapStyle(theme).loadingActivityIndicator} />
                <MyText>{t('indoorMap.Loading')}</MyText>
            </View>
        );
    }

    if (!museum) {
        return <View style={indoorMapStyle(theme).noMuseum} />;
    }

    if (!museum.floorPlanWidthSvg || !museum.floorPlanHeightSvg || !floorPlanXml) {
        return (
            <View style={indoorMapStyle(theme).noFloorPlan}>
                <MyText>{t('indoorMap.noFloorPlan')}</MyText>
            </View>
        );
    }

    return (
        <View style={indoorMapStyle(theme).map}>
            <SvgPanZoom
                canvasWidth={museum.floorPlanWidthSvg[0]}
                canvasHeight={museum.floorPlanHeightSvg[0]}
                minScale={0.1}
                maxScale={5}
                initialScale={1}
            >
                <Svg width={museum.floorPlanWidthSvg[0]} height={museum.floorPlanHeightSvg[0]}>
                    <G>
                        <SvgXml
                            xml={floorPlanXml}
                            width={museum.floorPlanWidthSvg[0]}
                            height={museum.floorPlanHeightSvg[0]}
                        />
                        <OverlayPoints
                            beacons={beacons}
                            rooms={[]}
                            artifacts={artifacts}
                            user={truePosition ? { x: truePosition.x, y: truePosition.y } : undefined}
                            mapWidthMeters={museum.floorPlanWidth[0]}
                            mapHeightMeters={museum.floorPlanHeight[0]}
                            svgWidth={museum.floorPlanWidthSvg[0]}
                            svgHeight={museum.floorPlanHeightSvg[0]}
                        />
                    </G>
                </Svg>
            </SvgPanZoom>
        </View>
    );
}
