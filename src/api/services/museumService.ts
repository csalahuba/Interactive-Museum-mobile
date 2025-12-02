import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { MuseumDto, MuseumProjectionDto } from '../types';

export const getMuseums = (museumId?: number) => {
    return apiClient.get<MuseumDto[]>(ENDPOINTS.museum, {
        params: { id: museumId }
    })
        .then((response) => response.data)
        .catch((error => {
            errorHandler(error);
            throw error;
        }));
};

export const getMuseumProjections = (museumId?: number, museumName?: string, latitudeMin?: number, longitudeMin?: number, latitudeMax?: number, longitudeMax?: number) => {
    return apiClient.get<MuseumProjectionDto[]>(ENDPOINTS.museumProjection, {
        params: { id: museumId, museumName: museumName, latitudeMin: latitudeMin, longitudeMin: longitudeMin, latitudeMax: latitudeMax, longitudeMax: longitudeMax }
    })
        .then((response) => response.data)
        .catch((error => {
            errorHandler(error);
            throw error;
        }));
};

const museumService = {
    getMuseums,
    getMuseumProjections
};

export default museumService;