const Category = require('../../models/Category')
const Products = require('../../models/Products')
const Brand = require('../../models/Brands')
class homeController {

    //[GET] /  : trả dữ liệu về trang home tất cả danh mục về trang home
    async index(req, res, next) {
        try {
            // lấy tất cả category
            // console.time('test log: index')
            const categories = await Category.find().lean()
            const brands = await Brand.find().lean()

            // lấy sản phẩm theo hãng và hiển thị ra submenu

            // Lấy sản phẩm theo hãng và theo danh mục = ' điện thoại'
            // ví dụ categoryId = _id của danh mục "Điện thoại"
            const categoryId = "68c8e1cb246553dddd9a59dd";

            const products = await Products.find({ category: categoryId })
                .populate("brand")
                .lean();

            // Gom theo brand
            const grouped = {};
            products.forEach(p => {
                const brandName = p.brand.name;
                if (!grouped[brandName]) grouped[brandName] = [];
                grouped[brandName].push(p);
            });

            const data = Object.keys(grouped).map(name => ({
                brand: name,
                products: grouped[name]
            }));


            // // Lấy sản phẩm theo hãng (ví dụ Apple)
            // const appleBrand = await Brand.findOne({ name: "apple" });
            // const appleProducts = await Products.find({ brand: appleBrand._id }).populate("brand");



            // duyệt qua từng category để gắn sản phẩm vào
            for (let cat of categories) {
                // lấy ra sản phẩm theo id của danh mục và giới hạn 4 sp / 1 danh mục
                cat.products = await Products.find({ category: cat._id }).limit(4).lean()
            }
            // console.timeEnd('test log: index')
            res.render('home', { categories, brands, data })

        } catch (error) {
            next(error)
        }
    }
    async showProductsByCategoryAndBrand(req, res) {
        try {
            // console.time("speed-test log: showProductsByCategoryAndBrand ");
            const { categorySlug, brandSlug } = req.params;
            // Tìm category và brand theo slug
            const category = await Category.findOne({ slug: categorySlug }).lean();
            const brand = await Brand.findOne({ slug: brandSlug }).lean();
            // Tìm product theo categoryId và brandId
            const products = await Products.find({ category: category._id, brand: brand._id }).lean();

            // console.log(brands)
            // console.log(category, brand, products)
            // console.timeEnd("speed-test log: showProductsByCategoryAndBrand ");
            res.render('products/showProductsByCategoryAndBrand', { products, brand, category })
        } catch (error) {

        }
    }



    async searchProducts(req, res) {
        try {
            const { q } = req.query; // ?q=iphone
            if (!q) {
                return res.render('search/searchProducts', { q, list: [] });
            }

            // tìm chính xác
            const exactProduct = await Products.findOne({ name: q }).lean();
            if (exactProduct) {
                return res.render('search/searchProducts', { q, exact: exactProduct });
            }


            // tìm gần giống
            const listProducts = await Products.find({
                $or: [
                    { name: { $regex: q, $options: 'i' } },
                    { description: { $regex: q, $options: 'i' } }
                ]
            }).lean();

            res.render('search/searchProducts', { q, list: listProducts });
        } catch (error) {
            next(error);
        }
    }




}
module.exports = new homeController