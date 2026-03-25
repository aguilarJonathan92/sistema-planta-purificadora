const express = require('express')
const router = express.Router()
const equipmentController = require('../controllers/equipo.controller')

router.get('/', equipmentController.getEquipment)

module.exports = router