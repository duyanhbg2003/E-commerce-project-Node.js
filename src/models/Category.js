const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);
const Category = new Schema({
    name: { type: String, required: true },
    slug: {
        type: String,
        slug: "name",
        unique: true,
        slugOn: { save: true } // 👈 để khi đổi name thì slug cũng đổi
    },
}, { timestamps: true })

module.exports = mongoose.model('Category', Category)


