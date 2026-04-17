import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    // Conversation Participants
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Message Content
    content: {
      type: String,
      required: [true, "Message content is required"],
      trim: true,
    },

    // Attachments
    attachments: [
      {
        url: String,
        filename: String,
        fileType: String,
      },
    ],

    // Message Status
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: Date,

    // Job Reference (optional)
    jobReference: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      default: null,
    },

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Index for fast queries
messageSchema.index({ sender: 1, receiver: 1 });
messageSchema.index({ createdAt: -1 });

const Message = mongoose.model("Message", messageSchema);

export default Message;
