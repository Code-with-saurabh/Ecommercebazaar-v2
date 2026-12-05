const config = {
  appName: 'Bazaar',

  // API - Vite dev proxy forwards same-origin /api → dev-proxy-target.mjs
  // (default http://localhost:5000). In production the backend serves this
  // bundle itself, so same-origin '/api' is the default.
  // Set VITE_API_URL only when the API lives on another public origin.
  apiBaseUrl: (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, ''),
  apiPrefix: '/api',
  apiTimeout: 10000,

  // formatting
  locale: import.meta.env.VITE_LOCALE || 'en-US',
  currency: import.meta.env.VITE_CURRENCY || 'USD',

  // localStorage keys (namespaced in persist.js)
  storageKeys: {
    cart: 'cart',
    wishlist: 'wishlist',
    auth: 'auth',
    token: 'token',
    ui: 'ui',
  },

  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};

export const apiUrl = `${config.apiBaseUrl}${config.apiPrefix}`;

export default config;
