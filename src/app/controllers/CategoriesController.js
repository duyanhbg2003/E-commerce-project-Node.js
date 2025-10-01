const Category = require('../../models/Category')
const Product = require('../../models/Products')

const Brand = require('../../models/Brands')

class categoriesController {
    // [GET] /categories/categoriesForm -> trả về html
    categoriesForm(req, res) {
        res.render('categories/categories-form')
    }
    //[POST] /categories/CreateCategories
    async createCategories(req, res,) {
        try {
            const categories = new Category(req.body)
            await categories.save();
            // console.log(categories)
            res.redirect('/')
        } catch (error) {

        }
    }
    // [GET] //categories/listCategories
    async listCategories(req, res) {
        try {
            const categories = await Category.find({}).lean()
            res.render('categories/listCategories', { categories: categories })
        } catch (error) {

        }
    }


    // [get] //categories/editCategories
    async editCategoriesForm(req, res) {
        try {
            const categories = await Category.findById({ _id: req.params.id }).lean()
            res.render('categories/editCategories', { categories: categories })
        } catch (error) {

        }

    }

    // [put] //categories/editCategoriesById
    async updateCategories(req, res) {
        try {
            // console.log(req.body) // xem dữ liệu sửa sao r
            await Category.findByIdAndUpdate(req.params.id, req.body).lean()
            res.redirect('/categories/list')
        } catch (error) {

        }
    }
    // [delete] //categories/delete/Lid
    async deleteCategories(req, res) {
        await Category.findByIdAndDelete(req.params.id)
        res.redirect('/categories/list')
    }


    async categoriesDetails(req, res) {
        try {
            const category = await Category.findOne({ slug: req.params.slug }).lean()
            const products = await Product.find({ category: category._id }).lean()
            const brands = await Brand.find({ category: category._id }).lean()
            category.products = products
            res.render('categories/details', { category, brands })

        } catch (error) {

        }
    }

}
module.exports = new categoriesController