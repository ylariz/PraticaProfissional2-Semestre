const express = require('express');
const router = express.Router();
const UsuarioController = require('../Controllers/usuarioController');

router.get('/', UsuarioController.listar);
router.get('/:email', UsuarioController.buscar);
router.post('/', UsuarioController.inserir);
router.delete('/:cpf', UsuarioController.excluir);

module.exports = router;