
const express = require('express');
const router = express.Router();

const UsuariosController = require('../controllers/usuarios.controller');

// Cadastro de usuário
router.post('/', UsuariosController.createUser);

// Login
router.post('/login', UsuariosController.authUser);

module.exports = router;
