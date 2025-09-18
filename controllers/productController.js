// API: Tạo sản phẩm mới, trả về JSON
exports.createApi = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// Hiển thị danh sách sản phẩm
exports.index = async (req, res) => {
  try {
  const products = await Product.find().populate('supplierId');
  for (const p of products) {
    if (p.supplierId && typeof p.supplierId === 'object' && p.supplierId.name) {
      p.supplier = p.supplierId;
    } else if (p.supplierId) {
      // Nếu populate không ra object, truy vấn lại supplier
      const found = await Supplier.findById(p.supplierId);
      p.supplier = found || null;
    } else {
      p.supplier = null;
    }
  }
  res.render('products/index', { products });
  } catch (err) {
    res.status(500).send('Error loading products: ' + err.message);
  }
};

// Hiển thị form tạo sản phẩm mới
exports.newForm = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('products/new', { suppliers });
  } catch (err) {
    res.status(500).send('Error loading form: ' + err.message);
  }
};

// Xử lý tạo sản phẩm mới
exports.create = async (req, res) => {
  try {
    await Product.create(req.body);
    res.redirect('/products');
  } catch (err) {
    res.status(400).send('Error creating product: ' + err.message);
  }
};

// Hiển thị form sửa sản phẩm
exports.editForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find();
    res.render('products/edit', { product, suppliers });
  } catch (err) {
    res.status(500).send('Error loading edit form: ' + err.message);
  }
};

// Xử lý cập nhật sản phẩm
exports.update = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/products');
  } catch (err) {
    res.status(400).send('Error updating product: ' + err.message);
  }
};

// Xử lý xóa sản phẩm
exports.delete = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
  } catch (err) {
    res.status(400).send('Error deleting product: ' + err.message);
  }
};

exports.search = async (req, res) => {
  const q = req.query.q || '';
  const products = await Product.find({ name: { $regex: q, $options: 'i' } }).populate('supplierId');
  res.render('index', { products });
};
