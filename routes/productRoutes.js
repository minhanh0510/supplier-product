

const Supplier = require('../models/Supplier');
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const productController = require('../controllers/productController');




// Danh sách sản phẩm
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('supplierId');
    const suppliers = await Supplier.find();
    res.render('products/index', {
      title: 'Danh sách sản phẩm',
      products,
      suppliers
    });
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});


// Xử lý tạo sản phẩm mới
router.post('/', productController.create);




// Hiển thị form tạo sản phẩm mới
router.get('/new', productController.newForm);

// Hiển thị form sửa sản phẩm
router.get('/:id/edit', productController.editForm);

// Cập nhật sản phẩm
router.put('/:id', productController.update);

// Xóa sản phẩm
router.delete('/:id', productController.delete);

// 🔍 Search sản phẩm
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q || '';
    const products = await Product.find({ name: new RegExp(q, 'i') }).populate('supplierId');
    for (const p of products) {
      if (p.supplierId && typeof p.supplierId === 'object' && p.supplierId.name) {
        p.supplier = p.supplierId;
      } else if (p.supplierId) {
        const found = await Supplier.findById(p.supplierId);
        p.supplier = found || null;
      } else {
        p.supplier = null;
      }
    }
    res.render('searchResults', { title: 'Kết quả tìm kiếm', products, q });
  } catch (err) {
    res.status(500).send('Lỗi tìm kiếm: ' + err.message);
  }
});

module.exports = router;
