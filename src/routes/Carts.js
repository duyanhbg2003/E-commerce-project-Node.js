const express = require('express')
const router = express.Router()
const cartsController = require('../app/controllers/CartsControllers')
const authorize = require("../middleware/auth");

router.get('/form', authorize(["user", "admin"]), cartsController.cartsForm)

router.post('/add', authorize(["user", "admin"]), cartsController.cartsAdd)

router.delete('/remove/:productId', authorize(["user", "admin"]), cartsController.cartsDelete)


module.exports = router