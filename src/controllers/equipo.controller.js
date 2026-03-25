const equipmentRepository = require('../repositories/equipo.repository')

const getEquipment = (req, res) => {
    equipmentRepository.getAllEquipment((err, results) => {
        if (err) {
            return res.status(500).json({ error: err })
        }
        res.json(results)
    })
}

module.exports = {
    getEquipment
}