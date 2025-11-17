import axios from 'axios';

// Create axios instance dengan konfigurasi dasar
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // Penting untuk session cookies
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor untuk logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor untuk handling errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    
    if (error.response?.status === 401) {
      // Unauthorized - redirect ke login
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default api;