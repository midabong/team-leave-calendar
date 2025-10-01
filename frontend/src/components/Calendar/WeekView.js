import React from 'react';
import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isToday,
  isSameDay,
  parseISO
} from 'date-fns';
import './Calendar.css';

const WeekView = ({ currentDate, leaves, onDateChange }) => {
  const weekStart = startOfWeek(currentDate);
  const weekEnd = endOfWeek(currentDate);
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });


  const getLeavesForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    
    const filtered = leaves.filter(leave => {
      // Use date-fns parseISO for more reliable parsing
      const startDate = parseISO(leave.startDate);
      const endDate = parseISO(leave.endDate);
      
      // Format dates for comparison
      const leaveStartStr = format(startDate, 'yyyy-MM-dd');
      const leaveEndStr = format(endDate, 'yyyy-MM-dd');
      
      // Simple string comparison for exact date matching
      const isInRange = dateStr >= leaveStartStr && dateStr <= leaveEndStr;
      
      return isInRange;
    });
    
    return filtered;
  };

  const getLeaveTypeColor = (leaveType) => {
    return leaveType === 'Annual Leave' ? 'var(--swinburne-red)' : '#17a2b8';
  };

  const handleDateClick = (date) => {
    const formattedDate = format(date, 'yyyy-MM-dd');
    window.location.href = `/apply-leave?date=${formattedDate}`;
  };

  // Get unique team members for this week
  const getTeamMembers = () => {
    const members = new Set();
    leaves.forEach(leave => {
      members.add(leave.userName);
    });
    return Array.from(members).sort();
  };

  const teamMembers = getTeamMembers();

  return (
    <div className="week-view" role="grid" aria-label={`Week view for ${format(weekStart, 'MMMM do')} to ${format(weekEnd, 'MMMM do, yyyy')}`}>
      {/* Header with days */}
      <div className="week-header">
        <div className="time-column-header">Team Member</div>
        {days.map(day => (
          <div
            key={day.toISOString()}
            className={`day-header ${isToday(day) ? 'today' : ''}`}
            role="columnheader"
          >
            <div className="day-name">{format(day, 'EEE')}</div>
            <div className="day-date">{format(day, 'd')}</div>
          </div>
        ))}
      </div>

      {/* Week grid */}
      <div className="week-grid">
        {teamMembers.length > 0 ? (
          teamMembers.map(member => (
            <div key={member} className="week-row" role="row">
              <div className="member-name" role="rowheader">
                {member}
              </div>
              {days.map(day => {
                const dayLeaves = getLeavesForDate(day).filter(leave => leave.userName === member);
                const isDayToday = isToday(day);

                return (
                  <div
                    key={`${member}-${day.toISOString()}`}
                    className={`week-cell ${isDayToday ? 'today' : ''}`}
                    role="gridcell"
                    onClick={() => handleDateClick(day)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleDateClick(day);
                      }
                    }}
                  >
                    {dayLeaves.map(leave => (
                      <div
                        key={leave.leaveId}
                        className="week-leave-block"
                        style={{ backgroundColor: getLeaveTypeColor(leave.leaveType) }}
                        title={`${leave.leaveType}${leave.reason ? ` - ${leave.reason}` : ''}`}
                      >
                        <span className="leave-icon">
                          {leave.leaveType === 'Annual Leave' ? '🏖️' : '🏥'}
                        </span>
                        <span className="leave-duration">
                          {leave.duration === 0.5 ? 'Half' : 'Full'} Day
                        </span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))
        ) : (
          <div className="empty-week">
            <div className="empty-week-message">
              <div className="empty-icon">📅</div>
              <h3>No Leave Records</h3>
              <p>No team members have leave scheduled for this week.</p>
              <button
                onClick={() => handleDateClick(new Date())}
                className="btn-primary"
              >
                Apply for Leave
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--swinburne-red)' }}></div>
          <span>Annual Leave</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#17a2b8' }}></div>
          <span>Sick Leave</span>
        </div>
        <div className="legend-note">
          Click on any cell to apply for leave on that date
        </div>
      </div>
    </div>
  );
};

export default WeekView;