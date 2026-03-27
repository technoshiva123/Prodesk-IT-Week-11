
import axios from 'axios';

const localApi = axios.create({
    baseURL: 'https://prodesk-it-week-11.onrender.com', 
});

export default localApi;