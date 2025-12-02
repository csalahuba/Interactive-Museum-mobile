import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import {
    ArtifactDto,
    ArtifactValuationDtoIn,
    BeaconDto
} from '../types';

export const getArtifacts = async (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, floor?: number, room?: number, labels?: Array<string>, beacon?: number): Promise<ArtifactDto[]> => {
    try {
        const response = await apiClient.get(ENDPOINTS.artifact, {
            params: { museumId, artifactId, museumName, artifactName, floor, room, labels, beacon }
        });
        return response.data as ArtifactDto[];
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const addArtifacts = async (artifacts: Array<ArtifactDto>): Promise<ArtifactDto[]> => {
    try {
        const response = await apiClient.post(ENDPOINTS.artifact, artifacts);
        return response.data as ArtifactDto[];
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const updateArtifacts = async (artifacts: Array<ArtifactDto>): Promise<ArtifactDto[]> => {
    try {
        const response = await apiClient.put(ENDPOINTS.artifact, artifacts);
        return response.data as ArtifactDto[];
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const moveArtifactBetweenMuseums = async (artifactId: number, toMuseum: number, beacon?: BeaconDto): Promise<void> => {
    try {
        await apiClient.put(ENDPOINTS.moveBetweenMuseums, { artifactId, toMuseum, beacon });
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const moveArtifactInsideMuseum = async (artifactId: number, toRoom?: number, toFloor?: number, beacon?: BeaconDto): Promise<void> => {
    try {
        await apiClient.put(ENDPOINTS.moveInsideMuseum, { artifactId, toRoom, toFloor, beacon });
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const deleteArtifacts = async (artifactIds: Array<number>): Promise<void> => {
    try {
        await apiClient.delete(ENDPOINTS.artifact, { params: { artifactIds } });
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

export const getEvaluatedArtifacts = async (questionaireWeights: ArtifactValuationDtoIn): Promise<ArtifactDto[]> => {
    try {
        const response = await apiClient.post(`${ENDPOINTS.artifact}/evaluate`, questionaireWeights);
        return response.data as ArtifactDto[];
    } catch (error) {
        errorHandler(error);
        throw error;
    }
};

const artifactService = {
    getArtifacts,
    addArtifacts,
    updateArtifacts,
    moveArtifactBetweenMuseums,
    moveArtifactInsideMuseum,
    deleteArtifacts,
    getEvaluatedArtifacts
};

export default artifactService;