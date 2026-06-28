/**
 * Task Context
 * Global state management for tasks using React Context + useReducer
 */
import React, { createContext, useContext, useReducer, useCallback } from 'react';
import * as taskService from '../services/taskService';

// ── Action Types ─────────────────────────────────────────────
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_TASKS: 'SET_TASKS',
  SET_CURRENT_TASK: 'SET_CURRENT_TASK',
  CLEAR_CURRENT_TASK: 'CLEAR_CURRENT_TASK',
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  SET_FILTERS: 'SET_FILTERS',
  SET_STATISTICS: 'SET_STATISTICS',
};

// ── Initial State ────────────────────────────────────────────
const initialState = {
  tasks: [],
  currentTask: null,
  loading: false,
  error: null,
  statistics: {
    total: 0,
    completed: 0,
    pending: 0,
    inProgress: 0,
    highPriority: 0,
  },
  filters: {
    status: 'All',
    priority: 'All',
    search: '',
    sort: 'newest',
  },
  total: 0,
};

// ── Reducer ──────────────────────────────────────────────────
const taskReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };

    case ACTIONS.SET_TASKS:
      return {
        ...state,
        tasks: action.payload.tasks,
        total: action.payload.total,
        statistics: action.payload.statistics || state.statistics,
        loading: false,
        error: null,
      };

    case ACTIONS.SET_CURRENT_TASK:
      return { ...state, currentTask: action.payload, loading: false };

    case ACTIONS.CLEAR_CURRENT_TASK:
      return { ...state, currentTask: null };

    case ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        loading: false,
      };

    case ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t
        ),
        currentTask: null,
        loading: false,
      };

    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((t) => t._id !== action.payload),
        total: state.total - 1,
        loading: false,
      };

    case ACTIONS.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    default:
      return state;
  }
};

// ── Context Creation ─────────────────────────────────────────
const TaskContext = createContext(null);

// ── Provider Component ───────────────────────────────────────
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  /**
   * Fetch all tasks from API with current filters
   */
  const fetchTasks = useCallback(async (params = {}) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const res = await taskService.fetchTasks(params);
      dispatch({
        type: ACTIONS.SET_TASKS,
        payload: {
          tasks: res?.data?.data || [],
          total: res?.data?.total || 0,
          statistics: res?.data?.statistics || {
            total: 0,
            completed: 0,
            pending: 0,
            inProgress: 0,
            highPriority: 0,
          },
        },
      });
      return res?.data;
    } catch (err) {
      // err.message is already the human-friendly string shaped by the interceptor
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      throw err;
    }
  }, []);

  /**
   * Fetch a single task by ID
   */
  const fetchTaskById = useCallback(async (id) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const res = await taskService.fetchTaskById(id);
      dispatch({ type: ACTIONS.SET_CURRENT_TASK, payload: res?.data?.data || null });
      return res?.data?.data || null;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      throw err;
    }
  }, []);

  /**
   * Create a new task
   */
  const addTask = useCallback(async (taskData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const res = await taskService.createTask(taskData);
      dispatch({ type: ACTIONS.ADD_TASK, payload: res?.data?.data });
      return res?.data;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      throw err;
    }
  }, []);

  /**
   * Update an existing task
   */
  const editTask = useCallback(async (id, taskData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const res = await taskService.updateTask(id, taskData);
      dispatch({ type: ACTIONS.UPDATE_TASK, payload: res?.data?.data });
      return res?.data;
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      throw err;
    }
  }, []);

  /**
   * Delete a task
   */
  const removeTask = useCallback(async (id) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      await taskService.deleteTask(id);
      dispatch({ type: ACTIONS.DELETE_TASK, payload: id });
    } catch (err) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
      throw err;
    }
  }, []);

  /**
   * Update filter state
   */
  const setFilters = useCallback((filters) => {
    dispatch({ type: ACTIONS.SET_FILTERS, payload: filters });
  }, []);

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_ERROR });
  }, []);

  /**
   * Clear current task (e.g. when leaving the edit page)
   */
  const clearCurrentTask = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CURRENT_TASK });
  }, []);

  const value = {
    ...state,
    fetchTasks,
    fetchTaskById,
    addTask,
    editTask,
    removeTask,
    setFilters,
    clearError,
    clearCurrentTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// ── Custom Hook ──────────────────────────────────────────────
export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};

export default TaskContext;
