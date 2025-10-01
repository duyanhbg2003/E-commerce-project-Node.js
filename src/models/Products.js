const mongoose = require('mongoose');
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);
const productSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand",   // 👈 tham chiếu tới bảng Brand
        required: true,
    },
    slug: {
        type: String,
        slug: "name",
        unique: true,
        slugOn: { save: true } // 👈 để khi đổi name thì slug cũng đổi
    }
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);
