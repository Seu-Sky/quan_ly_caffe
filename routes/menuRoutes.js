const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Trang chủ
router.get('/', menuController.index);

// Thêm món
router.post('/add', menuController.create);

// Xóa món (Dùng GET cho đơn giản, đúng chuẩn RESTful nên dùng DELETE)
router.get('/delete/:id', menuController.delete);

router.get('/edit/:id', menuController.edit);     // Vào trang sửa
router.post('/update/:id', menuController.update); // Bấm nút lưu sửa

module.exports = router;