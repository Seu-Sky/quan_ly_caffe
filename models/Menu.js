const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Menu = sequelize.define('Menu', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    tenMon: {
        type: Sequelize.STRING, // <--- SỬA THÀNH STRING (Tự động là NVARCHAR)
        allowNull: false
    },
    giaTien: {
        type: Sequelize.FLOAT,
        allowNull: false
    },
    phanLoai: {
        type: Sequelize.STRING, // <--- SỬA THÀNH STRING
        defaultValue: 'DoUong'
    },
    hinhAnh: {
        type: Sequelize.STRING, // <--- SỬA THÀNH STRING
        defaultValue: 'no-image.jpg'
    }
});

module.exports = Menu;