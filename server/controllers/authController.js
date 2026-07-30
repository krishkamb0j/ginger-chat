import User from '../models/User.js';
import ApiError from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import generateToken from '../utils/generateToken.js';

const authResponse = (res, statusCode, user) => {
  const token = generateToken(user._id.toString());
  res.status(statusCode).json({
    success: true,
    token,
    user,
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, avatar = '' } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, 'Name, email, and password are required.');
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new ApiError(409, 'An account with that email already exists.');
  }

  const user = await User.create({ name, email: normalizedEmail, password, avatar });
  authResponse(res, 201, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required.');
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  user.password = undefined;
  authResponse(res, 200, user);
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});
