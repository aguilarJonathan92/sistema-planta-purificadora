const express = require('express')
const db = require('./config/db')

const equipmentRoutes = require('./routes/equipo.routes')

const app = express()

app.use(express.json())

app.use('/api/equipment', equipmentRoutes)

app.get('/', (req, res) => {
    res.send('API funcionando correctamente')
})

module.exports = app