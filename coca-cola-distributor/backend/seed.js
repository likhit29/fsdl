const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const admin = await User.create({ name: 'Admin Master', email: 'admin@cocacola-dist.com', password: 'password123', role: 'admin', status: 'Approved' });
    await User.create({ name: 'ABC Supermarket', email: 'abc@store.com', password: 'password123', role: 'retailer', status: 'Approved' });

    const adminUser = admin._id;

    const products = [
      { name: 'Coca-Cola Original Taste', description: 'The original and iconic taste of Coca-Cola.', price: 1.50, stock: 500, category: 'Soda', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
      { name: 'Diet Coke', description: 'No sugar, no calories.', price: 1.50, stock: 400, category: 'Soda', image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?auto=format&fit=crop&q=80&w=200' },
      { name: 'Coca-Cola Zero Sugar', description: 'Real Coca-Cola taste, zero sugar.', price: 1.50, stock: 350, category: 'Soda', image: 'https://images.unsplash.com/photo-1629813587883-9b63a94371fa?auto=format&fit=crop&q=80&w=200' },
      { name: 'Sprite', description: 'Crisp, refreshing, clean-tasting lemon and lime-flavoured soft drink.', price: 1.40, stock: 600, category: 'Soda', image: 'https://images.unsplash.com/photo-1625772299848-391b6a51d3d0?auto=format&fit=crop&q=80&w=200' },
      { name: 'Fanta Orange', description: 'Bright, bubbly and popular orange flavoured soft drink.', price: 1.40, stock: 450, category: 'Soda', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&q=80&w=200' },
      { name: 'Dasani Water', description: 'Purified water enhanced with minerals.', price: 1.00, stock: 1000, category: 'Water', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=200' }
    ];

    await Product.insertMany(products);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
