const express = require('express');
const router = express.Router();
const UsuarioController = require('../Controllers/usuarioController');


// rota protegida para obter o perfil do usuário autenticado
const { verificarToken } = require('../Middlewares/authMiddleware.js');
router.get('/perfil', verificarToken, UsuarioController.perfil);
// ---------------------------------------------------------


router.post('/id', UsuarioController.getUserbyId);
 

router.get('/', UsuarioController.listar);
router.get('/id/:cpf', UsuarioController.getIdUsuario); 
router.get('/email/:email', UsuarioController.buscar); 
router.post('/', UsuarioController.inserir);
router.delete('/:cpf', UsuarioController.excluir);


router.get('/cesto', UsuarioController.cestoCliente);
router.patch('/cesto', UsuarioController.linkarCesto);

router.get('/token/:token', UsuarioController.getUsuarioPorToken);

module.exports = router;