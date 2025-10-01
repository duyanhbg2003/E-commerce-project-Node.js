const Products = require('../../models/Products')
const Category = require('../../models/Category')

const Brand = require('../../models/Brands')

class productsController {
    // [GET] /products/form -> trả về html
    async productsForm(req, res) {
        try {
            const categories = await Category.find({}).lean()
            const brands = await Brand.find({}).lean()

            res.render('products/products-form', { categories, brands })

        } catch (error) {

        }
    }
    //[POST] /products/create -> viết logic để đẩy dữ liệu từ form lên db
    async createProducts(req, res,) {
        try {
            // console.log(req.body) //để kiểm tra xem dữ liệu trả về chưa
            const product = new Products(req.body)
            await product.save();
            // console.log(product)// kiểm tra xem slug có chưa mà đm phải có .save() mới hiện slug 
            res.redirect('/')
        } catch (error) {

        }
    }
    // [GET] //products/listProducts -> hiển thị dữ liệu ra trang danh sách sản phẩm
    async listProducts(req, res) {
        try {
            const product = await Products.find({}).lean()
            res.render('products/listProducts', { product: product })
        } catch (error) {

        }
    }


    // [get] //products/editproducts
    async editProductsForm(req, res) {
        try {
            const product = await Products.findById({ _id: req.params.id }).lean()
            res.render('products/editProducts', { product: product })
        } catch (error) {

        }

    }

    // [put] //products/editProductsById
    async updateProducts(req, res) {
        try {
            // console.log(req.body) // xem dữ liệu sửa sao r
            await Products.findByIdAndUpdate(req.params.id, req.body).lean()
            res.redirect('/products/list')
        } catch (error) {

        }
    }
    // [delete] //products/delete/findByIdAndDelete
    async deleteProducts(req, res) {
        await Products.findByIdAndDelete(req.params.id)
        res.redirect('/products/list')
    }


    async details(req, res) {
        try {
            // res.send('dsad')
            const product = await Products.findOne({ slug: req.params.slug }).lean()
            // console.log(product._id)
            res.render('products/details', { product })
        } catch (error) {

        }
    }

}
module.exports = new productsController