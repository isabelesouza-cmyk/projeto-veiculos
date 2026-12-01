const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const Usuario = require('../models/usuarios.models');

// POST /usuarios
async function createUser(req, res) {
    const { nome, email, senha } = req.body;

    if (
        typeof nome !== 'string' ||
        nome.trim() === '' ||
        typeof email !== 'string' ||
        email.trim() === '' ||
        typeof senha !== 'string' ||
        senha.length < 6
    ) {
        return res.status(400).json({
            mensagem: 'Nome, e-mail e senha são obrigatórios. A senha deve ter pelo menos 6 caracteres.'
        });
    }

    // Cadastro público sempre cria usuário comum.
    const nomeFormatado = nome.trim();
    const emailFormatado = email.trim().toLowerCase();

    try {
        // Verifica se o e-mail já está cadastrado
        const usuarioExistente = await Usuario.buscarPorEmail(emailFormatado);

        if (usuarioExistente) {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        // Criptografa a senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Cadastra o usuário
        const novoUsuario = await Usuario.criar({
            nome: nomeFormatado,
            email: emailFormatado,
            senha: senhaHash,
            level: 1
        });

        return res.status(201).json(novoUsuario);

    } catch (erro) {
        console.error(erro);

        // Trata duplicidade de e-mail no PostgreSQL
        if (erro.code === '23505') {
            return res.status(409).json({
                mensagem: 'Este e-mail já está cadastrado.'
            });
        }

        return res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário.'
        });
    }
}

// POST /login
async function authUser(req, res) {
    const { email, senha } = req.body;

    if (
        typeof email !== 'string' ||
        email.trim() === '' ||
        typeof senha !== 'string' ||
        senha === ''
    ) {
        return res.status(400).json({
            mensagem: 'E-mail e senha são obrigatórios.'
        });
    }

    try {
        // Busca o usuário pelo e-mail
        const usuario = await Usuario.buscarPorEmail(
            email.trim().toLowerCase()
        );

        // Verifica se o usuário existe e compara a senha
        if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
            return res.status(401).json({
                mensagem: 'Credenciais inválidas.'
            });
        }

        // Gera o token JWT
        const token = jwt.sign(
            {
                id: usuario.id,
                nome: usuario.nome,
                level: usuario.level
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1h'
            }
        );

        return res.status(200).json({
            token,
            mensagem: 'Autenticação realizada com sucesso.'
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: 'Erro ao realizar autenticação.'
        });
    }
}

module.exports = {
    createUser,
    authUser
};
