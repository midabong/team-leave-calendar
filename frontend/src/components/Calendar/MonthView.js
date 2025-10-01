import React from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  parseISO
} from 'date-fns';
import './Calendar.css';

const MonthView = ({ currentDate, leaves, onDateChange }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);


  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
    // Navigate to apply leave form with pre-selected date
    const formattedDate = format(date, 'yyyy-MM-dd');
    window.location.href = `/apply-leave?date=${formattedDate}`;
  };

  return (
    <div className="month-view" role="grid" aria-label={`Calendar for ${format(currentDate, 'MMMM yyyy')}`}>
      {/* Weekday headers */}
      <div className="month-header">
        {weekdays.map(weekday => (
          <div key={weekday} className="weekday-header" role="columnheader">
            {weekday}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="month-grid">
        {days.map(day => {
          const dayLeaves = getLeavesForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isDayToday = isToday(day);

          return (
            <div
              key={day.toISOString()}
              className={`day-cell ${isCurrentMonth ? 'current-month' : 'other-month'} ${isDayToday ? 'today' : ''}`}
              role="gridcell"
              aria-label={`${format(day, 'EEEE, MMMM do, yyyy')}${dayLeaves.length > 0 ? `, ${dayLeaves.length} leave${dayLeaves.length > 1 ? 's' : ''}` : ''}`}
              onClick={() => handleDateClick(day)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleDateClick(day);
                }
              }}
            >
              <div className="day-number">
                {format(day, 'd')}
              </div>

              {dayLeaves.length > 0 && (
                <div className="day-leaves">
                  {dayLeaves.slice(0, 3).map((leave, index) => (
                    <div
                      key={`${leave.leaveId}-${index}`}
                      className="leave-indicator"
                      style={{ backgroundColor: getLeaveTypeColor(leave.leaveType) }}
                      title={`${leave.userName}: ${leave.leaveType}${leave.reason ? ` - ${leave.reason}` : ''}`}
                    >
                      <span className="leave-name">
                        {leave.userName}
                      </span>
                      <span className="leave-type">
                        {leave.leaveType === 'Annual Leave' ? '🏖️' : '🏥'}
                      </span>
                    </div>
                  ))}

                  {dayLeaves.length > 3 && (
                    <div className="leave-indicator more-leaves">
                      +{dayLeaves.length - 3} more
                    </div>
                  )}
                </div>
              )}

              {isCurrentMonth && dayLeaves.length === 0 && (
                <div className="add-leave-hint">
                  <span className="add-icon">+</span>
                </div>
              )}
            </div>
          );
        })}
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
          Click on any date to apply for leave
        </div>
      </div>
    </div>
  );
};

export default MonthView;