# API de Veículos

Projeto desenvolvido como atividade acadêmica da FAETERJ, utilizando Node.js, Express, Knex e PostgreSQL.

A API permite o gerenciamento de veículos e possui sistema de autenticação de usuários por meio de tokens JWT.

## Tecnologias utilizadas

- Node.js
- Express
- Knex
- Neon (PostgreSQL)
- bcrypt
- jsonwebtoken
- dotenv

## Instalação

1. Clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Instale as dependências:

```bash
npm install
```

4. Crie um arquivo `.env` na pasta principal do projeto, seguindo o modelo do `.env.example`.
5. Configure a conexão com o banco de dados e a chave secreta JWT.
6. Inicie o servidor:

```bash
node src/server.js
```

O servidor será iniciado na porta 3000.

## Variáveis de ambiente

O projeto utiliza as seguintes variáveis:

- `DATABASE_URL`: endereço de conexão com o PostgreSQL.
- `JWT_SECRET`: chave secreta utilizada na geração e validação dos tokens.
- `JWT_EXPIRES_IN`: tempo de validade do token.
- `PORT`: porta utilizada pelo servidor.

Nunca compartilhe o arquivo `.env` ou suas credenciais.

## Rotas da API

### Rotas públicas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica se a API está funcionando |
| GET | `/teste-banco` | Testa a conexão com o banco |
| GET | `/veiculos` | Lista os veículos |
| GET | `/veiculos/:id` | Busca um veículo pelo ID |
| POST | `/usuarios` | Cadastra um usuário |
| POST | `/login` | Realiza a autenticação |

### Rotas protegidas

As rotas abaixo exigem um token JWT válido no cabeçalho Authorization.

| Método | Rota | Descrição |
|---|---|---|
| POST | `/veiculos` | Cadastra um veículo |
| PUT | `/veiculos/:id` | Atualiza um veículo |
| DELETE | `/veiculos/:id` | Exclui um veículo |

### Autenticação

Para acessar as rotas protegidas, primeiro é necessário realizar o login por meio de `POST /login`.

Após a autenticação, a API retorna um token JWT.

Esse token deve ser enviado no cabeçalho da requisição:

```text
Authorization: Bearer SEU_TOKEN
```

## Cadastro de usuários

O cadastro é realizado por meio de `POST /usuarios`, enviando nome, e-mail e senha.

As senhas são armazenadas no banco de dados utilizando criptografia com bcrypt.

Os usuários cadastrados publicamente recebem nível de acesso 1.

## Testes realizados

Os testes foram realizados utilizando o Thunder Client, com verificação das seguintes funcionalidades:

- Cadastro de usuários.
- Criptografia das senhas.
- Autenticação e geração de token JWT.
- Acesso às rotas públicas sem autenticação.
- Bloqueio das rotas protegidas sem token.
- Cadastro, atualização e exclusão de veículos com autenticação.
- Conexão com o banco de dados Neon (PostgreSQL).