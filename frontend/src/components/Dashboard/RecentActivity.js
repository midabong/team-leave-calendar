import React from 'react';
import { format, parseISO } from 'date-fns';
import './Dashboard.css';

const RecentActivity = ({ leaves }) => {
  const formatDate = (dateString) => {
    try {
      return format(parseISO(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const getLeaveTypeIcon = (leaveType) => {
    return leaveType === 'Annual Leave' ? '🏖️' : '🏥';
  };

  const getLeaveTypeColor = (leaveType) => {
    return leaveType === 'Annual Leave' ? 'var(--swinburne-red)' : '#17a2b8';
  };

  if (!leaves || leaves.length === 0) {
    return (
      <div className="recent-activity-section">
        <div className="section-header">
          <h2>Recent Activity</h2>
          <p className="section-subtitle">Your recent leave requests</p>
        </div>

        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No Leave Records</h3>
          <p>You haven't submitted any leave requests this year.</p>
          <a href="/apply-leave" className="btn-primary">
            Apply for Leave
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="recent-activity-section">
      <div className="section-header">
        <h2>Recent Activity</h2>
        <p className="section-subtitle">Your recent leave requests</p>
      </div>

      <div className="activity-list">
        {leaves.map((leave) => (
          <div key={leave.leaveId} className="activity-item">
            <div className="activity-icon" style={{ color: getLeaveTypeColor(leave.leaveType) }}>
              {getLeaveTypeIcon(leave.leaveType)}
            </div>

            <div className="activity-content">
              <div className="activity-header">
                <h4 className="activity-title">{leave.leaveType}</h4>
                <span className="activity-duration">{leave.duration} day{leave.duration !== 1 ? 's' : ''}</span>
              </div>

              <div className="activity-details">
                <span className="activity-date">
                  {formatDate(leave.startDate)}
                  {leave.startDate !== leave.endDate && (
                    <> - {formatDate(leave.endDate)}</>
                  )}
                </span>
                {leave.reason && (
                  <span className="activity-reason">• {leave.reason}</span>
                )}
              </div>

              <div className="activity-meta">
                <span className="activity-status status-approved">Approved</span>
                <span className="activity-created">
                  Submitted {format(parseISO(leave.createdAt), 'MMM dd')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {leaves.length > 0 && (
        <div className="activity-footer">
          <a href="/calendar" className="view-all-link">
            View all leave records →
          </a>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;