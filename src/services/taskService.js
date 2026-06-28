/**
 * Axios API Service
 * Central HTTP client for all backend communication
 */
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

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
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    if (import.meta.env.DEV) {
      console.error(`✗ API Error: ${message}`, error.response?.data);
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
