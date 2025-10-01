import axios from 'axios';

// Configure axios baseURL for production
// In development: uses proxy from package.json (http://localhost:3001)
// In production:
//   - If REACT_APP_API_URL is set: uses that URL (separate frontend/backend deployment)
//   - If not set: uses same origin (all-in-one deployment)
if (process.env.NODE_ENV === 'production') {
  if (process.env.REACT_APP_API_URL) {
    axios.defaults.baseURL = process.env.REACT_APP_API_URL;
  }
  // If no API URL, frontend and backend are on same domain - use relative URLs
}

// Set default timeout
axios.defaults.timeout = 30000; // 30 seconds for Redshift queries

// Add response interceptor for better error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error: No response from server');
    } else {
      // Something else happened
      console.error('Request Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default axios;

