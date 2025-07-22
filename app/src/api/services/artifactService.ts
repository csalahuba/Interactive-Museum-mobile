import apiClient from "../client";
import { ENDPOINTS } from "../endpoint";
import errorHandler from "../errorHandler";
import { ArtifactDtoIn, BeaconDto } from "../types";

export const getArtifacts = (id?: number, museumName?: string, latitude?: number, longitude?: number, artifactId?: number, artifactName?: string) => {
    return apiClient.get(ENDPOINTS.artifact, {
        params: { id, museumName, latitude, longitude, artifactId, artifactName }
    })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const addArtifacts = (artifacts: Array<ArtifactDtoIn>) => {
    return apiClient.post(ENDPOINTS.artifact, artifacts)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const updateArtifacts = (artifacts: Array<ArtifactDtoIn>) => {
    return apiClient.put(ENDPOINTS.artifact, artifacts)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const moveArtifactBetweenMuseums = (artifactId: number, toMuseum: number, beacon: BeaconDto) => {
    return apiClient.put(ENDPOINTS.moveBetweenMuseums, { artifactId, toMuseum, beacon })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const moveArtifactInsideMuseum = (artifactId: number, toRoom?: number, toFloor?: number, beacon?: BeaconDto) => {
    return apiClient.put(ENDPOINTS.moveInsideMuseum, { artifactId, toRoom, toFloor, beacon })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const deleteArtifacts = (artifactIds: Array<number>) => {
    return apiClient.delete(ENDPOINTS.artifact, {
        params: artifactIds
    })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

