const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

const express = require('express');
const app = express();

const veiculosRoutes = require('./routes/veiculos.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const UsuariosController = require('./controllers/usuarios.controller');

app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.status(200).json({
        mensagem: 'API de veículos funcionando!'
    });
});

// Rotas de veículos
app.use('/veiculos', veiculosRoutes);
app.use('/usuarios', usuariosRoutes);
app.post('/login', UsuariosController.authUser);

// Rota para verificar a conexão com o banco
const db = require('./config/database');

app.get('/teste-banco', async (req, res) => {
    try {
        const resultado = await db.raw('SELECT NOW()');

        return res.status(200).json({
            mensagem: 'Conexão com o banco funcionando!',
            horarioBanco: resultado.rows[0].now
        });
    } catch (erro) {
        console.error('Erro ao conectar ao banco:', erro.message);

        return res.status(500).json({
            mensagem: 'Não foi possível conectar ao banco de dados.'
        });
    }
});

// Tratamento de JSON inválido
app.use((erro, req, res, next) => {
    if (
        erro instanceof SyntaxError &&
        erro.status === 400 &&
        'body' in erro
    ) {
        return res.status(400).json({
            mensagem: 'O JSON enviado é inválido.'
        });
    }

    return next(erro);
});

// Rota inexistente
app.use((req, res) => {
    res.status(404).json({
        mensagem: 'Rota não encontrada.'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
