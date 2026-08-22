# API Connect

## Objetivo

A API Connect é uma API REST desenvolvida para realizar o gerenciamento de usuários de uma aplicação. O sistema permite cadastrar, listar, consultar, atualizar e excluir usuários por meio de requisições HTTP.

O projeto foi desenvolvido como um MVP, utilizando armazenamento dos usuários em memória por meio de um array JavaScript.

## Tecnologias utilizadas

* Node.js
* Express
* CORS
* Helmet
* Nodemon
* JavaScript
* JSON
* Git e GitHub

## Pré-requisitos

Para executar o projeto localmente, é necessário ter instalado:

* Node.js
* npm
* Git

## Instalação

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Entre na pasta do projeto:

```bash
cd api-connect
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

A API será executada em:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint     | Descrição                | Status de sucesso |
| ------ | ------------ | ------------------------ | ----------------- |
| POST   | `/users`     | Cadastra um novo usuário | 201 Created       |
| GET    | `/users`     | Lista todos os usuários  | 200 OK            |
| GET    | `/users/:id` | Busca um usuário pelo ID | 200 OK            |
| PUT    | `/users/:id` | Atualiza um usuário      | 200 OK            |
| DELETE | `/users/:id` | Exclui um usuário        | 204 No Content    |

## Exemplos de requisições

### 1. Cadastrar usuário

**POST**

```text
http://localhost:3000/users
```

Body:

```json
{
    "name": "João",
    "email": "joao@email.com"
}
```

Resposta esperada:

```json
{
    "data": {
        "id": 1,
        "name": "João",
        "email": "joao@email.com"
    }
}
```

Status: `201 Created`

Caso os campos `name` ou `email` não sejam enviados, a API retorna:

```json
{
    "error": "Nome e e-mail são obrigatórios."
}
```

Status: `400 Bad Request`

### 2. Listar usuários

**GET**

```text
http://localhost:3000/users
```

Resposta:

```json
{
    "data": [
        {
            "id": 1,
            "name": "João",
            "email": "joao@email.com"
        }
    ]
}
```

Status: `200 OK`

### 3. Buscar usuário por ID

**GET**

```text
http://localhost:3000/users/1
```

Resposta:

```json
{
    "data": {
        "id": 1,
        "name": "João",
        "email": "joao@email.com"
    }
}
```

Status: `200 OK`

Caso o ID não exista:

```json
{
    "error": "Usuário não encontrado."
}
```

Status: `404 Not Found`

### 4. Atualizar usuário

**PUT**

```text
http://localhost:3000/users/1
```

Body:

```json
{
    "name": "João Silva",
    "email": "joao.silva@email.com"
}
```

Resposta:

```json
{
    "data": {
        "id": 1,
        "name": "João Silva",
        "email": "joao.silva@email.com"
    }
}
```

Status: `200 OK`

Caso o usuário não exista, a API retorna `404 Not Found`.

Caso `name` ou `email` não sejam enviados, a API retorna `400 Bad Request`.

### 5. Excluir usuário

**DELETE**

```text
http://localhost:3000/users/1
```

Status: `204 No Content`

Caso o usuário não exista:

```json
{
    "error": "Usuário não encontrado."
}
```

Status: `404 Not Found`

## Estrutura do projeto

```text
api-connect/
├── controllers/
│   └── userController.js
├── routes/
│   └── userRoutes.js
├── services/
│   └── userService.js
├── node_modules/
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── server.js
```

## Persistência

A aplicação utiliza um array em memória para armazenar os usuários. Os identificadores são gerados de forma incremental por meio de um contador.

Como os dados ficam somente na memória, eles são perdidos quando o servidor é encerrado.

## Segurança e configuração

A API utiliza o CORS para permitir requisições de diferentes origens e o Helmet para adicionar cabeçalhos HTTP relacionados à segurança.

O Express também utiliza o middleware `express.json()` para interpretar requisições que possuem dados no formato JSON.

## Execução

Para executar o projeto em modo de desenvolvimento:

```bash
npm run dev
```

Para executar normalmente:

```bash
npm start
```

## Autor

Projeto desenvolvido como atividade prática de desenvolvimento de API REST.
