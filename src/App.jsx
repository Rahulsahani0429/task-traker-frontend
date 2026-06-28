/**
 * App Root Component
 * Handles layout structure, routing, and context bindings
 */
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import { TaskProvider } from './context/TaskContext';
import { ToastProvider } from './context/ToastContext';

// Components
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import ToastContainer from './components/Toast/Toast';
import Footer from './components/Footer/Footer';

// Pages
import Dashboard from './pages/Dashboard/Dashboard';
import CreateTask from './pages/CreateTask/CreateTask';
import EditTask from './pages/EditTask/EditTask';
import NotFound from './pages/NotFound/NotFound';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <ToastProvider>
      <TaskProvider>
        <Router>
          <div className="app-layout">
            {/* Animated Background Mesh */}
            <div className="bg-mesh" />

            {/* Navigation Header */}
            <Navbar onMenuToggle={toggleSidebar} sidebarOpen={sidebarOpen} />

            {/* Sidebar Navigation */}
            <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

            {/* Main Content Area */}
            <main className="app-content">
              <Routes>
                {/* Dashboard & Aliases */}
                <Route path="/" element={<Dashboard />} />
                <Route path="/tasks" element={<Dashboard />} />

                {/* Task Operations */}
                <Route path="/tasks/create" element={<CreateTask />} />
                <Route path="/tasks/edit/:id" element={<EditTask />} />

                {/* 404 Fallback */}
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>

              {/* Dynamic Footer */}
              <Footer />
            </main>

            {/* Global Toasts Notification */}
            <ToastContainer />
          </div>
        </Router>
      </TaskProvider>
    </ToastProvider>
  );
}

export default App;
