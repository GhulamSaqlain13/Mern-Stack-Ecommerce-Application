import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/productModel.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected...");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Sample USD prices for different categories
const categoryPrices = {
  "electronics": { min: 29.99, max: 299.99 },
  "clothing": { min: 19.99, max: 89.99 },
  "accessories": { min: 9.99, max: 49.99 },
  "shoes": { min: 39.99, max: 149.99 },
  "home": { min: 14.99, max: 99.99 },
  "default": { min: 9.99, max: 99.99 }
};

const getRandomPrice = (min, max) => {
  const price = Math.random() * (max - min) + min;
  return Math.round(price * 100) / 100; // Round to 2 decimal places
};

const updatePrices = async () => {
  try {
    await connectDB();

    const products = await Product.find();

    if (products.length === 0) {
      console.log("No products found in database.");
      process.exit(0);
    }

    console.log(`Found ${products.length} products. Updating prices to USD...`);

    for (const product of products) {
      const category = product.category?.toLowerCase() || "default";
      const priceRange = categoryPrices[category] || categoryPrices["default"];

      // Generate a reasonable USD price
      const newPrice = getRandomPrice(priceRange.min, priceRange.max);

      await Product.findByIdAndUpdate(product._id, { price: newPrice });

      console.log(`Updated "${product.title}": $${newPrice}`);
    }

    console.log("\n✅ All product prices updated to USD!");
    console.log("Remember: Prices must be at least $0.50 for Stripe checkout.");

    process.exit(0);
  } catch (error) {
    console.error("Error updating prices:", error);
    process.exit(1);
  }
};

updatePrices();
