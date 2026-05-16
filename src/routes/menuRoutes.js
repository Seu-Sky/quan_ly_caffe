const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { requireAuth } = require('../middlewares/userMiddleware');

router.get('/', menuController.renderMenuPage);

// thêm
router.get('/add', requireAuth, menuController.renderAddItemPage);
router.post('/add', requireAuth, menuController.addItem);

//xóa
router.get('/delete/:id', requireAuth, menuController.deleteItem);

//sửa và thêm
router.get('/edit/:id', requireAuth, menuController.renderEditPage);
router.post('/edit/:id', requireAuth, menuController.updateItem);

module.exports = router;