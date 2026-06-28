/**
 * Dashboard Page
 * Renders the main dashboard with hero header, statistics cards, filters, and task list grid.
 */
import React, { useEffect, useState } from 'react';
import { useTaskContext } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { calcCompletionPercent } from '../../utils/helpers';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filter from '../../components/Filter/Filter';
import SortDropdown from '../../components/SortDropdown/SortDropdown';
import TaskList from '../../components/TaskList/TaskList';
import DeleteConfirmModal from '../../components/DeleteConfirmModal/DeleteConfirmModal';
import './Dashboard.css';

const Dashboard = () => {
  const {
    tasks,
    loading,
    statistics,
    filters,
    fetchTasks,
    removeTask,
    setFilters,
  } = useTaskContext();

  const { toast } = useToast();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Fetch tasks when filters change
  useEffect(() => {
    fetchTasks(filters);
  }, [filters, fetchTasks]);

  // Handle Search input
  const handleSearch = (searchVal) => {
    setFilters({ search: searchVal });
  };

  // Handle Filter dropdown change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle Sort dropdown change
  const handleSortChange = (sortVal) => {
    setFilters({ sort: sortVal });
  };

  // Handle Delete task click
  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setDeleteModalOpen(true);
  };

  // Confirm delete task
  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await removeTask(taskToDelete._id);
      toast.success('Task deleted successfully ✓');
      setDeleteModalOpen(false);
      setTaskToDelete(null);
      // Re-fetch to update statistics and items list
      fetchTasks(filters);
    } catch (err) {
      toast.error(err.message || 'Failed to delete task');
    }
  };

  const completionPercent = calcCompletionPercent(statistics?.completed ?? 0, statistics?.total ?? 0);

  return (
    <div className="dashboard-page page-container">
      {/* ── Beautiful Welcome Hero Section ────────────────────────── */}
      <section className="dashboard-hero glass-card">
        <div className="dashboard-hero__content">
          <span className="dashboard-hero__badge">WORKSPACE DASHBOARD</span>
          <h1 className="dashboard-hero__title">
            Organize Your Work with <span className="gradient-text">TaskFlow</span>
          </h1>
          <p className="dashboard-hero__subtitle">
            Get a birds-eye view of your project stats, track your pending items, and manage deadlines with ease.
          </p>
        </div>
        <div className="dashboard-hero__illustration">
          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="50" fill="url(#heroGrad)" opacity="0.15" />
            <circle cx="60" cy="60" r="40" stroke="url(#heroGrad)" strokeWidth="1.5" strokeDasharray="5 5" />
            <rect x="42" y="42" width="36" height="36" rx="8" fill="var(--color-bg-secondary)" stroke="var(--color-primary-light)" strokeWidth="2" />
            <path d="M50 60l6 6 14-14" stroke="var(--color-completed)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="heroGrad" x1="10" y1="10" x2="110" y2="110">
                <stop offset="0%" stopColor="var(--color-primary)" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* ── Top Statistics Cards ──────────────────────────────────── */}
      <section className="stats-grid">
        {/* Total Tasks Card */}
        <div className="stat-card glass-card">
          <div className="stat-card__icon stat-card__icon--total">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Total Tasks</span>
            <span className="stat-card__value">{statistics?.total ?? 0}</span>
          </div>
        </div>

        {/* Pending Card */}
        <div className="stat-card glass-card">
          <div className="stat-card__icon stat-card__icon--pending">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Pending</span>
            <span className="stat-card__value">{statistics?.pending ?? 0}</span>
          </div>
        </div>

        {/* In Progress Card */}
        <div className="stat-card glass-card">
          <div className="stat-card__icon stat-card__icon--inprogress">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 11-.57-8.38l5.67-5.67" />
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">In Progress</span>
            <span className="stat-card__value">{statistics?.inProgress ?? 0}</span>
          </div>
        </div>

        {/* Completed Card */}
        <div className="stat-card glass-card">
          <div className="stat-card__icon stat-card__icon--completed">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">Completed</span>
            <span className="stat-card__value">{statistics?.completed ?? 0}</span>
          </div>
        </div>

        {/* High Priority Card */}
        <div className="stat-card glass-card">
          <div className="stat-card__icon stat-card__icon--high">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className="stat-card__content">
            <span className="stat-card__label">High Priority</span>
            <span className="stat-card__value">{statistics?.highPriority ?? 0}</span>
          </div>
        </div>
      </section>

      {/* ── Progress Indicators Card ──────────────────────────────── */}
      <section className="progress-section glass-card">
        <div className="progress-section__header">
          <div>
            <h2 className="progress-section__title">Overall Progress</h2>
            <p className="progress-section__desc">Percentage of completed tasks relative to total work items</p>
          </div>
          <span className="progress-section__value gradient-text">{completionPercent}%</span>
        </div>
        <div className="progress-section__track">
          <div className="progress-section__fill" style={{ width: `${completionPercent}%` }} />
        </div>
      </section>

      {/* ── Interactive Filters ────────────────────────────────────── */}
      <section className="controls-section glass-card">
        <div className="controls-section__search">
          <SearchBar onSearch={handleSearch} placeholder="Search by title, description..." />
        </div>
        <div className="controls-section__filters">
          <Filter filters={filters} onFilterChange={handleFilterChange} />
          <div className="divider-v" />
          <SortDropdown value={filters.sort} onChange={handleSortChange} />
        </div>
      </section>

      {/* ── Task List Grid ────────────────────────────────────────── */}
      <section className="tasks-section">
        <div className="tasks-section__header">
          <h2 className="tasks-section__title">Your Tasks</h2>
          <span className="tasks-section__count">Showing {tasks?.length ?? 0} tasks</span>
        </div>
        <TaskList
          tasks={tasks}
          loading={loading}
          onDeleteTask={handleDeleteClick}
        />
      </section>

      {/* ── Delete Confirmation Modal ─────────────────────────────── */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        task={taskToDelete}
      />
    </div>
  );
};

export default Dashboard;
