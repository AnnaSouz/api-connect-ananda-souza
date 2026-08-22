# API Connect

## Sobre

API criada para cadastro e gerenciamento de usuários. É possível criar, listar, consultar, atualizar e excluir usuários.

Os dados são armazenados em memória.

## Tecnologias

* Node.js
* Express
* JavaScript
* CORS
* Helmet
* Nodemon

## Como executar

Dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

## Endpoints

`POST /users`
Cadastra um usuário.

```json
{
    "name": "João",
    "email": "joao@email.com"
}
```

`GET /users`
Lista todos os usuários.

`GET /users/:id`
Busca um usuário pelo ID.

`PUT /users/:id`
Atualiza os dados de um usuário.

`DELETE /users/:id`
Exclui um usuário.

A API também possui validações para campos obrigatórios e retorna códigos HTTP como `201`, `200`, `400`, `404` e `204`, dependendo do resultado da operação.

## Estrutura

```text
api-connect/
├── controllers/
├── routes/
├── services/
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Observação

Os usuários ficam armazenados em um array na memória e recebem IDs incrementais. Por isso, os dados são perdidos quando o servidor é encerrado.

## Autor

Projeto desenvolvido como atividade prática de API REST.

