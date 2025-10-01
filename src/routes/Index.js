const usersRouter = require('./Users')
const homeRouter = require('./Home')
const categoriesRouter = require('./Categories')
const productsRouter = require('./Products')
const brandsRouter = require('./Brands')

const cartsRouter = require('./Carts')

const orderRouter = require('./Order')
const filterRouter = require('./Filter')



function route(app) {


    app.use('/brands', brandsRouter)

    // router users : người dùng
    app.use('/users', usersRouter)

    // router Categories : danh mục
    app.use('/categories', categoriesRouter)
    // router Products : Sản Phẩm
    app.use('/products', productsRouter)

    app.use('/carts', cartsRouter)

    app.use('/order', orderRouter)

    app.use('/filter', filterRouter)


    // router home : trang chủ
    app.use('/', homeRouter)



}
module.exports = route