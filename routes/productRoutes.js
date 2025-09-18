const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.get('/', controller.index);
router.get('/new', controller.newForm);
router.post('/', controller.create);
router.get('/:id/edit', controller.editForm);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);


router.post('/api', controller.createApi);

// (tuỳ chọn) Thêm route để xem danh sách dưới dạng JSON
router.get('/api/list', async (req, res) => {
  const Product = require('../models/Product');
  const products = await Product.find().populate('supplierId');
  res.json(products);
});

module.exports = router;
