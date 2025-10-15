import apiClient from '../client';
import ENDPOINTS from '../endpoint';
import errorHandler from '../errorHandler';
import { QuestionaireDto } from '../types';

export const getQuestions = async (
    id?: number,
    museumId?: number,
    question?: string,
    label?: string
): Promise<QuestionaireDto[]> => {
    try {
        const params: Record<string, string | number> = {};

        if (id !== undefined) params.id = id;
        if (museumId !== undefined) params.museum = museumId;
        if (question !== undefined) params.question = question;
        if (label !== undefined) params.label = label;

        const response = await apiClient.get<QuestionaireDto[]>(ENDPOINTS.questions, { params });

        console.log('Questions API response:', response.data);
        return response.data;
    } catch (error: any) {
        errorHandler(error);
        throw error;
    }
};



export const addQuestions = (questions: Array<QuestionaireDto>) => {
    return apiClient.post(ENDPOINTS.questions, questions)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const updateQuestions = (questions: Array<QuestionaireDto>) => {
    return apiClient.put(ENDPOINTS.questions, questions)
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

export const deleteQuestions = (questionIds: Array<number>) => {
    return apiClient.delete(ENDPOINTS.questions, {
        params: { ids: questionIds }
    })
        .then((response) => response)
        .catch((error) => {
            errorHandler(error);
            throw error;
        });
};

const questionaireService = {
    getQuestions,
    addQuestions,
    updateQuestions,
    deleteQuestions
};

export default questionaireService;
