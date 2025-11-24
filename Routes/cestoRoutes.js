const express = require('express');
const router = express.Router();
const cestoController = require('../Controllers/cestoController');
const { get } = require('./authRoutes');

router.post('/cheio/:codUsuario', cestoController.inserirCestoCheio);
router.post('/vazio/', cestoController.inserirCestoVazio);

router.get('/', cestoController.listar);
router.get('/usuario', cestoController.buscarPorUsuario);
router.get('/:codCesto', cestoController.buscar);
router.get('/:codCesto/produtos', cestoController.buscarProdutosCesto);

router.patch('/:codCesto', cestoController.atualizarCesto);

router.delete('/:codCesto', cestoController.excluirCesto);

router.post('/:codCesto/produtos', cestoController.adicionarProdutoAoCesto);

module.exports = router;