import axios from 'axios';

/**
 * API client with short-lived access token kept IN MEMORY ONLY.
 * Renewal happens via httpOnly refresh cookie -> POST /api/auth/refresh
 */

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
});

let accessToken = null;
let sessionExpiredHandler = null;
let refreshPromise = null;

const AUTH_FREE_URLS = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];

export const setAccessToken = (token) => {
  accessToken = token;
};

export const clearAccessToken = () => {
  accessToken = null;
};

export const onSessionExpired = (handler) => {
  sessionExpiredHandler = handler;
};

// Attach the access token to every outgoing request
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

const performRefresh = () => {
  // Single-flight: concurrent 401s share one refresh call
  if (!refreshPromise) {
    refreshPromise = axios
      .post('/api/auth/refresh', null, { withCredentials: true })
      .then(({ data }) => {
        accessToken = data.accessToken;
        return data;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    const isAuthCall = AUTH_FREE_URLS.some(u => original?.url?.includes(u));

    if (
      error?.response?.status === 401 &&
      !isAuthCall &&
      original &&
      !original._retry
    ) {
      original._retry = true;
      try {
        await performRefresh();
        original.headers.Authorization = `Bearer ${accessToken}`;
        return api(original);
      } catch {
        clearAccessToken();
        if (sessionExpiredHandler) sessionExpiredHandler();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

// Mongo `_id` -> frontend `id` normalization
export const normalize = (item) =>
  item && typeof item === 'object' ? { ...item, id: item._id || item.id } : item;

export const normalizeList = (list) => (Array.isArray(list) ? list.map(normalize) : []);

export const getApiError = (error, fallback = 'Request failed') => {
  if (error?.code === 'ERR_NETWORK' || error?.message === 'Network Error') {
    return 'Backend server unreachable. Is it running on port 5000?';
  }
  return error?.response?.data?.message || fallback;
};

export default api;
