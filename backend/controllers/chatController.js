import chatService from "../services/langchain/chatService.js";
import Ticket from "../models/ticketModel.js";

/**
 * @desc    Send a message to AI assistant
 * @route   POST /api/v1/chat
 * @access  Private
 */
export const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user._id;

    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const result = await chatService.processMessage(
      userId,
      message.trim(),
      conversationId
    );

    // Build structured response
    const response = {
      success: result.success,
      conversationId: result.conversationId,
      message: result.response,
      metadata: {
        intent: result.metadata?.intent || "general_inquiry",
        ticketCreated: result.metadata?.ticketCreated || false,
        ticketId: result.metadata?.ticketId || null,
        toolsUsed: result.toolsUsed || [],
      },
    };

    // Add action hints for frontend
    if (result.metadata?.ticketCreated) {
      response.action = "show_ticket_confirmation";
    } else if (result.metadata?.intent === "order_inquiry") {
      response.action = "show_order_details";
    }

    res.status(200).json(response);
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      success: false,
      message: "Error processing your message. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

/**
 * @desc    Get conversation history
 * @route   GET /api/v1/chat/history/:conversationId
 * @access  Private
 */
export const getConversationHistory = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user._id;

    const result = await chatService.getConversationHistory(
      userId,
      conversationId
    );

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    console.error("Get history error:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving conversation history",
    });
  }
};

/**
 * @desc    Get all user conversations
 * @route   GET /api/v1/chat/conversations
 * @access  Private
 */
export const getUserConversations = async (req, res) => {
  try {
    const userId = req.user._id;
    const limit = parseInt(req.query.limit) || 10;

    const conversations = await chatService.getUserConversations(userId, limit);

    res.status(200).json({
      success: true,
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    console.error("Get conversations error:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving conversations",
    });
  }
};

/**
 * @desc    Start a new conversation
 * @route   POST /api/v1/chat/new
 * @access  Private
 */
export const startNewConversation = async (req, res) => {
  try {
    const userId = req.user._id;
    const conversation = await chatService.getOrCreateConversation(userId);

    res.status(201).json({
      success: true,
      conversationId: conversation.conversationId,
      message: "New conversation started",
    });
  } catch (error) {
    console.error("Start conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Error starting new conversation",
    });
  }
};

/**
 * @desc    Close a conversation
 * @route   PATCH /api/v1/chat/close/:conversationId
 * @access  Private
 */
export const closeConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const userId = req.user._id;

    const result = await chatService.closeConversation(userId, conversationId);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    console.error("Close conversation error:", error);
    res.status(500).json({
      success: false,
      message: "Error closing conversation",
    });
  }
};

// ============ TICKET MANAGEMENT (Admin) ============

/**
 * @desc    Get customer tickets
 * @route   GET /api/v1/chat/tickets
 * @access  Private
 */
export const getCustomerTickets = async (req, res) => {
  try {
    const userId = req.user._id;
    const { status } = req.query;

    const query = { userId };
    if (status) query.status = status;

    const tickets = await Ticket.find(query)
      .sort({ createdAt: -1 })
      .populate("orderId", "totalPrice status");

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("Get tickets error:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving tickets",
    });
  }
};

/**
 * @desc    Get all tickets (Admin)
 * @route   GET /api/v1/chat/admin/tickets
 * @access  Private/Admin
 */
export const getAllTickets = async (req, res) => {
  try {
    const { status, priority, category, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (category) query.category = category;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const tickets = await Ticket.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate("userId", "name email")
      .populate("orderId", "totalPrice status")
      .populate("assignedTo", "name email");

    const total = await Ticket.countDocuments(query);

    // Get stats
    const stats = await Ticket.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      count: tickets.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      stats: stats.reduce((acc, s) => {
        acc[s._id] = s.count;
        return acc;
      }, {}),
      tickets,
    });
  } catch (error) {
    console.error("Get all tickets error:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving tickets",
    });
  }
};

/**
 * @desc    Update ticket (Admin)
 * @route   PATCH /api/v1/chat/admin/tickets/:ticketId
 * @access  Private/Admin
 */
export const updateTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { status, priority, assignedTo, resolution, adminNote } = req.body;

    const ticket = await Ticket.findOne({ ticketId });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    // Update fields
    if (status) ticket.status = status;
    if (priority) ticket.priority = priority;
    if (assignedTo) ticket.assignedTo = assignedTo;
    if (resolution) {
      ticket.resolution = resolution;
      ticket.resolvedAt = new Date();
    }
    if (adminNote) {
      ticket.adminNotes.push({
        note: adminNote,
        addedBy: req.user._id,
      });
    }

    await ticket.save();

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    console.error("Update ticket error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating ticket",
    });
  }
};

/**
 * @desc    Get single ticket details
 * @route   GET /api/v1/chat/tickets/:ticketId
 * @access  Private
 */
export const getTicketDetails = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const userId = req.user._id;
    const isAdmin = req.user.isAdmin;

    const query = { ticketId };
    if (!isAdmin) {
      query.userId = userId;
    }

    const ticket = await Ticket.findOne(query)
      .populate("userId", "name email")
      .populate("orderId")
      .populate("assignedTo", "name email")
      .populate("adminNotes.addedBy", "name");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    console.error("Get ticket details error:", error);
    res.status(500).json({
      success: false,
      message: "Error retrieving ticket",
    });
  }
};
