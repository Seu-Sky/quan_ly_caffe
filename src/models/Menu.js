const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { 
        type: String, 
        enum: ['Đồ uống', 'Bánh ngọt', 'Đồ ăn', 'Combo'], 
        required: true 
    },
    imageUrl: { type: String, required: true },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Menu', menuSchema);