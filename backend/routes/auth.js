const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const ADMIN_USER = 'admin';
const ADMIN_PASS = '1234';

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Usuário ou senha inválidos' });
  }

  const token = jwt.sign(
    { id: 1, username: ADMIN_USER },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return res.json({
    token,
    user: { username: ADMIN_USER }
  });
});

module.exports = router;
