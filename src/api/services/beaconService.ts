import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { BeaconDto } from '../types';

export const getBeacons = (museumId?: number, id?: string, minor?: number, major?: number, label?: string, txPower?: number, powerFromOneMeter?: number, coordinateX?: number, coordinateY?: number) => {
    return apiClient.get(ENDPOINTS.beacon, {
        params: { museumId: museumId, id: id, minor: minor, major: major, label: label, txPower: txPower, powerFromOneMeter: powerFromOneMeter, coordinateX: coordinateX, coordinateY: coordinateY }
    })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const addBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.post(ENDPOINTS.beacon, beacons)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const updateBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.put(ENDPOINTS.beacon, beacons)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const deleteBeacons = (beacons: Array<BeaconDto>) => {
    return apiClient.delete(ENDPOINTS.beacon, { params: beacons })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

const beaconService = {
    getBeacons,
    addBeacons,
    updateBeacons,
    deleteBeacons
};

export default beaconService;