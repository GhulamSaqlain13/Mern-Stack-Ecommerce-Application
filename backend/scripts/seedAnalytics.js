import mongoose from "mongoose";
import dotenv from "dotenv";
import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import Product from "../models/productModel.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const generateRandomDate = (month, year = 2024) => {
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(year, month - 1, day);
};

const seedOrders = async () => {
  try {
    await connectDB();

    // Get existing users and products
    const users = await User.find().limit(5);
    const products = await Product.find().limit(10);

    if (users.length === 0) {
      console.log("No users found. Please create at least one user first.");
      process.exit(1);
    }

    if (products.length === 0) {
      console.log("No products found. Please create at least one product first.");
      process.exit(1);
    }

    console.log(`Found ${users.length} users and ${products.length} products`);

    // Sample order data spread across months
    const orderData = [
      // January
      { month: 1, count: 3, status: "delivered", paymentStatus: "paid" },
      { month: 1, count: 2, status: "pending", paymentStatus: "pending" },

      // February
      { month: 2, count: 4, status: "delivered", paymentStatus: "paid" },
      { month: 2, count: 1, status: "shipped", paymentStatus: "paid" },

      // March
      { month: 3, count: 5, status: "delivered", paymentStatus: "paid" },
      { month: 3, count: 2, status: "pending", paymentStatus: "pending" },

      // April
      { month: 4, count: 6, status: "delivered", paymentStatus: "paid" },
      { month: 4, count: 3, status: "shipped", paymentStatus: "paid" },

      // May
      { month: 5, count: 8, status: "delivered", paymentStatus: "paid" },
      { month: 5, count: 2, status: "pending", paymentStatus: "pending" },

      // June
      { month: 6, count: 7, status: "delivered", paymentStatus: "paid" },
      { month: 6, count: 4, status: "shipped", paymentStatus: "paid" },

      // July
      { month: 7, count: 10, status: "delivered", paymentStatus: "paid" },
      { month: 7, count: 3, status: "pending", paymentStatus: "pending" },

      // August
      { month: 8, count: 9, status: "delivered", paymentStatus: "paid" },
      { month: 8, count: 5, status: "shipped", paymentStatus: "paid" },

      // September
      { month: 9, count: 12, status: "delivered", paymentStatus: "paid" },
      { month: 9, count: 4, status: "pending", paymentStatus: "pending" },

      // October
      { month: 10, count: 15, status: "delivered", paymentStatus: "paid" },
      { month: 10, count: 6, status: "shipped", paymentStatus: "paid" },

      // November
      { month: 11, count: 18, status: "delivered", paymentStatus: "paid" },
      { month: 11, count: 5, status: "pending", paymentStatus: "pending" },

      // December
      { month: 12, count: 20, status: "delivered", paymentStatus: "paid" },
      { month: 12, count: 8, status: "shipped", paymentStatus: "paid" },
      { month: 12, count: 4, status: "pending", paymentStatus: "pending" },
    ];

    const ordersToCreate = [];
    let sessionCounter = Date.now();

    for (const data of orderData) {
      for (let i = 0; i < data.count; i++) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const price = randomProduct.price || Math.floor(Math.random() * 5000) + 500;

        const order = {
          userId: randomUser._id,
          orderItems: [
            {
              productId: randomProduct._id,
              quantity: quantity,
              price: price,
            },
          ],
          shippingAddress: {
            fullName: randomUser.name || "Test Customer",
            phone: "+92300" + Math.floor(Math.random() * 10000000),
            address: `House ${Math.floor(Math.random() * 100)}, Street ${Math.floor(Math.random() * 50)}`,
            city: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"][Math.floor(Math.random() * 5)],
            postalCode: String(Math.floor(Math.random() * 90000) + 10000),
            country: "Pakistan",
          },
          totalPrice: price * quantity,
          status: data.status,
          paymentStatus: data.paymentStatus,
          stripeSessionId: `cs_seed_${sessionCounter++}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: generateRandomDate(data.month),
          deliveredAt: data.status === "delivered" ? generateRandomDate(data.month) : undefined,
        };

        ordersToCreate.push(order);
      }
    }

    // Clear existing seeded orders (optional - comment out if you want to keep existing data)
    // await Order.deleteMany({ stripeSessionId: /^cs_seed_/ });

    // Insert all orders
    const result = await Order.insertMany(ordersToCreate);
    console.log(`Successfully created ${result.length} sample orders!`);

    // Summary
    const totalRevenue = ordersToCreate
      .filter(o => o.paymentStatus === "paid")
      .reduce((sum, o) => sum + o.totalPrice, 0);

    console.log("\n--- Seed Summary ---");
    console.log(`Total Orders: ${result.length}`);
    console.log(`Delivered: ${ordersToCreate.filter(o => o.status === "delivered").length}`);
    console.log(`Shipped: ${ordersToCreate.filter(o => o.status === "shipped").length}`);
    console.log(`Pending: ${ordersToCreate.filter(o => o.status === "pending").length}`);
    console.log(`Paid: ${ordersToCreate.filter(o => o.paymentStatus === "paid").length}`);
    console.log(`Payment Pending: ${ordersToCreate.filter(o => o.paymentStatus === "pending").length}`);
    console.log(`Total Revenue: Rs. ${totalRevenue}`);

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedOrders();
