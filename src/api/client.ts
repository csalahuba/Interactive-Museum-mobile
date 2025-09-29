import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://172.16.21.222:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
