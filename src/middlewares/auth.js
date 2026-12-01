const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    const authorization = req.headers.authorization;

    // Verifica se o token foi enviado
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            mensagem: 'Token não informado.'
        });
    }

    // Extrai o token
    const token = authorization.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensagem: 'Token não informado.'
        });
    }

    try {
        // Verifica se o token é válido
        const usuario = jwt.verify(token, process.env.JWT_SECRET);

        // Guarda os dados do usuário na requisição
        req.usuario = usuario;

        // Permite continuar para a rota
        return next();

    } catch (erro) {
    console.error(
        'ERRO AO VALIDAR TOKEN:',
        erro.name,
        erro.message
    );

    return res.status(401).json({
        mensagem: 'Token inválido ou expirado.'
        });
    }
}

module.exports = auth;
