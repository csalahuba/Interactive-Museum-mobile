import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { BeaconDto } from '../types';

export const getBeacons = (museumId?: number, id?: string, minor?: number, major?: number, label?: string, txPower?: number, powerFromOneMeter?: number, coordinateX?: number, coordinateY?: number) => {
    return apiClient.get<BeaconDto[]>(ENDPOINTS.beacon, {
        params: { museumId: museumId, id: id, minor: minor, major: major, label: label, txPower: txPower, powerFromOneMeter: powerFromOneMeter, coordinateX: coordinateX, coordinateY: coordinateY }
    })
        .then((response) => response.data)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

const beaconService = {
    getBeacons
};

export default beaconService;