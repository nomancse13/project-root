import axios from 'axios';

const API_URL = 'http://localhost:3000'; // NestJS backend URL

export const api = axios.create({
  baseURL: API_URL,
});

// Attach token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
