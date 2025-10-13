import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://10.108.22.184:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
