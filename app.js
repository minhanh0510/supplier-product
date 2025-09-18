require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');
const session = require('express-session');
const expressLayouts = require('express-ejs-layouts');

const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const { requireLogin } = require('./middleware/authMiddleware');

const Supplier = require('./models/Supplier'); // ✅ import model
const Product = require('./models/Product');   // ✅ import model

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret_key_123',
  resave: false,
  saveUninitialized: false
}));

// Gắn userId vào mọi view
app.use((req, res, next) => {
  res.locals.userId = req.session.userId;
  next();
});

// View engine + layouts
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout'); // mặc định dùng views/layout.ejs

// Routes
app.get('/', async (req, res) => {
  if (!req.session.userId) {
    // ❌ chưa login => chỉ hiện trang chủ
    return res.render('index', { title: 'Trang chủ', suppliers: [], products: [] });
  }

  try {
    const suppliers = await Supplier.find();
    const products = await Product.find().populate('supplierId'); // ✅ kèm tên supplier

    res.render('index', { 
      title: 'Trang chủ',
      suppliers,
      products
    });
  } catch (err) {
    console.error('❌ Lỗi khi load dữ liệu:', err);
    res.render('index', { title: 'Trang chủ', suppliers: [], products: [] });
  }
});

app.use('/auth', authRoutes);
app.use('/suppliers', requireLogin, supplierRoutes);
app.use('/products', requireLogin, productRoutes);

// MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.listen(PORT, () => console.log(`🚀 Server running: http://localhost:${PORT}`));
