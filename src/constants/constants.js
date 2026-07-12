/**
 * Application-wide constants.
 */
export const APP_NAME = 'BBG Marketing Agency';

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  PORTFOLIO: '/portfolio',
  CONTACT: '/contact',
  NOT_FOUND: '*',
};

export const API_ENDPOINTS = {
  CONTACT: '/contact',
  SERVICES: '/services',
  PORTFOLIO: '/portfolio',
  ABOUT: '/about',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};

export const STORAGE_KEYS = {
  THEME: 'bbg_theme',
  LOCALE: 'bbg_locale',
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export default {
  APP_NAME,
  ROUTES,
  API_ENDPOINTS,
  HTTP_STATUS,
  STORAGE_KEYS,
  BREAKPOINTS,
};
