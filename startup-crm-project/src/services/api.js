import axios from 'axios';
import toast from 'react-hot-toast';

// Create a single axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true
});

// Request interceptor to automatically add the Authorization header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('crm-token');
    if (token) {
      config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors and perform logging
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Advanced error logging
    const requestUrl = error.config?.url;
    const httpMethod = error.config?.method?.toUpperCase();
    const statusCode = error.response?.status;
    const responseBody = error.response?.data;
    const serverError = error.message;

    console.group(`API Error: ${httpMethod} ${requestUrl}`);
    console.error('Status Code:', statusCode || 'N/A');
    console.error('Response Body:', responseBody || 'N/A');
    console.error('Server Error:', serverError);
    console.groupEnd();

    if (error.response) {
      // Handle 401 Unauthorized response
      if (error.response.status === 401) {
        // Clear token from local storage
        localStorage.removeItem('crm-token');
        // If not already on the login page, redirect to login
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    } else if (error.request) {
      // Handle network errors (no response received or connection refused)
      toast.error('Backend server is not running.');
    }
    return Promise.reject(error);
  }
);

export default api;
