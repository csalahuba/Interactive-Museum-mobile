import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { ArtifactDtoIn, BeaconDto } from '../types';



export const getArtifacts = (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, floor?: number, room?: number, labels?: Array<string>, beacon?: number) => {
    return apiClient.get(ENDPOINTS.artifact, {
        params: { museumId: museumId, artifactId: artifactId, museumName: museumName, artifactName: artifactName, floor: floor, room: room, labels: labels, beacon: beacon }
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
    return apiClient.put(ENDPOINTS.moveBetweenMuseums, { artifactId: artifactId, toMuseum: toMuseum, beacon: beacon })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const moveArtifactInsideMuseum = (artifactId: number, toRoom?: number, toFloor?: number, beacon?: BeaconDto) => {
    return apiClient.put(ENDPOINTS.moveInsideMuseum, { artifactId: artifactId, toRoom: toRoom, toFloor: toFloor, beacon: beacon })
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

const artifactService = {
    getArtifacts,
    addArtifacts,
    updateArtifacts,
    moveArtifactBetweenMuseums,
    moveArtifactInsideMuseum,
    deleteArtifacts
};

export default artifactService;