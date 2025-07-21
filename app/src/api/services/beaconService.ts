import apiClient from "../client";
import { ENDPOINTS } from "../endpoint";
import { BeaconDto } from "../types";

export const getBeacons = (id?: string, minor?: number, major?: number, label?: string, txPower?: number, powerFromOneMeter?: number) => {
    return apiClient.get(ENDPOINTS.beacon, {
        params: { id, minor, major, label, txPower, powerFromOneMeter }
    })
        .then((response) => response)
        .catch((error) => {
            console.error("Error in GetBeacons: " + error);
            throw error;
        });
};

export const addBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.post(ENDPOINTS.beacon, beacons)
        .then((response) => response)
        .catch((error) => {
            console.error("Error in AddBeacons: " + error);
            throw error;
        });
};

export const updateBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.put(ENDPOINTS.beacon, beacons)
        .then((response) => response)
        .catch((error) => {
            console.error("Error in UpdateBeacons: " + error);
            throw error;
        });
};

export const deleteBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.delete(ENDPOINTS.beacon, { params: beacons })
        .then((response) => response)
        .catch((error) => {
            console.error("Error in DeleteBeacons: " + error);
            throw error;
        });
};