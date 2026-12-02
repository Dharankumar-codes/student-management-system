import * as authService from '../services/authService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getAuthCookieOptions } from '../utils/generateToken.js';
import {
  validateLoginInput,
  validateProfileUpdateInput,
  validateRegisterInput,
} from '../utils/validators.js';

export const register = asyncHandler(async (req, res) => {
  const { isValid, errors, data } = validateRegisterInput(req.body);
  if (!isValid) {
    throw new ApiError(400, 'Please fix the highlighted registration errors.', errors);
  }

  const { user, token } = await authService.registerUser(data);

  res.cookie('token', token, getAuthCookieOptions());

  res.status(201).json({
    success: true,
    message: 'Account registered successfully.',
    data: { user, token },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { isValid, errors, data } = validateLoginInput(req.body);
  if (!isValid) {
    throw new ApiError(400, 'Please enter valid login credentials.', errors);
  }

  const { user, token } = await authService.loginUser(data);

  res.cookie('token', token, getAuthCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Signed in successfully.',
    data: { user, token },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  const cookieOptions = getAuthCookieOptions();
  res.clearCookie('token', {
    httpOnly: cookieOptions.httpOnly,
    secure: cookieOptions.secure,
    sameSite: cookieOptions.sameSite,
    path: cookieOptions.path,
  });

  res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.user._id);

  res.status(200).json({
    success: true,
    data: { user },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { isValid, errors, data } = validateProfileUpdateInput(req.body);
  if (!isValid) {
    throw new ApiError(400, 'Please provide valid profile details.', errors);
  }

  const user = await authService.updateUserProfile(req.user._id, data);

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: { user },
  });
});
