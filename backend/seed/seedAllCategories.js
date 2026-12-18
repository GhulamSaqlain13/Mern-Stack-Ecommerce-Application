/**
 * Seed products for all categories with placeholder images
 *
 * Usage:
 *   cd backend
 *   node seed/seedAllCategories.js
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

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

// Seed data with all categories
const seedProducts = [
  // ============ WOMEN'S FASHION ============
  {
    title: "Elegant Summer Dress",
    description: "Beautiful floral summer dress perfect for casual outings and beach days.",
    category: "women",
    price: 89,
    stock: 45,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
  },
  {
    title: "Designer Handbag",
    description: "Premium leather handbag with elegant design for modern women.",
    category: "women",
    price: 199,
    stock: 30,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
  },
  {
    title: "Women's High Heels",
    description: "Stylish high heel shoes for parties and formal occasions.",
    category: "women",
    price: 129,
    stock: 50,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
  },
  {
    title: "Casual Blouse",
    description: "Comfortable cotton blouse for everyday wear with elegant design.",
    category: "women",
    price: 49,
    stock: 80,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500",
  },

  // ============ MEN'S FASHION ============
  {
    title: "Classic Leather Jacket",
    description: "Premium genuine leather jacket for a bold and stylish look.",
    category: "men",
    price: 299,
    stock: 25,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
  },
  {
    title: "Formal Business Suit",
    description: "Tailored business suit perfect for office and formal events.",
    category: "men",
    price: 450,
    stock: 20,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
  },
  {
    title: "Casual Sneakers",
    description: "Comfortable and stylish sneakers for everyday casual wear.",
    category: "men",
    price: 89,
    stock: 60,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    title: "Designer Watch",
    description: "Elegant men's watch with premium craftsmanship and timeless design.",
    category: "men",
    price: 349,
    stock: 35,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
  },

  // ============ ELECTRONICS ============
  {
    title: "Wireless Bluetooth Speaker",
    description: "Portable wireless speaker with powerful bass and 20-hour battery life.",
    category: "electronics",
    price: 79,
    stock: 100,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
  },
  {
    title: "4K Smart TV 55 inch",
    description: "Ultra HD Smart TV with HDR and built-in streaming apps.",
    category: "electronics",
    price: 599,
    stock: 25,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
  },
  {
    title: "Wireless Earbuds Pro",
    description: "True wireless earbuds with active noise cancellation and crystal clear audio.",
    category: "electronics",
    price: 149,
    stock: 75,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
  },
  {
    title: "Tablet 10.5 inch",
    description: "Powerful tablet with stunning display for work and entertainment.",
    category: "electronics",
    price: 399,
    stock: 40,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
  },

  // ============ HOME & LIFESTYLE ============
  {
    title: "Modern Table Lamp",
    description: "Elegant LED table lamp with adjustable brightness for home decor.",
    category: "home",
    price: 59,
    stock: 65,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
  },
  {
    title: "Cozy Throw Blanket",
    description: "Soft and warm throw blanket perfect for cozy evenings at home.",
    category: "home",
    price: 39,
    stock: 90,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    title: "Decorative Plant Pot Set",
    description: "Set of 3 ceramic plant pots for indoor plants and home decoration.",
    category: "home",
    price: 45,
    stock: 55,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
  {
    title: "Coffee Maker Machine",
    description: "Automatic coffee maker with programmable timer and keep-warm function.",
    category: "home",
    price: 129,
    stock: 40,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
  },

  // ============ HEALTH & BEAUTY ============
  {
    title: "Premium Skincare Set",
    description: "Complete skincare routine set with cleanser, toner, and moisturizer.",
    category: "beauty",
    price: 89,
    stock: 50,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
  },
  {
    title: "Luxury Perfume Collection",
    description: "Elegant fragrance with long-lasting scent for special occasions.",
    category: "beauty",
    price: 120,
    stock: 35,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
  },
  {
    title: "Hair Care Bundle",
    description: "Professional hair care set including shampoo, conditioner, and serum.",
    category: "beauty",
    price: 65,
    stock: 60,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500",
  },
  {
    title: "Makeup Brush Set",
    description: "Professional 12-piece makeup brush set with premium synthetic bristles.",
    category: "beauty",
    price: 49,
    stock: 70,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  },

  // ============ BABY'S & TOYS ============
  {
    title: "Soft Plush Teddy Bear",
    description: "Cuddly teddy bear made with soft, hypoallergenic materials.",
    category: "toys",
    price: 29,
    stock: 100,
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500",
  },
  {
    title: "Building Blocks Set",
    description: "Educational building blocks set with 200+ colorful pieces for kids.",
    category: "toys",
    price: 45,
    stock: 80,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500",
  },
  {
    title: "Baby Stroller",
    description: "Lightweight and foldable baby stroller with adjustable handle.",
    category: "toys",
    price: 199,
    stock: 30,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500",
  },
  {
    title: "RC Remote Control Car",
    description: "High-speed remote control car with rechargeable battery and LED lights.",
    category: "toys",
    price: 59,
    stock: 55,
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=500",
  },

  // ============ MEDICINE ============
  {
    title: "First Aid Kit",
    description: "Complete first aid kit with 100+ essential medical supplies.",
    category: "medicine",
    price: 35,
    stock: 75,
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=500",
  },
  {
    title: "Digital Thermometer",
    description: "Fast and accurate digital thermometer for home health monitoring.",
    category: "medicine",
    price: 15,
    stock: 120,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500",
  },
  {
    title: "Vitamin Supplement Pack",
    description: "Daily multivitamin supplements for overall health and wellness.",
    category: "medicine",
    price: 25,
    stock: 90,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=500",
  },
  {
    title: "Blood Pressure Monitor",
    description: "Automatic blood pressure monitor with large display and memory function.",
    category: "medicine",
    price: 49,
    stock: 45,
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500",
  },

  // ============ GROCERIES & PETS ============
  {
    title: "Premium Dog Food",
    description: "High-quality dry dog food with real meat and vegetables.",
    category: "groceries",
    price: 45,
    stock: 60,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=500",
  },
  {
    title: "Cat Scratching Post",
    description: "Durable sisal scratching post with plush platform for cats.",
    category: "groceries",
    price: 39,
    stock: 50,
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500",
  },
  {
    title: "Organic Coffee Beans",
    description: "Premium organic Arabica coffee beans with rich, smooth flavor.",
    category: "groceries",
    price: 19,
    stock: 100,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500",
  },
  {
    title: "Pet Carrier Bag",
    description: "Comfortable and ventilated pet carrier bag for travel.",
    category: "groceries",
    price: 55,
    stock: 40,
    image: "https://images.unsplash.com/photo-1601758123927-4f7acc7da589?w=500",
  },

  // ============ GAMING ============
  {
    title: "Gaming Headset RGB",
    description: "Surround sound gaming headset with RGB lighting and noise-canceling mic.",
    category: "gaming",
    price: 89,
    stock: 65,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500",
  },
  {
    title: "Mechanical Gaming Keyboard",
    description: "RGB mechanical keyboard with blue switches for gaming precision.",
    category: "gaming",
    price: 129,
    stock: 50,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
  },
  {
    title: "Gaming Mouse Pad XL",
    description: "Extended gaming mouse pad with smooth surface and anti-slip base.",
    category: "gaming",
    price: 25,
    stock: 100,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
  },
  {
    title: "Gaming Chair Pro",
    description: "Ergonomic gaming chair with lumbar support and adjustable armrests.",
    category: "gaming",
    price: 299,
    stock: 25,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=500",
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB\n");

    console.log(`Seeding ${seedProducts.length} products for all categories...\n`);

    let inserted = 0;
    let skipped = 0;

    for (const product of seedProducts) {
      // Check if product already exists
      const existing = await Product.findOne({ title: product.title });
      if (existing) {
        console.log(`⏭️  Skipping (exists): ${product.title}`);
        skipped++;
        continue;
      }

      try {
        // Create product with image URL
        await Product.create({
          title: product.title,
          description: product.description,
          price: product.price,
          category: product.category,
          stock: product.stock,
          images: [
            {
              public_id: `seed_${product.title.toLowerCase().replace(/\s+/g, "_")}`,
              url: product.image,
            },
          ],
        });

        console.log(`✅ Created: ${product.title} [${product.category}]`);
        inserted++;
      } catch (err) {
        console.error(`❌ Failed: ${product.title} - ${err.message}`);
      }
    }

    console.log(`\n${"=".repeat(50)}`);
    console.log(`Seeding complete!`);
    console.log(`  ✅ Inserted: ${inserted}`);
    console.log(`  ⏭️  Skipped:  ${skipped}`);
    console.log(`  📦 Total:    ${seedProducts.length}`);
    console.log(`${"=".repeat(50)}\n`);

    console.log("Categories seeded:");
    const categories = [...new Set(seedProducts.map((p) => p.category))];
    categories.forEach((cat) => {
      const count = seedProducts.filter((p) => p.category === cat).length;
      console.log(`  • ${cat}: ${count} products`);
    });

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedDatabase();
