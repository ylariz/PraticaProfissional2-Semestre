const { mssql, stringSQL } = require('../Config/db');


async function salvarMensagem(dados) {
    const query = `
        INSERT INTO DAROCA.CONTATOS (id, username, email, MENSAGEM, created_at)
        VALUES (@id, @username, @email, @MENSAGEM, GETDATE())
    `;


    try {

        const pool = await mssql.connect(stringSQL);

        await pool.request()
            .input('id', mssql.Int, parseInt(dados.id))
            .input('username', mssql.VarChar, dados.username)
            .input('email', mssql.VarChar, dados.email)
            .input('MENSAGEM', mssql.VarChar, dados.MENSAGEM)
            .query(query);

        pool.close();

        console.log("Mensagem salva no BD com sucesso!");
        return true;

    } catch (err) {
        console.error("Erro ao executar INSERT no SQL Server:", err);
    }
}

module.exports = {
    salvarMensagem
};