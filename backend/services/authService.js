import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { generateToken } from '../utils/generateToken.js';

export const registerUser = async ({ name, email, password, department }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email address already exists.');
  }

  const user = await User.create({
    name,
    email,
    password,
    department,
  });

  const token = generateToken(user._id);
  return { user, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = generateToken(user._id);
  const safeUser = user.toJSON();
  return { user: safeUser, token };
};

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User profile not found.');
  }
  return user;
};

export const updateUserProfile = async (userId, updates) => {
  const user = await User.findByIdAndUpdate(
    userId,
    {
      name: updates.name,
      department: updates.department,
    },
    { returnDocument: 'after', runValidators: true }
  );

  if (!user) {
    throw new ApiError(404, 'User profile not found.');
  }

  return user;
};
