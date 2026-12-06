const Usuario = require('./Usuario')
const Perfume = require('./Perfume')

Usuario.hasMany(Perfume, {
    foreignKey: 'idUsuario',
    as: 'usuarioPerfume',
    onDelete: 'CASCADE'
})

Perfume.belongsTo(Usuario, {
    foreignKey: 'idUsuario',
    as: 'perfumeUsuario',
    allowNull: false
})

module.exports = { Usuario, Perfume}