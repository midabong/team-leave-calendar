import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import LeaveStats from './LeaveStats';
import RecentActivity from './RecentActivity';
import QuickActions from './QuickActions';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get('/api/dashboard/stats');
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Unable to Load Dashboard</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            Welcome back, {user?.firstName} ({user?.team})! Here's an overview of your leave activity.
          </p>
        </div>

        <div className="dashboard-content">
          <LeaveStats data={dashboardData} />
          <RecentActivity leaves={dashboardData?.recentLeaves || []} />
        </div>
      </div>

      <div className="dashboard-sidebar">
        <QuickActions />

        <div className="sidebar-section">
          <h3>Quick Links</h3>
          <div className="quick-links">
            <Link to="/calendar" className="quick-link">
              📅 View Team Calendar
            </Link>
            <Link to="/apply-leave" className="quick-link">
              ✈️ Apply for Leave
            </Link>
            <Link to="/sick-leave-game" className="quick-link quick-link-game">
              🎮 Fun Sick Leave Submission
            </Link>
            <Link to="/analytics" className="quick-link">
              📊 Fun Analytics
            </Link>
            <a
              href="mailto:support@swin.edu.au"
              className="quick-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 Contact Support
            </a>
          </div>
        </div>

        <div className="sidebar-section">
          <h3>Leave Guidelines</h3>
          <div className="guidelines">
            <div className="guideline-item">
              <strong>Annual Leave:</strong> Plan ahead and coordinate with your team
            </div>
            <div className="guideline-item">
              <strong>Sick Leave:</strong> Submit as soon as possible when taking sick leave
            </div>
            <div className="guideline-item">
              <strong>Half Days:</strong> 0.5 day increments supported
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;