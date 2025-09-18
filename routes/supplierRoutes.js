const express = require('express');
const router = express.Router();
const controller = require('../controllers/supplierController');

router.get('/', (req, res) => controller.index(req, res, { title: 'Nhà cung cấp' }));
router.get('/new', (req, res) => controller.newForm(req, res, { title: 'Thêm nhà cung cấp' }));
router.post('/', controller.create);
router.get('/:id/edit', (req, res) => controller.editForm(req, res, { title: 'Sửa nhà cung cấp' }));
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
