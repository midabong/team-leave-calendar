import React from 'react';
import './Dashboard.css';

const LeaveStats = ({ data }) => {
  if (!data) {
    return (
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-skeleton"></div>
        </div>
      </div>
    );
  }

  const {
    year,
    annualLeaveUsed,
    sickLeaveUsed,
    totalLeaveUsed,
    totalLeaveRequests
  } = data;

  const stats = [
    {
      title: 'Annual Leave Used',
      value: annualLeaveUsed,
      unit: 'days',
      color: 'var(--swinburne-red)',
      icon: '🏖️'
    },
    {
      title: 'Sick Leave Used',
      value: sickLeaveUsed,
      unit: 'days',
      color: '#17a2b8',
      icon: '🏥'
    },
    {
      title: 'Total Leave Taken',
      value: totalLeaveUsed,
      unit: 'days',
      color: '#28a745',
      icon: '📊'
    },
    {
      title: 'Leave Requests',
      value: totalLeaveRequests,
      unit: 'requests',
      color: '#6f42c1',
      icon: '📝'
    }
  ];

  return (
    <div className="stats-section">
      <div className="section-header">
        <h2>Leave Statistics ({year})</h2>
        <p className="section-subtitle">Your leave usage for the current year</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value" style={{ color: stat.color }}>
                {stat.value}
                <span className="stat-unit">{stat.unit}</span>
              </div>
              <div className="stat-title">{stat.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaveStats;