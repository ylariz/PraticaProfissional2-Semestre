const JWT = require('jsonwebtoken');

function verificarToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Token não fornecido' });
  const token = auth.split(' ')[1];
  try {
    const decoded = JWT.verify(token, process.env.SECRET);
    req.usuario = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido' });
  }
}

module.exports = { verificarToken };