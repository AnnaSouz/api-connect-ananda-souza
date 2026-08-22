// Array que funciona como uma estrutura de persistência em memória
let users = [];

// Contador utilizado para gerar IDs únicos e incrementais
let nextId = 1;

// Função para criar um novo usuário
function createUser(name, email) {
    const user = {
        id: nextId++,
        name: name,
        email: email
    };

    users.push(user);

    return user;
}

// Exporta a estrutura e a função para serem utilizadas por outras partes da API
module.exports = {
    users,
    createUser
};