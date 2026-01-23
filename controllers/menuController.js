// File: controllers/menuController.js
const Menu = require('../models/Menu');
const multer = require('multer');
const path = require('path');

// --- CẤU HÌNH UPLOAD ẢNH (MULTER) ---
const storage = multer.diskStorage({
    destination: './public/uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Cập nhật dòng này theo ý bạn:
        const filetypes = /jpeg|jpg|png|gif|webp|svg|bmp|jfif/; 
        
        // Kiểm tra đuôi file
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        // Kiểm tra loại file (MIME type)
        const mimetype = filetypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb('Error: Chỉ chấp nhận file ảnh (jpg, png, gif, webp, svg, jfif...)!');
        }
    }
}).single('hinhAnh');

// --- 2. CÁC HÀM XỬ LÝ (ĐÃ SỬA SANG SQL SERVER) ---

// A. Lấy danh sách & Hiển thị
exports.index = async (req, res) => {
    try {
        // MongoDB dùng .find() -> SQL dùng .findAll()
        const menus = await Menu.findAll({
            order: [['createdAt', 'DESC']] // Sắp xếp mới nhất lên đầu
        }); 
        res.render('index', { menus: menus });
    } catch (err) {
        res.status(500).send('Lỗi tải dữ liệu: ' + err.message);
    }
};

// B. Thêm món mới
exports.create = (req, res) => {
    upload(req, res, async (err) => {
        if (err) return res.send('Lỗi upload: ' + err);

        try {
            // MongoDB dùng .save() -> SQL dùng .create()
            await Menu.create({
                tenMon: req.body.tenMon,
                giaTien: req.body.giaTien,
                phanLoai: req.body.phanLoai,
                hinhAnh: req.file ? req.file.filename : 'no-image.jpg'
            });
            res.redirect('/');
        } catch (error) {
            res.send('Lỗi thêm món: ' + error.message);
        }
    });
};

// C. Xóa món
exports.delete = async (req, res) => {
    try {
        // MongoDB dùng .findByIdAndDelete -> SQL dùng .destroy
        await Menu.destroy({
            where: { id: req.params.id }
        });
        res.redirect('/');
    } catch (err) {
        res.send('Lỗi xóa: ' + err.message);
    }
};

// D. Hiển thị trang sửa
exports.edit = async (req, res) => {
    try {
        // Tìm món ăn theo ID
        const menu = await Menu.findByPk(req.params.id);
        if (!menu) {
            return res.send('Không tìm thấy món ăn!');
        }
        res.render('edit', { menu: menu });
    } catch (err) {
        res.status(500).send('Lỗi: ' + err.message);
    }
};

// E. Thực hiện cập nhật
exports.update = (req, res) => {
    upload(req, res, async (err) => {
        if (err) return res.send('Lỗi upload: ' + err);

        try {
            // Lấy món ăn cũ ra
            const menu = await Menu.findByPk(req.params.id);
            
            // Cập nhật thông tin mới
            menu.tenMon = req.body.tenMon;
            menu.giaTien = req.body.giaTien;
            menu.phanLoai = req.body.phanLoai;

            // Kiểm tra: Nếu có chọn ảnh mới thì thay, không thì giữ ảnh cũ
            if (req.file) {
                menu.hinhAnh = req.file.filename;
            }

            // Lưu vào SQL Server
            await menu.save();

            res.redirect('/');
        } catch (error) {
            res.send('Lỗi cập nhật: ' + error.message);
        }
    });
};