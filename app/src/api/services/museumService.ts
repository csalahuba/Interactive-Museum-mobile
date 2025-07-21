import apiClient from "../client";
import { ENDPOINTS } from "../endpoint";
import { BeaconDto } from "../types";

export const getMuseums = (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, floor?: number, room?: number, labels?: Array<string>, beacon?: BeaconDto) => {
    return apiClient.get(ENDPOINTS.museum, {
        params: { museumId, artifactId, museumName, artifactName, floor, room, labels, beacon }
    })
        .then((response) => response.data)
        .catch((error => {
            console.error("Error in getMuseums: " + error);
            throw error;
        }));
};


