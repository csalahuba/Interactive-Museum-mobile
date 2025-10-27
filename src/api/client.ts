import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://172.16.187.174:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
