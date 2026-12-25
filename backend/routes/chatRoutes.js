import express from "express";
import {
  sendMessage,
  getConversationHistory,
  getUserConversations,
  startNewConversation,
  closeConversation,
  getCustomerTickets,
  getAllTickets,
  updateTicket,
  getTicketDetails,
} from "../controllers/chatController.js";
import { isAuthenticated, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// ============ CHAT ROUTES (Customer) ============

// Send message to AI assistant
router.post("/", isAuthenticated, sendMessage);

// Start new conversation
router.post("/new", isAuthenticated, startNewConversation);

// Get all user conversations
router.get("/conversations", isAuthenticated, getUserConversations);

// Get specific conversation history
router.get("/history/:conversationId", isAuthenticated, getConversationHistory);

// Close a conversation
router.patch("/close/:conversationId", isAuthenticated, closeConversation);

// ============ TICKET ROUTES (Customer) ============

// Get customer's tickets
router.get("/tickets", isAuthenticated, getCustomerTickets);

// Get single ticket details
router.get("/tickets/:ticketId", isAuthenticated, getTicketDetails);

// ============ ADMIN ROUTES ============

// Get all tickets (Admin only)
router.get("/admin/tickets", isAuthenticated, isAdmin, getAllTickets);

// Update ticket (Admin only)
router.patch("/admin/tickets/:ticketId", isAuthenticated, isAdmin, updateTicket);

export default router;
