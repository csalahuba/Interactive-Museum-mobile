import apiClient from "../client";
import { ENDPOINTS } from "../endpoint";

export const getArtifacts = (id?: number, museumName?: string, latitude?: number, longitude?: number, artifactId?: number, artifactName?: string) => {
    return apiClient.get(ENDPOINTS.artifact, {
        params: { id, museumName, latitude, longitude, artifactId, artifactName }
    })
        .then((response) => response)
        .catch((error) => {
            console.error("Error in getArtifacts: " + error);
            throw error;
        });
};

