import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://172.16.113.39:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
