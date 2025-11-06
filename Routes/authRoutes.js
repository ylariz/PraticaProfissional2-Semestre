const express = require('express');
const router = express.Router();
const { verificarToken } = require('../Middlewares/authMiddleware.js');

const { login } = require('../Controllers/authController.js');

router.post('/login', login);
router.get('/me', verificarToken, (req, res) => {
    res.json({ usuario: req.usuario });
});
module.exports = router;

// verifique o arquivo authController.js