require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const path = require('path');
const cookieParser = require('cookie-parser');
const expressLayouts = require('express-ejs-layouts'); 
const session = require('express-session'); 

const route = require('./routes');
const connectDB = require('./models/database');
const { checkUser } = require('./middlewares/userMiddleware');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

const app = express();

// Kết nối MongoDB
connectDB();

// Cấu hình view engine và layout
app.use(expressLayouts); 
app.set('layout', 'layouts/main'); 
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middlewares xử lý dữ liệu cơ bản 
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Parse cookies
app.use(cookieParser(process.env.COOKIE_SECRET));

// Phục vụ file tĩnh (CSS, JS, Images) - Đặt ở đây để không bị kiểm tra session/user không cần thiết
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Session
app.use(session({
    secret: process.env.SESSION_SECRET || 'my_super_secret_session_key',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 2 * 60 * 60 * 1000 } // 2 giờ
}));

// Check user for all routes
app.use(checkUser);


// Khai báo routes
route(app);

// Middleware xử lý lỗi 404
app.use(notFound);

// Middleware xử lý lỗi chung (500, 502, v.v...)
app.use(errorHandler);

module.exports = app;