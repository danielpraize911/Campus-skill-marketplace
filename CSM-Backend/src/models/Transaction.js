import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    // Participants
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Job Reference
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    // Payment Information
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: 0,
    },
    currency: {
      type: String,
      default: "USD",
    },

    // Transaction Details
    transactionType: {
      type: String,
      enum: ["payment", "refund", "escrow"],
      default: "payment",
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "cancelled"],
      default: "pending",
    },

    // Payment Method
    paymentMethod: {
      type: String,
      enum: ["credit-card", "bank-transfer", "wallet", "paypal"],
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Fee Information
    platformFee: {
      type: Number,
      default: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
    },

    // Description
    description: String,

    // Timestamps
    completedAt: Date,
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
transactionSchema.index({ client: 1, student: 1 });
transactionSchema.index({ job: 1 });
transactionSchema.index({ createdAt: -1 });
transactionSchema.index({ status: 1 });

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;
