const CestoModel = require('../Models/cesto');

async function inserirCestoVazio(req, res) {
    const { codUsuario, frequencia } = req.body;

    if (!codUsuario || !frequencia) {
        return res.status(400).json({ error: 'Os campos são obrigatórios.' });
    }

    try {
        const resultado = await CestoModel.inserirCestoVazio(codUsuario, frequencia);
        res.status(201).json(resultado);
    } catch (error) {
        console.error('Erro ao inserir cesto:', error);
        if (error && error.message && error.message.includes('cesto já existente')) {
            return res.status(409).json({ message: error.message });
        }
        return res.status(500).json({ message: 'Erro ao cadastrar cesto', error: error.message || error });
    }
}

async function inserirCestoCheio(req, res) {
    const { codUsuario } = req.body;
    if (!codUsuario) {
        return res.status(400).json({ error: 'codUsuario é obrigatório.' });
    }
    try {
        const resultado = await CestoModel.inserirCestoCheio(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        console.error('Erro ao inserir cesto cheio:', error);
        if (error && error.message && error.message.includes('cesto já existente')) {
            return res.status(409).json({ message: error.message });
        }
        return res.status(500).json({ message: 'Erro ao cadastrar cesto cheio', error: error.message || error });
    }
}


async function listar(req, res) {
    try {
        const resultados = await CestoModel.listarCestos();
        res.status(200).json(resultados);
    } catch (error) {
        console.error('Erro ao listar cestos:', error);
        res.status(500).json({ message: 'Erro ao listar cestos', error: error.message || error });
    }
}

async function buscarPorUsuario(req, res) {
    const { codUsuario } = req.body;
    const cod = parseInt(codUsuario, 10);
    if (!codUsuario || isNaN(parseInt(codUsuario, 10))) {
        return res.status(400).json({ message: 'codUsuario inválido ou ausente' });
    }
    return await CestoModel.buscarPorCod(cod);


    // try {
    //     let resultados;
    //     if (typeof CestoModel.buscarPorUsuario === 'function') {
    //         resultados = await CestoModel.buscarPorUsuario(cod);
    //     } else if (typeof CestoModel.buscarPorCod === 'function') {
    //         resultados = await CestoModel.buscarPorCod(cod);
    //     } else {
    //         throw new Error('Método de busca por usuário não existe no modelo');
    //     }

    //     if (!resultados || (Array.isArray(resultados) && resultados.length === 0)) {
    //         return res.status(404).json({ message: 'Nenhum cesto encontrado para esse usuário' });
    //     }

    //     res.status(200).json(resultados);
    // } catch (error) {
    //     console.error('Erro ao buscar cesto por usuário:', error);
    //     res.status(500).json({ message: 'Erro ao buscar cesto', error: error.message || error });
    // }
}

async function buscar(req, res) {
    const { codCesto } = req.params;
    console.log('Buscando cesto:', codCesto);
    
    const cod = parseInt(codCesto, 10);
    if (Number.isNaN(cod)) {
        return res.status(400).json({ message: 'codCesto inválido' });
    }

    try {
        const resultados = await CestoModel.buscar(cod);
        console.log('Resultado da busca:', resultados);
        
        if (!resultados) {
            return res.status(404).json({ message: 'Cesto não encontrado' });
        }
        res.status(200).json(resultados);
    }
    catch (error) {
        console.error('Erro ao buscar cesto:', error);
        res.status(500).json({ message: 'Erro ao buscar cesto', error: error.message || error });
    }
}

async function atualizarCesto(req, res) {
    const { codCesto } = req.params;
    const cod = parseInt(codCesto, 10);
    const dadosAtualizados = req.body;
    if (Number.isNaN(cod)) {
        return res.status(400).json({ message: 'codCesto inválido' });
    }

    try {
        const resultado = await CestoModel.atualizarCesto(cod, dadosAtualizados);
        // dependendo do modelo, verifique se resultado indica sucesso/linhas afetadas
        res.status(200).json({ message: 'Cesto atualizado com sucesso', resultado });
    }
    catch (error) {
        console.error('Erro ao atualizar cesto:', error);
        res.status(500).json({ message: 'Erro ao atualizar cesto', error: error.message || error });
    }
}

async function excluirCesto(req, res) {
    const { codCesto } = req.params;
    const cod = parseInt(codCesto, 10);
    if (Number.isNaN(cod)) {
        return res.status(400).json({ message: 'codCesto inválido' });
    }

    try {
        // tenta métodos comuns de exclusão no modelo
        let resultado;
        if (typeof CestoModel.excluirCesto === 'function') {
            resultado = await CestoModel.excluirCesto(cod);
        } else if (typeof CestoModel.excluir === 'function') {
            resultado = await CestoModel.excluir(cod);
        } else {
            throw new Error('Método de exclusão não existe no modelo');
        }

        // ajuste conforme o formato do retorno do seu model (ex.: número de linhas afetadas)
        if (!resultado || (typeof resultado === 'number' && resultado === 0)) {
            return res.status(404).json({ message: 'Cesto não encontrado' });
        }

        res.status(200).json({ message: 'Cesto excluído com sucesso', resultado });
    } catch (error) {
        console.error('Erro ao excluir cesto:', error);
        res.status(500).json({ message: 'Erro ao excluir cesto', error: error.message || error });
    }
}


async function buscarProdutosCesto(req, res) {
    const { codCesto } = req.params;
    const cod = parseInt(codCesto, 10);
    if (Number.isNaN(cod)) {
        return res.status(400).json({ message: 'codCesto inválido' });
    }
    try {
        const produtos = await CestoModel.produtosNoCesto(cod);
        res.status(200).json(produtos);
    } catch (error) {
        console.error('Erro ao buscar produtos no cesto:', error);
        res.status(500).json({ message: 'Erro ao buscar produtos no cesto', error: error.message || error });
    }
}


async function adicionarProdutoAoCesto(req, res){
    const { codProduto,
            quantidade,
            subtotal
        } = req.body;

    if(!codProduto || !quantidade || !subtotal){
        return res.status(400).json({error: 'Os campos são obrigatórios.'});
    }
    const { codCesto } = req.params;
    if(Number.isNaN(parseInt(codCesto,10))){
        return res.status(400).json({message: 'codCesto inválido'});
    }

    try{
        const resultado = await CestoModel.adicionarProdutoAoCesto(codCesto, codProduto, quantidade, subtotal);
        res.status(201).json(resultado);
    }catch(error){
        console.error('Erro ao adicionar produto ao cesto:', error);
        return res.status(500).json({message: 'Erro ao adicionar produto ao cesto', error: error.message || error});
    }
}

module.exports = {
    inserirCestoCheio,
    inserirCestoVazio,
    listar,
    buscarPorUsuario,
    buscar,
    atualizarCesto,
    excluirCesto,
    buscarProdutosCesto,
    adicionarProdutoAoCesto
};