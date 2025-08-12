import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://10.77.37.184:8080',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
