const userService = require("../services/userService");

// ===============================
// CADASTRAR USUÁRIO - POST
// ===============================
function createUser(req, res) {
    const { name, email } = req.body;

    // Validação dos campos obrigatórios
    if (!name || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios."
        });
    }

    // Cria o usuário
    const user = userService.createUser(name, email);

    // Resposta de sucesso
    res.status(201).json({
        data: user
    });
}


// ===============================
// LISTAR USUÁRIOS - GET
// ===============================
function getUsers(req, res) {
    const users = userService.users;

    res.status(200).json({
        data: users
    });
}


// ===============================
// BUSCAR USUÁRIO POR ID - GET
// ===============================
function getUserById(req, res) {
    const id = Number(req.params.id);

    const user = userService.users.find(user => user.id === id);

    // Usuário não encontrado
    if (!user) {
        return res.status(404).json({
            error: "Usuário não encontrado."
        });
    }

    // Usuário encontrado
    res.status(200).json({
        data: user
    });
}


// ===============================
// ATUALIZAR USUÁRIO - PUT
// ===============================
function updateUser(req, res) {
    const id = Number(req.params.id);

    const index = userService.users.findIndex(user => user.id === id);

    // Usuário não encontrado
    if (index === -1) {
        return res.status(404).json({
            error: "Usuário não encontrado."
        });
    }

    const { name, email } = req.body;

    // Validação dos campos obrigatórios
    if (!name || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios."
        });
    }

    // Atualiza os dados
    userService.users[index].name = name;
    userService.users[index].email = email;

    // Resposta de sucesso
    res.status(200).json({
        data: userService.users[index]
    });
}


// ===============================
// EXCLUIR USUÁRIO - DELETE
// ===============================
function deleteUser(req, res) {
    const id = Number(req.params.id);

    const index = userService.users.findIndex(user => user.id === id);

    // Usuário não encontrado
    if (index === -1) {
        return res.status(404).json({
            error: "Usuário não encontrado."
        });
    }

    // Remove o usuário
    userService.users.splice(index, 1);

    // Sem conteúdo no retorno
    res.status(204).send();
}


// ===============================
// EXPORTAÇÃO DOS CONTROLLERS
// ===============================
module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
};