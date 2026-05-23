const express = require('express');
const router = express.Router();
const cart = require('../data/cart');

// GET /api/cart
router.get('/', (req, res) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  // Shipping is free, estimated tax is 0 or --
  const shipping = 0;
  const total = subtotal + shipping;

  res.json({
    items: cart,
    subtotal,
    shipping,
    total,
    currency: cart[0]?.currency || 'BRL'
  });
});

// POST /api/cart
router.post('/', (req, res) => {
  const { productId, name, subtitle, color, size, price, currency, quantity, image } = req.body;

  if (!productId || price === undefined || !quantity) {
    return res.status(400).json({ message: 'Missing required cart item fields' });
  }

  const numPrice = Number(price);
  const numQty = Number(quantity);

  if (isNaN(numPrice) || numPrice <= 0) {
    return res.status(400).json({ message: 'Invalid price' });
  }

  if (isNaN(numQty) || numQty <= 0) {
    return res.status(400).json({ message: 'Quantity must be a positive number' });
  }

  // Check if item already exists with same product, color, and size
  const existingItemIndex = cart.findIndex(item => 
    item.productId === productId && 
    item.color === color && 
    item.size === size
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += numQty;
    res.json(cart[existingItemIndex]);
  } else {
    const newItem = {
      id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      productId,
      name: name || 'Product Name',
      subtitle: subtitle || '',
      color: color || '',
      size: size || '',
      price: numPrice,
      currency: currency || 'BRL',
      quantity: numQty,
      image: image || ''
    };
    cart.push(newItem);
    res.status(201).json(newItem);
  }
});

// PUT /api/cart/:id
router.put('/:id', (req, res) => {
  const { quantity } = req.body;
  const itemIndex = cart.findIndex(item => item.id === req.params.id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Cart item not found' });
  }

  if (quantity === undefined || isNaN(quantity)) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  const targetQty = Number(quantity);
  if (targetQty <= 0) {
    cart.splice(itemIndex, 1);
    res.json({ message: 'Item removed from cart' });
  } else {
    cart[itemIndex].quantity = targetQty;
    res.json(cart[itemIndex]);
  }
});

// DELETE /api/cart/:id
router.delete('/:id', (req, res) => {
  const itemIndex = cart.findIndex(item => item.id === req.params.id);

  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Cart item not found' });
  }

  cart.splice(itemIndex, 1);
  res.json({ message: 'Item removed from cart' });
});

// POST /api/cart/clear
router.post('/clear', (req, res) => {
  // We mutate the array in-place to empty it
  cart.length = 0;
  res.json({ message: 'Cart cleared successfully', items: [] });
});

module.exports = router;
