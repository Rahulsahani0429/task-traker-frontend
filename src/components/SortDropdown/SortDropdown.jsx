/**
 * SortDropdown Component
 * Sort selector for task list
 */
import React from 'react';
import './SortDropdown.css';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
];

const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="sort-dropdown">
      <div className="sort-dropdown__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="21" y1="10" x2="7" y2="10"/>
          <line x1="21" y1="6" x2="3" y2="6"/>
          <line x1="21" y1="14" x2="3" y2="14"/>
          <line x1="21" y1="18" x2="7" y2="18"/>
        </svg>
      </div>
      <select
        id="sort-dropdown"
        className="sort-dropdown__select"
        value={value || 'newest'}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort tasks"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
