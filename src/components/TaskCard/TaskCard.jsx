/**
 * TaskCard Component
 * Premium card to display a single task with actions
 */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  formatDate,
  getStatusClass,
  getPriorityClass,
  isOverdue,
  getRelativeTime,
} from '../../utils/helpers';
import './TaskCard.css';

const TaskCard = ({ task, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const overdue = task ? isOverdue(task.dueDate, task.status) : false;

  const handleDeleteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (task) {
      onDelete(task);
    }
  };

  const priorityColors = {
    Low: 'var(--color-low)',
    Medium: 'var(--color-medium)',
    High: 'var(--color-high)',
  };

  if (!task) return null;

  return (
    <article
      className={`task-card glass-card ${overdue ? 'task-card--overdue' : ''} ${
        task.status === 'Completed' ? 'task-card--completed' : ''
      }`}
      id={`task-card-${task._id}`}
    >
      {/* Priority accent line */}
      <div
        className="task-card__accent"
        style={{ background: priorityColors[task.priority || 'Medium'] }}
      />

      {/* Header */}
      <div className="task-card__header">
        <div className="task-card__badges">
          <span className={`badge ${getStatusClass(task.status || 'Pending')}`}>
            {task.status || 'Pending'}
          </span>
          <span className={`badge ${getPriorityClass(task.priority || 'Medium')}`}>
            {task.priority || 'Medium'}
          </span>
          {overdue && (
            <span className="badge task-card__overdue-badge">Overdue</span>
          )}
        </div>

        {/* Actions */}
        <div className="task-card__actions">
          <Link
            to={`/tasks/edit/${task._id}`}
            className="task-card__action-btn task-card__action-btn--edit"
            title="Edit task"
            id={`edit-btn-${task._id}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </Link>

          <button
            className="task-card__action-btn task-card__action-btn--delete"
            onClick={handleDeleteClick}
            title="Delete task"
            id={`delete-btn-${task._id}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <Link to={`/tasks/edit/${task._id}`} className="task-card__title-link">
        <h3 className="task-card__title">{task.title || 'Untitled Task'}</h3>
      </Link>

      {/* Description */}
      {task.description && (
        <p className="task-card__description">{task.description}</p>
      )}

      {/* Footer */}
      <div className="task-card__footer">
        <div className="task-card__meta">
          <span className="task-card__meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {task.dueDate ? formatDate(task.dueDate, 'short') : 'No due date'}
          </span>
        </div>

        <span className="task-card__time" title={task.createdAt ? formatDate(task.createdAt, 'time') : ''}>
          {task.createdAt ? getRelativeTime(task.createdAt) : ''}
        </span>
      </div>
    </article>
  );
};

export default TaskCard;
