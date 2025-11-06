const express = require('express');
const router = express.Router();

const { login } = require('../Controllers/authController.js');

router.post('/login', login);
module.exports = router;

// verifique o arquivo authController.js