require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    name: 'iPhone 15 Pro',
    price: 129999,
    category: 'Electronics',
    description: 'Experience the power of A17 Pro chip with titanium design. Features advanced camera system with 48MP main camera, ProMotion display with 120Hz refresh rate, and all-day battery life. Available in Natural Titanium, Blue Titanium, White Titanium, and Black Titanium.',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
    stock: 50
  },
  {
    name: 'MacBook Pro 16"',
    price: 249999,
    category: 'Computers',
    description: 'Supercharged by M3 Pro or M3 Max chip. Up to 22 hours of battery life. Stunning Liquid Retina XDR display with 1600 nits peak brightness. Perfect for developers, designers, and creative professionals. Includes 16GB RAM and 512GB SSD.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    stock: 30
  },
  {
    name: 'Sony WH-1000XM5',
    price: 29999,
    category: 'Accessories',
    description: 'Industry-leading noise cancellation with Auto NC Optimizer. Premium sound quality with LDAC and DSEE Extreme. Up to 30 hours battery life with quick charging. Comfortable design with soft fit leather for all-day wear. Multipoint connection for seamless device switching.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80',
    stock: 100
  },
  {
    name: 'Apple Watch Series 9',
    price: 41999,
    category: 'Wearables',
    description: 'Advanced health and fitness tracking with ECG, blood oxygen, and sleep monitoring. Always-On Retina display with up to 2000 nits brightness. S9 SiP for faster performance. Water resistant up to 50 meters. Seamlessly integrates with iPhone for calls, messages, and notifications.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
    stock: 75
  },
  {
    name: 'iPad Air 11"',
    price: 59999,
    category: 'Electronics',
    description: 'Powered by M2 chip for incredible performance. Stunning 11-inch Liquid Retina display with True Tone and P3 wide color. Compatible with Apple Pencil Pro and Magic Keyboard. Perfect for creativity, productivity, and entertainment. All-day battery life with up to 10 hours of use.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
    stock: 40
  },
  {
    name: 'Logitech MX Master 3S',
    price: 8999,
    category: 'Accessories',
    description: 'Premium wireless mouse with ultra-precise 8K DPI sensor. Quiet clicks with 90% noise reduction. Ergonomic design for all-day comfort. MagSpeed electromagnetic scrolling. Works on any surface including glass. Multi-device connectivity with easy-switch between 3 devices.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
    stock: 150
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Insert products
    await Product.insertMany(products);
    console.log('Products seeded successfully');

    // Create a demo user
    await User.create({
      email: 'demo@example.com',
      password: 'password123',
      name: 'Demo User'
    });
    console.log('Demo user created (email: demo@example.com, password: password123)');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
