/**
 * Navbar Component
 * Sticky top navigation bar with mobile menu toggle
 */
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onMenuToggle, sidebarOpen }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/tasks/create') return 'Create Task';
    if (path.startsWith('/tasks/edit')) return 'Edit Task';
    if (path === '/tasks') return 'All Tasks';
    return 'TaskFlow';
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Left: Menu toggle + Page title */}
        <div className="navbar__left">
          <button
            className={`navbar__menu-btn ${sidebarOpen ? 'active' : ''}`}
            onClick={onMenuToggle}
            aria-label="Toggle sidebar"
            id="sidebar-toggle-btn"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="navbar__breadcrumb">
            <Link to="/" className="navbar__logo">
              <div className="navbar__logo-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#logoGrad)"/>
                  <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs>
                    <linearGradient id="logoGrad" x1="3" y1="3" x2="21" y2="21">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="100%" stopColor="#4f46e5"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="navbar__logo-text">TaskFlow</span>
            </Link>
            <span className="navbar__separator">/</span>
            <span className="navbar__page-title">{getPageTitle()}</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="navbar__right">
          <Link
            to="/tasks/create"
            className="btn btn-primary btn-sm navbar__create-btn"
            id="navbar-create-task-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Task
          </Link>

          <div className="navbar__avatar" title="User">
            <span>TF</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
