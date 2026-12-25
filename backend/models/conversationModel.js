import mongoose from "mongoose";

// Schema for individual messages in a conversation
const messageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant", "system"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    metadata: {
      intent: String,
      action: String,
      orderId: String,
      ticketId: String,
    },
  },
  { timestamps: true }
);

// Main conversation schema
const conversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    conversationId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "closed", "escalated"],
      default: "active",
    },
    messages: [messageSchema],
    // Store context for multi-turn conversations
    context: {
      currentOrderId: String,
      currentTicketId: String,
      lastIntent: String,
      pendingAction: String,
    },
  },
  { timestamps: true }
);

// Index for faster queries
conversationSchema.index({ userId: 1, createdAt: -1 });
conversationSchema.index({ conversationId: 1 }, { unique: true });

const Conversation = mongoose.model("Conversation", conversationSchema);

export default Conversation;
