const express = require('express');
const router = express.Router();
const products = require('../data/products');

// GET /api/products — Get all products (with optional search & category filter)
router.get('/', (req, res) => {
  let result = [...products];
  const { search, category, sort } = req.query;

  if (category && category !== 'all') {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (sort === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  res.json({ success: true, count: result.length, data: result });
});

// GET /api/products/category/:cat — Get products by category
router.get('/category/:category', (req, res) => {
  const { category } = req.params;
  const result = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  res.json({ success: true, count: result.length, data: result });
});

// GET /api/products/:id — Get a single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

module.exports = router;
