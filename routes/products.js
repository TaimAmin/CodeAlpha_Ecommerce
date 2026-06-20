const express = require('express');
const db = require('../db');

const router = express.Router();

// ===== Saare products laao (listing page ke liye) =====
router.get('/', (req, res) => {
  const products = db.prepare('SELECT * FROM products').all();
  res.json({ products });
});

// ===== Ek product ki detail laao (product details page ke liye) =====
router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product nahi mila' });
  }

  res.json({ product });
});

module.exports = router;