const express = require('express')

const router = express.Router()
const authorize = require("../middleware/auth");
const productsController = require('../app/controllers/ProductsController')

// /products/form : hiển thị html form tạo sản phẩm
router.get('/form', authorize(["admin",]), productsController.productsForm)

router.get('/form', authorize(["admin",]), productsController.productsForm)

router.post('/create', authorize(["admin",]), productsController.createProducts)


router.get('/list', productsController.listProducts)

router.get('/:slug', productsController.details)

router.get('/:id/edit', authorize(["admin",]), productsController.editProductsForm)


router.put('/:id', authorize(["admin",]), productsController.updateProducts)


router.delete('/:id', authorize(["admin",]), productsController.deleteProducts)




module.exports = router
