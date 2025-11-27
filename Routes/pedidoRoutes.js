const express = require('express');
const router = express.Router();
const pedidoController = require('../Controllers/pedidoController');
const autenticaToken = require('../Middlewares/authMiddleware')

router.get('/produtos/:codCesto', pedidoController.buscarProdutos);
router.post('/', pedidoController.adicionarNovoProdutoAoCesto);
router.delete('/', pedidoController.removerProdutoDoCesto);
router.patch('/novaqtd',pedidoController.atualizarQtdProduto);
router.get('/produtos', autenticaToken, pedidoController.buscaPedidoUsuario);

module.exports = router;