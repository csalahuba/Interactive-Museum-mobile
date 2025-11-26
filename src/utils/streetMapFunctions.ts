import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import { InteractionManager } from "react-native";
import { Region } from "react-native-maps";

export function getBoundingBox(region: any) {
    const latDelta = region.latitudeDelta / 2;
    const lonDelta = region.longitudeDelta / 2;

    return {
        latMin: region.latitude - latDelta,
        latMax: region.latitude + latDelta,
        lonMin: region.longitude - lonDelta,
        lonMax: region.longitude + lonDelta,
    };
}

export function hasRegionChangedSignificantly(oldRegion: Region, newRegion: Region): boolean {
    const latDiff = Math.abs(oldRegion.latitude - newRegion.latitude);
    const lonDiff = Math.abs(oldRegion.longitude - newRegion.longitude);

    return latDiff > 0.002 || lonDiff > 0.002;
}

export const getMarkerPosition = (
    latitude: number,
    longitude: number,
    currentRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number },
    size: { width: number; height: number }
): { x: number; y: number } | null => {
    if (!size.width || !size.height) return null;

    const { latitude: centerLat, longitude: centerLng, latitudeDelta, longitudeDelta } = currentRegion;

    const minLng = centerLng - longitudeDelta / 2;
    const maxLng = centerLng + longitudeDelta / 2;
    const minLat = centerLat - latitudeDelta / 2;
    const maxLat = centerLat + latitudeDelta / 2;

    const x = ((longitude - minLng) / (maxLng - minLng)) * size.width;

    const latToY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
    const yMin = latToY(minLat);
    const yMax = latToY(maxLat);
    const yVal = latToY(latitude);
    const y = ((yMax - yVal) / (yMax - yMin)) * size.height;

    if (!isFinite(x) || !isFinite(y)) return null;
    return { x, y };
};

export const focusOnMuseum = (
    museum: any,
    mapRef: any,
    museumIndex: number,
    museumDataLength: number,
    button: string,
    prevLabel: string,
    setMuseumIndex: Function
) => {
    if (!museum) return;

    mapRef.current?.animateCamera(
        {
            center: {
                latitude: museum.latitude,
                longitude: museum.longitude,
            },
            pitch: 0,
            zoom: 17,
        },
        { duration: 1000 }
    );

    if (button === prevLabel) {
        if (museumIndex === 0) setMuseumIndex(museumDataLength - 1);
        else setMuseumIndex(museumIndex - 1);
    } else {
        if (museumIndex === museumDataLength - 1) setMuseumIndex(0);
        else setMuseumIndex(museumIndex + 1);
    }
};

export const handleMarkerPress = async (
    museum: any,
    isProcessingRef: React.MutableRefObject<boolean>,
    blockMapMutationsRef: React.MutableRefObject<boolean>,
    isNavigating: boolean,
    markersReadyRef: React.MutableRefObject<boolean>,
    setIsNavigating: Function,
    router: any,
    MUSEUM_KEY: string
) => {
    if (isProcessingRef.current) return;

    isProcessingRef.current = true;
    blockMapMutationsRef.current = true;

    if (isNavigating || !markersReadyRef.current) {
        isProcessingRef.current = false;
        blockMapMutationsRef.current = false;
        return;
    }

    requestAnimationFrame(() => setIsNavigating(true));

    try {
        await new Promise<void>((resolve) => {
            InteractionManager.runAfterInteractions(() => resolve());
        });

        await AsyncStorage.setItem(
            MUSEUM_KEY,
            JSON.stringify({
                id: museum.id,
                roomNumbers: museum.roomNumbers,
                rotation: museum.floorPlanRotation,
            })
        );

        router.push('/MuseumInfo');
    } catch {
        setIsNavigating(false);
        isProcessingRef.current = false;
        blockMapMutationsRef.current = false;
    }
};

export default { getBoundingBox, hasRegionChangedSignificantly, getMarkerPosition, focusOnMuseum, handleMarkerPress };