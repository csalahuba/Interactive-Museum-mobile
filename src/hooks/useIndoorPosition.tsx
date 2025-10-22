import { useEffect, useRef, useState } from 'react';
import { NativeEventEmitter, NativeModules } from 'react-native';
import beaconService from '../api/services/beaconService';
import { KalmanFilter } from '../utils/KalmanFilter';

const MAX_DISTANCE = 15;
const MIN_BEACONS_FOR_POSITION = 3;

function weightedCentroid(beacons: any[]) {
    if (beacons.length === 0) return null;

    const WEIGHT_EXPONENT = 1.5;
    const MIN_DISTANCE = 1.0;
    const MAX_WEIGHT = 10;

    let totalWeight = 0;
    let x = 0;
    let y = 0;

    for (const beacon of beacons) {
        const r = Math.max(beacon.r, MIN_DISTANCE);
        let weight = 1 / Math.pow(r, WEIGHT_EXPONENT);
        weight = Math.min(weight, MAX_WEIGHT);

        x += beacon.x * weight;
        y += beacon.y * weight;
        totalWeight += weight;
    }

    return totalWeight > 0 ? { x: x / totalWeight, y: y / totalWeight } : null;
}

export function useIndoorPosition() {
    const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
    const [beaconMeta, setBeaconMeta] = useState<any[]>([]);
    const lastBeacons = useRef<any[]>([]);
    const kalmanX = useRef(new KalmanFilter({ R: 1, Q: 3 }));
    const kalmanY = useRef(new KalmanFilter({ R: 1, Q: 3 }));

    useEffect(() => {
        async function fetchBeaconMeta() {
            try {
                const response: any = await beaconService.getBeacons();
                const metaData = (response.data || []).map((b: any) => ({
                    id: b.id,
                    uuid: b.uuid,
                    major: b.major,
                    minor: b.minor,
                    x: b.coordinateX,
                    y: b.coordinateY
                }));
                setBeaconMeta(metaData);
            } catch (err) {
                console.error('Beacon metaadatok betöltése sikertelen:', err);
            }
        }

        fetchBeaconMeta();
    }, []);

    useEffect(() => {
        if (beaconMeta.length === 0) return;
        const eventEmitter = new NativeEventEmitter(NativeModules.BeaconModule);
        const subscription = eventEmitter.addListener('onBeaconsDetected', (data) => {
            console.log(data)
            const detected = data
                .filter((b: any) => b.distance > 0 && b.distance <= MAX_DISTANCE)
                .map((b: any) => {
                    const meta = beaconMeta.find(
                        (m) => m.major === b.major && m.minor === b.minor && m.uuid === b.uuid
                    );
                    if (!meta) return null;
                    return { x: meta.x, y: meta.y, r: b.distance };
                })
                .filter((b: any) => b !== null);


            detected.forEach((beacon: { x: any; y: any; r: any; }) => {
                const index = lastBeacons.current.findIndex(
                    (b) => b.x === beacon.x && b.y === beacon.y
                );
                if (index >= 0) {
                    lastBeacons.current[index].r = beacon.r;
                } else {
                    lastBeacons.current.push(beacon);
                }
            });

            const beaconsForPosition = [...lastBeacons.current]
                .sort((a, b) => a.r - b.r)
                .slice(0, MIN_BEACONS_FOR_POSITION);

            if (beaconsForPosition.length >= MIN_BEACONS_FOR_POSITION) {
                const newPos = weightedCentroid(beaconsForPosition);
                if (newPos) {
                    const filteredX = kalmanX.current.filter(newPos.x);
                    const filteredY = kalmanY.current.filter(newPos.y);
                    setPosition({ x: filteredX, y: filteredY });
                }
            }
        });

        return () => subscription.remove();
    }, [beaconMeta]);

    return position;
}
