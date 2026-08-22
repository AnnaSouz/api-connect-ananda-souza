const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const userRoutes = require("./routes/userRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

// Rotas
app.use("/users", userRoutes);

// Rota inicial para testar a API
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API Connect funcionando!"
    });
});

// Porta do servidor
const PORT = 3000;

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando em http://localhost:${PORT}`);
});