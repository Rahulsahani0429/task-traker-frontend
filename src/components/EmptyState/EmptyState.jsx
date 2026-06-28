/**
 * EmptyState Component
 * Beautiful illustration for when no tasks exist
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './EmptyState.css';

const EmptyState = ({
  title = 'No tasks found',
  message = 'Start by creating your first task to get organized and boost your productivity.',
  showCta = true,
}) => {
  return (
    <div className="empty-state">
      {/* SVG Illustration */}
      <div className="empty-state__illustration">
        <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background glow */}
          <ellipse cx="100" cy="130" rx="70" ry="20" fill="rgba(99,102,241,0.06)"/>

          {/* Floating papers */}
          <g className="empty-state__paper empty-state__paper--back" transform="translate(55, 20) rotate(-8)">
            <rect width="90" height="110" rx="8" fill="#1c2036" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
            <rect x="12" y="18" width="40" height="6" rx="3" fill="rgba(255,255,255,0.1)"/>
            <rect x="12" y="32" width="66" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
            <rect x="12" y="44" width="54" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
          </g>

          <g className="empty-state__paper empty-state__paper--front" transform="translate(62, 10) rotate(5)">
            <rect width="90" height="110" rx="8" fill="#161929" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/>
            <rect x="12" y="18" width="50" height="7" rx="3" fill="rgba(99,102,241,0.3)"/>
            <rect x="12" y="34" width="66" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
            <rect x="12" y="46" width="44" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
            <rect x="12" y="58" width="58" height="4" rx="2" fill="rgba(255,255,255,0.06)"/>
            {/* Checkboxes */}
            <rect x="12" y="76" width="16" height="16" rx="4" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5"/>
            <rect x="12" y="96" width="16" height="16" rx="4" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5"/>
          </g>

          {/* Plus icon circle */}
          <circle cx="148" cy="38" r="20" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="1.5" className="empty-state__plus-ring"/>
          <line x1="148" y1="31" x2="148" y2="45" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="141" y1="38" x2="155" y2="38" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round"/>

          {/* Stars */}
          <circle cx="40" cy="50" r="2" fill="rgba(99,102,241,0.4)" className="empty-state__star empty-state__star--1"/>
          <circle cx="165" cy="80" r="1.5" fill="rgba(139,92,246,0.5)" className="empty-state__star empty-state__star--2"/>
          <circle cx="55" cy="130" r="1.5" fill="rgba(99,102,241,0.3)" className="empty-state__star empty-state__star--3"/>
        </svg>
      </div>

      <div className="empty-state__content">
        <h3 className="empty-state__title">{title}</h3>
        <p className="empty-state__message">{message}</p>

        {showCta && (
          <Link
            to="/tasks/create"
            className="btn btn-primary"
            id="empty-state-create-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Create Your First Task
          </Link>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
