const express = require("express");
const userController = require("../controllers/userController");

const router = express.Router();

// Cadastrar usuário
router.post("/", userController.createUser);

// Listar usuários
router.get("/", userController.getUsers);

// Buscar usuário por ID
router.get("/:id", userController.getUserById);

// Atualizar usuário
router.put("/:id", userController.updateUser);

// Excluir usuário
router.delete("/:id", userController.deleteUser);

module.exports = router;
