const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { requireAuth } = require('../middlewares/userMiddleware');

// trang chủ
router.get('/', menuController.renderMenuPage);


// hiển thị thêm món ăn mới
router.get('/add', requireAuth, menuController.renderAddItemPage);

//thêm
router.post('/add', requireAuth, menuController.addItem);

//xóa
router.get('/delete/:id', requireAuth, menuController.deleteItem);

//sửa 
router.get('/edit/:id', requireAuth, menuController.renderEditPage);

//cập nhật
router.post('/edit/:id', requireAuth, menuController.updateItem);

module.exports = router;