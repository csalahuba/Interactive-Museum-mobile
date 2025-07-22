import apiClient from "../client";
import ENDPOINTS from "../endpoint";
import errorHandler from "../errorHandler";
import { BeaconDto, MuseumDto } from "../types";

export const getMuseums = (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, floor?: number, room?: number, labels?: Array<string>, beacon?: BeaconDto) => {
    return apiClient.get(ENDPOINTS.museum, {
        params: { museumId: museumId, artifactId: artifactId, museumName: museumName, artifactName: artifactName, floor: floor, room: room, labels: labels, beacon: beacon }
    })
        .then((response) => response.data)
        .catch((error => {
            errorHandler(error);
            throw error;
        }));
};

export const addMuseums = (museums: Array<MuseumDto>) => {
    return apiClient.post(ENDPOINTS.museum, museums)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const updateMuseums = (museums: Array<MuseumDto>) => {
    return apiClient.put(ENDPOINTS.museum, museums)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const deleteMuseums = (museumIds: Array<number>) => {
    return apiClient.delete(ENDPOINTS.museum, {
        params: museumIds
    })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

const museumService = {
    getMuseums,
    addMuseums,
    updateMuseums,
    deleteMuseums
};

export default museumService;