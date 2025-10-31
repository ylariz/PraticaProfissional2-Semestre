require("dotenv").config();
const express = require('express');
const cors = require('cors');
const { conectaBD } = require('./Config/db');

const produtoRoutes = require('./Routes/produtoRoutes');
const usuarioRoutes = require('./Routes/usuarioRoutes');
const categoriaRoutes = require('./Routes/categoriaRoutes');
const cestoRoutes = require('./Routes/cestoRoutes');

const app = express();
const porta = process.env.PORTA || 1211; 

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rota principal
app.get("/", (req, res) => {
    res.json({ mensagem: "API Da Roça em execução" });
});

// Define as rotas
app.use('/produtos', produtoRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/cestos', cestoRoutes);

// Inicia o servidor
async function iniciarServidor() {
    await conectaBD();
    app.listen(porta, () => console.log(`API funcionando na porta ${porta}!`));
}

iniciarServidor();