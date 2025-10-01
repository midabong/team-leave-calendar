import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { format, addDays, parseISO } from 'date-fns';
import { useToast } from '../../contexts/ToastContext';
import LoadingSpinner from '../UI/LoadingSpinner';
import './LeaveForm.css';

const LeaveForm = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const [formData, setFormData] = useState({
    leaveType: 'Annual Leave',
    startDate: '',
    endDate: '',
    duration: '',
    reason: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear field-specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Auto-calculate duration when dates change
    if (name === 'startDate' || name === 'endDate') {
      const startDate = name === 'startDate' ? value : formData.startDate;
      const endDate = name === 'endDate' ? value : formData.endDate;

      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (end >= start) {
          const timeDiff = end.getTime() - start.getTime();
          const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
          setFormData(prev => ({
            ...prev,
            duration: daysDiff.toString()
          }));
        }
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.leaveType) {
      newErrors.leaveType = 'Leave type is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    } else {
      const startDate = new Date(formData.startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (startDate < today) {
        newErrors.startDate = 'Start date cannot be in the past';
      }
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    } else if (formData.startDate) {
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);

      if (endDate < startDate) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    if (!formData.duration) {
      newErrors.duration = 'Duration is required';
    } else {
      const duration = parseFloat(formData.duration);
      if (isNaN(duration) || duration < 0.5) {
        newErrors.duration = 'Duration must be at least 0.5 days';
      } else if (duration % 0.5 !== 0) {
        newErrors.duration = 'Duration must be in increments of 0.5 days';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showError('Please fix the form errors before submitting.');
      return;
    }

    setLoading(true);

    try {
      const submitData = {
        ...formData,
        duration: parseFloat(formData.duration)
      };

      await axios.post('/api/leaves', submitData);

      showSuccess(
        `${formData.leaveType} request submitted successfully! 🎉`, 
        {
          action: {
            label: 'View Calendar',
            onClick: () => navigate('/calendar')
          }
        }
      );

      // Reset form
      setFormData({
        leaveType: 'Annual Leave',
        startDate: '',
        endDate: '',
        duration: '',
        reason: ''
      });

      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (error) {
      console.error('Error submitting leave:', error);

      const errorMessage = error.response?.data?.error || 'Failed to submit leave request. Please try again.';
      
      if (error.response?.data?.error?.includes('date')) {
        setErrors({ general: error.response.data.error });
        showError('Date conflict detected. Please choose different dates.');
      } else {
        setErrors({ general: errorMessage });
        showError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  // Set default dates (today and tomorrow)
  React.useEffect(() => {
    const today = new Date();
    const tomorrow = addDays(today, 1);

    setFormData(prev => ({
      ...prev,
      startDate: format(today, 'yyyy-MM-dd'),
      endDate: format(tomorrow, 'yyyy-MM-dd'),
      duration: '2'
    }));
  }, []);

  return (
    <div className="container">
      <div className="leave-form-container">
        <div className="leave-form-header">
          <h1>Apply for Leave</h1>
          <p>Submit a new leave request for approval</p>
        </div>

        <div className="leave-form-card">
          <form onSubmit={handleSubmit} className="leave-form" noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="leaveType" className="form-label">
                  Leave Type <span className="required">*</span>
                </label>
                <select
                  id="leaveType"
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                  className={errors.leaveType ? 'error' : ''}
                  required
                  aria-describedby={errors.leaveType ? 'leaveType-error' : undefined}
                >
                  <option value="Annual Leave">Annual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                </select>
                {errors.leaveType && (
                  <div id="leaveType-error" className="error-message" role="alert">
                    {errors.leaveType}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate" className="form-label">
                  Start Date <span className="required">*</span>
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={errors.startDate ? 'error' : ''}
                  required
                  min={format(new Date(), 'yyyy-MM-dd')}
                  aria-describedby={errors.startDate ? 'startDate-error' : undefined}
                />
                {errors.startDate && (
                  <div id="startDate-error" className="error-message" role="alert">
                    {errors.startDate}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="endDate" className="form-label">
                  End Date <span className="required">*</span>
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className={errors.endDate ? 'error' : ''}
                  required
                  min={formData.startDate || format(new Date(), 'yyyy-MM-dd')}
                  aria-describedby={errors.endDate ? 'endDate-error' : undefined}
                />
                {errors.endDate && (
                  <div id="endDate-error" className="error-message" role="alert">
                    {errors.endDate}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration" className="form-label">
                  Duration (days) <span className="required">*</span>
                </label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className={errors.duration ? 'error' : ''}
                  min="0.5"
                  step="0.5"
                  placeholder="e.g., 1, 1.5, 2"
                  required
                  aria-describedby={errors.duration ? 'duration-error' : 'duration-help'}
                />
                <div id="duration-help" className="form-help">
                  Enter 0.5 for half day, 1 for full day, etc.
                </div>
                {errors.duration && (
                  <div id="duration-error" className="error-message" role="alert">
                    {errors.duration}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="reason" className="form-label">
                  Reason (Optional)
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Brief description of your leave (optional)"
                  rows="3"
                  maxLength="500"
                  aria-describedby="reason-help"
                />
                <div id="reason-help" className="form-help">
                  {formData.reason.length}/500 characters
                </div>
              </div>
            </div>

            {errors.general && (
              <div className="error-message" role="alert">
                {errors.general}
              </div>
            )}

            <div className="form-actions">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`btn-primary ${loading ? 'btn-loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Leave Request'}
              </button>
            </div>
          </form>
        </div>

        <div className="leave-form-info">
          <h3>Leave Guidelines</h3>
          <ul>
            <li>Annual leave should be planned in advance and coordinated with your team</li>
            <li>Sick leave should be submitted as soon as possible</li>
            <li>Half-day leave (0.5 days) is supported</li>
            <li>You cannot submit overlapping leave requests</li>
            <li>All leave requests are automatically approved in this system</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LeaveForm;