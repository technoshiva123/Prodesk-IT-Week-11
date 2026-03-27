import axios from 'axios';

const localApi = axios.create({
    baseURL: 'http://localhost:5000', 
});

export default localApi;