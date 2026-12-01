const express = require('express');
const router = express.Router();

const VeiculosController = require('../controllers/veiculos.controller');
const auth = require('../middlewares/auth');

// Rotas públicas
router.get('/', VeiculosController.listar);
router.get('/:id', VeiculosController.buscar);

// Rotas protegidas
router.post('/', auth, VeiculosController.criar);
router.put('/:id', auth, VeiculosController.atualizar);
router.delete('/:id', auth, VeiculosController.excluir);

module.exports = router;
