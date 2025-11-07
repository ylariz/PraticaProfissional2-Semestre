const { mssql } = require('../Config/db');

async function listarProdutos() {
    try{
        const result = await mssql.query("SELECT * FROM DAROCA.PRODUTO");
        return result.recordset;

    }catch(error){
        console.log('erro ao resgatar produtos no banco de dados:', error)
    }
}

async function buscarPorCod(cod) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('cod', mssql.Int, cod)
        .query("SELECT * FROM daroca.produto WHERE COD_PRODUTO = @cod");

    return result.recordset[0];
}

async function inserirProduto(produto) {
    const { nome, descricao, valor, imagem, categoria } = produto;
    const pool = await mssql.connect();

    const sql = `
        INSERT INTO daroca.produto (NOME, DESCRICAO, VALOR, IMAGEM_URL, CATEGORIA) 
        VALUES (@nome, @descricao, @valor, @imagem, @categoria)
    `;

    await pool.request()
        .input('nome', mssql.VarChar, nome)
        .input('descricao', mssql.VarChar, descricao)
        .input('valor', mssql.Decimal(10, 2), valor)
        .input('imagem', mssql.VarChar, imagem)
        .input('categoria', mssql.VarChar, categoria)
        .query(sql);

    return { mensagem: "Produto inserido com sucesso." };
}

async function excluirProduto(cod) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('cod', mssql.Int, cod)
        .query("DELETE FROM daroca.produto WHERE COD_PRODUTO = @cod");

    return result.rowsAffected[0];
}

async function atualizarProduto(cod, produto) {
    const { nome, descricao, valor, imagem, categoria } = produto;
    const pool = await mssql.connect();

    const sql = `
        UPDATE daroca.produto SET 
        NOME = @nome, 
        DESCRICAO = @descricao, 
        VALOR = @valor, 
        IMAGEM_URL = @imagem, 
        CATEGORIA = @categoria 
        WHERE COD_PRODUTO = @cod
    `;

    const result = await pool.request()
        .input('cod', mssql.Int, cod)
        .input('nome', mssql.VarChar, nome)
        .input('descricao', mssql.VarChar, descricao)
        .input('valor', mssql.Decimal(10, 2), valor)
        .input('imagem', mssql.VarChar, imagem)
        .input('categoria', mssql.VarChar, categoria)
        .query(sql);

    return result.rowsAffected[0];
}


module.exports = { listarProdutos, buscarPorCod, inserirProduto, excluirProduto, atualizarProduto };