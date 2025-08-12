import apiClient from "../client";
import ENDPOINTS from "../endpoint";
import errorHandler from "../errorHandler";
import { MuseumDto } from "../types";

export const getMuseums = (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, latitudeMin?: number, longitudeMin?: number, latitudeMax?: number, longitudeMax?: number) => {
    return apiClient.get(ENDPOINTS.museum, {
        params: { id: museumId, museumName: museumName, latitudeMin: latitudeMin, longitudeMin: longitudeMin, latitudeMax: latitudeMax, longitudeMax: longitudeMax, artifactId: artifactId, artifactName: artifactName }
    })
        .then((response) => response.data)
        .catch((error => {
            errorHandler(error);
            throw error;
        }));
};

export const getMuseumProjections = (museumId?: number, museumName?: string, latitudeMin?: number, longitudeMin?: number, latitudeMax?: number, longitudeMax?: number) => {
    return apiClient.get(ENDPOINTS.museumProjection, {
        params: { id: museumId, museumName: museumName, latitudeMin: latitudeMin, longitudeMin: longitudeMin, latitudeMax: latitudeMax, longitudeMax: longitudeMax }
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