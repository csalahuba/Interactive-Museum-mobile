import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://172.20.10.3:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
