import axiosClient from './axiosClient';
import { API_ENDPOINTS } from '@/constants';

/**
 * API service layer — thin wrappers ready for Spring Boot endpoints.
 */
export const api = {
  getServices: () => axiosClient.get(API_ENDPOINTS.SERVICES),
  getPortfolio: () => axiosClient.get(API_ENDPOINTS.PORTFOLIO),
  getAbout: () => axiosClient.get(API_ENDPOINTS.ABOUT),
  submitContact: (payload) => axiosClient.post(API_ENDPOINTS.CONTACT, payload),
};

export default api;
