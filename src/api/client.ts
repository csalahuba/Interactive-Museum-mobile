import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://10.173.142.184:8080',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
