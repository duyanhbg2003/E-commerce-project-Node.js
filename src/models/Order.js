const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false }, // khách có tài khoản
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
            qty: { type: Number, required: true },
            price: { type: Number, required: true },
            total: { type: Number, required: true },
        }
    ],
    totalPrice: { type: Number, required: true },

    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerAddress: { type: String, required: true },

    paymentMethod: { type: String, enum: ["COD", "Online"], default: "COD" },
    status: { type: String, enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"], default: "pending" },


}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
