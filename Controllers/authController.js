const JWT = require('jsonwebtoken');
const bcrypt  = require('bcryptjs');
const usuario = require('../Models/usuario.js');

// cria e exporta a função de login
async function login(req, res) {

    // campos que vamos verificar recebendo do corpo da requisição
    const { email, senha } = req.body;

    try {
        // buscar o usuário pelo email, armazenar o objeto retornado na constante u
        const u = await usuario.buscarPorEmail(email);
        
        // se não encontrar o usuário, retornar erro 404
        if (!u) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        try {

            // aceitar variações de nome de coluna retornada pelo mssql
            const hash = u.senha || u.SENHA || u.Senha || u.password || u.PASSWORD;
            if (!hash) {
                console.error('Hash de senha não encontrado no registro do usuário:', u);
                return res.status(500).json({ message: 'Erro interno: senha não encontrada para o usuário.' });
            }
    
            // comparar a senha recebida com a senha armazenada no banco
            const senhaValida = await bcrypt.compare(senha, hash);
    
            // se a senha for inválida, retornar erro 401
            if (!senhaValida) {
                return res.status(401).json({ message: 'Senha incorreta.' });
            }

    
            try {

                const secret = process.env.SECRET;
                if (!secret) {
                    console.error('SECRET não definida em process.env');
                    return res.status(500).json({ message: 'Erro interno de configuração.' });
                }
        
                // se tudo estiver ok, gerar o token JWT
                const token = JWT.sign(
                    { id: u.ID_CLIENTE || u.id_cliente || u.id || u.ID || null, email: u.email || u.EMAIL, nome: u.nome || u.NOME },
                    secret,
                    { expiresIn: '1h' }
                );
        
                // retornar o token
                return res.json({ token });
            }catch (err) {
                console.error('Erro ao gerar token JWT:', err);
                return res.status(500).json({ message: 'Erro interno ao gerar token.', error: err.message || err });
            }
        }catch (err) {
            console.error('Erro ao comparar senhas:', err);
            return res.status(500).json({ message: 'Erro interno ao validar senha.', error: err.message || err });
        }

    } catch (error) {
        console.error('Erro no login:', error);
        return res.status(500).json({ message: 'erro ao buscar o usuario', error: error.message || error });
    }

    // agora va para a o arquivo de login ou registro .js, lá está sendo guardada o token no localStorage
    // confira também o authMiddleware.js; usuarioController.js:102; usuarioRoutes.js:7
}

module.exports = { login };