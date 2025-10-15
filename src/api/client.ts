import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://172.16.163.214:8080',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

export default apiClient;
