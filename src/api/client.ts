import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://192.168.1.13:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
