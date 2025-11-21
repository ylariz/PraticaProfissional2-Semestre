const express = require('express');
const router = express.Router();
const contatoController = require('../Controllers/contatoController');


router.post('/mensagem', contatoController.enviarMensagem);

module.exports = router;