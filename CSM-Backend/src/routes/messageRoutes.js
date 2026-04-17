import express from "express";
import {
  getConversation,
  getConversations,
  sendMessage,
  getMessage,
  markAsRead,
  deleteMessage,
  getUnreadCount,
} from "../controllers/messageController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// All routes protected
router.use(protect);

// Message routes
router.get("/conversations/list", getConversations);
router.get("/:userId", getConversation);
router.get("/:id", getMessage);
router.post("/", sendMessage);
router.put("/:id/read", markAsRead);
router.delete("/:id", deleteMessage);
router.get("/unread/count", getUnreadCount);

export default router;
