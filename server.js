// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

import dados from "./src/data/dados.js";

const { bruxos, pocoes, animais, varinhas } = dados;

// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

// Rota principal GET para "/"
app.get("/", (req, res) => {
  res.send("🚀 Servidor funcionando...");
});

// Aqui vão todas suas Rotas

// Rota de Bruxos com filtro (Query Parameters)
app.get("/bruxos", (req, res) => {
  const { casa, ano, especialidade, nome } = req.query;
  let resultado = bruxos;

  if (casa) {
    resultado = resultado.filter((b) =>
      b.casa.toLowerCase().includes(casa.toLowerCase())
    );
  }

  if (ano) {
    resultado = resultado.filter((b) => b.ano == ano);
  }

  if (especialidade) {
    resultado = resultado.filter((b) =>
      b.especialidade.toLowerCase().includes(especialidade.toLowerCase())
    );
  }

  if (nome) {
    resultado = resultado.filter((b) =>
      b.nome.toLowerCase().includes(nome.toLowerCase())
    );
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
});

// Rota de criar Bruxo
app.post("/bruxos", (req, res) => {
  // Acessando dados do body
  const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } =
    req.body;

  console.log("Dados recebidos:", req.body);

  // Validação básica
  if (!nome || !casa) {
    return res.status(400).json({
      success: false,
      message: "Nome e casa são obrigatórios para um bruxo!",
    });
  }

  // Criar novo bruxo
  const novoBruxo = {
    id: bruxos.length + 1,
    nome,
    casa: casa,
    ano: parseInt(ano),
    varinha: varinha,
    mascote: mascote,
    patrono: patrono,
    especialidade: especialidade || "Em desenvolvimento",
    vivo: vivo,
  };

  bruxos.push(novoBruxo);

  res.status(201).json({
    success: true,
    message: "Novo bruxo adicionado a Hogwarts!",
    data: novoBruxo,
  });
});

app.get("/animais", (req, res) => {
  const { nome, tipo } = req.query;
  let resultado = animais;

  if (nome) {
    resultado = resultado.filter((p =>
      p.nome.toLowerCase()=== nome.toLowerCase())
    );
  }
  if (tipo) {
    resultado = resultado.filter((p) =>
      p.tipo.toLowerCase().includes(tipo.toLowerCase())
    );
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
});

app.get("/varinhas", (req, res) => {
  const { material, nucleo } = req.query;
  let resultado = varinhas;

  if (material) {
    resultado = resultado.filter((m) =>
      m.material.toLowerCase().includes(material.toLowerCase())
    );
  }

  if (nucleo) {
    resultado = resultado.filter((n) => n.nucleo == nucleo);
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
});

app.post(`/varinhas`, (req, res) => {
  const { material, nucleo } = req.body;

  console.log(`dados recebidos`, req.body);

  if (!material || !nucleo) {
    return res.status(400).json({
      success: false,
      message: "materiale nucelo necessario para uma varinha!",
    });
  }

  const novaVarinha = {
    id: varinhas.length + 1,
    material: "material",
    nucleo: "nucleo",
  };
  
  varinhas.push(novaVarinha);
  
  res.status(201).json({
    success: true,
    message: "Nova varinha adicionado a Hogwarts!",
    data: novaVarinha,
  });
});



app.get("/pocoes", (req, res) => {
  const { nome, efeito } = req.query;
  let resultado = pocoes;

  if (nome) {
    resultado = resultado.filter((n) =>
      n.nome.toLowerCase().includes(nome.toLowerCase())
    );
  }

  if (efeito) {
    resultado = resultado.filter((e) => e.efeito == efeito);
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado,
  });
});

// Adicionar à lista de bruxos

// Iniciar servidor escutando na porta definida
app.listen(serverPort, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});
