// middleware/authMiddleware.js
function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/auth/login'); // nếu chưa đăng nhập thì quay về login
  }
  next();
}

module.exports = { requireLogin };
