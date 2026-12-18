/**
 * Seed products into the database with Cloudinary image upload
 *
 * Usage:
 *   cd backend
 *   node seed/seedProducts.js
 *
 * This script:
 *   1. Reads local bg-removed images from ecommerce-products-seed-v2
 *   2. Uploads them to Cloudinary
 *   3. Inserts products matching your Product model schema
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Product schema (matching your existing model)
const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    images: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

// Path to bg-removed images
const IMAGES_DIR = path.join(__dirname, "../../ecommerce-products-seed-v2/ecommerce-products-seed-v2/images");

// Seed data - mapped to your schema with local image filenames
const seedProducts = [
  {
    title: "HAVIT HV-G92 Gamepad",
    description: "Wired gaming gamepad with responsive controls, ideal for PC gaming and console-style experience.",
    category: "Gaming",
    price: 120,
    stock: 50,
    imageFile: "havit-hv-g92-gamepad.png",
  },
  {
    title: "AK-900 Wired Keyboard",
    description: "Wired keyboard with RGB backlit keys for gaming and everyday typing needs.",
    category: "Computers",
    price: 960,
    stock: 35,
    imageFile: "ak-900-wired-keyboard.png",
  },
  {
    title: "IPS LCD Gaming Monitor",
    description: "IPS LCD gaming monitor with vivid colours and a wide viewing angle for immersive gaming.",
    category: "Computers",
    price: 370,
    stock: 40,
    imageFile: "ips-lcd-gaming-monitor.png",
  },
  {
    title: "S-Series Comfort Chair",
    description: "Comfortable upholstered chair with wooden legs for home and gaming setups.",
    category: "Gaming",
    price: 375,
    stock: 25,
    imageFile: "s-series-comfort-chair.png",
  },
  {
    title: "Apple iPhone 15",
    description: "Apple iPhone 15 with a bright display, capable camera and all-day battery life.",
    category: "Phones",
    price: 799,
    stock: 60,
    imageFile: "apple-iphone-15.png",
  },
  {
    title: "Samsung Galaxy S24",
    description: "Samsung Galaxy S24 smartphone with a high-refresh display and pro camera system.",
    category: "Phones",
    price: 749,
    stock: 55,
    imageFile: "samsung-galaxy-s24.png",
  },
  {
    title: "Google Pixel 8",
    description: "Google Pixel 8 with smart AI features and an excellent camera system for photography.",
    category: "Phones",
    price: 599,
    stock: 45,
    imageFile: "google-pixel-8.png",
  },
  {
    title: "Xiaomi Redmi Note 13",
    description: "Budget-friendly smartphone with a large display and long battery life for daily use.",
    category: "Phones",
    price: 249,
    stock: 90,
    imageFile: "xiaomi-redmi-note-13.png",
  },
  {
    title: "ASUS FHD Gaming Laptop",
    description: "ASUS full HD gaming laptop built for smooth gameplay and multitasking performance.",
    category: "Computers",
    price: 700,
    stock: 30,
    imageFile: "asus-fhd-gaming-laptop.png",
  },
  {
    title: "RGB Liquid CPU Cooler",
    description: "RGB liquid CPU cooler for quiet, efficient desktop cooling with stunning visuals.",
    category: "Computers",
    price: 160,
    stock: 70,
    imageFile: "rgb-liquid-cpu-cooler.png",
  },
  {
    title: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with precise tracking and quiet clicks for productivity.",
    category: "Computers",
    price: 99,
    stock: 120,
    imageFile: "logitech-mx-master-3s-wireless-mouse.png",
  },
  {
    title: "Apple Watch Series 9",
    description: "Smartwatch with health, fitness and sleep tracking plus notifications on your wrist.",
    category: "SmartWatch",
    price: 399,
    stock: 65,
    imageFile: "apple-watch-series-9.png",
  },
  {
    title: "Samsung Galaxy Watch 6",
    description: "Galaxy smartwatch with fitness coaching and a bright AMOLED display for visibility.",
    category: "SmartWatch",
    price: 299,
    stock: 58,
    imageFile: "samsung-galaxy-watch-6.png",
  },
  {
    title: "Fitbit Versa 4",
    description: "Fitness smartwatch with heart-rate, sleep and activity tracking for health enthusiasts.",
    category: "SmartWatch",
    price: 179,
    stock: 80,
    imageFile: "fitbit-versa-4.png",
  },
  {
    title: "CANON EOS DSLR Camera",
    description: "Canon EOS DSLR camera for sharp photos and full HD video recording capabilities.",
    category: "Camera",
    price: 360,
    stock: 28,
    imageFile: "canon-eos-dslr-camera.png",
  },
  {
    title: "Sony Alpha Mirrorless Camera",
    description: "Mirrorless camera with fast autofocus and high-resolution imaging for professionals.",
    category: "Camera",
    price: 899,
    stock: 22,
    imageFile: "sony-alpha-mirrorless-camera.png",
  },
  {
    title: "GoPro HERO12 Action Camera",
    description: "Waterproof action camera for 5.3K video and adventure recording in any condition.",
    category: "Camera",
    price: 349,
    stock: 48,
    imageFile: "gopro-hero12-action-camera.png",
  },
  {
    title: "Sony WH-1000XM5 Headphones",
    description: "Wireless noise-cancelling over-ear headphones with long battery life and comfort.",
    category: "HeadPhones",
    price: 299,
    stock: 75,
    imageFile: "sony-wh-1000xm5-headphones.png",
  },
  {
    title: "Bose QuietComfort Headphones",
    description: "Comfortable wireless headphones with active noise cancellation for immersive audio.",
    category: "HeadPhones",
    price: 279,
    stock: 62,
    imageFile: "bose-quietcomfort-headphones.png",
  },
  {
    title: "Apple AirPods Pro",
    description: "True-wireless earbuds with active noise cancellation and spatial audio experience.",
    category: "HeadPhones",
    price: 199,
    stock: 110,
    imageFile: "apple-airpods-pro.png",
  },
  {
    title: "GP11 Shooter USB Gamepad",
    description: "USB shooter gamepad with responsive triggers for PC gaming and competitive play.",
    category: "Gaming",
    price: 660,
    stock: 38,
    imageFile: "gp11-shooter-usb-gamepad.png",
  },
  {
    title: "PlayStation 5 Console",
    description: "PlayStation 5 console with ultra-fast loading and 4K gaming for next-gen experience.",
    category: "Gaming",
    price: 499,
    stock: 20,
    imageFile: "playstation-5-console.png",
  },
  {
    title: "Xbox Wireless Controller",
    description: "Wireless Xbox controller with textured grip and Bluetooth support for gaming.",
    category: "Gaming",
    price: 59,
    stock: 95,
    imageFile: "xbox-wireless-controller.png",
  },
  {
    title: "Meta Quest VR Headset",
    description: "Standalone VR headset for immersive games and virtual experiences without wires.",
    category: "Gaming",
    price: 299,
    stock: 33,
    imageFile: "meta-quest-vr-headset.png",
  },
];

// Upload to Cloudinary
async function uploadToCloudinary(filepath, productTitle) {
  try {
    const result = await cloudinary.uploader.upload(filepath, {
      folder: "ecommerce-products",
    });

    return {
      public_id: result.public_id,
      url: result.secure_url,
    };
  } catch (error) {
    console.error(`Failed to upload ${productTitle}:`, error.message);
    throw error;
  }
}

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Verify images directory exists
    if (!fs.existsSync(IMAGES_DIR)) {
      console.error(`Images directory not found: ${IMAGES_DIR}`);
      console.error("Make sure ecommerce-products-seed-v2.zip is extracted");
      process.exit(1);
    }

    console.log(`\nSeeding ${seedProducts.length} products with bg-removed images...\n`);

    let inserted = 0;
    let skipped = 0;

    for (const product of seedProducts) {
      // Check if product already exists
      const existing = await Product.findOne({ title: product.title });
      if (existing) {
        console.log(`Skipping (exists): ${product.title}`);
        skipped++;
        continue;
      }

      try {
        console.log(`Processing: ${product.title}`);

        // Get local image path
        const imagePath = path.join(IMAGES_DIR, product.imageFile);

        if (!fs.existsSync(imagePath)) {
          console.error(`  ✗ Image not found: ${product.imageFile}`);
          continue;
        }

        // Upload to Cloudinary
        const cloudinaryImage = await uploadToCloudinary(imagePath, product.title);

        // Create product
        await Product.create({
          title: product.title,
          description: product.description,
          price: product.price,
          category: product.category,
          stock: product.stock,
          images: [cloudinaryImage],
        });

        console.log(`  ✓ Created: ${product.title}`);
        inserted++;
      } catch (err) {
        console.error(`  ✗ Failed: ${product.title} - ${err.message}`);
      }
    }

    console.log(`\n${"=".repeat(50)}`);
    console.log(`Seeding complete!`);
    console.log(`  Inserted: ${inserted}`);
    console.log(`  Skipped:  ${skipped}`);
    console.log(`  Total:    ${seedProducts.length}`);
    console.log(`${"=".repeat(50)}\n`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedDatabase();
