/**
 * LoadingSpinner Component
 * Premium animated spinner with optional message
 */
import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = 'Loading...', size = 'md', fullScreen = false }) => {
  return (
    <div className={`spinner-wrapper ${fullScreen ? 'spinner-wrapper--fullscreen' : ''}`}>
      <div className={`spinner spinner--${size}`}>
        <div className="spinner__ring spinner__ring--1"></div>
        <div className="spinner__ring spinner__ring--2"></div>
        <div className="spinner__ring spinner__ring--3"></div>
        <div className="spinner__core"></div>
      </div>
      {message && <p className="spinner__message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
