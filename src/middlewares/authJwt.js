// src/middlewares/authJwt.js
const jwt = require('jsonwebtoken');

function authJwt(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch(err) { return res.status(401).json({ error: 'Token inválido' }); }
}

module.exports = authJwt;
const authJwt = require('../middlewares/authJwt');
router.get('/profile', authJwt, (req, res) => {
  // req.user contiene id y email
});
