// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexão com o MongoDB
mongoose.connect("mongodb://localhost:27017/cadastroDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Conectado ao MongoDB"))
.catch((err) => console.error("❌ Erro ao conectar ao MongoDB:", err));

// Modelo (Schema)
const UsuarioSchema = new mongoose.Schema({
  email: String,
  senha: String,
  endereco: String,
  endereco2: String,
  cidade: String,
  estado: String,
  cep: String
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

// Rota de cadastro
app.post("/api/cadastrar", async (req, res) => {
  try {
    const novoUsuario = new Usuario(req.body);
    await novoUsuario.save();
    res.json({ message: "Usuário cadastrado com sucesso!" });
  } catch (err) {
    res.status(500).json({ error: "Erro ao cadastrar usuário" });
  }
});

// Rota para listar usuários (opcional)
app.get("/api/usuarios", async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

app.listen(3000, () => console.log("🚀 Servidor rodando em http://localhost:3000"));
