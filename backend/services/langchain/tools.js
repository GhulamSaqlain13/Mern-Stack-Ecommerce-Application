import { tool } from "@langchain/core/tools";
import { z } from "zod";
import Order from "../../models/orderModel.js";
import Ticket from "../../models/ticketModel.js";
import Product from "../../models/productModel.js";
import StoreSettings from "../../models/storeSettingsModel.js";
import mongoose from "mongoose";

/**
 * Tool: Get Order Details
 * Retrieves order information for authenticated customer
 */
export const getOrderDetailsTool = tool(
  async ({ orderId, userId }) => {
    try {
      // Build query - support both MongoDB ObjectId and custom order ID
      let query = { userId: new mongoose.Types.ObjectId(userId) };

      if (mongoose.Types.ObjectId.isValid(orderId)) {
        query._id = new mongoose.Types.ObjectId(orderId);
      } else {
        // If orderId looks like a custom format, search in both _id string and other fields
        query.$or = [
          { _id: orderId },
          { stripeSessionId: { $regex: orderId, $options: "i" } },
        ];
      }

      const order = await Order.findOne(query).populate(
        "orderItems.productId",
        "name price image"
      );

      if (!order) {
        return JSON.stringify({
          success: false,
          message: `Order not found. Please verify the order ID and try again.`,
        });
      }

      // Calculate estimated delivery (7-10 days from order date)
      const estimatedDelivery = new Date(order.createdAt);
      estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

      return JSON.stringify({
        success: true,
        order: {
          orderId: order._id.toString(),
          status: order.status,
          paymentStatus: order.paymentStatus,
          totalPrice: order.totalPrice,
          items: order.orderItems.map((item) => ({
            name: item.productId?.name || "Product",
            quantity: item.quantity,
            price: item.price,
          })),
          shippingAddress: {
            city: order.shippingAddress.city,
            country: order.shippingAddress.country,
          },
          orderDate: order.createdAt,
          estimatedDelivery:
            order.status === "delivered"
              ? order.deliveredAt
              : estimatedDelivery.toISOString(),
          deliveredAt: order.deliveredAt,
        },
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error retrieving order: ${error.message}`,
      });
    }
  },
  {
    name: "get_order_details",
    description:
      "Retrieves order details including status, items, shipping info, and estimated delivery date. Use this when customer asks about their order status, delivery date, or order information.",
    schema: z.object({
      orderId: z.string().describe("The order ID to look up"),
      userId: z.string().describe("The authenticated user's ID"),
    }),
  }
);

/**
 * Tool: Get Customer Orders List
 * Retrieves all orders for a customer
 */
export const getCustomerOrdersTool = tool(
  async ({ userId, limit = 5 }) => {
    try {
      const orders = await Order.find({
        userId: new mongoose.Types.ObjectId(userId),
      })
        .sort({ createdAt: -1 })
        .limit(limit)
        .populate("orderItems.productId", "name");

      if (orders.length === 0) {
        return JSON.stringify({
          success: true,
          orders: [],
          message: "No orders found for this customer.",
        });
      }

      return JSON.stringify({
        success: true,
        orders: orders.map((order) => ({
          orderId: order._id.toString(),
          status: order.status,
          totalPrice: order.totalPrice,
          itemCount: order.orderItems.length,
          orderDate: order.createdAt,
          firstItem: order.orderItems[0]?.productId?.name || "Product",
        })),
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error retrieving orders: ${error.message}`,
      });
    }
  },
  {
    name: "get_customer_orders",
    description:
      "Retrieves a list of recent orders for the customer. Use this when customer wants to see their orders or asks 'where is my order' without providing an order ID.",
    schema: z.object({
      userId: z.string().describe("The authenticated user's ID"),
      limit: z
        .number()
        .optional()
        .describe("Maximum number of orders to return (default 5)"),
    }),
  }
);

/**
 * Tool: Create Support Ticket
 * Creates a support ticket for issues that need human intervention
 */
