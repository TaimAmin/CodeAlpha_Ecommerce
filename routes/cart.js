const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');

const router = express.Router();

// Cart ke saare routes pe login zaroori hai, is liye requireLogin sab par lagaya hai
router.use(requireLogin);

// ===== Cart dekho (product details ke sath) =====
router.get('/', (req, res) => {
  const items = db.prepare(`
    SELECT cart.id, cart.quantity, products.id as product_id, products.name, products.price, products.image_url
    FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `).all(req.session.userId);

  res.json({ items });
});

// ===== Cart mein product add karo =====
router.post('/', (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity || quantity < 1) {
    return res.status(400).json({ error: 'Product aur quantity zaroori hai' });
  }

  // Check karo product cart mein already hai ya nahi
  const existing = db.prepare('SELECT * FROM cart WHERE user_id = ? AND product_id = ?')
    .get(req.session.userId, productId);

  if (existing) {
    // Agar already hai to quantity badha do
    db.prepare('UPDATE cart SET quantity = quantity + ? WHERE id = ?')
      .run(quantity, existing.id);
  } else {
    // Nahi hai to naya add karo
    db.prepare('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)')
      .run(req.session.userId, productId, quantity);
  }

  res.json({ message: 'Cart mein add ho gaya' });
});

// ===== Cart item ki quantity update karo =====
router.put('/:id', (req, res) => {
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Quantity sahi nahi hai' });
  }

  db.prepare('UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?')
    .run(quantity, req.params.id, req.session.userId);

  res.json({ message: 'Quantity update ho gayi' });
});

// ===== Cart se item remove karo =====
router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM cart WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.session.userId);

  res.json({ message: 'Item remove ho gaya' });
});

module.exports = router;