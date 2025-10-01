const Cart = require('../../models/Carts')
const Product = require('../../models/Products')

class CartController {
    async cartsForm(req, res) {
        try {
            const carts = await Cart.find({ user: req.user._id }).populate('items.product').lean();  // <-- populate để lấy thông tin Product
            // console.log(carts)
            res.render('carts/cartsPage', { carts })
        } catch (error) {

        }

    }

    async cartsAdd(req, res) {
        try {
            const { qty, productId } = req.body;
            const userId = req.user._id; // từ session/passport
            // console.log(userId)

            // Tìm product để lấy giá
            const product = await Product.findById(productId);
            if (!product) {
                return res.status(404).send("Product not found");
            }

            // Tìm cart của user
            let cart = await Cart.findOne({ user: userId, status: 'active' });


            if (!cart) {
                // nếu chưa có giỏ -> tạo mới
                cart = new Cart({
                    user: userId,
                    items: [
                        {
                            product: product._id,
                            qty,
                            price: product.price,
                            total: product.price * qty   // <-- thêm total
                        }
                    ],
                    totalPrice: product.price * qty
                });
            } else {
                // đã có giỏ hàng
                const index = cart.items.findIndex(item => item.product.toString() === productId);

                if (index > -1) {
                    // đã tồn tại -> tăng số lượng
                    cart.items[index].qty += parseInt(qty);
                    cart.items[index].total = cart.items[index].qty * cart.items[index].price; // <-- cập nhật total
                } else {
                    // chưa có -> thêm mới
                    cart.items.push({
                        product: product._id,
                        qty,
                        price: product.price,
                        total: product.price * qty   // <-- thêm total
                    });
                }

                // cập nhật totalPrice toàn giỏ
                cart.totalPrice = cart.items.reduce((sum, item) => sum + item.total, 0);
            }

            await cart.save();

            // console.log(cart)
            res.redirect('/carts/form'); //sau khi thêm nhảy sang trang cart page
        } catch (error) {

        }
    }

    async cartsDelete(req, res) {
        const { productId } = req.params;
        const userId = req.user._id;
        try {
            // Lấy cart theo user
            const cart = await Cart.findOne({ user: userId });
            if (!cart) return res.redirect('/carts');

            // 1. Lọc bỏ productId cần xoá
            cart.items = cart.items.filter(
                (item) => item.product.toString() !== productId
            );

            // 2. Tính lại tổng tiền
            cart.totalPrice = cart.items.reduce(
                (sum, item) => sum + item.price * item.qty,
                0
            );

            // 3. Lưu lại
            await cart.save();

            // 4. Redirect về giỏ hàng
            res.redirect('/carts/form')
        } catch (error) {

        }

    }
}
module.exports = new CartController