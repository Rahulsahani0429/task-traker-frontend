import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://task-traker-backend-1.onrender.com/api",
    headers:{
        "Content-Type":"application/json"
    },
    timeout:10000
});

// Request interceptor (Optional logging/metadata injection)
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log(`→ ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for unified error formatting (like the original taskService.js had)
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`← ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    if (!error.response) {
      let message = 'Network error — please check your internet connection.';
      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        message = 'The server is waking up (cold start). Please wait a moment and try again.';
      } else if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
        message = 'Unable to reach the server. The backend may be temporarily unavailable.';
      }
      return Promise.reject({ message, errors: {}, status: 0 });
    }

    const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject({
      message,
      errors: error.response?.data?.errors || {},
      status: error.response?.status,
    });
  }
);

export default api;
