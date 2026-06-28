import api from './api';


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
