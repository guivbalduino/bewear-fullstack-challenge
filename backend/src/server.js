const express = require('express');
const cors = require('cors');

const productsRouter = require('./routes/products');
const collectionsRouter = require('./routes/collections');
const cartRouter = require('./routes/cart');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration
// Allow all origins for dev simplicity, but can restrict to Vite dev server port
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/collections', collectionsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// Default 404 page / API handler
app.use((req, res) => {
  res.status(404).json({ message: 'API Route Not Found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'An unexpected server error occurred',
    error: process.env.NODE_ENV === 'production' ? {} : err.stack 
  });
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`  BEWEAR REST API Server running on port ${PORT}`);
  console.log(`  Health Check: http://localhost:${PORT}/health`);
  console.log(`===============================================`);
});
