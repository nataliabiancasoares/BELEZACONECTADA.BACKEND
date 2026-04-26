const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let avaliacoes = [];

// RECEBER DADOS DO FRONT
app.post("/avaliacoes", (req, res) => {
  console.log("Recebi:", req.body);

  avaliacoes.push(req.body);

  res.json({ ok: true });
});

// MOSTRAR DADOS NO NAVEGADOR
app.get("/avaliacoes", (req, res) => {
  res.json(avaliacoes);
});

// LIGAR SERVIDOR
app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