export const createSupportTicketTool = tool(
  async ({
    userId,
    orderId,
    category,
    subject,
    description,
    priority,
    conversationId,
  }) => {
    try {
      const ticketData = {
        userId: new mongoose.Types.ObjectId(userId),
        category,
        subject,
        description,
        priority: priority || "Medium",
        conversationId,
      };

      // Add orderId if provided and valid
      if (orderId && mongoose.Types.ObjectId.isValid(orderId)) {
        ticketData.orderId = new mongoose.Types.ObjectId(orderId);
      }

      const ticket = new Ticket(ticketData);
      await ticket.save();

      return JSON.stringify({
        success: true,
        ticketId: ticket.ticketId,
        message: `Support ticket ${ticket.ticketId} has been created successfully. Our support team will review your request and get back to you within 24-48 hours.`,
        ticket: {
          ticketId: ticket.ticketId,
          category: ticket.category,
          priority: ticket.priority,
          status: ticket.status,
          createdAt: ticket.createdAt,
        },
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error creating ticket: ${error.message}`,
      });
    }
  },
  {
    name: "create_support_ticket",
    description:
      "Creates a support ticket for issues that require human support team intervention. Use this for: damaged products, wrong products received, refund requests, return requests, cancellation requests, or when customer explicitly asks to speak with human support.",
    schema: z.object({
      userId: z.string().describe("The authenticated user's ID"),
      orderId: z
        .string()
        .optional()
        .describe("Related order ID if applicable"),
      category: z
        .enum([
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
        ])
        .describe("Category of the support issue"),
      subject: z.string().describe("Brief subject/title of the issue"),
      description: z.string().describe("Detailed description of the issue"),
      priority: z
        .enum(["Low", "Medium", "High", "Urgent"])
        .optional()
        .describe("Priority level based on issue severity"),
      conversationId: z
        .string()
        .optional()
        .describe("Conversation ID for reference"),
    }),
  }
);

/**
 * Tool: Get Customer Tickets
 * Retrieves support tickets for a customer
 */
export const getCustomerTicketsTool = tool(
  async ({ userId, status }) => {
    try {
      const query = { userId: new mongoose.Types.ObjectId(userId) };
      if (status) {
        query.status = status;
      }

      const tickets = await Ticket.find(query)
        .sort({ createdAt: -1 })
        .limit(10);

      if (tickets.length === 0) {
        return JSON.stringify({
          success: true,
          tickets: [],
          message: "No support tickets found.",
        });
      }

      return JSON.stringify({
        success: true,
        tickets: tickets.map((ticket) => ({
          ticketId: ticket.ticketId,
          category: ticket.category,
          subject: ticket.subject,
          status: ticket.status,
          priority: ticket.priority,
          createdAt: ticket.createdAt,
        })),
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error retrieving tickets: ${error.message}`,
      });
    }
  },
  {
    name: "get_customer_tickets",
    description:
      "Retrieves support tickets for the customer. Use when customer asks about their existing tickets or ticket status.",
    schema: z.object({
      userId: z.string().describe("The authenticated user's ID"),
      status: z
        .enum([
          "Open",
          "In Progress",
          "Pending Customer",
          "Resolved",
          "Closed",
        ])
        .optional()
        .describe("Filter by ticket status"),
    }),
  }
);

/**
 * Tool: Check Return Eligibility
 * Checks if an order is eligible for return
 */
