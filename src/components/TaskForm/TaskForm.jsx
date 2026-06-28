/**
 * TaskForm Component
 * Shared form for creating and editing tasks
 * Includes client-side validation, character counters, and real-time errors
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { formatDateForInput, getTodayString } from '../../utils/helpers';
import './TaskForm.css';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

const INITIAL_FORM = {
  title: '',
  description: '',
  status: 'Pending',
  priority: 'Medium',
  dueDate: '',
};

const TaskForm = ({ taskToEdit = null, isEditMode = false }) => {
  const navigate = useNavigate();
  const { addTask, editTask, loading } = useTaskContext();
  const { toast } = useToast();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (isEditMode && taskToEdit) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        status: taskToEdit.status || 'Pending',
        priority: taskToEdit.priority || 'Medium',
        dueDate: formatDateForInput(taskToEdit.dueDate) || '',
      });
    }
  }, [isEditMode, taskToEdit]);

  // ── Client-Side Validation ─────────────────────────────
  const validate = (data) => {
    const errs = {};

    if (!data.title.trim()) {
      errs.title = 'Title is required';
    } else if (data.title.trim().length < 3) {
      errs.title = 'Title must be at least 3 characters';
    } else if (data.title.trim().length > 100) {
      errs.title = 'Title cannot exceed 100 characters';
    }

    if (data.description && data.description.length > 500) {
      errs.description = 'Description cannot exceed 500 characters';
    }

    if (!STATUS_OPTIONS.includes(data.status)) {
      errs.status = 'Please select a valid status';
    }

    if (!PRIORITY_OPTIONS.includes(data.priority)) {
      errs.priority = 'Please select a valid priority';
    }

    if (!data.dueDate) {
      errs.dueDate = 'Due date is required';
    }

    return errs;
  };

  // ── Handlers ──────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsDirty(true);

    // Clear specific error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEditMode) {
        await editTask(taskToEdit._id, formData);
        toast.success('Task updated successfully! ✓');
      } else {
        await addTask(formData);
        toast.success('Task created successfully! 🎉');
      }
      navigate('/tasks');
    } catch (err) {
      // Handle server validation errors
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors(err.errors);
      } else {
        toast.error(err.message || 'Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setIsDirty(false);
  };

  const titleLength = formData?.title?.length ?? 0;
  const descLength = formData?.description?.length ?? 0;

  const getCharCountClass = (current, max, warningAt = 0.8) => {
    if (current >= max) return 'char-count at-limit';
    if (current >= max * warningAt) return 'char-count near-limit';
    return 'char-count';
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className="form-group">
        <label htmlFor="task-title" className="form-label">
          Title <span className="task-form__required">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          name="title"
          className={`form-control ${errors.title ? 'error' : ''}`}
          placeholder="Enter a clear, descriptive task title..."
          value={formData.title}
          onChange={handleChange}
          maxLength={100}
          autoFocus={!isEditMode}
        />
        <div className="task-form__field-footer">
          {errors.title ? (
            <span className="form-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {errors.title}
            </span>
          ) : <span />}
          <span className={getCharCountClass(titleLength, 100)}>
            {titleLength}/100
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="form-group">
        <label htmlFor="task-description" className="form-label">
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          className={`form-control ${errors.description ? 'error' : ''}`}
          placeholder="Add details about this task (optional)..."
          value={formData.description}
          onChange={handleChange}
          maxLength={500}
          rows={4}
        />
        <div className="task-form__field-footer">
          {errors.description ? (
            <span className="form-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {errors.description}
            </span>
          ) : <span />}
          <span className={getCharCountClass(descLength, 500)}>
            {descLength}/500
          </span>
        </div>
      </div>

      {/* Status + Priority row */}
      <div className="task-form__row">
        {/* Status */}
        <div className="form-group">
          <label htmlFor="task-status" className="form-label">
            Status <span className="task-form__required">*</span>
          </label>
          <select
            id="task-status"
            name="status"
            className={`form-control ${errors.status ? 'error' : ''}`}
            value={formData.status}
            onChange={handleChange}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.status && (
            <span className="form-error">{errors.status}</span>
          )}
        </div>

        {/* Priority */}
        <div className="form-group">
          <label htmlFor="task-priority" className="form-label">
            Priority <span className="task-form__required">*</span>
          </label>
          <select
            id="task-priority"
            name="priority"
            className={`form-control ${errors.priority ? 'error' : ''}`}
            value={formData.priority}
            onChange={handleChange}
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.priority && (
            <span className="form-error">{errors.priority}</span>
          )}
        </div>
      </div>

      {/* Due Date */}
      <div className="form-group">
        <label htmlFor="task-dueDate" className="form-label">
          Due Date <span className="task-form__required">*</span>
        </label>
        <input
          id="task-dueDate"
          type="date"
          name="dueDate"
          className={`form-control ${errors.dueDate ? 'error' : ''}`}
          value={formData.dueDate}
          onChange={handleChange}
        />
        {errors.dueDate && (
          <span className="form-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {errors.dueDate}
          </span>
        )}
      </div>

      {/* Priority visual indicator */}
      <div className="task-form__priority-preview">
        <span className="task-form__priority-label">Priority Level</span>
        <div className="task-form__priority-dots">
          {PRIORITY_OPTIONS.map((p) => (
            <button
              key={p}
              type="button"
              className={`task-form__priority-dot task-form__priority-dot--${p.toLowerCase()} ${
                formData.priority === p ? 'active' : ''
              }`}
              onClick={() => {
                setFormData((prev) => ({ ...prev, priority: p }));
                setIsDirty(true);
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="task-form__actions">
        <div className="task-form__actions-left">
          {!isEditMode && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleReset}
              disabled={!isDirty || isSubmitting}
            >
              Reset
            </button>
          )}
        </div>

        <div className="task-form__actions-right">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || loading}
            id="task-form-submit-btn"
          >
            {isSubmitting ? (
              <>
                <span className="task-form__spinner"></span>
                {isEditMode ? 'Saving...' : 'Creating...'}
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  {isEditMode
                    ? <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>
                    : <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>
                  }
                </svg>
                {isEditMode ? 'Save Changes' : 'Create Task'}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
