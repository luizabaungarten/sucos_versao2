const { Sequelize } = require('sequelize')

const conn = new Sequelize('nome_banco', 'root', 'luiza', {
    host: 'localhost',
    dialect: 'mysql',
    dialectOptions: {
        ssl: false,
        allowPublicKeyRetrieval: true
    }
})

module.exports = conn