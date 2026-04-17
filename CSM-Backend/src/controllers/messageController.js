import Message from "../models/Message.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Get all messages for a conversation
// @route   GET /api/messages/:userId
// @access  Private
export const getConversation = asyncHandler(async (req, res, next) => {
  const { userId } = req.params;

  const messages = await Message.find({
    $or: [
      { sender: req.user.id, receiver: userId },
      { sender: userId, receiver: req.user.id },
    ],
  })
    .sort({ createdAt: 1 })
    .populate("sender", "firstName lastName profilePicture")
    .populate("receiver", "firstName lastName profilePicture");

  res.status(200).json({
    success: true,
    count: messages.length,
    data: messages,
  });
});

// @desc    Get all conversations for user
// @route   GET /api/messages/conversations/list
// @access  Private
export const getConversations = asyncHandler(async (req, res, next) => {
  const conversations = await Message.aggregate([
    {
      $match: {
        $or: [{ sender: req.user.id }, { receiver: req.user.id }],
      },
    },
    {
      $group: {
        _id: {
          $cond: [{ $eq: ["$sender", req.user.id] }, "$receiver", "$sender"],
        },
        lastMessage: { $last: "$content" },
        lastMessageTime: { $last: "$createdAt" },
        unreadCount: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $eq: ["$receiver", req.user.id] },
                  { $eq: ["$isRead", false] },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },
    { $sort: { lastMessageTime: -1 } },
  ]);

  // Populate user details
  const populatedConversations = await Promise.all(
    conversations.map(async (conv) => {
      const user = await Message.findOne()
        .populate("sender")
        .populate("receiver");
      return conv;
    }),
  );

  res.status(200).json({
    success: true,
    count: conversations.length,
    data: conversations,
  });
});

// @desc    Send message
// @route   POST /api/messages
// @access  Private
export const sendMessage = asyncHandler(async (req, res, next) => {
  const { receiver, content, jobReference } = req.body;

  if (!receiver || !content) {
    return res.status(400).json({ error: "Receiver and content are required" });
  }

  const message = await Message.create({
    sender: req.user.id,
    receiver,
    content,
    jobReference: jobReference || null,
  });

  const populatedMessage = await message.populate(
    "sender",
    "firstName lastName profilePicture",
  );

  res.status(201).json({
    success: true,
    data: populatedMessage,
  });
});

// @desc    Get single message
// @route   GET /api/messages/:id
// @access  Private
export const getMessage = asyncHandler(async (req, res, next) => {
  const message = await Message.findById(req.params.id)
    .populate("sender", "firstName lastName profilePicture")
    .populate("receiver", "firstName lastName profilePicture");

  if (!message) {
    return res.status(404).json({ error: "Message not found" });
  }

  res.status(200).json({
    success: true,
    data: message,
  });
});

// @desc    Mark message as read
// @route   PUT /api/messages/:id/read
// @access  Private
export const markAsRead = asyncHandler(async (req, res, next) => {
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({ error: "Message not found" });
  }

  // Check if user is receiver
  if (message.receiver.toString() !== req.user.id) {
    return res.status(403).json({ error: "Not authorized" });
  }

  message.isRead = true;
  message.readAt = new Date();
  await message.save();

  res.status(200).json({
    success: true,
    data: message,
  });
});

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private
export const deleteMessage = asyncHandler(async (req, res, next) => {
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({ error: "Message not found" });
  }

  // Check if user is sender or receiver
  if (
    message.sender.toString() !== req.user.id &&
    message.receiver.toString() !== req.user.id
  ) {
    return res.status(403).json({ error: "Not authorized" });
  }

  await Message.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Message deleted successfully",
  });
});

// @desc    Get unread message count
// @route   GET /api/messages/unread/count
// @access  Private
export const getUnreadCount = asyncHandler(async (req, res, next) => {
  const unreadCount = await Message.countDocuments({
    receiver: req.user.id,
    isRead: false,
  });

  res.status(200).json({
    success: true,
    unreadCount,
  });
});
