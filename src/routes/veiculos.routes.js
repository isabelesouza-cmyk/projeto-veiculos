const express = require('express');
const router = express.Router();

const VeiculosController = require('../controllers/veiculos.controller');

router.get('/', VeiculosController.listar);
router.get('/:id', VeiculosController.buscar);
router.post('/', VeiculosController.criar);
router.put('/:id', VeiculosController.atualizar);
router.delete('/:id', VeiculosController.excluir);

module.exports = router;
