const express = require('express');
const router = express.Router();
const orders = require('../data/orders');

// GET /api/orders
router.get('/', (req, res) => {
  const sorted = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(sorted);
});

// POST /api/orders
router.post('/', (req, res) => {
  const { items, subtotal, total, currency, shippingInfo } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Order must contain at least one item' });
  }

  const order = {
    id: `BW-${Math.floor(100000 + Math.random() * 900000)}`,
    items,
    subtotal,
    total,
    currency: currency || 'BRL',
    shippingInfo: shippingInfo || {},
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  };

  orders.push(order);
  res.status(201).json(order);
});

module.exports = router;
