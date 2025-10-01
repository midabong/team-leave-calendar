const errorHandler = (err, req, res, next) => {
  console.error('Error Stack:', err.stack);

  // Default error
  let error = {
    statusCode: err.statusCode || 500,
    message: err.message || 'Internal Server Error'
  };

  // Validation errors
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = {
      statusCode: 400,
      message: `Validation Error: ${message}`
    };
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = {
      statusCode: 401,
      message: 'Invalid token'
    };
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      statusCode: 401,
      message: 'Token expired'
    };
  }

  // AWS DynamoDB errors
  if (err.code === 'ResourceNotFoundException') {
    error = {
      statusCode: 404,
      message: 'Resource not found'
    };
  }

  if (err.code === 'ConditionalCheckFailedException') {
    error = {
      statusCode: 409,
      message: 'Data conflict - record may already exist'
    };
  }

  // Rate limiting errors
  if (err.statusCode === 429) {
    error = {
      statusCode: 429,
      message: 'Too many requests, please try again later'
    };
  }

  res.status(error.statusCode).json({
    success: false,
    error: error.message,
    timestamp: new Date().toISOString(),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;