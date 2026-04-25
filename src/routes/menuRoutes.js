const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const auth = require('../middlewares/authMiddleware');

// hiển thị danh sách món ăn
router.get('/', menuController.renderMenuPage);

// hiển thị thêm món ăn mới
router.get('/add', auth, (req, res) => {
    res.render('pages/add-item', { title: 'Thêm món mới' });
});

//thêm
router.post('/add', auth, menuController.addItem);

//xóa
router.get('/delete/:id', auth, menuController.deleteItem);

//sửa 
router.get('/edit/:id', auth, menuController.renderEditPage);

//cập nhật
router.post('/edit/:id', auth, menuController.updateItem);

module.exports = router;