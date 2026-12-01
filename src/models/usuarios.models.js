const db = require('../config/database');

const tabela = 'usuarios';

async function buscarPorEmail(email) {
    return db(tabela)
        .where({ email })
        .first();
}

async function buscarPorId(id) {
    return db(tabela)
        .where({ id })
        .first();
}

async function criar(dados) {
    const [usuario] = await db(tabela)
        .insert(dados)
        .returning(['id', 'nome', 'email', 'level']);

    return usuario;
}

module.exports = {
    buscarPorEmail,
    buscarPorId,
    criar
};
