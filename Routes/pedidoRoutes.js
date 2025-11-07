const express = require('express');
const router = express.Router();
const pedidoController = require('../Controllers/pedidoController');

router.get('/produtos/:codCesto', pedidoController.buscarProdutos);
router.post('/', pedidoController.adicionarNovoProdutoAoCesto);
router.delete('/', pedidoController.removerProdutoDoCesto);
router.patch('/novaqtd',pedidoController.atualizarQtdProduto);

module.exports = router;