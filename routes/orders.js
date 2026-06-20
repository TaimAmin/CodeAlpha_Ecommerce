const express = require('express');
const db = require('../db');
const { requireLogin } = require('../middleware/auth');

const router = express.Router();
router.use(requireLogin);

// ===== Order place karo (cart se order banta hai) =====
router.post('/', (req, res) => {
  const cartItems = db.prepare(`
    SELECT cart.product_id, cart.quantity, products.price
    FROM cart JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `).all(req.session.userId);

  if (cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart khali hai' });
  }

  let total = 0;
  cartItems.forEach(item => { total += item.price * item.quantity; });

  const orderResult = db.prepare('INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)')
    .run(req.session.userId, total, 'placed');
  const orderId = orderResult.lastInsertRowid;

  const itemInsert = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
  cartItems.forEach(item => {
    itemInsert.run(orderId, item.product_id, item.quantity, item.price);
    db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?').run(item.quantity, item.product_id);
  });

  db.prepare('DELETE FROM cart WHERE user_id = ?').run(req.session.userId);

  res.json({ message: 'Order place ho gaya!', orderId });
});

// ===== Apne saare past orders dekho =====
router.get('/', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.session.userId);

  const ordersWithItems = orders.map(order => {
    const items = db.prepare(`
      SELECT order_items.quantity, order_items.price, products.name
      FROM order_items JOIN products ON order_items.product_id = products.id
      WHERE order_items.order_id = ?
    `).all(order.id);
    return { ...order, items };
  });

  res.json({ orders: ordersWithItems });
});

module.exports = router;