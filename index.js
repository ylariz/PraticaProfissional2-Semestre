require("dotenv").config();
const express = require('express');
const mssql = require('mssql');
const cors = require('cors');

const app = express();
const porta = process.env.PORTA;
const stringSQL = process.env.CONNECTION_STRING;

app.use(cors());
app.use(express.json());
app.use(express.static('public'))


async function conectaBD() {
    try {
        await mssql.connect(stringSQL);
        console.log("BD conectado com sucesso.");
    } catch (error) {
        console.log(`Erro na conexão com o BD: ${error}`);
    }
}
conectaBD();

app.get('/produtos', async (req, res) => {
    try {
        const result = await mssql.query("SELECT * FROM daroca.produto");
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar produtos.' });
    }
});

app.get('/produtos/:cod', async (req, res) => {
    try {
        const cod = req.params.cod;
        const result = await mssql.query(`SELECT * FROM daroca.produto WHERE COD_PRODUTO = ${cod}`);

        if (result.recordset.length === 0) {
            res.status(404).json({ mensagem: 'Código de Produto não encontrado. Digite Novamente.' });
        } else {
            res.json(result.recordset[0]);
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: 'Erro no servidor.' });
    }
});

// Rota para inserir um novo produto
app.post('/produtos', async (req, res) => {
    try {
        const { nome, descricao, valor, imagem, categoria } = req.body;
        const sql = `
            INSERT INTO daroca.produto (NOME, DESCRICAO, VALOR, IMAGEM_URL, CATEGORIA) 
            VALUES ('${nome}', '${descricao}', ${valor}, '${imagem}', '${categoria}')
        `;
        
        await mssql.query(sql);
        res.status(201).json({ mensagem: "Produto inserido com sucesso." });
    } catch (erro) {
        console.log("Erro na inserção de dados:", erro);
        res.status(500).json({ mensagem: "Erro na inserção de dados." });
    }
});

// Rota para excluir um produto pelo cod
app.delete('/produtos/:cod', async (req, res) => {
    try {
        const cod = req.params.cod;
        const result = await mssql.query(`DELETE FROM daroca.produto WHERE COD_PRODUTO = ${cod}`);

        if (result.rowsAffected[0] === 1) {
            res.status(200).json({ mensagem: 'Produto excluído com sucesso.' });
        } else {
            res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ mensagem: 'Erro na exclusão do produto.' });
    }
});

app.patch('/produtos/:cod', async (req, res) => {
    try {
        const cod = req.params.cod;
        const { nome, descricao, valor, imagem, categoria } = req.body;

        const sql = `UPDATE daroca.produto SET NOME = '${nome}', DESCRICAO = '${descricao}', VALOR = ${valor}, IMAGEM_URL = '${imagem}', CATEGORIA = '${categoria}' WHERE COD_PRODUTO = ${cod}`;
        
        const result = await mssql.query(sql);

        if (result.rowsAffected[0] === 1) {
            res.status(200).json({ mensagem: 'Alteração realizada com sucesso.' });
        } else {
            res.status(404).json({ mensagem: `Produto com código ${cod} não encontrado.` });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: `Erro ao alterar Produto.` });
    }
});


// Rota para cadastrar usuário
app.post("/usuarios", async (req, res) => {
    const { cpf, nome, nascimento, celular, email, senha } = req.body;
    try {
        const pool = await mssql.connect(stringSQL);

        await pool.request()
            .input('cpf', mssql.VarChar, cpf)
            .input('nome', mssql.VarChar, nome)
            .input('nascimento', mssql.Date, nascimento)
            .input('celular', mssql.VarChar, celular)
            .input('email', mssql.VarChar, email)
            .input('senha', mssql.VarChar, senha)
            .query(`
                INSERT INTO DAROCA.USUARIO (cpf, nome, nascimento, celular, email, senha)
                VALUES (@cpf, @nome, @nascimento, @celular, @email, @senha)
            `);

        res.status(201).json({ message: 'Usuário cadastrado com sucesso!' , usuario: novoUsuario});
        console.log("usuario cadastrado");
    } catch (error) {
        console.error('Erro ao inserir usuário:', error);
        res.status(500).json({ message: 'Erro ao cadastrar usuário', error: error.message });
    }
});

app.get("/usuarios", async (req, res)=>{
    try {
        const result = await mssql.query("SELECT * FROM DAROCA.USUARIO");
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar usuarios.' });
    }
})


app.listen(porta, () => console.log(`API funcionando na porta ${porta}!`));