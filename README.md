# API REST de Gerenciamento de Veículos

Projeto individual da disciplina Programação Cliente/Servidor da FAETERJ.

## Objetivo

Desenvolver uma API REST para cadastrar, consultar, atualizar e excluir veículos armazenados em um banco de dados PostgreSQL.

## Tecnologias utilizadas

- Node.js
- Express
- Knex
- PostgreSQL
- Neon
- dotenv

## Configuração

1. Instale o Node.js.
2. Clone o repositório.
3. Instale as dependências com `npm install`.
4. Crie o arquivo `.env` na raiz do projeto.
5. Configure `DATABASE_URL` com a URL do seu banco Neon e `PORT=3000`.

## Executar o projeto

Modo de desenvolvimento:

`npm run dev`

Modo normal:

`npm start`

## Rotas disponíveis

| Método | Rota | Descrição |
|---|---|---|
| GET | / | Verifica se a API está funcionando |
| GET | /teste-banco | Verifica a conexão com o banco |
| GET | /veiculos | Lista todos os veículos |
| GET | /veiculos/:id | Consulta um veículo pelo ID |
| POST | /veiculos | Cadastra um veículo |
| PUT | /veiculos/:id | Atualiza um veículo |
| DELETE | /veiculos/:id | Exclui um veículo |

## Valores permitidos

Tipos de propulsão:
- `eletrico`
- `hibrido`
- `combustao`

Status de produção:
- `em_producao`
- `descontinuado`

## Segurança

O arquivo `.env` e a pasta `node_modules` não devem ser enviados ao repositório.

## Testes

As rotas devem ser testadas com Postman, Insomnia ou Thunder Client, verificando respostas de sucesso e erros.
