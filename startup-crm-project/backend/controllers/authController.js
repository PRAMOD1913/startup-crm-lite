import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * Helper function to generate JWT
 * @param {string} userId - User ID
 * @returns {string} JWT Token
 */
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Register a new user
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if email already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return errorResponse(res, 'Email already exists', 409);
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
    });

    // Generate JWT
    const token = generateToken(user._id);

    // Return 201 with token and user (password is omitted via toJSON on the model)
    return res.status(201).json({
      success: true,
      token,
      user,
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
};

/**
 * Login user
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email and explicitly include password for comparison
    const user = await User.findOne({ email }).select('+password');

    // If not found or password wrong
    if (!user || !(await user.comparePassword(password))) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // If user.isActive is false
    if (!user.isActive) {
      return errorResponse(res, 'Account is deactivated', 403);
    }

    // Generate JWT
    const token = generateToken(user._id);

    // Ensure password is not returned in the response payload
    user.password = undefined;

    // Return 200 with token and user
    return res.status(200).json({
      success: true,
      token,
      user,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
};

/**
 * Get current user profile
 */
export const getProfile = async (req, res, next) => {
  try {
    // req.user is attached by the protect middleware
    return successResponse(res, req.user);
  } catch (error) {
    next(error);
  }
};

/**
 * Update user profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { name, oldPassword, newPassword } = req.body;

    // Fetch user and include password in case we need to update it
    const user = await User.findById(req.user._id).select('+password');
    
    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    // Allow updating name only
    if (name) {
      user.name = name;
    }

    // If new password provided: validate old password first, then hash new one
    if (newPassword) {
      if (!oldPassword) {
        return errorResponse(res, 'Please provide old password to set a new password', 400);
      }
      
      const isMatch = await user.comparePassword(oldPassword);
      if (!isMatch) {
        return errorResponse(res, 'Invalid old password', 401);
      }
      
      // Assign new password, it will be hashed by the pre-save middleware in the model
      user.password = newPassword;
    }

    // Save and return updated user
    await user.save();
    
    // Ensure password is not returned in the response
    user.password = undefined;

    return successResponse(res, user, 'Profile updated successfully');
  } catch (error) {
    next(error);
  }
};
