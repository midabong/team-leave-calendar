import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LoadingSpinner from '../UI/LoadingSpinner';
import './Analytics.css';

const Analytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get('/api/analytics/fun-matrix');
      setAnalyticsData(response.data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <LoadingSpinner message="Crunching the numbers..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Unable to Load Analytics</h2>
          <p>{error}</p>
          <button onClick={fetchAnalytics} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { insights, teamStatistics, userStatistics, monthlyStatistics, year } = analyticsData;

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>📊 Fun Analytics Matrix {year}</h1>
        <p className="analytics-subtitle">
          Discover interesting patterns and insights about our team's leave habits!
        </p>
      </div>


      {/* Champions Section */}
      <div className="champions-section">
        <h2>🏆 Hall of Fame</h2>
        <div className="champions-grid">
          <div className="champion-card leave-champion">
            <div className="champion-icon">👑</div>
            <h3>Leave Champion</h3>
            <div className="champion-name">{insights.leaveChampion.name}</div>
            <div className="champion-stat">{insights.leaveChampion.totalDays} days</div>
            <div className="champion-team">Team: {insights.leaveChampion.team}</div>
          </div>

          <div className="champion-card workaholic">
            <div className="champion-icon">💼</div>
            <h3>Workaholic Award</h3>
            <div className="champion-name">{insights.workaholic.name}</div>
            <div className="champion-stat">{insights.workaholic.totalDays} days</div>
            <div className="champion-team">Team: {insights.workaholic.team}</div>
          </div>

          <div className="champion-card team-leader">
            <div className="champion-icon">🚀</div>
            <h3>Team with Highest Avg</h3>
            <div className="champion-name">{insights.teamWithHighestAvgLeave.team}</div>
            <div className="champion-stat">{insights.teamWithHighestAvgLeave.avgDays} days/person</div>
            <div className="champion-team">Work-Life Balance Masters!</div>
          </div>
        </div>
      </div>

      {/* Team Leaders Section */}
      <div className="team-leaders-section">
        <h2>👥 Team Leave Leaders</h2>
        <div className="team-leaders-grid">
          {Object.entries(insights.teamLeaders).map(([team, leader]) => (
            <div key={team} className="team-leader-card">
              <div className="team-name">{team}</div>
              <div className="leader-info">
                <div className="leader-name">🥇 {leader.name}</div>
                <div className="leader-stats">
                  <span className="stat">{leader.totalDays} days</span>
                  <span className="stat">{leader.totalLeaves} requests</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Statistics */}
      <div className="team-stats-section">
        <h2>📈 Team Statistics</h2>
        <div className="team-stats-grid">
          {Object.entries(teamStatistics).map(([team, stats]) => (
            <div key={team} className="team-stat-card">
              <h3>{team}</h3>
              <div className="stat-row">
                <span className="stat-label">👥 Team Size:</span>
                <span className="stat-value">{stats.totalUsers}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">📅 Total Leaves:</span>
                <span className="stat-value">{stats.totalLeaves}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">📊 Avg Days/Person:</span>
                <span className="stat-value">{stats.avgLeaveDays}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">🏖️ Annual Leaves:</span>
                <span className="stat-value">{stats.annualLeaves}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">🤒 Sick Leaves:</span>
                <span className="stat-value">{stats.sickLeaves}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trends */}
      <div className="monthly-trends-section">
        <h2>📅 Monthly Leave Trends</h2>
        <div className="monthly-chart">
          {monthlyStatistics.map((month, index) => {
            const maxLeaves = Math.max(...monthlyStatistics.map(m => m.totalLeaves));
            const barHeight = maxLeaves > 0 ? (month.totalLeaves / maxLeaves) * 100 : 0;
            const isPopular = month.month === insights.mostPopularLeaveMonth;
            
            return (
              <div key={index} className="month-bar-container">
                <div className="month-label">{month.month.slice(0, 3)}</div>
                <div className="month-bar-wrapper">
                  <div 
                    className={`month-bar ${isPopular ? 'popular' : ''}`}
                    style={{ height: `${Math.max(barHeight, 5)}%` }}
                    title={`${month.totalLeaves} leaves, ${month.totalDays} days`}
                  >
                    <span className="bar-value">{month.totalLeaves}</span>
                  </div>
                </div>
                {isPopular && <div className="popular-indicator">🔥</div>}
              </div>
            );
          })}
        </div>
        <div className="chart-legend">
          <p>📊 Number of leave requests per month</p>
          <p>🔥 Most popular month: <strong>{insights.mostPopularLeaveMonth}</strong></p>
        </div>
      </div>

      {/* Top Leave Takers */}
      <div className="top-users-section">
        <h2>🌟 Top Leave Takers</h2>
        <div className="leaderboard">
          {userStatistics.slice(0, 10).map((user, index) => (
            <div key={index} className={`leaderboard-item ${index < 3 ? 'podium' : ''}`}>
              <div className="rank">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `#${index + 1}`}
              </div>
              <div className="user-info">
                <div className="user-name">{user.name}</div>
                <div className="user-team">{user.team}</div>
              </div>
              <div className="user-stats">
                <div className="total-days">{user.totalDays} days</div>
                <div className="leave-breakdown">
                  🏖️ {user.annualDays} | 🤒 {user.sickDays}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="analytics-footer">
        <p>📈 Analytics generated for {year} • Data refreshes in real-time</p>
        <button onClick={fetchAnalytics} className="btn-secondary">
          🔄 Refresh Data
        </button>
      </div>
    </div>
  );
};

export default Analytics;
