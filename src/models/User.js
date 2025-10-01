const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true, // bỏ khoảng trắng thừa
        minlength: 2,
        maxlength: 100
    },
    email: {
        type: String,
        required: true,
        unique: true, // không trùng email
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Email không hợp lệ'] // regex check email
    },
    password: { type: String, required: false }, // không bắt buộc
    phone: {
        type: String,
        required: false,
        match: [/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ'] // regex: 10-11 số
    },
    role: { type: String, enum: ["admin", "user"], default: "user" }
}, { timestamps: true });

// Export model
module.exports = mongoose.model('User', userSchema);
