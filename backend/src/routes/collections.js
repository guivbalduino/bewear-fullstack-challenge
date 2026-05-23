const express = require('express');
const router = express.Router();
const collections = require('../data/collections');

// GET /api/collections
router.get('/', (req, res) => {
  res.json(collections);
});

module.exports = router;