export const checkReturnEligibilityTool = tool(
  async ({ orderId, userId }) => {
    try {
      const order = await Order.findOne({
        _id: new mongoose.Types.ObjectId(orderId),
        userId: new mongoose.Types.ObjectId(userId),
      });

      if (!order) {
        return JSON.stringify({
          success: false,
          message: "Order not found.",
        });
      }

      // Return policy: 7 days from delivery
      const returnWindowDays = 7;
      let isEligible = false;
      let reason = "";

      if (order.status !== "delivered") {
        isEligible = false;
        reason = `Order has not been delivered yet. Current status: ${order.status}`;
      } else if (order.deliveredAt) {
        const deliveryDate = new Date(order.deliveredAt);
        const returnDeadline = new Date(deliveryDate);
        returnDeadline.setDate(returnDeadline.getDate() + returnWindowDays);

        if (new Date() <= returnDeadline) {
          isEligible = true;
          reason = `Order is eligible for return until ${returnDeadline.toLocaleDateString()}.`;
        } else {
          isEligible = false;
          reason = `Return window has expired. The return deadline was ${returnDeadline.toLocaleDateString()}.`;
        }
      } else {
        // Delivered but no deliveredAt date
        isEligible = true;
        reason =
          "Order appears to be delivered. Please verify delivery date for exact return eligibility.";
      }

      return JSON.stringify({
        success: true,
        isEligible,
        reason,
        returnPolicy: `Products can be returned within ${returnWindowDays} days of delivery. Items must be unused and in original packaging.`,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error checking return eligibility: ${error.message}`,
      });
    }
  },
  {
    name: "check_return_eligibility",
    description:
      "Checks if an order is eligible for return based on delivery date and return policy. Use when customer asks about returning a product.",
    schema: z.object({
      orderId: z.string().describe("The order ID to check"),
      userId: z.string().describe("The authenticated user's ID"),
    }),
  }
);

/**
 * Tool: Get Best Selling Products
 * Fetches top-selling products based on order data
 */
export const getBestSellingProductsTool = tool(
  async ({ limit = 5 }) => {
    try {
      const bestSelling = await Order.aggregate([
        { $unwind: "$orderItems" },
        {
          $group: {
            _id: "$orderItems.productId",
            totalSold: { $sum: "$orderItems.quantity" },
            totalRevenue: {
              $sum: { $multiply: ["$orderItems.price", "$orderItems.quantity"] },
            },
          },
        },
        { $sort: { totalSold: -1 } },
        { $limit: limit },
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "_id",
            as: "product",
          },
        },
        { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            productId: "$_id",
            title: "$product.title",
            category: "$product.category",
            price: "$product.price",
            totalSold: 1,
            totalRevenue: 1,
          },
        },
      ]);

      if (bestSelling.length === 0) {
        return JSON.stringify({
          success: true,
          products: [],
          message: "No sales data available yet.",
        });
      }

      return JSON.stringify({
        success: true,
        products: bestSelling,
        message: `Top ${bestSelling.length} best-selling products retrieved.`,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error fetching best sellers: ${error.message}`,
      });
    }
  },
  {
    name: "get_best_selling_products",
    description:
      "Fetches the best-selling products based on actual sales data. Use when customer asks about popular products, top sellers, or what products are trending.",
    schema: z.object({
      limit: z
        .number()
        .optional()
        .describe("Number of top products to return (default 5)"),
    }),
  }
);

/**
 * Tool: Search Products
 * Search products by name, category, or description
 */
export const searchProductsTool = tool(
  async ({ query, category, minPrice, maxPrice, limit = 10 }) => {
    try {
      const searchQuery = {};

      // Text search on title and description
      if (query) {
        searchQuery.$or = [
          { title: { $regex: query, $options: "i" } },
          { description: { $regex: query, $options: "i" } },
        ];
      }

      // Category filter
      if (category) {
        searchQuery.category = { $regex: category, $options: "i" };
      }

      // Price range filter
      if (minPrice !== undefined || maxPrice !== undefined) {
        searchQuery.price = {};
        if (minPrice !== undefined) searchQuery.price.$gte = minPrice;
        if (maxPrice !== undefined) searchQuery.price.$lte = maxPrice;
      }

      // Only in-stock products
      searchQuery.stock = { $gt: 0 };

      const products = await Product.find(searchQuery)
        .select("title description price category stock")
        .limit(limit)
        .sort({ createdAt: -1 });

      if (products.length === 0) {
        return JSON.stringify({
          success: true,
          products: [],
          message: "No products found matching your criteria.",
        });
      }

      return JSON.stringify({
        success: true,
        count: products.length,
        products: products.map((p) => ({
          id: p._id.toString(),
          title: p.title,
          description: p.description.substring(0, 100) + "...",
          price: p.price,
          category: p.category,
          inStock: p.stock > 0,
        })),
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error searching products: ${error.message}`,
      });
    }
  },
  {
    name: "search_products",
    description:
      "Search for products by name, category, or price range. Use when customer asks to find products, browse categories, or compare prices.",
    schema: z.object({
      query: z
        .string()
        .optional()
        .describe("Search term for product name or description"),
      category: z.string().optional().describe("Product category to filter by"),
      minPrice: z.number().optional().describe("Minimum price filter"),
      maxPrice: z.number().optional().describe("Maximum price filter"),
      limit: z
        .number()
        .optional()
        .describe("Maximum number of results (default 10)"),
    }),
  }
);

/**
 * Tool: Get Product Details
 * Get detailed information about a specific product
 */
export const getProductDetailsTool = tool(
  async ({ productId, productName }) => {
    try {
      let product;

      if (productId && mongoose.Types.ObjectId.isValid(productId)) {
        product = await Product.findById(productId);
      } else if (productName) {
        product = await Product.findOne({
          title: { $regex: productName, $options: "i" },
        });
      }

      if (!product) {
        return JSON.stringify({
          success: false,
          message: "Product not found.",
        });
      }

      return JSON.stringify({
        success: true,
        product: {
          id: product._id.toString(),
          title: product.title,
          description: product.description,
          price: product.price,
          category: product.category,
          stock: product.stock,
          inStock: product.stock > 0,
          availability:
            product.stock > 10
              ? "In Stock"
              : product.stock > 0
              ? `Only ${product.stock} left`
              : "Out of Stock",
        },
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error fetching product: ${error.message}`,
      });
    }
  },
  {
    name: "get_product_details",
    description:
      "Get detailed information about a specific product including price, stock, and description. Use when customer asks about a specific product's details, price, or availability.",
    schema: z.object({
      productId: z.string().optional().describe("Product ID"),
      productName: z
        .string()
        .optional()
        .describe("Product name to search for"),
    }),
  }
);

