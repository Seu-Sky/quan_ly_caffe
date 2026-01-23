require('dotenv').config();
const express = require('express');
const app = express();
const menuRoutes = require('./routes/menuRoutes');
const sequelize = require('./config/database'); // Gọi file cấu hình

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.use('/', menuRoutes);

// --- KẾT NỐI SQL SERVER ---
// force: false nghĩa là nếu bảng có rồi thì không xóa đi tạo lại
sequelize.sync({ force: false }) 
    .then(() => {
        console.log('Đã kết nối SQL Server thành công!');
        app.listen(3000, () => {
            console.log(' Server chạy tại http://localhost:3000');
        });
    })
    .catch(err => {
        console.log('Lỗi kết nối SQL Server:', err.message);
        console.log('Gợi ý: Bạn đã bật TCP/IP trong SQL Configuration chưa?');
    });