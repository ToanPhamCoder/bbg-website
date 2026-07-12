import axios from 'axios';
import { HTTP_STATUS } from '@/constants';

/**
 * Axios instance configured for Spring Boot API integration.
 * Base URL is driven by Vite env: VITE_API_BASE_URL
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
});

axiosClient.interceptors.request.use(
  (config) => {
    // Placeholder for auth token injection when Spring Boot auth is ready
    const token = null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === HTTP_STATUS.UNAUTHORIZED) {
      // Hook for future auth logout / redirect
    }

    if (status === HTTP_STATUS.SERVER_ERROR) {
      // Hook for future global error reporting
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
