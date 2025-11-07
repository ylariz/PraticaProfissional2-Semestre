require("dotenv").config();
const express = require('express');
const cors = require('cors');
const { conectaBD } = require('./Config/db');

const app = express();
app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
const porta = process.env.PORTA || 1211;

const allowedOrigins = ['http://localhost:1211', 'http://localhost:5503', 'http://127.0.0.1:5503'];
const path = require('path');


// Configuração do CORS
app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) === -1) {
            const msg = 'This origin is not allowed by CORS';
            return callback(new Error(msg), false);
        }
        return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'] // Especifica métodos permitidos
}));

// Em vez de app.options('*', cors()), use:
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json());
app.use(express.static('public'));

try {
    const produtoRoutes = require('./Routes/produtoRoutes');
    app.use('/produtos', produtoRoutes);
}catch (error) {
    console.error('Erro ao carregar rotas do produto:', error);
    process.exit(1);
}

try {
    const usuarioRoutes = require('./Routes/usuarioRoutes');
    app.use('/usuarios', usuarioRoutes);
}catch (error) {
    console.error('Erro ao carregar rotas do usuário:', error);
    process.exit(1);
}

try {
    const categoriaRoutes = require('./Routes/categoriaRoutes');
    app.use('/categorias', categoriaRoutes);
}catch (error) {
    console.error('Erro ao carregar rotas da categoria:', error);
    process.exit(1);
}

try {
    const cestoRoutes = require(path.join(__dirname, 'Routes', 'cestoRoutes'));
    app.use('/cestos', cestoRoutes);
}catch (error) {
    console.error('Erro ao carregar rotas do cesto:', error);
    process.exit(1);
}

try {

    // rota de autenticação POST http://localhost:1211/auth/login
    const authRoutes = require('./Routes/authRoutes');
    app.use('/auth', authRoutes);
}catch (error) {
    console.error('Erro ao carregar rotas de autenticação:', error);
    process.exit(1);
}

try{
    const pedidoRoutes = require('./Routes/pedidoRoutes');
    app.use('/pedido',pedidoRoutes);
}catch(error){
    console.error('Erro ao carregar as rotas de pedidos');
    process.exit(1);
}

// Rota principal
app.get("/", (req, res) => {
    res.json({ mensagem: "API Da Roça em execução" });
});

// Inicia o servidor
async function iniciarServidor() {
    await conectaBD();
    app.listen(porta, () => console.log(`API funcionando na rota http://localhost:${porta}/ !`));
}

iniciarServidor();