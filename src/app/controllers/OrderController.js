const Cart = require('../../models/Carts')
const Product = require('../../models/Products')
const Order = require('../../models/Order')
class OrderController {
    async index(req, res) {
        try {
            const carts = await Cart.find({ user: req.user._id }).populate('items.product').lean();  // <-- populate để lấy thông tin Product
            // console.log('log trả về dữ liệu cart', carts)
            res.render('orders/order-Form', { carts })
        } catch (error) {

        }

    }
    async checkout(req, res) {
        try {
            const { customerName, customerPhone, customerAddress, paymentMethod } = req.body;
            // console.log('log này là xem đã trả ra sau khi post chưa', customerName, customerPhone, customerAddress, paymentMethod)
            // Lấy giỏ hàng từ session / db
            const cart = await Cart.findOne({ user: req.user._id }).populate("items.product").lean();
            // console.log(cart)
            if (!cart || cart.items.length === 0) {
                return res.status(400).send("Giỏ hàng trống!");
            }
            // Chuẩn bị dữ liệu order
            const order = new Order({
                user: req.user._id,
                items: cart.items.map(i => ({
                    product: i.product._id,
                    qty: i.qty,
                    price: i.product.price,
                    total: i.total
                })),
                totalPrice: cart.totalPrice,
                customerName,
                customerPhone,
                customerAddress,
                paymentMethod,
            });

            await order.save();
            // console.log(order)

            // (Optional) Xoá giỏ hàng sau khi tạo đơn
            // await Cart.findOneAndDelete({ user: req.user._id });


            res.redirect("/order/success"); // trang thông báo đặt hàng thành công
        } catch (error) {
            res.status(500).send("Có lỗi khi đặt hàng!");
        }

    }

    async success(req, res) {
        try {
            const orders = await Order.find({ user: req.user._id }).populate('items.product').lean();
            // console.log('log của orders', orders)
            res.render('success/success-Form', { orders: orders[0] })
        } catch (error) {

        }
    }

}
module.exports = new OrderController