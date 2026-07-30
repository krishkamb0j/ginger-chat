import User from '../models/User.js';
import ApiError from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';

const publicFields = 'name email avatar isOnline lastSeen createdAt';

export const getUsers = asyncHandler(async (req, res) => {
  const query = (req.query.search || '').trim();
  const filter = { _id: { $ne: req.user._id } };

  if (query) {
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: escapedQuery, $options: 'i' } },
      { email: { $regex: escapedQuery, $options: 'i' } },
    ];
  }

  const users = await User.find(filter).select(publicFields).sort({ isOnline: -1, name: 1 });
  res.json({ success: true, users });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select(publicFields);

  if (!user) throw new ApiError(404, 'User not found.');
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar } = req.body;
  const updates = {};

  if (name !== undefined) updates.name = name;
  if (avatar !== undefined) updates.avatar = avatar;

  if (!Object.keys(updates).length) {
    throw new ApiError(400, 'Provide a name or avatar to update your profile.');
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  res.json({ success: true, user });
});
