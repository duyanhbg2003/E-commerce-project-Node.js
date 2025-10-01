const Category = require('../../models/Category')
const Product = require('../../models/Products')
const Brand = require('../../models/Brands')
const { response } = require('express')

class brandsController {
    // [GET] /brands/brandsForm -> trả về html
    async brandsForm(req, res) {
        try {
            const categories = await Category.find({}).lean()
            res.render('brands/brands-form', { categories })
        } catch (error) {

        }
    }
    async logicCreateBrands(req, res) {
        try {
            const brands = new Brand(req.body)
            await brands.save();

            // console.log(brands)
            res.redirect('/brands/list')
        } catch (error) {

        }
    }

    async listForm(req, res) {
        try {
            const brands = await Brand.find({}).lean()
            res.render('brands/brandList', { brands })
        } catch (error) {

        }

    }

    async editBrand(req, res) {
        {
            try {
                const brands = await Brand.findById({ _id: req.params.id }).lean()
                res.render('brands/editBrands', { brands })
            } catch (error) {

            }
        }
    }

    async updateBrand(req, res) {
        try {
            await Brand.findByIdAndUpdate(req.params.id, req.body).lean()
            res.redirect('/brands/list')

        } catch (error) {

        }
    }

    async deleteBrand(req, res) {
        try {
            await Brand.findByIdAndDelete(req.params.id).lean()
            res.redirect('/brands/list')
        } catch (error) {

        }
    }








}
module.exports = new brandsController