import axios from 'axios';

export const axiosInstanceServer = axios.create({
  baseURL: 'http://localhost:5001',
  timeout: 5000,
});
