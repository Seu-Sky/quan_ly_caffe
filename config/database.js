// File: config/database.js
require('dotenv').config(); // <--- Thêm dòng này để đọc file .env
const Sequelize = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,  // Lấy tên DB từ .env
    process.env.DB_USER,  // Lấy User từ .env
    process.env.DB_PASS,  // Lấy Pass từ .env
    {
        host: process.env.DB_HOST, // Lấy Host từ .env
        dialect: 'mssql',
        logging: false,
        dialectOptions: {
            options: {
                encrypt: false,
                trustServerCertificate: true,
                port: 1433 // <--- QUAN TRỌNG: Ép chạy cổng này
            }
        }
    }
);

module.exports = sequelize;