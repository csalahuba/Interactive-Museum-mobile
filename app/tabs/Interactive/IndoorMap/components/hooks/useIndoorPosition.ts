import { useEffect, useRef, useState } from "react";
import { NativeEventEmitter, NativeModules } from "react-native";
import { KalmanFilter } from "../KalmanFilter";
import { getBeacons } from "../../../../../src/api/services/beaconService";
const MAX_DISTANCE = 8;

function weightedCentroid(beacons: string | any[]) {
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

export function useIndoorPosition(museumId?: number) {
    const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
    const [beaconMeta, setBeaconMeta] = useState<any[]>([]); // Beacon metaadatok
    const kalmanX = useRef(new KalmanFilter({ R: 1, Q: 3 }));
    const kalmanY = useRef(new KalmanFilter({ R: 1, Q: 3 }));

    // Beacon metaadatok lekérése a beaconService-ből
    useEffect(() => {
        async function fetchBeaconMeta() {
            try {
                const beacons = await getBeacons(); // Opcionális szűrőket is megadhatsz, pl. { museumId }
                setBeaconMeta(beacons.data); // Feltételezve, hogy a getBeacons a response.data-ban adja vissza az adatokat
            } catch (error) {
                console.error("Hiba a beacon metaadatok lekérdezésekor:", error);
            }
        }
        fetchBeaconMeta();
    }, [museumId]);

    useEffect(() => {
        const eventEmitter = new NativeEventEmitter(NativeModules.BeaconScanner);
        const subscription = eventEmitter.addListener("onBeaconsDetected", (data) => {
            const beacons = data
                .filter((beacon: { distance: number }) => beacon.distance > 0 && beacon.distance <= MAX_DISTANCE)
                .map((beacon: { uuid: string; major: number; minor: number; distance: any }) => {
                    const meta = beaconMeta.find(
                        (b) => b.uuid === beacon.uuid && b.major === beacon.major && b.minor === beacon.minor
                    );
                    if (!meta) return null;
                    return {
                        id: `${beacon.uuid}-${beacon.major}-${beacon.minor}`,
                        x: meta.x,
                        y: meta.y,
                        r: beacon.distance
                    };
                })
                .filter(Boolean);
            console.log("Detected beacons:", beacons);
            const newPos = weightedCentroid(beacons);

            if (newPos) {
                const filteredX = kalmanX.current.filter(newPos.x);
                const filteredY = kalmanY.current.filter(newPos.y);
                setPosition({ x: filteredX, y: filteredY });
            }
        });

        return () => subscription.remove();
    }, [beaconMeta]);

    return position;
}