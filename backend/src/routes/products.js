const express = require('express');
const router = express.Router();
const products = require('../data/products');

// GET /api/products
router.get('/', (req, res) => {
  let filteredProducts = [...products];
  const { category, sort, search } = req.query;

  // Filter by category
  if (category) {
    const categories = category.toLowerCase().split(',');
    filteredProducts = filteredProducts.filter(p => 
      categories.includes(p.category.toLowerCase())
    );
  }

  // Filter by search query
  if (search) {
    const query = search.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.subtitle.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }

  // Apply limit
  const limit = parseInt(req.query.limit, 10);
  if (!isNaN(limit) && limit > 0) {
    filteredProducts = filteredProducts.slice(0, limit);
  }

  // Sort products
  if (sort) {
    if (sort === 'price_asc' || sort === 'Price: Low to High') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc' || sort === 'Price: High to Low') {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sort === 'newest' || sort === 'Newest Arrivals') {
      // Mock newest arrivals by keeping Vanguard / Nike Therma FIT at top
      filteredProducts.sort((a, b) => {
        if (a.badge === 'New Release' && b.badge !== 'New Release') return -1;
        if (a.badge !== 'New Release' && b.badge === 'New Release') return 1;
        return 0;
      });
    }
  }

  res.json(filteredProducts);
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  const related = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4)
    .map(p => p.id);
  res.json({
    ...product,
    gallery: product.images || [],
    related
  });
});

module.exports = router;
