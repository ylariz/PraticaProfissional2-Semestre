const { mssql } = require("../Config/db");

async function Enviar(usuario) {
    const { nome, email, mensagem } = usuario

    try {
        const request = new mssql.Request();

        request.input('nome', mssql.VarChar(80), nome);

        request.input('email', mssql.VarChar(120), email);

        request.input('mensagem', mssql.VarChar(300), email);

        const query = `INSERT INTO DAROCA.CONTATO (nome, email, mensagem)
        VALUES (@nome, @email, @mensagem)
        `;

        await request.query(query);

        return { mensagem: "Dados inseridos com sucesso" };
    } catch (error) {
        console.error("Erro ao inserir aluno:", error);
    }






}

