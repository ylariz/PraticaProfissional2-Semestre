const express = require('express');
const router = express.Router();
const cestoController = require('../Controllers/cestoController');

router.post('/cheio/:codUsuario', cestoController.inserirCestoCheio);
router.post('/vazio/:codUsuario', cestoController.inserirCestoVazio);

router.get('/', cestoController.listar);
router.get('/usuario/:codUsuario', cestoController.buscarPorUsuario);
router.get('/:codCesto', cestoController.buscar);

router.patch('/:codCesto', cestoController.atualizarCesto);

router.delete('/:codCesto', cestoController.excluirCesto);

module.exports = router;