/**
 * CreateTask Page
 * Page component to create a new task
 */
import React from 'react';
import { Link } from 'react-router-dom';
import TaskForm from '../../components/TaskForm/TaskForm';
import './CreateTask.css';

const CreateTask = () => {
  return (
    <div className="create-task-page page-container">
      {/* Back button */}
      <div className="create-task-page__back">
        <Link to="/" className="btn btn-ghost btn-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Back to Dashboard
        </Link>
      </div>

      {/* Header */}
      <header className="create-task-page__header">
        <h1 className="create-task-page__title">
          Create <span className="gradient-text">New Task</span>
        </h1>
        <p className="create-task-page__subtitle">
          Fill out the details below to add a new task to your project workspace.
        </p>
      </header>

      {/* Form Container */}
      <div className="create-task-page__form-container glass-card">
        <TaskForm isEditMode={false} />
      </div>
    </div>
  );
};

export default CreateTask;
