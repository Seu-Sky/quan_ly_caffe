const Menu = require('../models/Menu'); 
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// tải ảnh từ URL và lưu vào thư mục public/images
const saveImageFromUrl = async (imageUrl) => {
    try {
        if (!imageUrl || !imageUrl.startsWith('http')) return imageUrl;

        // tự động lấy đuôi file từ link (png, jpg, webp...)
        const parsedUrl = new URL(imageUrl);
        const ext = path.extname(parsedUrl.pathname) || '.jpg'; 

        const fileName = `item-${Date.now()}${ext}`;
        
        const publicDir = path.join(__dirname, '..', 'public', 'images');
        const filePath = path.join(publicDir, fileName);

        if (!fs.existsSync(publicDir)) {
            fs.mkdirSync(publicDir, { recursive: true });
        }

        const response = await axios({
            url: imageUrl,
            method: 'GET',
            responseType: 'stream'
        });

        const writer = fs.createWriteStream(filePath);
        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', () => {
                console.log(" Đã lưu file tại:", filePath); 
                resolve(`/images/${fileName}`);
            });
            writer.on('error', reject);
        });
    } catch (error) {
        console.error("Lỗi tải ảnh:", error.message);
        return imageUrl; 
    }
};
const getAllItems = async () => {
    return await Menu.find().sort({ createdAt: -1 });
};

// phân trang
const getItemsWithPagination = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return await Menu.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
};

const countItems = async () => {
    return await Menu.countDocuments();
};

// Thêm món ăn mới tải ảnh về trước khi lưu vào DB
const createItem = async (data) => {
    data.imageUrl = await saveImageFromUrl(data.imageUrl);
    const newItem = new Menu(data);
    return await newItem.save();
};

// xóa 
const deleteItem = async (id) => {
    return await Menu.findByIdAndDelete(id);
};
// lấy id
const getItemById = async (id) => {
    return await Menu.findById(id);
};

// Cập nhật món ăn nếu sửa link ảnh thì tải lại ảnh mới
const updateItem = async (id, data) => {
    if (data.imageUrl && data.imageUrl.startsWith('http')) {
        data.imageUrl = await saveImageFromUrl(data.imageUrl);
    }
    return await Menu.findByIdAndUpdate(id, data, { new: true });
};

module.exports = { 
    getAllItems, 
    createItem, 
    deleteItem, 
    getItemById, 
    updateItem,
    getItemsWithPagination,
    countItems
};