import express from "express";
import {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransactionStatus,
  getTransactionsByClient,
  getTransactionsByStudent,
  getTransactionStats,
  cancelTransaction,
} from "../controllers/transactionController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// All routes protected
router.use(protect);

// Admin routes
router.get("/", authorize("admin"), getTransactions);
router.get("/stats", authorize("admin"), getTransactionStats);
router.put("/:id/status", authorize("admin"), updateTransactionStatus);

// User routes
router.get("/:id", getTransaction);
router.post("/", authorize("client"), createTransaction);
router.get("/client/:clientId", getTransactionsByClient);
router.get("/student/:studentId", getTransactionsByStudent);
router.put("/:id/cancel", cancelTransaction);

export default router;
