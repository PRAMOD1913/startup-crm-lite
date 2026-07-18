import { errorResponse } from '../utils/apiResponse.js';

/**
 * Global Error Handler Middleware
 */
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Server error';
  let errors = process.env.NODE_ENV === 'development' ? err.stack : null;

  // Handle Mongoose ValidationError
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    // Field-by-field error messages
    errors = Object.keys(err.errors).reduce((acc, key) => {
      acc[key] = err.errors[key].message;
      return acc;
    }, {});
    
    if (process.env.NODE_ENV === 'development') {
      errors._stack = err.stack;
    }
  } 
  // Handle Mongoose CastError (invalid ObjectId)
  else if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
    if (process.env.NODE_ENV !== 'development') {
       errors = null;
    }
  } 
  // Handle MongoDB duplicate key (code 11000)
  else if (err.code === 11000) {
    statusCode = 409;
    message = 'Email already exists';
    if (process.env.NODE_ENV !== 'development') {
       errors = null;
    }
  } 
  // Handle JWT errors
  else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Not authorized, token failed';
    if (process.env.NODE_ENV !== 'development') {
       errors = null;
    }
  }

  // Ensure message is 'Server error' for unhandled exceptions in production
  if (statusCode === 500 && process.env.NODE_ENV !== 'development') {
    message = 'Server error';
  }

  return errorResponse(res, message, statusCode, errors);
};
