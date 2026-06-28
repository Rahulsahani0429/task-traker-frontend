/**
 * Axios API Service
 * Central HTTP client for all backend communication
 *
 * Environment:
 *   VITE_API_URL  — must be set in .env (or Vercel env vars)
 *                   e.g. https://task-traker-backend-1.onrender.com/api
 */
import axios from 'axios';

// ── Resolve base URL from environment ────────────────────────
// No localhost fallback in production — VITE_API_URL MUST be set.
const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
  console.error(
    '[taskService] VITE_API_URL is not defined.\n' +
    'Create a .env file with:\n' +
    '  VITE_API_URL=https://task-traker-backend-1.onrender.com/api'
  );
}

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 second timeout
});

// ── Request interceptor ──────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`→ ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ─────────────────────────────────────
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`← ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    // ── Network / connectivity errors (no response received) ──
    if (!error.response) {
      let message = 'Network error — please check your internet connection.';

      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        // Render free-tier spins down after inactivity; first request can take 30–60s
        message =
          'The server is waking up (cold start). Please wait a moment and try again.';
      } else if (
        error.code === 'ERR_NETWORK' ||
        error.message?.includes('Network Error')
      ) {
        message =
          'Unable to reach the server. The backend may be temporarily unavailable.';
      }

      if (import.meta.env.DEV) {
        console.error(`✗ Network Error [${error.code}]:`, error.message);
      }

      return Promise.reject({ message, errors: {}, status: 0 });
    }

    // ── HTTP errors (server responded with 4xx / 5xx) ─────────
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    if (import.meta.env.DEV) {
      console.error(`✗ API Error ${error.response.status}: ${message}`, error.response?.data);
    }

    return Promise.reject({
      message,
      errors: error.response?.data?.errors || {},
      status: error.response?.status,
    });
  }
);


// ── Task API Endpoints ───────────────────────────────────────

/**
 * Fetch all tasks with optional filters/search/sort
 */
export const fetchTasks = (params = {}) =>
  api.get('/tasks', { params });

/**
 * Fetch a single task by ID
 */
export const fetchTaskById = (id) => api.get(`/tasks/${id}`);

/**
 * Create a new task
 */
export const createTask = (taskData) => api.post('/tasks', taskData);

/**
 * Update an existing task
 */
export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);

/**
 * Delete a task
 */
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

/**
 * Health check
 */
export const healthCheck = () => api.get('/health');

export default api;