/**
 * Tool: Get Delivery Estimate
 * Provides delivery estimate based on order status
 */
export const getDeliveryEstimateTool = tool(
  async ({ orderId, userId }) => {
    try {
      const order = await Order.findOne({
        _id: new mongoose.Types.ObjectId(orderId),
        userId: new mongoose.Types.ObjectId(userId),
      });

      if (!order) {
        return JSON.stringify({
          success: false,
          message: "Order not found.",
        });
      }

      const orderDate = new Date(order.createdAt);
      let estimatedDelivery;
      let deliveryInfo;

      switch (order.status) {
        case "pending":
          // Processing takes 1-2 days, shipping 5-7 days
          estimatedDelivery = new Date(orderDate);
          estimatedDelivery.setDate(estimatedDelivery.getDate() + 9);
          deliveryInfo = {
            status: "Processing",
            message: "Your order is being processed and will be shipped soon.",
            estimatedDays: "7-9 business days",
          };
          break;
        case "shipped":
          // Already shipped, 3-5 days remaining
          estimatedDelivery = new Date(orderDate);
          estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
          deliveryInfo = {
            status: "In Transit",
            message: "Your order is on its way!",
            estimatedDays: "3-5 business days",
          };
          break;
        case "delivered":
          deliveryInfo = {
            status: "Delivered",
            message: "Your order has been delivered.",
            deliveredOn: order.deliveredAt,
          };
          break;
        default:
          estimatedDelivery = new Date(orderDate);
          estimatedDelivery.setDate(estimatedDelivery.getDate() + 10);
          deliveryInfo = {
            status: order.status,
            message: "Delivery estimate is being calculated.",
            estimatedDays: "5-10 business days",
          };
      }

      return JSON.stringify({
        success: true,
        orderId: order._id.toString(),
        currentStatus: order.status,
        delivery: deliveryInfo,
        estimatedDeliveryDate: estimatedDelivery?.toLocaleDateString(),
        shippingPolicy: {
          standard: "5-7 business days",
          express: "2-3 business days (if available)",
        },
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error checking delivery: ${error.message}`,
      });
    }
  },
  {
    name: "get_delivery_estimate",
    description:
      "Get delivery estimate and shipping status for an order. Use when customer asks when their order will arrive or about delivery times.",
    schema: z.object({
      orderId: z.string().describe("The order ID"),
      userId: z.string().describe("The authenticated user's ID"),
    }),
  }
);

/**
 * Tool: Get Categories
 * Returns available product categories
 */
export const getCategoriesTool = tool(
  async () => {
    try {
      const categories = await Product.distinct("category");

      // Get product count per category
      const categoryStats = await Product.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]);

      return JSON.stringify({
        success: true,
        categories: categoryStats.map((c) => ({
          name: c._id,
          productCount: c.count,
        })),
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error fetching categories: ${error.message}`,
      });
    }
  },
  {
    name: "get_categories",
    description:
      "Get all available product categories with product counts. Use when customer asks about what categories or types of products are available.",
    schema: z.object({}),
  }
);

/**
 * Tool: Get Store Configuration
 * Fetches dynamic store settings like policies, shipping options, promotions
 */
