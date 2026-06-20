const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json()); // JSON data parse karne ke liye
app.use(express.static(path.join(__dirname, 'public'))); // HTML/CSS/JS serve karne ke liye

app.use(session({
  secret: 'my-secret-key-12345', // production mein ye .env se aana chahiye
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 din
}));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});