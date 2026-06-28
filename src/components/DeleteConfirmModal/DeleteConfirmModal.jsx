/**
 * DeleteConfirmModal Component
 * Confirmation dialog before deleting a task
 */
import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import './DeleteConfirmModal.css';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, task }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Task"
      size="sm"
    >
      <div className="delete-modal">
        {/* Warning icon */}
        <div className="delete-modal__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
          </svg>
        </div>

        <h3 className="delete-modal__title">Are you sure?</h3>

        <p className="delete-modal__message">
          You are about to permanently delete:
        </p>

        {task && (
          <div className="delete-modal__task-preview">
            <span className="delete-modal__task-title">{task.title}</span>
          </div>
        )}

        <p className="delete-modal__warning">
          This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="delete-modal__actions">
          <button
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isDeleting}
            id="delete-modal-cancel-btn"
          >
            Cancel
          </button>

          <button
            className="btn btn-danger"
            onClick={handleConfirm}
            disabled={isDeleting}
            id="delete-modal-confirm-btn"
          >
            {isDeleting ? (
              <>
                <span className="task-form__spinner"></span>
                Deleting...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                </svg>
                Delete Task
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
