import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserProfile,
  getUsersByRole,
  updateUserRating,
  getTopRatedUsers,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.get("/profile/:userId", getUserProfile);
router.get("/role/:role", getUsersByRole);
router.get("/top/rated", getTopRatedUsers);

// Protected routes
router.get("/", protect, authorize("admin"), getUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);
router.put("/:id/rating", protect, authorize("admin"), updateUserRating);

export default router;
