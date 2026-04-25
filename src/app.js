require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');
const expressLayouts = require('express-ejs-layouts'); 
const jwt = require('jsonwebtoken'); 
const menuRoutes = require('./routes/menuRoutes');
const authRoutes = require('./routes/authRoutes');
const app = express();

// kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log(' Kết nối MongoDB thành công.'))
    .catch(err => console.error(' Lỗi kết nối MongoDB:', err));

//Cấu hình view engine và layout
app.use(expressLayouts); 
app.set('layout', 'layouts/main'); 
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middlewares xử lý dữ liệu cơ bản 
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.static(path.join(__dirname, 'public')));

// middleware duy nhất để kiểm tra và giải mã user từ cookie, bắt kiểm tra và phải đăng nhập trước khi thêm món 
app.use((req, res, next) => {
    const token = req.cookies.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            res.locals.user = decoded; 
        } catch (err) {
            console.log("Token lỗi hoặc hết hạn");
            res.locals.user = null;
            res.clearCookie('token'); 
        }
    } else {
        res.locals.user = null;
    }
    next();
});

// Khai báo routes
app.use('/auth', authRoutes);
app.use('/menu', menuRoutes);

// trang chủ
app.get('/', (req, res) => res.redirect('/menu'));

// Xử lý lỗi 404 
app.use((req, res) => {
     res.status(404).send('<h1>404 - Không tìm thấy trang</h1><p>Đường dẫn này không tồn tại trên hệ thống.</p><a href="/">Quay lại trang chủ</a>');
});

module.exports = app;