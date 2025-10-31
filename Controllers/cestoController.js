const CestoModel = require('../Models/cesto');

async function inserir(req, res) {
    const { codUsuario } = req.body;

    if ( !codUsuario ) {
        return res.status(400).json({ error: 'Os campos são obrigatórios.' });
    }

    try {
        const resultado = await CestoModel.inserirCesto(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        console.error('Erro ao inserir usuário:', error.message);
        if (!error.message.includes('cesto já existente')) {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Erro ao cadastrar usuário', error: error.message });
    }
}


async function listar(req, res) {
    try {
        const resultados = await CestoModel.listarCestos();
        res.status(200).json(resultados);
    } catch (error) {
        console.error('Erro ao listar cestos:', error);
        res.status(500).json({ message: 'Erro ao listar cestos', error: error.message });
    }
}

async function buscarPorUsuario(req, res) {
    const { codUsuario } = req.params;
    try {
        const resultados = await CestoModel.buscarPorCod(codUsuario);
        res.status(200).json(resultados);
    }
    catch (error) {
        console.error('Erro ao buscar cesto:', error);
        res.status(500).json({ message: 'Erro ao buscar cesto', error: error.message });
    }
}

async function buscar(req, res) {
    const { codCesto } = req.params;
    try {
        const resultados = await CestoModel.buscar(codCesto);
        res.status(200).json(resultados);
    }
    catch (error) {
        console.error('Erro ao buscar cesto:', error);
        res.status(500).json({ message: 'Erro ao buscar cesto', error: error.message });
    }
}

async function atualizarCesto(req, res) {
    const { codCesto } = req.params;
    const dadosAtualizados = req.body;
    try {
        const resultado = await CestoModel.atualizarCesto(codCesto, dadosAtualizados);
        res.status(200).json({ message: 'Cesto atualizado com sucesso', resultado });
    }
    catch (error) {
        console.error('Erro ao atualizar cesto:', error);
        res.status(500).json({ message: 'Erro ao atualizar cesto', error: error.message });
    }
}

module.exports = {
    inserir,
    listar,
    buscarPorUsuario,
    buscar,
    atualizarCesto
};