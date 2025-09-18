const User = require('../models/User');

exports.registerForm = (req, res) => res.render('register');
exports.loginForm = (req, res) => res.render('login');
exports.forgotForm = (req, res) => res.render('forgot');

exports.register = async (req, res) => {
  try {
    await User.create(req.body);
    res.redirect('/login');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).send('Sai username hoặc password');
    }
    req.session.user = user; // Lưu session
    res.redirect('/');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};
