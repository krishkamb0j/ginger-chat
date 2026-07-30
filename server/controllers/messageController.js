import mongoose from 'mongoose';
import Message from '../models/Message.js';
import User from '../models/User.js';
import ApiError from '../utils/apiError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getMessages = asyncHandler(async (req, res) => {
  const { id: otherUserId } = req.params;
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 50, 1), 100);

  if (!mongoose.isValidObjectId(otherUserId)) {
    throw new ApiError(400, 'Invalid user identifier.');
  }

  const messages = await Message.find({
    $or: [
      { sender: req.user._id, recipient: otherUserId },
      { sender: otherUserId, recipient: req.user._id },
    ],
  })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('sender', 'name avatar')
    .populate('recipient', 'name avatar');

  res.json({ success: true, messages: messages.reverse(), page, limit });
});

export const sendMessage = asyncHandler(async (req, res) => {
  const { recipientId, content } = req.body;
  const normalizedContent = content?.trim();

  if (!recipientId || !normalizedContent) {
    throw new ApiError(400, 'Recipient and message content are required.');
  }

  if (!mongoose.isValidObjectId(recipientId)) {
    throw new ApiError(400, 'Invalid recipient identifier.');
  }

  if (recipientId === req.user._id.toString()) {
    throw new ApiError(400, 'You cannot send a message to yourself.');
  }

  const recipient = await User.findById(recipientId);
  if (!recipient) throw new ApiError(404, 'Recipient not found.');

  const message = await Message.create({
    sender: req.user._id,
    recipient: recipientId,
    content: normalizedContent,
  });

  await message.populate([
    { path: 'sender', select: 'name avatar' },
    { path: 'recipient', select: 'name avatar' },
  ]);

  const io = req.app.get('io');
  if (io) {
    io.to(`user:${req.user._id}`).to(`user:${recipientId}`).emit('message:new', message);
  }

  res.status(201).json({ success: true, message });
});
