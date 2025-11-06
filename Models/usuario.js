const { mssql } = require('../Config/db');

async function inserirUsuario(usuario) {
    const { cpf, nome, nascimento, celular, email, senha } = usuario;

    const pool = await mssql.connect();

    const queryExiste = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE cpf = @cpf OR email = @email`;

    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .input('email', mssql.VarChar, email)
        .query(queryExiste);

    if (result.recordset[0].total > 0) {
        throw new Error('Erro ao inserir. Usuário já existente (CPF ou E-mail)');
    }

    const queryInsert = `
        INSERT INTO DAROCA.USUARIO (cpf, nome, nascimento, celular, email, senha)
        VALUES (@cpf, @nome, @nascimento, @celular, @email, @senha)
    `;

    await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .input('nome', mssql.VarChar, nome)
        .input('nascimento', mssql.Date, nascimento)
        .input('celular', mssql.VarChar, celular)
        .input('email', mssql.VarChar, email)
        .input('senha', mssql.VarChar, senha) // ATENÇÃO: Considere usar hash na senha!
        .query(queryInsert);

    return { message: 'Usuário cadastrado com sucesso!' };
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


// sessão nova de autenticação com JWT e bcryptjs

const bcrypt = require('bcryptjs');

async function inserirUsuarioComAuth(usuario) {
    const { cpf, nome, nascimento, celular, email, senha } = usuario;


    // Hash da senha antes de salvar
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    const pool = await mssql.connect();

    const queryExiste = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE cpf = @cpf OR email = @email`;

    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .input('email', mssql.VarChar, email)
        .query(queryExiste);

    if (result.recordset[0].total > 0) {
        throw new Error('Erro ao inserir. Usuário já existente (CPF ou E-mail)');
    }

    const queryInsert = `
        INSERT INTO DAROCA.USUARIO (cpf, nome, nascimento, celular, email, senha)
        VALUES (@cpf, @nome, @nascimento, @celular, @email, @senha)
    `;

    await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .input('nome', mssql.VarChar, nome)
        .input('nascimento', mssql.Date, nascimento)
        .input('celular', mssql.VarChar, celular)
        .input('email', mssql.VarChar, email)
        .input('senha', mssql.VarChar, senha) // ATENÇÃO: Considere usar hash na senha!
        .query(queryInsert);

    return { message: 'Usuário cadastrado com sucesso!' };
}





module.exports = {
    inserirUsuario,
    listarUsuarios,
    buscarPorEmail,
    buscarIDporCPF,
    excluirUsuario
};