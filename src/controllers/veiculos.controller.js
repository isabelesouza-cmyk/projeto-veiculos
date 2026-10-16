const Veiculo = require('../models/veiculos.models');

const camposPermitidos = [
    'modelo',
    'tipo_propulsao',
    'ano_modelo',
    'autonomia_km',
    'capacidade_bateria_kwh',
    'preco_base',
    'status_producao'
];

const tiposPropulsao = [
    'eletrico',
    'hibrido',
    'combustao'
];

const statusProducao = [
    'em_producao',
    'descontinuado'
];

function validarDados(dados) {
    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
        return 'Envie os dados do veículo em formato JSON.';
    }

    const camposRecebidos = Object.keys(dados);

    if (camposRecebidos.some(campo => !camposPermitidos.includes(campo))) {
        return 'O corpo contém campos não permitidos.';
    }

    if (
        typeof dados.modelo !== 'string' ||
        dados.modelo.trim() === '' ||
        dados.modelo.trim().length > 100
    ) {
        return 'O modelo é obrigatório e deve ter até 100 caracteres.';
    }

    if (!tiposPropulsao.includes(dados.tipo_propulsao)) {
        return 'Tipo de propulsão inválido. Use eletrico, hibrido ou combustao.';
    }

    if (
        !Number.isInteger(dados.ano_modelo) ||
        dados.ano_modelo < -32768 ||
        dados.ano_modelo > 32767
    ) {
        return 'ano_modelo deve ser um número inteiro válido para SMALLINT.';
    }

    if (
        dados.autonomia_km !== undefined &&
        dados.autonomia_km !== null &&
        (!Number.isInteger(dados.autonomia_km) || dados.autonomia_km < 0)
    ) {
        return 'autonomia_km deve ser um inteiro não negativo ou null.';
    }

    if (
        dados.capacidade_bateria_kwh !== undefined &&
        dados.capacidade_bateria_kwh !== null &&
        (
            typeof dados.capacidade_bateria_kwh !== 'number' ||
            !Number.isFinite(dados.capacidade_bateria_kwh) ||
            dados.capacidade_bateria_kwh < 0 ||
            dados.capacidade_bateria_kwh > 9999.99 ||
            !/^\d+(\.\d{1,2})?$/.test(String(dados.capacidade_bateria_kwh))
        )
    ) {
        return 'capacidade_bateria_kwh deve ser um número não negativo com até duas casas decimais.';
    }

    if (
        typeof dados.preco_base !== 'number' ||
        !Number.isFinite(dados.preco_base) ||
        dados.preco_base < 0 ||
        dados.preco_base > 99999999.99 ||
        !/^\d+(\.\d{1,2})?$/.test(String(dados.preco_base))
    ) {
        return 'preco_base é obrigatório e deve ser um número não negativo com até duas casas decimais.';
    }

    if (
        dados.status_producao !== undefined &&
        !statusProducao.includes(dados.status_producao)
    ) {
        return 'Status inválido. Use em_producao ou descontinuado.';
    }

    return null;
}

function validarId(valor) {
    const id = Number(valor);

    if (!/^[1-9]\d*$/.test(valor) || !Number.isSafeInteger(id)) {
        return null;
    }

    return id;
}

// GET /veiculos
async function listar(req, res) {
    try {
        const veiculos = await Veiculo.listarTodos();
        return res.status(200).json(veiculos);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao buscar veículos.'
        });
    }
}

// GET /veiculos/:id
async function buscar(req, res) {
    const id = validarId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            mensagem: 'ID inválido.'
        });
    }

    try {
        const veiculo = await Veiculo.buscarPorId(id);

        if (!veiculo) {
            return res.status(404).json({
                mensagem: 'Veículo não encontrado.'
            });
        }

        return res.status(200).json(veiculo);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao buscar veículo.'
        });
    }
}

// POST /veiculos
async function criar(req, res) {
    const erroValidacao = validarDados(req.body);

    if (erroValidacao) {
        return res.status(400).json({
            mensagem: erroValidacao
        });
    }

    const dados = {
        modelo: req.body.modelo.trim(),
        tipo_propulsao: req.body.tipo_propulsao,
        ano_modelo: req.body.ano_modelo,
        autonomia_km: req.body.autonomia_km ?? null,
        capacidade_bateria_kwh: req.body.capacidade_bateria_kwh ?? null,
        preco_base: req.body.preco_base
    };

    if (req.body.status_producao !== undefined) {
        dados.status_producao = req.body.status_producao;
    }

    try {
        const veiculo = await Veiculo.criar(dados);

        return res.status(201).json(veiculo);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao cadastrar veículo.'
        });
    }
}

// PUT /veiculos/:id
async function atualizar(req, res) {
    const id = validarId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            mensagem: 'ID inválido.'
        });
    }

    const erroValidacao = validarDados(req.body);

    if (erroValidacao) {
        return res.status(400).json({
            mensagem: erroValidacao
        });
    }

    const dados = {
        modelo: req.body.modelo.trim(),
        tipo_propulsao: req.body.tipo_propulsao,
        ano_modelo: req.body.ano_modelo,
        autonomia_km: req.body.autonomia_km ?? null,
        capacidade_bateria_kwh: req.body.capacidade_bateria_kwh ?? null,
        preco_base: req.body.preco_base,
        status_producao: req.body.status_producao ?? 'em_producao'
    };

    try {
        const veiculo = await Veiculo.atualizar(id, dados);

        if (!veiculo) {
            return res.status(404).json({
                mensagem: 'Veículo não encontrado.'
            });
        }

        return res.status(200).json(veiculo);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao atualizar veículo.'
        });
    }
}

// DELETE /veiculos/:id
async function excluir(req, res) {
    const id = validarId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            mensagem: 'ID inválido.'
        });
    }

    try {
        const excluido = await Veiculo.excluir(id);

        if (!excluido) {
            return res.status(404).json({
                mensagem: 'Veículo não encontrado.'
            });
        }

        return res.status(204).send();
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({
            mensagem: 'Erro ao excluir veículo.'
        });
    }
}

module.exports = {
    listar,
    buscar,
    criar,
    atualizar,
    excluir
};
