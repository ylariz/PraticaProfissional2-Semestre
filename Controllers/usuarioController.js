const UsuarioModel = require('../Models/usuario');
const jwt = require('jsonwebtoken');

async function getUserbyId(req, res) {
    try {
        const { id } = req.body;
        const usuario = await UsuarioModel.buscarPorId(id);
        console.log('DEBUG: Usuário encontrado:', usuario);
        if (!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        res.json(usuario);
    } catch (error) {
        console.error('Erro ao buscar usuário por ID:', error.message);
        res.status(500).json({ message: 'Erro ao buscar usuário por ID', error: error.message });
    }
}


async function inserir(req, res) {
    const { cpf, nome, nascimento, celular, email, senha } = req.body;
    const usuario = { cpf, nome, nascimento, celular, email, senha };
    console.log('DEBUG: Dados do usuário recebidos para inserção:', usuario);

    if (!cpf || !nome || !nascimento || !celular || !email || !senha) {
        return res.status(400).json({ error: 'Os campos são obrigatórios.' });
    }

    try {
        const resultado = await UsuarioModel.inserirUsuario(req.body);
        // res.status(201).json(resultado);
        res.status(201).json({ message: 'Usuário cadastrado com sucesso!', id: resultado.id_cliente });
    } catch (error) {
        // console.error('Erro ao inserir usuário:', error.message);
        if (error.message.includes('Usuário já existente')) {
            return res.status(400).json({ message: error.message });
        }else{
            res.status(500).json({ message: 'Erro ao cadastrar usuário', error: error.message });
        }
    }
}

// async function getIdUsuario(cpf) {
//     console.log('DEBUG: CPF recebido para busca de ID:', cpf);
//     try {
//         const resultado = await UsuarioModel.buscarIDporCPF(cpf);
//         return resultado;
//     } catch (error) {
//         console.error('Erro ao buscar ID do usuário:', error.message);
//         throw error;
//     }
// }

async function getIdUsuario(req, res) {
    const { cpf } = req.params;

    console.log('DEBUG: CPF recebido para busca de ID:', cpf);

    if (!cpf) {
        return res.status(400).json({ mensagem: 'CPF não fornecido na URL' })
    }
    try {
        const resultado = await UsuarioModel.buscarIDporCPF(cpf);
        res.json(resultado);
    } catch (error) {
        console.error('Erro ao buscar ID do usuário:', error.message);
        res.status(500).json({ message: 'Erro ao buscar ID do usuário', error: error.message });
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
        if (usuarios) {
            usuarios.senha = String(usuarios.SENHA).trim() // add esse trem

            delete usuarios.SENHA;
            console.log('Senha do BD (NORMALIZADA):', usuarios.senha)
        }
        res.json(usuarios);
    } catch (error) {
        console.error('Erro ao buscar usuário:', error.message);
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


// rota para obter o perfil do usuário autenticado
async function perfil(req, res) {
    const userId = req.user.id;
    const user = await UsuarioModel.buscarPorId(userId);
    res.json(user);
}


async function cestoCliente(req,res) {
    try{

        const {codUsuario} = req.body;
        const codCesto = await UsuarioModel.getCesto(codUsuario);
        res.json(codCesto);
    }catch(error){
        res.status(500).json('não foi possível realizar a operação');
    }

}

async function linkarCesto(req,res) {
    try{
        const {idUsuario, codCesto} = req.body;
        const linkagem = await UsuarioModel.adicionarCesto(codCesto,idUsuario);
        res.json(linkagem);
    }catch(error){
        res.status(500).json('não foi possível linkar o cliente a um cesto');
    }
}


async function getUsuarioPorToken(req, res) {
    try{
        const { token } = req.params;
        if(!token){
            return res.status(400).json({ message: 'Token não fornecido no corpo da requisição.' });
        }
    
        const decoded = jwt.verify(token, process.env.SECRET);
        console.log('DEBUG decoded:', decoded);
        const id = decoded.id;
        const usuario = await UsuarioModel.buscarPorId(id);

        if(!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado para o token fornecido.' });
        }

        res.json(usuario);

    }catch(error){
        console.error('Erro ao buscar usuário por token:', error.message);
        res.status(500).json({ message: 'Erro ao buscar usuário por token', error: error.message });
    }
}


module.exports = {
    getUserbyId,
    inserir,
    listar,
    buscar,
    getIdUsuario,
    excluir,
    perfil,
    cestoCliente,
    linkarCesto,
    getUsuarioPorToken
};