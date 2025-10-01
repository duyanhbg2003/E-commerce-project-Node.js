const express = require('express')
const router = express.Router()
const categoriesController = require('../app/controllers/CategoriesController')
const authorize = require("../middleware/auth");

// router/categories/form -> render view form thêm danh mục
router.get('/form', authorize(["admin",]), categoriesController.categoriesForm)

// router/categories/create -> thêm mới danh mục
router.post('/create', authorize(["admin",]), categoriesController.createCategories)

// router/categories/list -> trả về list categories
router.get('/list', authorize(["admin",]), categoriesController.listCategories)

// router/categories/:id/edit -> show form edit
router.get('/:id/edit', authorize(["admin",]), categoriesController.editCategoriesForm)

// router/categories/:id -> cập nhật từ form
router.put('/:id', authorize(["admin",]), categoriesController.updateCategories)

// router/categories/:id -> xoá categories
router.delete('/:id', authorize(["admin",]), categoriesController.deleteCategories)

// ⚡ route slug luôn để cuối
router.get('/:slug', categoriesController.categoriesDetails)

module.exports = router
