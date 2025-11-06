const { mssql } = require('../Config/db');
const bcrypt = require('bcryptjs');

async function inserirUsuario(usuario) {
    const { cpf, nome, nascimento, celular, email, senha } = usuario;

    // gerar hash
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    const pool = await mssql.connect();

    const queryExiste = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE cpf = @cpf OR email = @email`;

    const result = await pool.request()
        .input('cpf', mssql.VarChar(50), cpf)
        .input('email', mssql.VarChar(255), email)
        .query(queryExiste);

    if (result.recordset[0].total > 0) {
        throw new Error('Usuário já existe');
    }

    const queryInsert = `
        INSERT INTO DAROCA.USUARIO (cpf, nome, nascimento, celular, email, senha)
        OUTPUT INSERTED.ID_CLIENTE
        VALUES (@cpf, @nome, @nascimento, @celular, @email, @senha)
    `;

    const insertResult = await pool.request()
        .input('cpf', mssql.VarChar(50), cpf)
        .input('nome', mssql.VarChar(255), nome)
        .input('nascimento', mssql.Date, nascimento)
        .input('celular', mssql.VarChar(50), celular)
        .input('email', mssql.VarChar(255), email)
        .input('senha', mssql.VarChar(255), senhaHash)
        .query(queryInsert);

    await pool.close();

    return {
        message: 'Usuário cadastrado com sucesso!',
        id_cliente: insertResult.recordset[0].ID_CLIENTE
    };
}

async function listarUsuarios() {
    const result = await mssql.query("SELECT * FROM DAROCA.USUARIO");
    return result.recordset;
}

async function buscarPorEmail(email) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('email', mssql.VarChar, email)
        .query("SELECT * FROM DAROCA.USUARIO WHERE EMAIL = @email");

    return result.recordset[0];
}

async function buscarIDporCPF(cpf) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .query("SELECT ID_CLIENTE FROM DAROCA.USUARIO WHERE CPF = @cpf");
    
}

async function excluirUsuario(cpf) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .query("DELETE FROM DAROCA.USUARIO WHERE CPF = @cpf");

    return result.rowsAffected[0];
}

module.exports = {
    inserirUsuario,
    listarUsuarios,
    buscarPorEmail,
    buscarIDporCPF,
    excluirUsuario
};