const { mssql, stringSQL } = require('../Config/db');
const bcrypt = require('bcryptjs');
// const { atualizar } = require('./pedido');
// const { pool } = require('mssql');
// const { UPDATE } = require('sequelize/lib/query-types');

async function inserirUsuario(usuario) {
    const { cpf, nome, nascimento, celular, email, senha } = usuario;

    // gerar hash
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);

    const pool = await mssql.connect(stringSQL);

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
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('email', mssql.VarChar, email)
        .query("SELECT * FROM DAROCA.USUARIO WHERE EMAIL = @email");

    await pool.close();
    return result.recordset[0];
}

async function buscarIDporCPF(cpf) {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .query("SELECT ID_CLIENTE FROM DAROCA.USUARIO WHERE CPF = @cpf");

    await pool.close();
    return result.recordset[0];
    
}

async function excluirUsuario(cpf) {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('cpf', mssql.VarChar, cpf)
        .query("DELETE FROM DAROCA.USUARIO WHERE CPF = @cpf");

    await pool.close();
    return result.rowsAffected[0];
}


async function getCesto(id_cliente){
    try{
        const pool = await mssql.connect(stringSQL);
        const result = await pool.request()
            .input('idCliente',mssql.Int, id_cliente)
            .query('SELECT COD_CESTO FROM DAROCA.USUARIO WHERE ID_CLIENTE = @idCliente')

        await pool.close();
        return result.recordset;
    }catch(error){
        console.log('não foi possível resgatar o cesto do cliente',error);
    }
}

async function adicionarCesto(idCesto,idCliente){
    if(!idCesto){ console.log('identificador do cesto necessário para linkagem com cliente')}
    if(Number.isNaN(idCesto)){ console.log('identificador do cesto inválido, linkagem com cliente não é possível')}
    if(!idCliente){ console.log('identificador do cliente necessário para linkagem com cesto')}
    if(Number.isNaN(idCliente)){ console.log('identificador do cliente inválido, linkagem com cesto não é possível')}
    try{
        const pool = await mssql.connect(stringSQL);
        const result = await pool.request()
            .input('idCesto',mssql.Int,idCesto)
            .input('idCliente',mssql.Int,idCliente)
            .query('UPDATE DAROCA.USUARIO SET COD_CESTO = @idCesto WHERE ID_CLIENTE = @idCliente')

        await pool.close();
        return result.rowsAffected[0];
    }catch(error){
        console.log('não foi possível linkar um cesto ao cliente');
    }
}

async function buscarPorId(id) {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('id', mssql.Int, id)
        .query("SELECT * FROM DAROCA.USUARIO WHERE ID_CLIENTE = @id");

    await pool.close();
    return result.recordset[0];
}

module.exports = {
    
    inserirUsuario,
    listarUsuarios,
    buscarPorEmail,
    buscarIDporCPF,
    excluirUsuario,
    getCesto,
    adicionarCesto,
    buscarPorId
};