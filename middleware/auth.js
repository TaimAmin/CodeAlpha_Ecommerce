function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Pehle login karo' });
  }
  next(); // login hai, aage jaane do
}

module.exports = { requireLogin };