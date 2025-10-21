const express = require('express');
const router = express.Router();
const ProdutoController = require('../Controllers/produtoController');

router.get('/', ProdutoController.listar);
router.get('/:cod', ProdutoController.buscar);
router.post('/', ProdutoController.inserir);
router.patch('/:cod', ProdutoController.atualizar);
router.delete('/:cod', ProdutoController.excluir);

module.exports = router;