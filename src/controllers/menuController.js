const menuService = require('../services/menuService');
const { menuValidate } = require('../helpers/joiSchema');

// danh sách món ăn 
const renderMenuPage = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 8; 
        
        const items = await menuService.getItemsWithPagination(page, limit);
        const totalItems = await menuService.countItems();
        const totalPages = Math.ceil(totalItems / limit);

        res.render('pages/menu-list', { 
            items, 
            title: 'Trang chủ',
            currentPage: page,
            totalPages: totalPages
        });
    } catch (error) {
        res.status(500).send('Lỗi Server: ' + error.message);
    }
};

// Xử lý thêm món ăn mới
const addItem = async (req, res) => {
    const { error } = menuValidate(req.body);
    if (error) {
        return res.status(400).send(error.details[0].message);
    }

    try {
        await menuService.createItem(req.body);
        res.redirect('/menu');
    } catch (err) {
        res.status(500).send('Lỗi khi lưu món ăn vào cơ sở dữ liệu');
    }
};

// xử lý xóa món ăn
const deleteItem = async (req, res) => {
    try {
        await menuService.deleteItem(req.params.id);
        res.redirect('/menu?deleted=true');
    } catch (err) {
        res.status(500).send('Lỗi khi xóa món: ' + err.message);
    }
};

// sửa
const renderEditPage = async (req, res) => {
    try {
        const item = await menuService.getItemById(req.params.id);
        if (!item) return res.status(404).send('Không tìm thấy món ăn');
        
        res.render('pages/edit-item', { item, title: 'Chỉnh sửa món' });
    } catch (err) {
        res.status(500).send('Lỗi server khi lấy dữ liệu món');
    }
};

// xử lý cập nhật món ăn
const updateItem = async (req, res) => {
    try {
        await menuService.updateItem(req.params.id, req.body);
        
        res.redirect('/menu');
    } catch (err) {
        console.error("Lỗi cập nhật:", err);
        res.status(500).send('Lỗi khi cập nhật món ăn: ' + err.message);
    }
};

// hiển thị form thêm món ăn mới
const renderAddItemPage = (req, res) => {
    res.render('pages/add-item', { title: 'Thêm món mới' });
};

// trang chủ tạm thời chưa có dữ liệu
const renderMenuHome = (req, res) => {
    res.render('pages/menu-list', { title: 'Trang chủ' });
};

module.exports = { 
    renderMenuPage, 
    addItem,
    deleteItem,
    updateItem,
    renderEditPage,
    renderAddItemPage,
    renderMenuHome
};