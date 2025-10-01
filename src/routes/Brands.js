const express = require('express')
const router = express.Router()
const brandsController = require('../app/controllers/BrandsController')
const authorize = require("../middleware/auth");
// router này viết render ra html
router.get('/form', authorize(["admin",]), brandsController.brandsForm)

router.post('/create', authorize(["admin",]), brandsController.logicCreateBrands)

router.get('/list', authorize(["admin",]), brandsController.listForm)

router.get('/:id/edit', authorize(["admin",]), brandsController.editBrand)

router.put('/:id', authorize(["admin",]), brandsController.updateBrand)

router.delete('/:id', authorize(["admin",]), brandsController.deleteBrand)





module.exports = router
