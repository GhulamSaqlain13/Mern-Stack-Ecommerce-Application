import mongoose from "mongoose";

/**
 * Store Settings Schema
 * Stores dynamic configuration that the AI agent can query
 */
const storeSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    category: {
      type: String,
      enum: ["policy", "shipping", "payment", "general", "promotion"],
      default: "general",
    },
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const StoreSettings = mongoose.model("StoreSettings", storeSettingsSchema);

// Seed default settings if they don't exist
export async function seedDefaultSettings() {
  const defaults = [
    {
      key: "return_policy",
      category: "policy",
      description: "Return policy details",
      value: {
        returnWindowDays: 7,
        conditions: ["Item must be unused", "Original packaging required", "Receipt/proof of purchase needed"],
        exceptions: ["Perishable goods", "Personalized items", "Intimate apparel"],
      },
    },
    {
      key: "refund_policy",
      category: "policy",
      description: "Refund processing details",
      value: {
        processingDays: "5-7 business days",
        refundMethod: "Original payment method",
        partialRefundAllowed: true,
      },
    },
    {
      key: "shipping_options",
      category: "shipping",
      description: "Available shipping methods",
      value: {
        standard: {
          name: "Standard Shipping",
          deliveryDays: "5-7 business days",
          price: 0,
          freeThreshold: 50,
        },
        express: {
          name: "Express Shipping",
          deliveryDays: "2-3 business days",
          price: 9.99,
        },
        overnight: {
          name: "Overnight Shipping",
          deliveryDays: "1 business day",
          price: 19.99,
          availableRegions: ["Domestic only"],
        },
      },
    },
    {
      key: "cancellation_policy",
      category: "policy",
      description: "Order cancellation rules",
      value: {
        allowedStatuses: ["pending", "processing"],
        notAllowedStatuses: ["shipped", "delivered"],
        cancellationFee: 0,
        refundOnCancellation: true,
      },
    },
    {
      key: "current_promotions",
      category: "promotion",
      description: "Active promotions and discounts",
      value: {
        activePromos: [],
        freeShippingThreshold: 50,
        loyaltyProgram: false,
      },
    },
    {
      key: "support_hours",
      category: "general",
      description: "Customer support availability",
      value: {
        hours: "Monday-Friday, 9 AM - 6 PM EST",
        responseTime: "24-48 hours",
        channels: ["Chat", "Email", "Support Ticket"],
      },
    },
    {
      key: "store_info",
      category: "general",
      description: "General store information",
      value: {
        name: "E-Commerce Store",
        currency: "USD",
        timezone: "EST",
        contactEmail: "support@store.com",
      },
    },
  ];

  for (const setting of defaults) {
    await StoreSettings.findOneAndUpdate(
      { key: setting.key },
      { $setOnInsert: setting },
      { upsert: true }
    );
  }
}

export default StoreSettings;
