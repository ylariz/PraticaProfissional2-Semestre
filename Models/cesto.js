const { mssql } = require('../Config/db');

async function inserirCesto(userId) {
    const { codUsuario } = userId;

    const pool = await mssql.connect();

    const queryExiste = `SELECT COUNT(*) AS totalFROM DAROCA.CESTO WHERE codUsuario = @codUsuario`;

    const result = await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query(queryExiste);

    if (result.recordset[0].total > 0) {
        throw new Error('Erro ao inserir. cesto já existente');
    }

    const queryInsert = `
        INSERT INTO DAROCA.CESTO (COD_USUARIO, FREQUENCIA, TOTAL)
        VALUES (@codUsuario, "SEMANAL", 0.0)
    `;

    await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query(queryInsert);

    return { message: 'Cesto instanciado com sucesso!' };
}


async function listarCestos() {
    const result = await mssql.query("SELECT * FROM DAROCA.CESTO");
    return result.recordset;
}

async function buscarPorCod(codUsuario) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query("SELECT * FROM DAROCA.CESTO WHERE COD_USUARIO = @codUsuario");

    return result.recordset;
}

async function buscar(codCesto) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .query("SELECT * FROM DAROCA.CESTO WHERE COD_CESTO = @codCesto");
    return result.recordset;
}

async function excluirCesto(cpf) {
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('codCesto', mssqlInt, codCesto)
        .query("DELETE FROM DAROCA.USUARIO WHERE COD_CESTO = @codCesto");

    return result.rowsAffected[0];
}

async function atualizarCesto(codCesto, dadosAtualizados) {
    const { frequencia, total } = dadosAtualizados;
    
    // Implementar lógica de atualização do cesto
    const pool = await mssql.connect();
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .input('frequencia', mssql.VarChar, frequencia)
        .input('total', mssql.Float, total)
        .query(`
            UPDATE DAROCA.CESTO
            SET FREQUENCIA = @frequencia,
                TOTAL = @total
            WHERE COD_CESTO = @codCesto
        `);
    return result.rowsAffected[0];
}

module.exports = {
    inserirCesto,
    listarCestos,
    buscarPorCod,
    buscar,
    excluirCesto,
    atualizarCesto
};