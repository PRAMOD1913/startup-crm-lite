import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { errorResponse } from '../utils/apiResponse.js';

/**
 * Protect routes - only authenticated users can access
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    // Extract JWT from Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return errorResponse(res, 'No token provided, access denied', 401);
    }

    // Verify token
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find the user in database
      const currentUser = await User.findById(decoded.id).select('-password');
      
      if (!currentUser) {
        return errorResponse(res, 'User belonging to this token no longer exists', 401);
      }

      // Attach user to req.user
      req.user = currentUser;
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return errorResponse(res, 'Token has expired, please login again', 401);
      }
      return errorResponse(res, 'Token is invalid', 401);
    }
  } catch (error) {
    next(error);
  }
};
