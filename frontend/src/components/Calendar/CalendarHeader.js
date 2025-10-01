import React from 'react';
import { format, addMonths, subMonths, addWeeks, subWeeks } from 'date-fns';
import './Calendar.css';

const CalendarHeader = ({ view, currentDate, onViewChange, onDateChange, onRefresh }) => {
  const handlePrevious = () => {
    if (view === 'month') {
      onDateChange(subMonths(currentDate, 1));
    } else if (view === 'week') {
      onDateChange(subWeeks(currentDate, 1));
    }
  };

  const handleNext = () => {
    if (view === 'month') {
      onDateChange(addMonths(currentDate, 1));
    } else if (view === 'week') {
      onDateChange(addWeeks(currentDate, 1));
    }
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  const getDisplayTitle = () => {
    if (view === 'month') {
      return format(currentDate, 'MMMM yyyy');
    } else if (view === 'week') {
      const startOfWeek = new Date(currentDate);
      const day = startOfWeek.getDay();
      const diff = startOfWeek.getDate() - day;
      startOfWeek.setDate(diff);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      return `${format(startOfWeek, 'MMM dd')} - ${format(endOfWeek, 'MMM dd, yyyy')}`;
    } else {
      return format(currentDate, 'yyyy');
    }
  };

  return (
    <div className="calendar-header">
      <div className="calendar-nav">
        <button
          onClick={handleToday}
          className="btn-secondary today-btn"
          aria-label="Go to today"
        >
          Today
        </button>

        <div className="nav-controls">
          <button
            onClick={handlePrevious}
            className="nav-btn"
            aria-label={`Previous ${view}`}
            disabled={view === 'list'}
          >
            ‹
          </button>

          <h1 className="calendar-title">
            {getDisplayTitle()}
          </h1>

          <button
            onClick={handleNext}
            className="nav-btn"
            aria-label={`Next ${view}`}
            disabled={view === 'list'}
          >
            ›
          </button>
        </div>

        <button
          onClick={onRefresh}
          className="btn-secondary refresh-btn"
          aria-label="Refresh calendar"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="view-selector">
        <div className="view-buttons" role="tablist" aria-label="Calendar view options">
          <button
            onClick={() => onViewChange('month')}
            className={`view-btn ${view === 'month' ? 'active' : ''}`}
            role="tab"
            aria-selected={view === 'month'}
            aria-controls="calendar-content"
          >
            Month
          </button>
          <button
            onClick={() => onViewChange('week')}
            className={`view-btn ${view === 'week' ? 'active' : ''}`}
            role="tab"
            aria-selected={view === 'week'}
            aria-controls="calendar-content"
          >
            Week
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={`view-btn ${view === 'list' ? 'active' : ''}`}
            role="tab"
            aria-selected={view === 'list'}
            aria-controls="calendar-content"
          >
            List
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;