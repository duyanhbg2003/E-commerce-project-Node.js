// models/Filter.js
const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const filterSchema = new mongoose.Schema(
    {
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        minPrice: {
            type: Number,
            default: 0,
        },
        maxPrice: {
            type: Number,
            default: null, // nếu null coi như không có giới hạn trên
        },
        slug: {
            type: String,
            slug: "name",           // auto tạo từ name
            unique: true,           // đảm bảo không trùng
            slugOn: { save: true }, // nếu đổi name thì slug cũng đổi
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Filter", filterSchema);
