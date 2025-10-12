import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { ArtifactDtoOut } from '../types';



export const getArtifacts = (museumId?: number, artifactId?: number, museumName?: string, artifactName?: string, floor?: number, room?: number, labels?: Array<string>, beacon?: number) => {
    return apiClient.get<ArtifactDtoOut[]>(ENDPOINTS.artifact, {
        params: { museumId: museumId, artifactId: artifactId, museumName: museumName, artifactName: artifactName, floor: floor, room: room, labels: labels, beacon: beacon }
    })
        .then((response) => response.data)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

const artifactService = {
    getArtifacts
};

export default artifactService;