const express = require('express');
const router = express.Router();
const UsuarioController = require('../Controllers/usuarioController');


// rota protegida para obter o perfil do usuário autenticado
const { perfil } = require('../Controllers/usuarioController.js');
const { verificarToken } = require('../Middlewares/authMiddleware.js');
router.get('/perfil', verificarToken, perfil);
// ---------------------------------------------------------

router.get('/', UsuarioController.listar);
router.get('/id/:cpf', UsuarioController.getIdUsuario); 
router.get('/email/:email', UsuarioController.buscar); 
router.post('/', UsuarioController.inserir);
router.delete('/:cpf', UsuarioController.excluir);

module.exports = router;