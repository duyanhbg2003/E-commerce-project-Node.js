const Category = require('../../models/Category')
const Filter = require('../../models/Filter')
class FilterController {
    async index(req, res) {
        try {
            const categories = await Category.find({}).lean()
            res.render('filter/filter-form', { categories })
        } catch (error) {

        }

    }
    async CreateFilter(req, res) {
        try {
            const filters = new Filter(req.body)
            await filters.save();
            // console.log('đây là log của filter?', filters)
        } catch (error) {

        }
    }

    async listFilter(req, res) {
        try {
            const filters = await Filter.find({}).populate("category", "name") // populate field category, chỉ lấy name
                .lean();
            res.render('filter/filterList', { filters })
        } catch (error) {

        }

    }
}
module.exports = new FilterController