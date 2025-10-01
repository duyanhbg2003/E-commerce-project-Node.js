const express = require('express')
const router = express.Router()

const filterController = require('../app/controllers/FilterController')

router.get('/form', filterController.index)

router.post('/create', filterController.CreateFilter)

router.get('/list', filterController.listFilter)

module.exports = router