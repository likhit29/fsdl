const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const products = require('../data/products');
const cartRoute = require('./cart');

// In-memory orders
const orders = [];

// POST /api/orders — Place an order
router.post('/', (req, res) => {
  const { customerName, address, phone } = req.body;

  if (!customerName || !address || !phone) {
    return res.status(400).json({
      success: false,
      message: 'customerName, address, and phone are required'
    });
  }

  const cart = cartRoute.getCart();

  if (!cart || cart.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Cart is empty. Add items before placing an order.'
    });
  }

  const orderItems = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      productId: item.productId,
      productName: product ? product.name : 'Unknown',
      price: product ? product.price : 0,
      quantity: item.quantity,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0
    };
  });

  const total = +orderItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2);

  const order = {
    id: uuidv4(),
    items: orderItems,
    total,
    customerName,
    address,
    phone,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  cartRoute.clearCart();

  res.status(201).json({
    success: true,
    message: 'Order placed successfully!',
    data: order
  });
});

// GET /api/orders — Get all orders
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    data: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  });
});

// GET /api/orders/:id — Get single order
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
