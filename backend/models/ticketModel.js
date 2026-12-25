import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
    },
    category: {
      type: String,
      enum: [
        "Order Issue",
        "Damaged Product",
        "Wrong Product",
        "Delivery Issue",
        "Refund Request",
        "Return Request",
        "Cancellation Request",
        "Payment Issue",
        "General Inquiry",
        "Human Support",
        "Other",
      ],
      required: true,
    },
    subject: {
      type: String,
      required: true,
      maxLength: 200,
    },
    description: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Pending Customer", "Resolved", "Closed"],
      default: "Open",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    // Track conversation that created this ticket
    conversationId: {
      type: String,
    },
    // Admin notes and responses
    adminNotes: [
      {
        note: String,
        addedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        addedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    resolution: {
      type: String,
    },
    resolvedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// Generate unique ticket ID
ticketSchema.pre("save", async function (next) {
  if (!this.ticketId) {
    const count = await mongoose.model("Ticket").countDocuments();
    this.ticketId = `TICKET${String(count + 1001).padStart(6, "0")}`;
  }
  next();
});

// Indexes
ticketSchema.index({ userId: 1, status: 1 });
ticketSchema.index({ ticketId: 1 }, { unique: true });
ticketSchema.index({ status: 1, priority: 1 });

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;
