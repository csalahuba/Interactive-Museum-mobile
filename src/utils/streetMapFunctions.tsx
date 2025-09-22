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

export default { getBoundingBox, hasRegionChangedSignificantly };