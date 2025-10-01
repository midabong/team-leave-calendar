import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const QuickActions = () => {
  return (
    <div className="sidebar-section">
      <h3>Quick Actions</h3>
      <div className="quick-actions">
        <Link to="/apply-leave" className="quick-action-btn primary">
          <span className="quick-action-icon">✈️</span>
          <div className="quick-action-content">
            <div className="quick-action-title">Apply for Leave</div>
            <div className="quick-action-subtitle">Submit a new leave request</div>
          </div>
        </Link>

        <Link to="/calendar" className="quick-action-btn secondary">
          <span className="quick-action-icon">📅</span>
          <div className="quick-action-content">
            <div className="quick-action-title">View Calendar</div>
            <div className="quick-action-subtitle">Check team availability</div>
          </div>
        </Link>

        <button
          onClick={() => window.location.reload()}
          className="quick-action-btn tertiary"
        >
          <span className="quick-action-icon">🔄</span>
          <div className="quick-action-content">
            <div className="quick-action-title">Refresh Data</div>
            <div className="quick-action-subtitle">Update dashboard</div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default QuickActions;