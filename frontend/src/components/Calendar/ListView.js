import React, { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import './Calendar.css';

const ListView = ({ leaves, onRefresh }) => {
  const [sortField, setSortField] = useState('startDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedLeaves = useMemo(() => {
    let filtered = leaves;

    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(leave => leave.leaveType === filterType);
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(leave =>
        leave.userName.toLowerCase().includes(term) ||
        leave.leaveType.toLowerCase().includes(term) ||
        (leave.reason && leave.reason.toLowerCase().includes(term))
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      let aVal, bVal;

      switch (sortField) {
        case 'userName':
          aVal = a.userName.toLowerCase();
          bVal = b.userName.toLowerCase();
          break;
        case 'startDate':
          aVal = new Date(a.startDate);
          bVal = new Date(b.startDate);
          break;
        case 'endDate':
          aVal = new Date(a.endDate);
          bVal = new Date(b.endDate);
          break;
        case 'leaveType':
          aVal = a.leaveType.toLowerCase();
          bVal = b.leaveType.toLowerCase();
          break;
        case 'duration':
          aVal = a.duration;
          bVal = b.duration;
          break;
        default:
          aVal = a[sortField];
          bVal = b[sortField];
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [leaves, sortField, sortDirection, filterType, searchTerm]);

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

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="list-view">
      {/* Filters and Search */}
      <div className="list-controls">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search by name, leave type, or reason..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            aria-label="Search leave records"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
            aria-label="Filter by leave type"
          >
            <option value="all">All Leave Types</option>
            <option value="Annual Leave">Annual Leave</option>
            <option value="Sick Leave">Sick Leave</option>
          </select>
        </div>

        <button
          onClick={onRefresh}
          className="btn-secondary refresh-btn"
          aria-label="Refresh leave list"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Results Summary */}
      <div className="list-summary">
        <span className="results-count">
          {filteredAndSortedLeaves.length} of {leaves.length} leave records
        </span>
      </div>

      {/* Table */}
      {filteredAndSortedLeaves.length > 0 ? (
        <div className="list-table-container">
          <table className="list-table" role="table" aria-label="Leave records table">
            <thead>
              <tr role="row">
                <th
                  role="columnheader"
                  tabIndex={0}
                  onClick={() => handleSort('userName')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSort('userName');
                    }
                  }}
                  className="sortable"
                  aria-sort={sortField === 'userName' ? sortDirection : 'none'}
                >
                  Employee Name {getSortIcon('userName')}
                </th>
                <th
                  role="columnheader"
                  tabIndex={0}
                  onClick={() => handleSort('leaveType')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSort('leaveType');
                    }
                  }}
                  className="sortable"
                  aria-sort={sortField === 'leaveType' ? sortDirection : 'none'}
                >
                  Leave Type {getSortIcon('leaveType')}
                </th>
                <th
                  role="columnheader"
                  tabIndex={0}
                  onClick={() => handleSort('startDate')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSort('startDate');
                    }
                  }}
                  className="sortable"
                  aria-sort={sortField === 'startDate' ? sortDirection : 'none'}
                >
                  Start Date {getSortIcon('startDate')}
                </th>
                <th
                  role="columnheader"
                  tabIndex={0}
                  onClick={() => handleSort('endDate')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSort('endDate');
                    }
                  }}
                  className="sortable"
                  aria-sort={sortField === 'endDate' ? sortDirection : 'none'}
                >
                  End Date {getSortIcon('endDate')}
                </th>
                <th
                  role="columnheader"
                  tabIndex={0}
                  onClick={() => handleSort('duration')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSort('duration');
                    }
                  }}
                  className="sortable"
                  aria-sort={sortField === 'duration' ? sortDirection : 'none'}
                >
                  Duration {getSortIcon('duration')}
                </th>
                <th role="columnheader">Reason</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedLeaves.map((leave) => (
                <tr key={leave.leaveId} role="row">
                  <td role="gridcell">
                    <div className="employee-cell">
                      {leave.userName}
                    </div>
                  </td>
                  <td role="gridcell">
                    <div className="leave-type-cell">
                      <span
                        className="leave-type-badge"
                        style={{ backgroundColor: getLeaveTypeColor(leave.leaveType) }}
                      >
                        {getLeaveTypeIcon(leave.leaveType)} {leave.leaveType}
                      </span>
                    </div>
                  </td>
                  <td role="gridcell">
                    <time dateTime={leave.startDate}>
                      {formatDate(leave.startDate)}
                    </time>
                  </td>
                  <td role="gridcell">
                    <time dateTime={leave.endDate}>
                      {formatDate(leave.endDate)}
                    </time>
                  </td>
                  <td role="gridcell">
                    <span className="duration-cell">
                      {leave.duration} day{leave.duration !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td role="gridcell">
                    <div className="reason-cell">
                      {leave.reason || '—'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-list">
          <div className="empty-icon">📋</div>
          <h3>No Leave Records Found</h3>
          <p>
            {searchTerm || filterType !== 'all'
              ? 'No leave records match your current filters.'
              : 'No leave records available for this period.'}
          </p>
          {(searchTerm || filterType !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ListView;