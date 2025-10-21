const CategoriaModel = require('../Models/categoria');

async function listar(req, res) {
    try {
        const categorias = await CategoriaModel.listarCategorias();
        res.json(categorias);
    } catch (err) {
        res.status(500).json({ mensagem: 'Erro ao buscar categorias.' });
    }
}

module.exports = {
    listar
};