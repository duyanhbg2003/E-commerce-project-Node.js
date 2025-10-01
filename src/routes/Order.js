const express = require('express')
const router = express.Router()

const orderController = require('../app/controllers/OrderController')
const authorize = require("../middleware/auth");
router.get('/form', authorize(["user", "admin"]), orderController.index)

router.post('/checkout', authorize(["user", "admin"]), orderController.checkout)

router.get('/success', orderController.success)



module.exports = router