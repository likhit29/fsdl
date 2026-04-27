const express = require('express');
const router = express.Router();
const products = require('../data/products');

// In-memory cart
let cart = [];

// GET /api/cart — Get cart contents
router.get('/', (req, res) => {
  const cartWithProducts = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      ...item,
      product,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0
    };
  }).filter(item => item.product);

  const total = +cartWithProducts.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2);
  const itemCount = cartWithProducts.reduce((sum, item) => sum + item.quantity, 0);

  res.json({
    success: true,
    data: {
      items: cartWithProducts,
      total,
      itemCount
    }
  });
});

// POST /api/cart — Add item to cart
router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ success: false, message: 'productId is required' });
  }

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const existingItem = cart.find(item => item.productId === parseInt(productId));
  if (existingItem) {
    existingItem.quantity += parseInt(quantity);
  } else {
    cart.push({ productId: parseInt(productId), quantity: parseInt(quantity) });
  }

  res.status(201).json({
    success: true,
    message: `${product.name} added to cart`,
    data: cart
  });
});

// PUT /api/cart/:productId — Update item quantity
router.put('/:productId', (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ success: false, message: 'Valid quantity is required' });
  }

  const item = cart.find(i => i.productId === parseInt(productId));
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not in cart' });
  }

  item.quantity = parseInt(quantity);
  res.json({ success: true, message: 'Cart updated', data: cart });
});

// DELETE /api/cart/:productId — Remove item from cart
router.delete('/:productId', (req, res) => {
  const { productId } = req.params;
  const index = cart.findIndex(i => i.productId === parseInt(productId));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Item not in cart' });
  }

  cart.splice(index, 1);
  res.json({ success: true, message: 'Item removed from cart' });
});

// DELETE /api/cart — Clear entire cart
router.delete('/', (req, res) => {
  cart = [];
  res.json({ success: true, message: 'Cart cleared' });
});

// Export cart reference for orders
module.exports = router;
module.exports.getCart = () => cart;
module.exports.clearCart = () => { cart = []; };
