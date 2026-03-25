const db = require('../config/db')

const getAllEquipment = (callback) => {
    const query = 'SELECT * FROM equipos'
    db.query(query, callback)
}

module.exports = {
    getAllEquipment
}