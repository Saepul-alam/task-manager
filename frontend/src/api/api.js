import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000',
});

// Tambah token JWT ke header setiap request
API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

export default API;
