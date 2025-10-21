const ProdutoModel = require('../Models/produto');

// Listar todos
async function listar(req, res) {
    try {
        const produtos = await ProdutoModel.listarProdutos();
        res.json(produtos);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar produtos.' });
    }
}

// Buscar um
async function buscar(req, res) {
    try {
        const { cod } = req.params;
        const produto = await ProdutoModel.buscarPorCod(cod);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }
        res.json(produto);
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: 'Erro no servidor.' });
    }
}

// Inserir um
async function inserir(req, res) {
    try {
        const resultado = await ProdutoModel.inserirProduto(req.body);
        res.status(201).json(resultado);
    } catch (erro) {
        console.log("Erro na inserção de dados:", erro);
        res.status(500).json({ mensagem: "Erro na inserção de dados." });
    }
}

// Excluir um
async function excluir(req, res) {
    try {
        const { cod } = req.params;
        const linhasAfetadas = await ProdutoModel.excluirProduto(cod);

        if (linhasAfetadas === 1) {
            res.status(200).json({ mensagem: 'Produto excluído com sucesso.' });
        } else {
            res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: 'Erro na exclusão do produto.' });
    }
}

// Atualizar um
async function atualizar(req, res) {
    try {
        const { cod } = req.params;
        const linhasAfetadas = await ProdutoModel.atualizarProduto(cod, req.body);

        if (linhasAfetadas === 1) {
            res.status(200).json({ mensagem: 'Alteração realizada com sucesso.' });
        } else {
            res.status(404).json({ mensagem: `Produto com código ${cod} não encontrado.` });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: `Erro ao alterar Produto.` });
    }
}

module.exports = {
    listar,
    buscar,
    inserir,
    excluir,
    atualizar
};