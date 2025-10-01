const express = require('express')

const router = express.Router()

const homeController = require('../app/controllers/HomeController')

// router/categories/showCategoriesForm -> render view form thêm danh mục
router.get('/showProductsByCategoryAndBrand/:categorySlug/:brandSlug', homeController.showProductsByCategoryAndBrand)



router.get('/search', homeController.searchProducts)



// form search cx ở đây luôn
router.get('/', homeController.index)














module.exports = router
