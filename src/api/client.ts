import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://10.1.95.11:8080',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
