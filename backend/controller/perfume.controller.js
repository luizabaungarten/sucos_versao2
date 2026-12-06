const Perfume = require('../models/Perfume')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if(!valores.fragrancia || !valores.volume || !valores.quantidade || !valores.preco ){
        return res.status(400).json({message: 'Todos os campos são obrigatórios.'})
    }
    try{
        await Perfume.create(valores)
        res.status(201).json({message: 'Perfume cadastrado com sucesso.'})
    }catch(err){
        console.error('Erro ao cadastrar o perfume.' ,err)
        res.status(500).json({message: 'Erro ao cadastrar o perfume.'})
    }
}

module.exports = { cadastrar }