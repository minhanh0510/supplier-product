const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Form đăng ký
router.get('/register', (req, res) => {
  res.render('register', { title: 'Đăng ký' });
});

// Xử lý đăng ký
router.post('/register', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.redirect('/auth/login');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// Form đăng nhập
router.get('/login', (req, res) => {
  res.render('login', { title: 'Đăng nhập' });
});

// Xử lý đăng nhập
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) return res.status(400).send('Sai username!');
    const isMatch = await user.comparePassword(req.body.password);
    if (!isMatch) return res.status(400).send('Sai mật khẩu!');

    req.session.userId = user._id;
    res.redirect('/');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Form quên mật khẩu
router.get('/forgot', (req, res) => {
  res.render('forgot', { title: 'Quên mật khẩu' });
});

// Xử lý quên mật khẩu
router.post('/forgot', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).send('Email không tồn tại');
  res.send(`Link reset password đã được gửi đến email: ${email}`);
});

// Đăng xuất
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send('Logout failed');
    res.clearCookie('sid');
    res.redirect('/auth/login');
  });
});

module.exports = router;
