const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(' Kết nối MongoDB thành công.');
    } catch (err) {
        console.error(' Lỗi kết nối MongoDB:', err);
    }
}

module.exports = connectDB;
