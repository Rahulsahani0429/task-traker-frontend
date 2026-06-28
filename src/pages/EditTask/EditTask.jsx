/**
 * EditTask Page
 * Page component to edit an existing task
 */
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTaskContext } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import TaskForm from '../../components/TaskForm/TaskForm';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import './EditTask.css';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTask, fetchTaskById, loading, error, clearError, clearCurrentTask } = useTaskContext();
  const { toast } = useToast();
  const [fetching, setFetching] = useState(true);

  // Fetch the task data on mount/ID change
  useEffect(() => {
    const getTask = async () => {
      setFetching(true);
      try {
        await fetchTaskById(id);
      } catch (err) {
        toast.error(err.message || 'Failed to fetch task details');
        navigate('/'); // Redirect to dashboard if error
      } finally {
        setFetching(false);
      }
    };
    getTask();

    return () => {
      clearError();
      clearCurrentTask(); // Reset stored task so next visit starts clean
    };
  }, [id, fetchTaskById, navigate, toast, clearError, clearCurrentTask]);


  if (fetching || loading) {
    return (
      <div className="edit-task-page__loading">
        <LoadingSpinner message="Fetching task details..." size="lg" />
      </div>
    );
  }

  if (error || !currentTask) {
    return (
      <div className="edit-task-page page-container text-center">
        <h2 className="text-error mb-4">Task Not Found</h2>
        <p className="text-secondary mb-6">We couldn't retrieve the details for this task. It may have been deleted.</p>
        <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="edit-task-page page-container">
      {/* Back button */}
      <div className="edit-task-page__back">
        <Link to="/" className="btn btn-ghost btn-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Dashboard
        </Link>
      </div>

      {/* Header */}
      <header className="edit-task-page__header">
        <h1 className="edit-task-page__title">
          Edit <span className="gradient-text">Task</span>
        </h1>
        <p className="edit-task-page__subtitle">
          Modify the details of your task. Changes will be saved dynamically to the server.
        </p>
      </header>

      {/* Form Container */}
      <div className="edit-task-page__form-container glass-card">
        <TaskForm isEditMode={true} taskToEdit={currentTask} />
      </div>
    </div>
  );
};

export default EditTask;
