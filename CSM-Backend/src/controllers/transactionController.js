import Transaction from "../models/Transaction.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Admin
export const getTransactions = asyncHandler(async (req, res, next) => {
  const transactions = await Transaction.find()
    .populate("client", "firstName lastName email")
    .populate("student", "firstName lastName email")
    .populate("job", "title budget");

  res.status(200).json({
    success: true,
    count: transactions.length,
    data: transactions,
  });
});

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
export const getTransaction = asyncHandler(async (req, res, next) => {
  const transaction = await Transaction.findById(req.params.id)
    .populate("client", "firstName lastName email")
    .populate("student", "firstName lastName email")
    .populate("job", "title budget");

  if (!transaction) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  res.status(200).json({
    success: true,
    data: transaction,
  });
});

// @desc    Create transaction
// @route   POST /api/transactions
// @access  Private (Client)
export const createTransaction = asyncHandler(async (req, res, next) => {
  const { student, job, amount, paymentMethod, description } = req.body;

  if (!student || !job || !amount || !paymentMethod) {
    return res
      .status(400)
      .json({ error: "Please provide all required fields" });
  }

  // Calculate platform fee (10%)
  const platformFee = amount * 0.1;
  const totalAmount = amount + platformFee;

  // Generate unique transaction ID
  const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const transaction = await Transaction.create({
    client: req.user.id,
    student,
    job,
    amount,
    paymentMethod,
    transactionId,
    platformFee,
    totalAmount,
    description,
    status: "pending",
  });

  res.status(201).json({
    success: true,
    data: transaction,
  });
});

// @desc    Update transaction status
// @route   PUT /api/transactions/:id/status
// @access  Admin
export const updateTransactionStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  if (!["pending", "completed", "failed", "cancelled"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  const transaction = await Transaction.findByIdAndUpdate(
    req.params.id,
    {
      status,
      completedAt: status === "completed" ? new Date() : null,
    },
    { new: true, runValidators: true },
  );

  if (!transaction) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  res.status(200).json({
    success: true,
    data: transaction,
  });
});

// @desc    Get transactions by client
// @route   GET /api/transactions/client/:clientId
// @access  Private
export const getTransactionsByClient = asyncHandler(async (req, res, next) => {
  const transactions = await Transaction.find({ client: req.params.clientId })
    .populate("student", "firstName lastName email")
    .populate("job", "title")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: transactions.length,
    data: transactions,
  });
});

// @desc    Get transactions by student
// @route   GET /api/transactions/student/:studentId
// @access  Private
export const getTransactionsByStudent = asyncHandler(async (req, res, next) => {
  const transactions = await Transaction.find({ student: req.params.studentId })
    .populate("client", "firstName lastName email")
    .populate("job", "title")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: transactions.length,
    data: transactions,
  });
});

// @desc    Get transaction statistics
// @route   GET /api/transactions/stats
// @access  Admin
export const getTransactionStats = asyncHandler(async (req, res, next) => {
  const stats = await Transaction.aggregate([
    {
      $group: {
        _id: "$status",
        total: { $sum: "$amount" },
        count: { $sum: 1 },
        avgAmount: { $avg: "$amount" },
      },
    },
  ]);

  const totalRevenue = stats.reduce((acc, stat) => {
    if (stat._id === "completed") return acc + stat.total;
    return acc;
  }, 0);

  res.status(200).json({
    success: true,
    totalRevenue,
    stats,
  });
});

// @desc    Cancel transaction
// @route   PUT /api/transactions/:id/cancel
// @access  Private
export const cancelTransaction = asyncHandler(async (req, res, next) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    return res.status(404).json({ error: "Transaction not found" });
  }

  // Check authorization
  if (
    transaction.client.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ error: "Not authorized" });
  }

  if (transaction.status !== "pending") {
    return res
      .status(400)
      .json({ error: "Can only cancel pending transactions" });
  }

  transaction.status = "cancelled";
  await transaction.save();

  res.status(200).json({
    success: true,
    data: transaction,
  });
});
