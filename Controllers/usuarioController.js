const UsuarioModel = require('../Models/usuario');

async function inserir(req, res) {
    const { cpf, nome, nascimento, celular, email, senha } = req.body;

    if (!cpf || !nome || !nascimento || !celular || !email || !senha) {
        return res.status(400).json({ error: 'Os campos são obrigatórios.' });
    }

    try {
        const resultado = await UsuarioModel.inserirUsuario(req.body);
        res.status(201).json(resultado);
    } catch (error) {
        console.error('Erro ao inserir usuário:', error.message);
        if (error.message.includes('Usuário já existente')) {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Erro ao cadastrar usuário', error: error.message });
    }
}

async function getIdUsuario(cpf) {
    try {
        const resultado = await UsuarioModel.buscarIDporCPF(cpf);
        return resultado;
    } catch (error) {
        console.error('Erro ao buscar ID do usuário:', error.message);
        throw error;
    }
}

async function listar(req, res) {
    try {
        const usuarios = await UsuarioModel.listarUsuarios();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar usuarios.' });
    }
}

async function buscar(req, res) {
    try {
        const { email } = req.params;
        const usuarios = await UsuarioModel.buscarPorEmail(email);
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar usuarios.' });
    }
}

async function excluir(req, res) {
    try {
        const { cpf } = req.params;
        const linhasAfetadas = await UsuarioModel.excluirUsuario(cpf);

        if (linhasAfetadas === 1) {
            res.status(200).json({ message: `Usuário ${cpf} deletado` });
        } else {
            res.status(404).json("Usuário não encontrado");
        }
    } catch (err) {
        res.status(500).json({ mensagem: "Erro ao excluir o cadastro do cliente", err: err });
    }
}

module.exports = {
    inserir,
    listar,
    buscar,
    getIdUsuario,
    excluir
};