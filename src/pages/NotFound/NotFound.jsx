/**
 * NotFound Page (404 Error Page)
 * Elegant screen designed to redirect users when typing an invalid URL
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page page-container">
      <div className="notfound-card glass-card">
        {/* Animated graphic */}
        <div className="notfound-card__graphic">
          <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="120" rx="60" ry="16" fill="rgba(239, 68, 68, 0.08)" />

            {/* Glowing 404 numbers */}
            <text x="50%" y="80" textAnchor="middle" fill="url(#glowGrad)" fontSize="64" fontWeight="900" letterSpacing="-2">
              404
            </text>

            {/* Flying magnifying glass */}
            <g className="notfound-card__magnifier" transform="translate(115, 65) rotate(15)">
              <circle cx="20" cy="20" r="16" stroke="var(--color-primary-light)" strokeWidth="3" fill="rgba(99, 102, 241, 0.1)" />
              <line x1="32" y1="32" x2="48" y2="48" stroke="var(--color-primary-light)" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="15" cy="15" r="4" fill="white" opacity="0.6" />
            </g>

            <defs>
              <linearGradient id="glowGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h1 className="notfound-card__title">Lost in Space?</h1>
        <p className="notfound-card__message">
          The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
        </p>

        <div className="notfound-card__actions">
          <Link to="/" className="btn btn-primary btn-lg" id="notfound-home-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
