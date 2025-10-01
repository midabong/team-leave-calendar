import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  message = 'Loading...', 
  size = 'medium',
  variant = 'spinner',
  inline = false 
}) => {
  if (variant === 'skeleton') {
    return <SkeletonLoader />;
  }

  return (
    <div className={`loading ${inline ? 'loading-inline' : ''}`}>
      <div className={`loading-spinner loading-spinner--${size}`}>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

const SkeletonLoader = () => {
  return (
    <div className="skeleton-container">
      <div className="skeleton-header">
        <div className="skeleton-line skeleton-line--title"></div>
        <div className="skeleton-line skeleton-line--subtitle"></div>
      </div>
      <div className="skeleton-content">
        <div className="skeleton-card">
          <div className="skeleton-line skeleton-line--medium"></div>
          <div className="skeleton-line skeleton-line--short"></div>
          <div className="skeleton-line skeleton-line--long"></div>
        </div>
        <div className="skeleton-card">
          <div className="skeleton-line skeleton-line--medium"></div>
          <div className="skeleton-line skeleton-line--short"></div>
          <div className="skeleton-line skeleton-line--long"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;