const db = require('../config/database');

const tabela = 'veiculos';

async function listarTodos() {
    return db(tabela).select('*');
}

async function buscarPorId(id) {
    return db(tabela).where({ id }).first();
}

async function criar(dados) {
    const [veiculo] = await db(tabela)
        .insert(dados)
        .returning('*');

    return veiculo;
}

async function atualizar(id, dados) {
    const [veiculo] = await db(tabela)
        .where({ id })
        .update(dados)
        .returning('*');

    return veiculo;
}

async function excluir(id) {
    const quantidade = await db(tabela)
        .where({ id })
        .del();

    return quantidade > 0;
}

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    excluir
};
