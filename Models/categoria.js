const { mssql } = require('../Config/db');

async function listarCategorias() {
    const result = await mssql.query("SELECT * FROM DAROCA.CATEGORIA");
    return result.recordset;
}

module.exports = {
    listarCategorias
};