export const getStoreConfigTool = tool(
  async ({ settingKeys, category }) => {
    try {
      let query = { isActive: true };

      if (settingKeys && settingKeys.length > 0) {
        query.key = { $in: settingKeys };
      }

      if (category) {
        query.category = category;
      }

      const settings = await StoreSettings.find(query).select("key value description category");

      if (settings.length === 0) {
        return JSON.stringify({
          success: false,
          message: "No settings found for the requested criteria.",
        });
      }

      // Transform to key-value object for easier consumption
      const configData = {};
      settings.forEach((s) => {
        configData[s.key] = {
          ...s.value,
          _description: s.description,
          _category: s.category,
        };
      });

      return JSON.stringify({
        success: true,
        config: configData,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error fetching store config: ${error.message}`,
      });
    }
  },
  {
    name: "get_store_config",
    description:
      "Fetches dynamic store configuration including policies, shipping options, promotions, and support hours. Use this FIRST when customer asks about store policies, shipping times, return/refund policies, or current promotions. Available keys: return_policy, refund_policy, shipping_options, cancellation_policy, current_promotions, support_hours, store_info. Categories: policy, shipping, payment, general, promotion.",
    schema: z.object({
      settingKeys: z
        .array(z.string())
        .optional()
        .describe("Specific setting keys to fetch (e.g., ['return_policy', 'shipping_options'])"),
      category: z
        .enum(["policy", "shipping", "payment", "general", "promotion"])
        .optional()
        .describe("Filter settings by category"),
    }),
  }
);

/**
 * Tool: Get Store Statistics
 * Fetches real-time store statistics for the agent to reason about
 */
export const getStoreStatsTool = tool(
  async ({ statType }) => {
    try {
      const stats = {};

      if (!statType || statType === "products") {
        const totalProducts = await Product.countDocuments();
        const inStockProducts = await Product.countDocuments({ stock: { $gt: 0 } });
        const lowStockProducts = await Product.countDocuments({ stock: { $gt: 0, $lte: 5 } });
        stats.products = {
          total: totalProducts,
          inStock: inStockProducts,
          lowStock: lowStockProducts,
          outOfStock: totalProducts - inStockProducts,
        };
      }

      if (!statType || statType === "orders") {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const orderStats = await Order.aggregate([
          {
            $facet: {
              byStatus: [
                { $group: { _id: "$status", count: { $sum: 1 } } }
              ],
              todayOrders: [
                { $match: { createdAt: { $gte: today } } },
                { $count: "count" }
              ],
              averageOrderValue: [
                { $group: { _id: null, avg: { $avg: "$totalPrice" } } }
              ]
            }
          }
        ]);

        const statusCounts = {};
        orderStats[0]?.byStatus?.forEach((s) => {
          statusCounts[s._id] = s.count;
        });

        stats.orders = {
          byStatus: statusCounts,
          todayCount: orderStats[0]?.todayOrders[0]?.count || 0,
          averageValue: Math.round(orderStats[0]?.averageOrderValue[0]?.avg || 0),
        };
      }

      if (!statType || statType === "categories") {
        const categoryStats = await Product.aggregate([
          { $group: { _id: "$category", count: { $sum: 1 }, avgPrice: { $avg: "$price" } } },
          { $sort: { count: -1 } },
        ]);
        stats.categories = categoryStats.map((c) => ({
          name: c._id,
          productCount: c.count,
          averagePrice: Math.round(c.avgPrice * 100) / 100,
        }));
      }

      return JSON.stringify({
        success: true,
        stats,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: `Error fetching stats: ${error.message}`,
      });
    }
  },
  {
    name: "get_store_stats",
    description:
      "Fetches real-time store statistics including product counts, order statistics, and category breakdowns. Use when you need to reason about the store's current state or provide data-driven answers.",
    schema: z.object({
      statType: z
        .enum(["products", "orders", "categories"])
        .optional()
        .describe("Specific stat type to fetch, or omit for all stats"),
    }),
  }
);

// Export all tools as an array
export const supportTools = [
  // Store data tools (query these first!)
  getStoreConfigTool,
  getStoreStatsTool,
  // Order & Support tools
  getOrderDetailsTool,
  getCustomerOrdersTool,
  getDeliveryEstimateTool,
  createSupportTicketTool,
  getCustomerTicketsTool,
  checkReturnEligibilityTool,
  // Product tools
  searchProductsTool,
  getProductDetailsTool,
  getBestSellingProductsTool,
  getCategoriesTool,
];
