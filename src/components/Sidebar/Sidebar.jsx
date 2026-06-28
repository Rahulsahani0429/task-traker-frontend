/**
 * Sidebar Component
 * Sticky navigation sidebar with links and task stats
 */
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTaskContext } from '../../context/TaskContext';
import './Sidebar.css';

const navItems = [
  {
    to: '/',
    exact: true,
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    to: '/tasks',
    label: 'All Tasks',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4"/>
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
      </svg>
    ),
  },
  {
    to: '/tasks/create',
    label: 'Create Task',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <line x1="12" y1="8" x2="12" y2="16"/>
        <line x1="8" y1="12" x2="16" y2="12"/>
      </svg>
    ),
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { statistics } = useTaskContext();

  const completionPercent = statistics.total > 0
    ? Math.round((statistics.completed / statistics.total) * 100)
    : 0;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Brand */}
        <div className="sidebar__brand">
          <div className="sidebar__brand-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#sidebarGrad)"/>
              <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="sidebarGrad" x1="3" y1="3" x2="21" y2="21">
                  <stop offset="0%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="sidebar__brand-text">
            <span className="sidebar__brand-name">TaskFlow</span>
            <span className="sidebar__brand-tagline">Task Manager</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav">
          <span className="sidebar__nav-label">Navigation</span>
          <ul className="sidebar__nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.exact}
                  className={({ isActive }) =>
                    `sidebar__nav-item ${isActive ? 'sidebar__nav-item--active' : ''}`
                  }
                  onClick={() => window.innerWidth < 1024 && onClose()}
                  id={`sidebar-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                >
                  <span className="sidebar__nav-icon">{item.icon}</span>
                  <span className="sidebar__nav-text">{item.label}</span>
                  {item.to === '/tasks' && statistics.total > 0 && (
                    <span className="sidebar__nav-badge">{statistics.total}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Task Stats */}
        <div className="sidebar__stats">
          <span className="sidebar__nav-label">Quick Stats</span>

          <div className="sidebar__stat-item">
            <div className="sidebar__stat-dot sidebar__stat-dot--pending"></div>
            <span className="sidebar__stat-label">Pending</span>
            <span className="sidebar__stat-value">{statistics.pending}</span>
          </div>

          <div className="sidebar__stat-item">
            <div className="sidebar__stat-dot sidebar__stat-dot--inprogress"></div>
            <span className="sidebar__stat-label">In Progress</span>
            <span className="sidebar__stat-value">{statistics.inProgress}</span>
          </div>

          <div className="sidebar__stat-item">
            <div className="sidebar__stat-dot sidebar__stat-dot--completed"></div>
            <span className="sidebar__stat-label">Completed</span>
            <span className="sidebar__stat-value">{statistics.completed}</span>
          </div>

          <div className="sidebar__stat-item">
            <div className="sidebar__stat-dot sidebar__stat-dot--high"></div>
            <span className="sidebar__stat-label">High Priority</span>
            <span className="sidebar__stat-value">{statistics.highPriority}</span>
          </div>

          {/* Progress */}
          <div className="sidebar__progress">
            <div className="sidebar__progress-header">
              <span>Completion</span>
              <span className="sidebar__progress-pct">{completionPercent}%</span>
            </div>
            <div className="sidebar__progress-bar">
              <div
                className="sidebar__progress-fill"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sidebar__footer">
          <div className="sidebar__footer-tag">v1.0.0</div>
          <span className="sidebar__footer-text">Production Ready</span>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
