const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const parseCsvToDb = require('./utils/csvParser');
const { protect, admin } = require('./middleware/authMiddleware');

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Initial Parse & Setup File Watcher
parseCsvToDb();
fs.watchFile(path.join(__dirname, '../product.csv'), { interval: 1000 }, (curr, prev) => {
  console.log('[Watcher] product.csv changed! Re-syncing Catalog...');
  parseCsvToDb();
});

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// =======================
// AUTH ROUTES
// =======================
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    if (user.role === 'retailer' && user.status !== 'Approved') {
      return res.status(401).json({ message: 'Your account is pending approval by the admin.' });
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({ name, email, password, role: 'retailer', status: 'Pending' });

  if (user) {
    res.status(201).json({ message: 'Registration successful. Awaiting admin approval.', user: { _id: user._id, name: user.name } });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
});

// =======================
// PRODUCT ROUTES
// =======================
app.get('/api/products', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// Admin only: create product
app.post('/api/products', protect, admin, async (req, res) => {
  const product = new Product(req.body);
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// =======================
// ORDER ROUTES
// =======================
app.post('/api/orders', protect, async (req, res) => {
  const { items, total } = req.body;

  if (items && items.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  const order = new Order({
    retailer: req.user._id,
    retailerName: req.user.name,
    items,
    total,
    status: 'Pending'
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// Get orders based on role
app.get('/api/orders', protect, async (req, res) => {
  if (req.user.role === 'admin') {
    const orders = await Order.find({}).populate('retailer', 'id name email');
    res.json(orders);
  } else {
    const orders = await Order.find({ retailer: req.user._id });
    res.json(orders);
  }
});

app.put('/api/orders/:id/status', protect, admin, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (order) {
    order.status = req.body.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// =======================
// RETAILER LIST ROUTES (ADMIN)
// =======================
app.get('/api/retailers', protect, admin, async (req, res) => {
  const retailers = await User.find({ role: 'retailer' });
  res.json(retailers);
});

app.put('/api/retailers/:id/approve', protect, admin, async (req, res) => {
  const retailer = await User.findById(req.params.id);
  if (retailer) {
    retailer.status = 'Approved';
    await retailer.save();
    res.json({ message: 'Retailer Approved' });
  } else {
    res.status(404).json({ message: 'Retailer not found' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server running on http://localhost:${PORT}`));
