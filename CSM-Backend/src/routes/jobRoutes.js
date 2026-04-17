import express from "express";
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
  acceptApplication,
  getJobsByClient,
} from "../controllers/jobController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public routes - SPECIFIC routes FIRST to avoid matching dynamic :id
router.get("/client/:clientId", protect, getJobsByClient);
router.get("/", getJobs);
router.get("/:id", getJobById);

// Protected routes
router.post("/", protect, authorize("client"), createJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);
router.post("/:id/apply", protect, authorize("student"), applyForJob);
router.put("/:jobId/accept/:applicationId", protect, acceptApplication);

export default router;
