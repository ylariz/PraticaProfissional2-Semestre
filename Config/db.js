require("dotenv").config();
const mssql = require('mssql');

const stringSQL = process.env.CONNECTION_STRING;

async function conectaBD() {
    try {
        await mssql.connect(stringSQL);
        console.log("BD conectado com sucesso.");
    } catch (error) {
        console.log(`Erro na conexão com o BD: ${error}`);
    }
}

module.exports = { mssql, conectaBD, stringSQL };
