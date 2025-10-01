import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CalendarHeader from './CalendarHeader';
import MonthView from './MonthView';
import WeekView from './WeekView';
import ListView from './ListView';
import LoadingSpinner from '../UI/LoadingSpinner';
import './Calendar.css';

const Calendar = () => {
  const [view, setView] = useState('month'); // 'month', 'week', 'list'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaves();
  }, [currentDate, view]);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError('');

      // Calculate date range based on current view
      const dateRange = getDateRange();
      const params = {
        startDate: dateRange.start,
        endDate: dateRange.end
      };

      const response = await axios.get('/api/leaves', { params });
      setLeaves(response.data.data.leaves);
    } catch (error) {
      console.error('Error fetching leaves:', error);
      setError('Failed to load calendar data');
    } finally {
      setLoading(false);
    }
  };

  const getDateRange = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    if (view === 'month') {
      // Get full calendar grid range (includes adjacent month dates)
      const monthStart = new Date(year, month, 1);
      const monthEnd = new Date(year, month + 1, 0);
      
      // Calculate the full calendar grid range (same as MonthView component)
      const calendarStart = new Date(monthStart);
      calendarStart.setDate(monthStart.getDate() - monthStart.getDay());
      
      const calendarEnd = new Date(monthEnd);
      calendarEnd.setDate(monthEnd.getDate() + (6 - monthEnd.getDay()));
      
      return {
        start: calendarStart.toISOString().split('T')[0],
        end: calendarEnd.toISOString().split('T')[0]
      };
    } else if (view === 'week') {
      // Get week range
      const startOfWeek = new Date(currentDate);
      const day = startOfWeek.getDay();
      const diff = startOfWeek.getDate() - day; // First day is Sunday
      startOfWeek.setDate(diff);

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      return {
        start: startOfWeek.toISOString().split('T')[0],
        end: endOfWeek.toISOString().split('T')[0]
      };
    } else {
      // List view - show current year
      return {
        start: `${year}-01-01`,
        end: `${year}-12-31`
      };
    }
  };

  const handleViewChange = (newView) => {
    setView(newView);
  };

  const handleDateChange = (newDate) => {
    setCurrentDate(newDate);
  };

  const handleRefresh = () => {
    fetchLeaves();
  };

  if (loading) {
    return (
      <div className="container">
        <LoadingSpinner message="Loading calendar..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Unable to Load Calendar</h2>
          <p>{error}</p>
          <button onClick={handleRefresh} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-container">
      <CalendarHeader
        view={view}
        currentDate={currentDate}
        onViewChange={handleViewChange}
        onDateChange={handleDateChange}
        onRefresh={handleRefresh}
      />

      <div className="calendar-content">
        {view === 'month' && (
          <MonthView
            currentDate={currentDate}
            leaves={leaves}
            onDateChange={handleDateChange}
          />
        )}

        {view === 'week' && (
          <WeekView
            currentDate={currentDate}
            leaves={leaves}
            onDateChange={handleDateChange}
          />
        )}

        {view === 'list' && (
          <ListView
            leaves={leaves}
            onRefresh={handleRefresh}
          />
        )}
      </div>
    </div>
  );
};

export default Calendar;