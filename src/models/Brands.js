const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,  // tránh duplicate
        trim: true
    },
    image: {
        type: String,  // link ảnh logo
        required: true // nếu muốn bắt buộc phải có logo thì để true
    },
    slug: {
        type: String,
        slug: "name",
        unique: true,
        slugOn: { save: true } // 👈 để khi đổi name thì slug cũng đổi
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category', // liên kết tới collection Category
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Brand', brandSchema);
